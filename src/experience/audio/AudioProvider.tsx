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

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  getCurrentTime?: () => number;
  setVolume: (volume: number) => void;
  mute: () => void;
  unMute: () => void;
  destroy: () => void;
}

interface YTPlayerEvent {
  data: number;
  target: YTPlayer;
}

declare global {
  interface Window {
    YT?: {
      Player: new (
        element: HTMLElement | string,
        options: {
          height?: string | number;
          width?: string | number;
          videoId: string;
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: (event: YTPlayerEvent) => void;
            onStateChange?: (event: YTPlayerEvent) => void;
            onError?: () => void;
          };
        }
      ) => YTPlayer;
      PlayerState?: {
        ENDED: number;
        PLAYING: number;
        PAUSED: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

export interface AudioContextValue {
  currentTrack: AudioTrack | null;
  isAvailable: boolean;
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  hasUserInteracted: boolean;
  hasError: boolean;
  startCelebrationMusic: () => Promise<void>;
  togglePlay: () => Promise<void>;
  pause: () => void;
  pauseForVideo: () => void;
  resumeAfterVideo: () => void;
  setMuted: (muted: boolean) => void;
  setVolume: (volume: number) => void;
  selectTrack: (track: AudioTrack) => void;
}

const DEFAULT_VOLUME = 0.3;
const YOUTUBE_API_SRC = 'https://www.youtube.com/iframe_api';
const AudioContext = createContext<AudioContextValue | undefined>(undefined);

let ytApiPromise: Promise<void> | null = null;

function loadYouTubeIframeApi(): Promise<void> {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return Promise.reject(new Error('No DOM'));
  }
  if (window.YT?.Player) {
    return Promise.resolve();
  }
  if (ytApiPromise) {
    return ytApiPromise;
  }

  ytApiPromise = new Promise<void>((resolve, reject) => {
    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prevReady?.();
      resolve();
    };

    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${YOUTUBE_API_SRC}"]`
    );
    if (!existing) {
      const script = document.createElement('script');
      script.src = YOUTUBE_API_SRC;
      script.async = true;
      script.onerror = () => {
        ytApiPromise = null;
        reject(new Error('Failed to load YouTube IFrame API'));
      };
      document.body.appendChild(script);
    }
  });

  return ytApiPromise;
}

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
 * Centralized audio lifecycle manager supporting both local MP3s and official YouTube IFrame Player API.
 * - Starts and loops from 60s at 30% default volume with smooth fade-in.
 * - Pauses when wedding video plays with sound and resumes from paused position afterward.
 * - Persists across internal route transitions.
 */
