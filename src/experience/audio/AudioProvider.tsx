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
  getIframe?: () => HTMLIFrameElement;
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
            onAutoplayBlocked?: (event: YTPlayerEvent) => void;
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
 * Cross-browser audio lifecycle manager supporting direct MP3/AAC URLs (preferred,
 * reliable on iPhone Safari) and official YouTube IFrame Player API as fallback.
 * - Pre-initializes media on mount so user-gesture playback runs synchronously.
 * - Enforces 63s–113s segment loop at 30% default volume.
 * - Coordinates with wedding film audio so both never play simultaneously.
 */
export const AudioProvider: React.FC<AudioProviderProps> = ({ children }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ytContainerRef = useRef<HTMLDivElement | null>(null);
  const ytPlayerRef = useRef<YTPlayer | null>(null);
  const ytReadyRef = useRef(false);
  const pendingYTPlayRef = useRef(false);
  const isAttemptingPlayRef = useRef(false);
  const fadeIntervalRef = useRef<number | null>(null);
  const wasPlayingBeforeVideoRef = useRef(false);
  const videoActiveRef = useRef(false);
  const hasStartedFromOffsetRef = useRef(false);
  const manuallyPausedRef = useRef(false);
  const isPlayingRef = useRef(false);
  const isMutedRef = useRef(false);
  const volumeRef = useRef(DEFAULT_VOLUME);
  const currentTrackRef = useRef<AudioTrack | null>(AUDIO_TRACKS[0] ?? null);
  const activationCleanupRef = useRef<(() => void) | null>(null);
  const hasAttemptedReadyAutoplayRef = useRef(false);

  const [currentTrack, setCurrentTrack] = useState<AudioTrack | null>(
    AUDIO_TRACKS[0] ?? null
  );
  const [isPlayerReady, setIsPlayerReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMutedState] = useState(false);
  const [volume, setVolumeState] = useState(DEFAULT_VOLUME);
  const [hasUserInteracted, setHasUserInteracted] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
    if (isPlaying && activationCleanupRef.current) {
      activationCleanupRef.current();
      activationCleanupRef.current = null;
    }
  }, [isPlaying]);

  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  useEffect(() => {
    volumeRef.current = volume;
  }, [volume]);

  useEffect(() => {
    currentTrackRef.current = currentTrack;
  }, [currentTrack]);

  // Single 50-second segment loop (63s -> 113s -> 63s) for YouTube IFrame Player
  useEffect(() => {
    if (!isPlaying || currentTrack?.src || !currentTrack?.youtubeVideoId || !currentTrack.endAtSeconds) {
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
      const steps = 10;
      const startPercent = targetPercent === 0 ? Math.round(volumeRef.current * 100) : 0;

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
      }, 45);
    },
    [clearFadeTimer]
  );

  const fadeHtmlAudio = useCallback(
    (audio: HTMLAudioElement, targetVol: number, onComplete?: () => void) => {
      clearFadeTimer();
      const startVol = audio.volume;
      const steps = 10;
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
      }, 45);
    },
    [clearFadeTimer]
  );

  const getOrCreateAudio = useCallback((): HTMLAudioElement | null => {
    if (typeof window === 'undefined' || typeof Audio === 'undefined') {
      return null;
    }

    if (!audioRef.current) {
      const audio = new Audio();
      audio.loop = false;
      audio.preload = 'auto';
      audio.volume = volumeRef.current;
      audio.muted = isMutedRef.current;
      audio.setAttribute('playsinline', '');
      audio.setAttribute('webkit-playsinline', '');

      const handlePlay = () => {
        isAttemptingPlayRef.current = false;
        setIsPlaying(true);
      };
      const handlePause = () => {
        isAttemptingPlayRef.current = false;
        setIsPlaying(false);
      };
      const handleTimeUpdate = () => {
        const endAt = currentTrackRef.current?.endAtSeconds;
        if (endAt !== undefined && audio.currentTime >= endAt) {
          audio.currentTime =
            currentTrackRef.current?.loopFromSeconds ??
            currentTrackRef.current?.startAtSeconds ??
            63;
        }
      };
      const handleEnded = () => {
        const rawLoop =
          currentTrackRef.current?.loopFromSeconds ??
          currentTrackRef.current?.startAtSeconds ??
          63;
        const safeLoop =
          Number.isFinite(audio.duration) && audio.duration > 1
            ? Math.min(rawLoop, Math.max(0, audio.duration - 1))
            : 0;
        audio.currentTime = safeLoop;
        void audio.play().catch(() => setIsPlaying(false));
      };
      const handleError = () => {
        isAttemptingPlayRef.current = false;
        setIsPlaying(false);
        setHasError(true);
      };
      const handleCanPlay = () => {
        setIsPlayerReady(true);
      };

      audio.addEventListener('play', handlePlay);
      audio.addEventListener('pause', handlePause);
      audio.addEventListener('timeupdate', handleTimeUpdate);
      audio.addEventListener('ended', handleEnded);
      audio.addEventListener('error', handleError);
      audio.addEventListener('canplay', handleCanPlay);

      (audio as HTMLAudioElement & { _cleanupListeners?: () => void })._cleanupListeners = () => {
        audio.removeEventListener('play', handlePlay);
        audio.removeEventListener('pause', handlePause);
        audio.removeEventListener('timeupdate', handleTimeUpdate);
        audio.removeEventListener('ended', handleEnded);
        audio.removeEventListener('error', handleError);
        audio.removeEventListener('canplay', handleCanPlay);
      };

      audioRef.current = audio;
    }

    return audioRef.current;
  }, []);

  // Pre-initialize direct HTMLAudioElement or YouTube IFrame Player on mount
  // so user-gesture handlers can invoke playback synchronously without async delay.
  useEffect(() => {
    if (typeof window === 'undefined' || !currentTrack) {
      return undefined;
    }

    if (currentTrack.src) {
      const audio = getOrCreateAudio();
      if (audio) {
        const targetHref = resolveTrackUrl(currentTrack.src);
        if (audio.src !== targetHref) {
          audio.src = targetHref;
          audio.load();
        }
      }
      return undefined;
    }

    if (!currentTrack.youtubeVideoId || ytPlayerRef.current || !ytContainerRef.current) {
      return undefined;
    }

    let cancelled = false;
    const videoId = currentTrack.youtubeVideoId;
    const startAt = currentTrack.startAtSeconds ?? 63;

    void loadYouTubeIframeApi()
      .then(() => {
        if (cancelled || !window.YT?.Player || !ytContainerRef.current || ytPlayerRef.current) {
          return;
        }
        ytPlayerRef.current = new window.YT.Player(ytContainerRef.current, {
          height: 1,
          width: 1,
          videoId,
  playerVars: {
            autoplay: 0,
            controls: 0,
            disablekb: 1,
            enablejsapi: 1,
            fs: 0,
            modestbranding: 1,
            playsinline: 1,
            rel: 0,
            start: startAt,
            origin: window.location.origin,
          },
          events: {
            onReady: (e) => {
              console.info('[AudioDebug] YouTube player ready', {
                origin: window.location.origin,
                pendingPlay: pendingYTPlayRef.current,
              });
              ytReadyRef.current = true;
              setIsPlayerReady(true);
              const iframe = e.target.getIframe?.();
              if (iframe) {
                iframe.setAttribute('allow', 'autoplay; encrypted-media');
              }
              e.target.setVolume(Math.round(volumeRef.current * 100));
              if (isMutedRef.current) {
                e.target.mute();
              } else {
                e.target.unMute();
              }
              if (pendingYTPlayRef.current && !videoActiveRef.current && !manuallyPausedRef.current) {
                pendingYTPlayRef.current = false;
                if (!hasStartedFromOffsetRef.current) {
                  hasStartedFromOffsetRef.current = true;
                  e.target.seekTo(startAt, true);
                }
                console.info('[AudioDebug] Autoplay attempted (onReady pending)');
                e.target.playVideo();
              }
            },
            onStateChange: (e) => {
              const state = e.data;
              console.info('[AudioDebug] YouTube onStateChange', { state });
              if (state === 1) {
                isAttemptingPlayRef.current = false;
                setIsPlaying(true);
              } else if (state === 2) {
                isAttemptingPlayRef.current = false;
                setIsPlaying(false);
              } else if (state === 0) {
                const loopAt =
                  currentTrackRef.current?.loopFromSeconds ??
                  currentTrackRef.current?.startAtSeconds ??
                  63;
                e.target.seekTo(loopAt, true);
                e.target.playVideo();
              }
            },
            onAutoplayBlocked: (e) => {
              console.warn('[AudioDebug] YouTube onAutoplayBlocked', e);
              isAttemptingPlayRef.current = false;
              pendingYTPlayRef.current = false;
              setIsPlaying(false);
            },
            onError: (e?: unknown) => {
              console.error('[AudioDebug] YouTube onError', e);
              isAttemptingPlayRef.current = false;
              setIsPlaying(false);
              setHasError(true);
            },
          },
        });
        const createdIframe = ytContainerRef.current?.querySelector('iframe');
        if (createdIframe) {
          createdIframe.setAttribute('allow', 'autoplay; encrypted-media');
        }
        console.info('[AudioDebug] YouTube player initialized', {
          videoId,
          origin: window.location.origin,
          hasIframeAllow: Boolean(createdIframe?.getAttribute('allow')),
        });
      })
      .catch(() => {
        if (!cancelled) {
          setHasError(true);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [currentTrack, getOrCreateAudio]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
    if (ytPlayerRef.current && ytReadyRef.current) {
      if (isMuted) ytPlayerRef.current.mute();
      else ytPlayerRef.current.unMute();
    }
  }, [isMuted]);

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

  // Starts playback synchronously inside the caller's stack frame so iPhone Safari
  // and strict autoplay browsers retain the active user-gesture token.
  const startPlaybackSync = useCallback(
    async (fromOffsetIfFresh: boolean) => {
      const track = currentTrackRef.current;
      if (!track || hasError || videoActiveRef.current || isAttemptingPlayRef.current) {
        return;
      }

      if (track.src) {
        const audio = getOrCreateAudio();
        if (!audio) return;

        const targetHref = resolveTrackUrl(track.src);
        if (audio.src !== targetHref) {
          setHasError(false);
          audio.src = targetHref;
          hasStartedFromOffsetRef.current = false;
        }

        const startAt = track.startAtSeconds ?? 63;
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
          isAttemptingPlayRef.current = true;
          audio.muted = isMutedRef.current;
          audio.volume = volumeRef.current;
          await audio.play();
          isAttemptingPlayRef.current = false;
        } catch {
          isAttemptingPlayRef.current = false;
          setIsPlaying(false);
        }
        return;
      }

      if (track.youtubeVideoId) {
        const player = ytPlayerRef.current;
        if (!player || !ytReadyRef.current) {
          pendingYTPlayRef.current = true;
          return;
        }

        isAttemptingPlayRef.current = true;
        const startAt = track.startAtSeconds ?? 63;
        if (fromOffsetIfFresh && !hasStartedFromOffsetRef.current) {
          hasStartedFromOffsetRef.current = true;
          player.seekTo(startAt, true);
        }
        if (isMutedRef.current) {
          player.mute();
        } else {
          player.unMute();
        }
        player.setVolume(Math.round(volumeRef.current * 100));
        console.info('[AudioDebug] Autoplay/play attempted (YouTube playVideo)');
        player.playVideo();
        isAttemptingPlayRef.current = false;
      }
    },
    [getOrCreateAudio, hasError]
  );

  const startCelebrationMusic = useCallback(async () => {
    setHasUserInteracted(true);
    if (isPlayingRef.current || manuallyPausedRef.current || videoActiveRef.current) {
      return;
    }
    await startPlaybackSync(true);
  }, [startPlaybackSync]);

  const pause = useCallback(() => {
    pendingYTPlayRef.current = false;
    isAttemptingPlayRef.current = false;

    if (!currentTrackRef.current?.src && currentTrackRef.current?.youtubeVideoId) {
      if (ytPlayerRef.current && ytReadyRef.current) {
        fadeYTVolume(0, () => {
          ytPlayerRef.current?.pauseVideo();
          setIsPlaying(false);
        });
      } else {
        setIsPlaying(false);
      }
      return;
    }

    const audio = audioRef.current;
    if (!audio) {
      setIsPlaying(false);
      return;
    }
    fadeHtmlAudio(audio, 0, () => {
      audio.pause();
      audio.volume = volumeRef.current;
      setIsPlaying(false);
    });
  }, [fadeHtmlAudio, fadeYTVolume]);

  const pauseForVideo = useCallback(() => {
    videoActiveRef.current = true;
    pendingYTPlayRef.current = false;
    if (!isPlayingRef.current && !isAttemptingPlayRef.current) {
      return;
    }
    wasPlayingBeforeVideoRef.current = true;
    pause();
  }, [pause]);

  const resumeAfterVideo = useCallback(() => {
    videoActiveRef.current = false;
    if (!wasPlayingBeforeVideoRef.current || manuallyPausedRef.current) {
      return;
    }
    wasPlayingBeforeVideoRef.current = false;
    void startPlaybackSync(false);
  }, [startPlaybackSync]);

  const togglePlay = useCallback(async () => {
    setHasUserInteracted(true);
    if (isPlayingRef.current) {
      manuallyPausedRef.current = true;
      activationCleanupRef.current?.();
      activationCleanupRef.current = null;
      pause();
      return;
    }
    manuallyPausedRef.current = false;
    await startPlaybackSync(true);
  }, [pause, startPlaybackSync]);

  // Attempt autoplay once when the audio provider/player becomes ready.
  // If blocked by browser policy, existing gesture triggers remain active.
  useEffect(() => {
    if (
      !isPlayerReady ||
      hasAttemptedReadyAutoplayRef.current ||
      isPlayingRef.current ||
      manuallyPausedRef.current ||
      videoActiveRef.current ||
      isMutedRef.current
    ) {
      return;
    }
    hasAttemptedReadyAutoplayRef.current = true;
    void startPlaybackSync(true);
  }, [isPlayerReady, startPlaybackSync]);

  // Attempt autoplay on initial page load, then fall back to earliest valid user gesture
  // and remove listeners ONLY after playback is actually confirmed.
  useEffect(() => {
    if (typeof window === 'undefined' || !currentTrack) {
      return undefined;
    }

    void startPlaybackSync(true);

    const events: Array<keyof WindowEventMap> = [
      'click',
      'touchend',
      'pointerup',
      'keydown',
      'scroll',
      'mousemove',
      'wheel',
    ];

    let loggedFirstGesture = false;
    const handleGesture = (event: Event) => {
      if (!loggedFirstGesture) {
        loggedFirstGesture = true;
        console.info('[AudioDebug] First user interaction', {
          type: event.type,
          ytReady: ytReadyRef.current,
          isPlaying: isPlayingRef.current,
        });
      }
      setHasUserInteracted(true);
      if (isPlayingRef.current) {
        activationCleanupRef.current?.();
        activationCleanupRef.current = null;
        return;
      }
      if (manuallyPausedRef.current || videoActiveRef.current) {
        return;
      }
      void startPlaybackSync(true);
    };

    const cleanup = () => {
      events.forEach((evt) =>
        window.removeEventListener(evt, handleGesture, { capture: true })
      );
    };

    activationCleanupRef.current = cleanup;
    events.forEach((evt) =>
      window.addEventListener(evt, handleGesture, { capture: true, passive: true })
    );

    return () => {
      cleanup();
      if (activationCleanupRef.current === cleanup) {
        activationCleanupRef.current = null;
      }
    };
  }, [currentTrack, startPlaybackSync]);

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
    setIsPlayerReady(false);
    hasAttemptedReadyAutoplayRef.current = false;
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

  const isAvailable = Boolean((currentTrack?.src || currentTrack?.youtubeVideoId) && !hasError);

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
