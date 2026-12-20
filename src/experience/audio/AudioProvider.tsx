import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { AUDIO_TRACKS, type AudioTrack } from '../../content';

export interface AudioContextValue {
  currentTrack: AudioTrack | null;
  isAvailable: boolean;
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  hasUserInteracted: boolean;
  hasError: boolean;
  togglePlay: () => Promise<void>;
  pause: () => void;
  setMuted: (muted: boolean) => void;
  setVolume: (volume: number) => void;
  selectTrack: (track: AudioTrack) => void;
}

const AudioContext = createContext<AudioContextValue | undefined>(undefined);

function resolveTrackUrl(src: string): string {
  if (typeof window === 'undefined') {
    return src;
  }
  try {
    return new URL(src, window.location.origin).href;
  } catch {
    return src;
  }
}

export interface AudioProviderProps {
  children: React.ReactNode;
}

/**
 * Centralized audio lifecycle manager.
 * Guarantees a single HTMLAudioElement across route transitions, syncs with native media events,
 * and never autoplays before user interaction.
 */
export const AudioProvider: React.FC<AudioProviderProps> = ({ children }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [currentTrack, setCurrentTrack] = useState<AudioTrack | null>(
    AUDIO_TRACKS[0] ?? null
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMutedState] = useState(false);
  const [volume, setVolumeState] = useState(0.65);
  const [hasUserInteracted, setHasUserInteracted] = useState(false);
  const [hasError, setHasError] = useState(false);

  const getOrCreateAudio = useCallback((): HTMLAudioElement | null => {
    if (typeof window === 'undefined' || typeof Audio === 'undefined') {
      return null;
    }

    if (!audioRef.current) {
      const audio = new Audio();
      audio.loop = true;
      audio.preload = 'none';
      audio.volume = volume;
      audio.muted = isMuted;

      const handlePlay = () => setIsPlaying(true);
      const handlePause = () => setIsPlaying(false);
      const handleEnded = () => setIsPlaying(false);
      const handleError = () => {
        setIsPlaying(false);
        setHasError(true);
      };

      audio.addEventListener('play', handlePlay);
      audio.addEventListener('pause', handlePause);
      audio.addEventListener('ended', handleEnded);
      audio.addEventListener('error', handleError);

      (audio as HTMLAudioElement & { _cleanupListeners?: () => void })._cleanupListeners = () => {
        audio.removeEventListener('play', handlePlay);
        audio.removeEventListener('pause', handlePause);
        audio.removeEventListener('ended', handleEnded);
        audio.removeEventListener('error', handleError);
      };

      audioRef.current = audio;
    }

    return audioRef.current;
  }, [isMuted, volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }
    audio.volume = volume;
    audio.muted = isMuted;
  }, [volume, isMuted]);

  useEffect(() => {
    return () => {
      const audio = audioRef.current as
        | (HTMLAudioElement & { _cleanupListeners?: () => void })
        | null;
      if (audio) {
        audio.pause();
        audio._cleanupListeners?.();
        audio.src = '';
        audioRef.current = null;
      }
    };
  }, []);

  const pause = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setIsPlaying(false);
  }, []);

  const togglePlay = useCallback(async () => {
    setHasUserInteracted(true);
    if (!currentTrack?.src) {
      return;
    }

    const audio = getOrCreateAudio();
    if (!audio) {
      return;
    }

    const targetHref = resolveTrackUrl(currentTrack.src);
    if (audio.src !== targetHref) {
      setHasError(false);
      audio.src = targetHref;
    }

    if (!audio.paused) {
      audio.pause();
      return;
    }

    try {
      await audio.play();
    } catch {
      setIsPlaying(false);
    }
  }, [currentTrack, getOrCreateAudio]);

  const setMuted = useCallback((muted: boolean) => {
    setHasUserInteracted(true);
    setIsMutedState(muted);
  }, []);

  const setVolume = useCallback((nextVolume: number) => {
    const clamped = Math.min(1, Math.max(0, nextVolume));
    setVolumeState(clamped);
  }, []);

  const selectTrack = useCallback((track: AudioTrack) => {
    setCurrentTrack(track);
    setHasError(false);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = track.src ? resolveTrackUrl(track.src) : '';
    }
    setIsPlaying(false);
  }, []);

  const isAvailable = Boolean(currentTrack?.src && !currentTrack.isPending);

  const value = useMemo<AudioContextValue>(
    () => ({
      currentTrack,
      isAvailable,
      isPlaying,
      isMuted,
      volume,
      hasUserInteracted,
      hasError,
      togglePlay,
      pause,
      setMuted,
      setVolume,
      selectTrack,
    }),
    [
      currentTrack,
      isAvailable,
      isPlaying,
      isMuted,
      volume,
      hasUserInteracted,
      hasError,
      togglePlay,
      pause,
      setMuted,
      setVolume,
      selectTrack,
    ]
  );

  return <AudioContext.Provider value={value}>{children}</AudioContext.Provider>;
};

export function useAudio(): AudioContextValue {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
}
