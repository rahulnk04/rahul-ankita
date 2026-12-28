import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Box,
  Button,
  CircularProgress,
  Stack,
  Typography,
} from "@mui/material";
import {
  AlertCircle,
  ExternalLink,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useAudio } from "../../experience/audio/AudioProvider";
import { formatCoupleImageAlt } from "../../content";

export interface DirectMediaVideoProps {
  videoUrl?: string;
  posterUrl?: string;
  originalUrl: string;
  title?: string;
  maxWidth?: number | string;
  variant?: "card" | "fullscreen";
  /** When true, attempts sound-on video.play() once without restarting on rerenders. */
  shouldAutoplay?: boolean;
}

type VideoStatus = "idle" | "loading" | "ready" | "error" | "unavailable";

/**
 * Experimental direct HTML5 <video> playback component for supplied CDN MP4 URLs.
 * Supports full-bleed 100vw x 100dvh wedding-film presentation, preload="auto",
 * best-effort sound-on autoplay, explicit "Play Invitation Film" fallback if blocked,
 * and graceful poster fallback on expired/unavailable URLs.
 */
export const DirectMediaVideo: React.FC<DirectMediaVideoProps> = ({
  videoUrl,
  posterUrl,
  originalUrl,
  title = "Instagram Reel",
  maxWidth = 340,
  variant = "fullscreen",
  shouldAutoplay = false,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const hasTriggeredAutoplayRef = useRef(false);
  const { pauseForVideo, resumeAfterVideo } = useAudio();
  const resumeAfterVideoRef = useRef(resumeAfterVideo);

  useEffect(() => {
    resumeAfterVideoRef.current = resumeAfterVideo;
  }, [resumeAfterVideo]);

  const [status, setStatus] = useState<VideoStatus>(() =>
    videoUrl ? "idle" : "unavailable",
  );
  const [isBuffering, setIsBuffering] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const handleLoadStart = useCallback(() => {
    setStatus((prev) => (prev === "ready" ? prev : "loading"));
    setIsBuffering(true);
  }, []);

  const handleWaiting = useCallback(() => {
    setIsBuffering(true);
  }, []);

  const handleCanPlay = useCallback(() => {
    setStatus("ready");
    setIsBuffering(false);
  }, []);

  const handlePlaying = useCallback(() => {
    setStatus("ready");
    setIsBuffering(false);
    setAutoplayBlocked(false);
    if (videoRef.current && !videoRef.current.muted) {
      pauseForVideo();
    }
  }, [pauseForVideo]);

  const handleVideoPauseOrEnded = useCallback(() => {
    resumeAfterVideo();
  }, [resumeAfterVideo]);

  const handleError = useCallback(() => {
    setStatus("error");
    setIsBuffering(false);
  }, []);

  // Keep video unmuted by default (sound-on preference).
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.defaultMuted = false;
    video.muted = false;
  }, []);

  // Attempt sound-on autoplay once when Stage D becomes active; pause if deactivated.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || status === "error" || status === "unavailable") {
      return;
    }

    if (shouldAutoplay && !hasTriggeredAutoplayRef.current) {
      hasTriggeredAutoplayRef.current = true;
      video.muted = false;
      setIsMuted(false);
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setAutoplayBlocked(false);
          })
          .catch(() => {
            setAutoplayBlocked(true);
          });
      }
    } else if (!shouldAutoplay && !video.paused) {
      video.pause();
    }
  }, [shouldAutoplay, status]);

  // Clean up media playback and buffers ONLY on actual unmount.
  useEffect(() => {
    const video = videoRef.current;
    return () => {
      if (video) {
        video.pause();
        video.removeAttribute("src");
        video.load();
      }
      resumeAfterVideoRef.current();
    };
  }, []);

  const handleManualPlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    setIsMuted(false);
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setAutoplayBlocked(false);
        })
        .catch(() => {
          setAutoplayBlocked(true);
        });
    }
  }, []);

  const handleToggleMute = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && !video.paused) {
      pauseForVideo();
    } else if (nextMuted) {
      resumeAfterVideo();
    }
  }, [pauseForVideo, resumeAfterVideo]);

  const showFallback = status === "error" || status === "unavailable";

  if (variant === "fullscreen") {
    return (
      <Box
        sx={{
          position: "relative",
          width: "100%",
          height: "100%",
          overflow: "hidden",
          bgcolor: "#191612",
        }}
      >
        {showFallback ? (
          <Box
            sx={{
              position: "relative",
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {posterUrl ? (
              <Box
                component="img"
                src={posterUrl}
                alt={formatCoupleImageAlt(title)}
                sx={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: { xs: "50% 35%", md: "50% 42%" },
                  filter: "brightness(0.65)",
                }}
              />
            ) : null}
            <Stack
              spacing={1.5}
              sx={{
                position: "relative",
                zIndex: 2,
                alignItems: "center",
                textAlign: "center",
                px: 3,
                maxWidth: 420,
                color: "background.default",
              }}
            >
              <AlertCircle size={24} />
              <Typography variant="overline" sx={{ color: "champagne.main" }}>
                Invitation Film Unavailable
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: "rgba(248, 245, 239, 0.86)" }}
              >
                The temporary media source could not be loaded in this browser.
              </Typography>
              <Button
                component="a"
                href={originalUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="outlined"
                size="small"
                endIcon={<ExternalLink size={14} />}
                sx={{
                  color: "champagne.main",
                  borderColor: "rgba(232, 217, 188, 0.55)",
                  "&:hover": {
                    borderColor: "champagne.main",
                    bgcolor: "rgba(232, 217, 188, 0.12)",
                  },
                }}
              >
                Watch on Instagram
              </Button>
            </Stack>
          </Box>
        ) : (
          <>
            <Box
              component="video"
              ref={videoRef}
              loop
              playsInline
              preload="auto"
              poster={posterUrl}
              aria-label={title}
              onLoadStart={handleLoadStart}
              onWaiting={handleWaiting}
              onCanPlay={handleCanPlay}
              onPlaying={handlePlaying}
              onPause={handleVideoPauseOrEnded}
              onEnded={handleVideoPauseOrEnded}
              onError={handleError}
              sx={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: { xs: "50% 35%", md: "50% 42%" },
                display: "block",
              }}
            >
              <source src={videoUrl} type="video/mp4" onError={handleError} />
            </Box>

            {/* Subtle top & lower-third gradient scrim for crisp editorial legibility */}
            <Box
              aria-hidden="true"
              sx={{
                position: "absolute",
                inset: 0,
                pointerEvents: "none",
                background:
                  "linear-gradient(180deg, rgba(25,22,18,0.42) 0%, rgba(25,22,18,0.06) 28%, rgba(25,22,18,0.08) 58%, rgba(25,22,18,0.74) 100%)",
              }}
            />

            {isBuffering ? (
              <Stack
                spacing={1}
                sx={{
                  position: "absolute",
                  inset: 0,
                  zIndex: 2,
                  alignItems: "center",
                  justifyContent: "center",
                  pointerEvents: "none",
                }}
              >
                <CircularProgress size={28} sx={{ color: "champagne.main" }} />
              </Stack>
            ) : null}

            {autoplayBlocked && !isBuffering ? (
              <Stack
                spacing={1.5}
                sx={{
                  position: "absolute",
                  inset: 0,
                  zIndex: 4,
                  alignItems: "center",
                  justifyContent: "center",
                  bgcolor: "rgba(25, 22, 18, 0.32)",
                }}
              >
                <Button
                  variant="contained"
                  color="primary"
                  size="large"
                  onClick={handleManualPlay}
                  startIcon={<Play size={18} />}
                  sx={{
                    px: 3.5,
                    py: 1.4,
                    bgcolor: "rgba(170, 122, 50, 0.94)",
                    color: "common.white",
                    border: "1px solid rgba(232, 217, 188, 0.5)",
                    boxShadow: "0 12px 32px rgba(0, 0, 0, 0.35)",
                    "&:hover": {
                      bgcolor: "primary.dark",
                    },
                  }}
                >
                  Play Invitation Film
                </Button>
              </Stack>
            ) : null}

            {/* Discreet Film Sound Toggle */}
            {!autoplayBlocked ? (
              <Button
                variant="text"
                size="small"
                onClick={handleToggleMute}
                aria-label={
                  isMuted ? "Unmute invitation film" : "Mute invitation film"
                }
                startIcon={
                  isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />
                }
                sx={{
                  position: "absolute",
                  bottom: {
                    xs: "calc(16px + env(safe-area-inset-bottom))",
                    md: 28,
                  },
                  right: { xs: 16, md: 32 },
                  zIndex: 5,
                  color: "rgba(248, 245, 239, 0.88)",
                  minWidth: "auto",
                  px: 1.25,
                  py: 0.6,
                  fontSize: "0.72rem",
                  "&:hover": {
                    bgcolor: "rgba(248, 245, 239, 0.12)",
                  },
                }}
              >
                {isMuted ? "Sound Off" : "Sound On"}
              </Button>
            ) : null}
          </>
        )}
      </Box>
    );
  }

  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        maxWidth,
        mx: "auto",
        bgcolor: "background.paper",
        border: "1px solid",
        borderColor: "divider",
        p: 1,
        boxShadow: "0 18px 46px rgba(41, 37, 31, 0.10)",
      }}
    >
      <Box
        sx={{
          position: "relative",
          width: "100%",
          aspectRatio: "9 / 16",
          maxHeight: { xs: "50vh", md: "56vh" },
          bgcolor: "#191612",
          overflow: "hidden",
        }}
      >
        <video
          ref={videoRef}
          controls
          loop
          playsInline
          preload="auto"
          poster={posterUrl}
          aria-label={title}
          onLoadStart={handleLoadStart}
          onWaiting={handleWaiting}
          onCanPlay={handleCanPlay}
          onPlaying={handlePlaying}
          onPause={handleVideoPauseOrEnded}
          onEnded={handleVideoPauseOrEnded}
          onError={handleError}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        >
          <source src={videoUrl} type="video/mp4" onError={handleError} />
        </video>
      </Box>
    </Box>
  );
};