export const AudioProvider: React.FC<AudioProviderProps> = ({ children }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ytContainerRef = useRef<HTMLDivElement | null>(null);
  const ytPlayerRef = useRef<YTPlayer | null>(null);
  const ytReadyRef = useRef(false);
  const pendingYTPlayRef = useRef(false);
  const fadeIntervalRef = useRef<number | null>(null);
  const wasPlayingBeforeVideoRef = useRef(false);
  const hasStartedFromOffsetRef = useRef(false);
  const manuallyPausedRef = useRef(false);
  const isPlayingRef = useRef(false);
  const currentTrackRef = useRef<AudioTrack | null>(AUDIO_TRACKS[0] ?? null);

  const [currentTrack, setCurrentTrack] = useState<AudioTrack | null>(
    AUDIO_TRACKS[0] ?? null
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMutedState] = useState(false);
  const [volume, setVolumeState] = useState(DEFAULT_VOLUME);
  const [hasUserInteracted, setHasUserInteracted] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  // Enforce 50-second segment loop (63s -> 113s -> 63s) for YouTube IFrame Player
  useEffect(() => {
    if (!isPlaying || !currentTrack?.youtubeVideoId || !currentTrack.endAtSeconds) {
      return undefined;
    }
    const endAt = currentTrack.endAtSeconds;
    const loopAt = currentTrack.loopFromSeconds ?? currentTrack.startAtSeconds ?? 63;
    let lastSeekAt = 0;

    const timer = window.setInterval(() => {
      const player = ytPlayerRef.current;
      if (player && ytReadyRef.current && player.getCurrentTime) {
        const now = Date.now();
        if (now - lastSeekAt > 500 && player.getCurrentTime() >= endAt) {
          lastSeekAt = now;
          player.seekTo(loopAt, true);
        }
      }
    }, 150);
    return () => window.clearInterval(timer);
  }, [isPlaying, currentTrack]);

  useEffect(() => {
    currentTrackRef.current = currentTrack;
  }, [currentTrack]);

  const clearFadeTimer = useCallback(() => {
    if (fadeIntervalRef.current !== null) {
      window.clearInterval(fadeIntervalRef.current);
      fadeIntervalRef.current = null;
    }
  }, []);

  const fadeYTVolume = useCallback(
    (targetPercent: number, onComplete?: () => void) => {
      clearFadeTimer();
      const player = ytPlayerRef.current;
      if (!player) {
        onComplete?.();
        return;
      }
      let step = 0;
      const steps = 12;
      const startPercent = targetPercent === 0 ? Math.round(volume * 100) : 0;

      fadeIntervalRef.current = window.setInterval(() => {
        step += 1;
        const next = Math.round(
          startPercent + (targetPercent - startPercent) * (step / steps)
        );
        player.setVolume(Math.min(100, Math.max(0, next)));
        if (step >= steps) {
          clearFadeTimer();
          onComplete?.();
        }
      }, 50);
    },
    [clearFadeTimer, volume]
  );

  const fadeHtmlAudio = useCallback(
    (audio: HTMLAudioElement, targetVol: number, onComplete?: () => void) => {
      clearFadeTimer();
      const startVol = audio.volume;
      const steps = 12;
      let step = 0;

      fadeIntervalRef.current = window.setInterval(() => {
        step += 1;
        audio.volume = Math.min(
          1,
          Math.max(0, startVol + (targetVol - startVol) * (step / steps))
        );
        if (step >= steps) {
          clearFadeTimer();
          onComplete?.();
        }
      }, 50);
    },
    [clearFadeTimer]
  );

  // Initialize YouTube player lazily when track uses youtubeVideoId
  const ensureYouTubePlayer = useCallback(async () => {
    const videoId = currentTrackRef.current?.youtubeVideoId;
    if (!videoId || ytPlayerRef.current || !ytContainerRef.current) {
      return;
    }
    try {
      await loadYouTubeIframeApi();
      if (!window.YT?.Player || !ytContainerRef.current || ytPlayerRef.current) {
        return;
      }
      const startAt = currentTrackRef.current?.startAtSeconds ?? 60;
      ytPlayerRef.current = new window.YT.Player(ytContainerRef.current, {
        height: 1,
        width: 1,
        videoId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
          start: startAt,
        },
        events: {
          onReady: (e) => {
            ytReadyRef.current = true;
            e.target.setVolume(0);
            if (isMuted) e.target.mute();
            if (pendingYTPlayRef.current) {
              pendingYTPlayRef.current = false;
              if (!hasStartedFromOffsetRef.current) {
                hasStartedFromOffsetRef.current = true;
                e.target.seekTo(startAt, true);
              }
              e.target.playVideo();
              fadeYTVolume(Math.round(volume * 100));
            }
          },
          onStateChange: (e) => {
            const state = e.data;
            if (state === 1) {
              setIsPlaying(true);
            } else if (state === 2) {
              setIsPlaying(false);
            } else if (state === 0) {
              const loopAt = currentTrackRef.current?.loopFromSeconds ?? 60;
              e.target.seekTo(loopAt, true);
              e.target.playVideo();
            }
          },
          onError: () => {
            setIsPlaying(false);
            setHasError(true);
          },
        },
      });
    } catch {
      setHasError(true);
    }
  }, [fadeYTVolume, isMuted, volume]);

  const getOrCreateAudio = useCallback((): HTMLAudioElement | null => {
    if (typeof window === 'undefined' || typeof Audio === 'undefined') {
      return null;
    }

    if (!audioRef.current) {
      const audio = new Audio();
      audio.loop = false;
      audio.preload = 'none';
      audio.volume = 0;
      audio.muted = isMuted;

      const handlePlay = () => setIsPlaying(true);
      const handlePause = () => setIsPlaying(false);
      const handleTimeUpdate = () => {
        const endAt = currentTrackRef.current?.endAtSeconds;
        if (endAt !== undefined && audio.currentTime >= endAt) {
          audio.currentTime = currentTrackRef.current?.loopFromSeconds ?? 60;
        }
      };
      const handleEnded = () => {
        const rawLoop = currentTrackRef.current?.loopFromSeconds ?? 60;
        const safeLoop =
          Number.isFinite(audio.duration) && audio.duration > 1
            ? Math.min(rawLoop, Math.max(0, audio.duration - 1))
            : 0;
        audio.currentTime = safeLoop;
        void audio.play().catch(() => setIsPlaying(false));
      };
      const handleError = () => {
        setIsPlaying(false);
        setHasError(true);
      };

      audio.addEventListener('play', handlePlay);
      audio.addEventListener('pause', handlePause);
      audio.addEventListener('timeupdate', handleTimeUpdate);
      audio.addEventListener('ended', handleEnded);
      audio.addEventListener('error', handleError);

      (audio as HTMLAudioElement & { _cleanupListeners?: () => void })._cleanupListeners = () => {
        audio.removeEventListener('play', handlePlay);
        audio.removeEventListener('pause', handlePause);
        audio.removeEventListener('timeupdate', handleTimeUpdate);
        audio.removeEventListener('ended', handleEnded);
        audio.removeEventListener('error', handleError);
      };

      audioRef.current = audio;
    }

    return audioRef.current;
  }, [isMuted]);

  // Enforce 50-second segment loop (63s -> 113s -> 63s) for YouTube IFrame Player
  useEffect(() => {
    if (!isPlaying || !currentTrack?.youtubeVideoId || !currentTrack.endAtSeconds) {
      return undefined;
    }
    const endAt = currentTrack.endAtSeconds;
    const loopAt = currentTrack.loopFromSeconds ?? currentTrack.startAtSeconds ?? 63;
    let lastSeekAt = 0;

    const timer = window.setInterval(() => {
      const player = ytPlayerRef.current;
      if (player && ytReadyRef.current && player.getCurrentTime) {
        const now = Date.now();
        if (now - lastSeekAt > 500 && player.getCurrentTime() >= endAt) {
          lastSeekAt = now;
          player.seekTo(loopAt, true);
        }
      }
    }, 150);
    return () => window.clearInterval(timer);
  }, [isPlaying, currentTrack]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
    if (ytPlayerRef.current && ytReadyRef.current) {
      if (isMuted) ytPlayerRef.current.mute();
      else ytPlayerRef.current.unMute();
    }
  }, [isMuted]);

  // Enforce 50-second segment loop (63s -> 113s -> 63s) for YouTube IFrame Player
  useEffect(() => {
    if (!isPlaying || !currentTrack?.youtubeVideoId || !currentTrack.endAtSeconds) {
      return undefined;
    }
    const endAt = currentTrack.endAtSeconds;
    const loopAt = currentTrack.loopFromSeconds ?? currentTrack.startAtSeconds ?? 63;
    let lastSeekAt = 0;

    const timer = window.setInterval(() => {
      const player = ytPlayerRef.current;
      if (player && ytReadyRef.current && player.getCurrentTime) {
        const now = Date.now();
        if (now - lastSeekAt > 500 && player.getCurrentTime() >= endAt) {
          lastSeekAt = now;
          player.seekTo(loopAt, true);
        }
      }
    }, 150);
    return () => window.clearInterval(timer);
  }, [isPlaying, currentTrack]);

  useEffect(() => {
    return () => {
      clearFadeTimer();
      const audio = audioRef.current as
        | (HTMLAudioElement & { _cleanupListeners?: () => void })
        | null;
      if (audio) {
        audio.pause();
        audio._cleanupListeners?.();
        audio.src = '';
        audioRef.current = null;
      }
      if (ytPlayerRef.current) {
        ytPlayerRef.current.destroy();
        ytPlayerRef.current = null;
      }
    };
  }, [clearFadeTimer]);

  const startPlayback = useCallback(
    async (fromOffsetIfFresh: boolean) => {
      if (!currentTrack || hasError) {
        return;
      }

      if (currentTrack.youtubeVideoId) {
        pendingYTPlayRef.current = true;
        await ensureYouTubePlayer();
        if (ytPlayerRef.current && ytReadyRef.current) {
          pendingYTPlayRef.current = false;
          const startAt = currentTrack.startAtSeconds ?? 60;
          if (fromOffsetIfFresh && !hasStartedFromOffsetRef.current) {
            hasStartedFromOffsetRef.current = true;
            ytPlayerRef.current.seekTo(startAt, true);
          }
          ytPlayerRef.current.setVolume(0);
          ytPlayerRef.current.playVideo();
          fadeYTVolume(Math.round(volume * 100));
        }
        return;
      }

      if (!currentTrack.src) {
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
        hasStartedFromOffsetRef.current = false;
      }

      const startAt = currentTrack.startAtSeconds ?? 60;
      if (fromOffsetIfFresh && !hasStartedFromOffsetRef.current) {
        hasStartedFromOffsetRef.current = true;
        const seekToStart = () => {
          const safeStart =
            Number.isFinite(audio.duration) && audio.duration > 1
              ? Math.min(startAt, Math.max(0, audio.duration - 1))
              : startAt;
          if (audio.currentTime < safeStart) {
            audio.currentTime = safeStart;
          }
        };
        if (audio.readyState >= 1) {
          seekToStart();
        } else {
          audio.addEventListener('loadedmetadata', seekToStart, { once: true });
        }
      }

      try {
        audio.volume = 0;
        await audio.play();
        fadeHtmlAudio(audio, volume);
      } catch {
        setIsPlaying(false);
      }
    },
    [currentTrack, ensureYouTubePlayer, fadeHtmlAudio, fadeYTVolume, getOrCreateAudio, hasError, volume]
  );

  const startCelebrationMusic = useCallback(async () => {
    setHasUserInteracted(true);
    if (isPlayingRef.current || manuallyPausedRef.current) {
      return;
    }
    await startPlayback(true);
  }, [startPlayback]);

  const pause = useCallback(() => {
    if (currentTrackRef.current?.youtubeVideoId && ytPlayerRef.current && ytReadyRef.current) {
      fadeYTVolume(0, () => {
        ytPlayerRef.current?.pauseVideo();
        setIsPlaying(false);
      });
      return;
    }
    const audio = audioRef.current;
    if (!audio) {
      setIsPlaying(false);
      return;
    }
    fadeHtmlAudio(audio, 0, () => {
      audio.pause();
      audio.volume = volume;
      setIsPlaying(false);
    });
  }, [fadeHtmlAudio, fadeYTVolume, volume]);

  const pauseForVideo = useCallback(() => {
    if (!isPlayingRef.current) {
      return;
    }
    wasPlayingBeforeVideoRef.current = true;
    pause();
  }, [pause]);

  const resumeAfterVideo = useCallback(() => {
    if (!wasPlayingBeforeVideoRef.current || manuallyPausedRef.current) {
      return;
    }
    wasPlayingBeforeVideoRef.current = false;
    void startPlayback(false);
  }, [startPlayback]);

  const togglePlay = useCallback(async () => {
    setHasUserInteracted(true);
    if (isPlayingRef.current) {
      manuallyPausedRef.current = true;
      pause();
      return;
    }
    manuallyPausedRef.current = false;
    await startPlayback(true);
  }, [pause, startPlayback]);

  // Attempt autoplay on initial landing load, and fall back to first valid user interaction anywhere.
  useEffect(() => {
    if (typeof window === 'undefined' || !currentTrack) {
      return undefined;
    }

    void startPlayback(true);

    const events: Array<keyof WindowEventMap> = [
      'pointerdown',
      'touchstart',
      'click',
      'keydown',
    ];

    const handleFirstInteraction = () => {
      setHasUserInteracted(true);
      if (isPlayingRef.current || manuallyPausedRef.current) {
        cleanup();
        return;
      }
      void startPlayback(true);
    };

    const cleanup = () => {
      events.forEach((evt) =>
        window.removeEventListener(evt, handleFirstInteraction, { capture: true })
      );
    };

    events.forEach((evt) =>
      window.addEventListener(evt, handleFirstInteraction, { capture: true, passive: true })
    );

    return cleanup;
  }, [currentTrack, startPlayback]);

  const setMuted = useCallback((muted: boolean) => {
    setHasUserInteracted(true);
    setIsMutedState(muted);
  }, []);

  const setVolume = useCallback((nextVolume: number) => {
    const clamped = Math.min(1, Math.max(0, nextVolume));
    setVolumeState(clamped);
    if (audioRef.current && !audioRef.current.paused) {
      audioRef.current.volume = clamped;
    }
    if (ytPlayerRef.current && ytReadyRef.current) {
      ytPlayerRef.current.setVolume(Math.round(clamped * 100));
    }
  }, []);

  const selectTrack = useCallback((track: AudioTrack) => {
    setCurrentTrack(track);
    setHasError(false);
    hasStartedFromOffsetRef.current = false;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = track.src ? resolveTrackUrl(track.src) : '';
    }
    if (ytPlayerRef.current && ytReadyRef.current) {
      ytPlayerRef.current.pauseVideo();
    }
    setIsPlaying(false);
  }, []);

  const isAvailable = Boolean((currentTrack?.youtubeVideoId || currentTrack?.src) && !hasError);

  const value = useMemo<AudioContextValue>(
    () => ({
      currentTrack,
      isAvailable,
      isPlaying,
      isMuted,
      volume,
      hasUserInteracted,
      hasError,
      startCelebrationMusic,
      togglePlay,
      pause,
      pauseForVideo,
      resumeAfterVideo,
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
      startCelebrationMusic,
      togglePlay,
      pause,
      pauseForVideo,
      resumeAfterVideo,
      setMuted,
      setVolume,
      selectTrack,
    ]
  );

  return (
    <AudioContext.Provider value={value}>
      {children}
      {/* Visually hidden 1x1 official YouTube IFrame Player mount */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          bottom: 0,
          right: 0,
          width: 1,
          height: 1,
          opacity: 0,
          pointerEvents: 'none',
          overflow: 'hidden',
        }}
      >
        <div ref={ytContainerRef} />
      </div>
    </AudioContext.Provider>
  );
};

export function useAudio(): AudioContextValue {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
}
