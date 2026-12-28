import React, { useEffect, useRef, useState } from "react";
import {
  Box,
  IconButton,
  Slider,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import {
  Maximize,
  Minimize,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";

export interface LuxuryVideoPlayerProps {
  src: string;
  poster?: string;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

/**
 * Custom wedding-themed video player with gold medallion play overlay,
 * frosted dark-emerald control bar, seek slider, mute toggle, and fullscreen.
 */
export const LuxuryVideoPlayer: React.FC<LuxuryVideoPlayerProps> = ({
  src,
  poster,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);

  useEffect(() => {
    setHasError(false);
    setIsBuffering(false);
  }, [src]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  const togglePlay = async () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      setHasError(false);
      setIsBuffering(true);
      try {
        await vid.play();
      } catch {
        // Fallback for strict mobile autoplay/unmuted policies: retry muted
        try {
          vid.muted = true;
          setIsMuted(true);
          await vid.play();
        } catch {
          setIsBuffering(false);
          setHasError(true);
        }
      }
    } else {
      vid.pause();
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  const handleSeek = (_: Event, value: number | number[]) => {
    const vid = videoRef.current;
    if (!vid || typeof value !== "number") return;
    vid.currentTime = value;
    setCurrentTime(value);
  };

  const handleFullscreen = () => {
    const el = containerRef.current;
    const vid = videoRef.current;
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else if (el && el.requestFullscreen) {
      void el.requestFullscreen();
    } else if (
      vid &&
      (vid as HTMLVideoElement & { webkitEnterFullscreen?: () => void })
        .webkitEnterFullscreen
    ) {
      (
        vid as HTMLVideoElement & { webkitEnterFullscreen?: () => void }
      ).webkitEnterFullscreen?.();
    }
  };

  return (
    <Box
      ref={containerRef}
      sx={{
        position: "relative",
        width: "100%",
        maxWidth: { xs: 340, sm: 380 },
        p: 1,
        borderRadius: "16px",
        background: "linear-gradient(180deg, #FFFDF9 0%, #F3EBD9 100%)",
        border: "1px solid rgba(170, 122, 50, 0.55)",
        boxShadow:
          "0 20px 48px rgba(41, 37, 31, 0.16), inset 0 0 0 4px rgba(255, 253, 249, 0.7), inset 0 0 0 5px rgba(170, 122, 50, 0.25)",
      }}
    >
      <Box
        sx={{
          position: "relative",
          borderRadius: "11px",
          overflow: "hidden",
          bgcolor: "#162019",
          border: "1px solid rgba(170, 122, 50, 0.4)",
          cursor: "pointer",
        }}
        onClick={() => void togglePlay()}
      >
        <Box
          key={src}
          ref={videoRef}
          component="video"
          playsInline
          webkit-playsinline="true"
          preload="metadata"
          poster={poster}
          onPlay={() => {
            setHasError(false);
            setIsBuffering(false);
            setIsPlaying(true);
          }}
          onPlaying={() => setIsBuffering(false)}
          onWaiting={() => setIsBuffering(true)}
          onCanPlay={() => setIsBuffering(false)}
          onPause={() => {
            setIsBuffering(false);
            setIsPlaying(false);
          }}
          onEnded={() => {
            setIsBuffering(false);
            setIsPlaying(false);
          }}
          onError={() => {
            setIsBuffering(false);
            setHasError(true);
          }}
          onTimeUpdate={(e: React.SyntheticEvent<HTMLVideoElement>) =>
            setCurrentTime(e.currentTarget.currentTime)
          }
          onLoadedMetadata={(e: React.SyntheticEvent<HTMLVideoElement>) =>
            setDuration(e.currentTarget.duration || 0)
          }
          sx={{
            width: "100%",
            height: "auto",
            display: "block",
            objectFit: "cover",
            bgcolor: "#162019",
          }}
        >
          <source src={src} type="video/mp4" />
        </Box>

        {/* Center Champagne-Gold Medallion Play Overlay (shown when paused) */}
        {!isPlaying ? (
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 1.25,
              background:
                "radial-gradient(circle at 50% 50%, rgba(20, 29, 23, 0.25) 0%, rgba(20, 29, 23, 0.58) 100%)",
              transition: "opacity 250ms ease",
            }}
          >
            <Box
              sx={{
                width: 72,
                height: 72,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                bgcolor: "rgba(248, 245, 239, 0.92)",
                color: "#8E6222",
                border: "2px solid #AA7A32",
                boxShadow:
                  "0 0 0 6px rgba(232, 217, 188, 0.35), 0 12px 30px rgba(0, 0, 0, 0.35)",
                transition: "transform 220ms ease",
                "&:hover": { transform: "scale(1.06)" },
              }}
            >
              <Play size={28} fill="#8E6222" style={{ marginLeft: 3 }} />
            </Box>
            <Typography
              sx={{
                fontFamily: '"Cormorant Garamond", Georgia, serif',
                fontStyle: "italic",
                fontSize: "1.05rem",
                color: "#FFF8ED",
                letterSpacing: "0.04em",
                textShadow: "0 2px 10px rgba(0, 0, 0, 0.65)",
              }}
            >
              {hasError
                ? "Unable to play video on this browser"
                : isBuffering
                  ? "Loading invitation film…"
                  : "Tap to play invitation film"}
            </Typography>
          </Box>
        ) : null}

        {/* Frosted Dark-Emerald & Antique-Gold Control Bar */}
        <Box
          onClick={(e) => e.stopPropagation()}
          sx={{
            position: "absolute",
            left: 8,
            right: 8,
            bottom: 8,
            boxSizing: "border-box",
            px: 0.9,
            py: 0.65,
            borderRadius: "999px",
            background:
              "linear-gradient(135deg, rgba(24, 33, 27, 0.92) 0%, rgba(16, 22, 18, 0.95) 100%)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            border: "1px solid rgba(210, 166, 90, 0.55)",
            boxShadow:
              "0 8px 24px rgba(10, 14, 11, 0.5), inset 0 1px 0 rgba(255, 248, 232, 0.14)",
            display: "flex",
            alignItems: "center",
            gap: 0.75,
            overflow: "hidden",
          }}
        >
          <Tooltip title={isPlaying ? "Pause" : "Play"} arrow>
            <IconButton
              size="small"
              aria-label={isPlaying ? "Pause video" : "Play video"}
              onClick={togglePlay}
              sx={{
                width: 30,
                height: 30,
                flexShrink: 0,
                background: "linear-gradient(135deg, #F5E3BC 0%, #D2A65A 100%)",
                color: "#162019",
                boxShadow: "0 2px 8px rgba(210, 166, 90, 0.4)",
                transition: "transform 160ms ease, filter 160ms ease",
                "&:hover": {
                  background:
                    "linear-gradient(135deg, #FFF0CE 0%, #DEB368 100%)",
                  transform: "scale(1.06)",
                },
              }}
            >
              {isPlaying ? (
                <Pause size={14} strokeWidth={2.5} />
              ) : (
                <Play
                  size={14}
                  fill="#162019"
                  strokeWidth={2.2}
                  style={{ marginLeft: 1.5 }}
                />
              )}
            </IconButton>
          </Tooltip>

          <Typography
            variant="caption"
            sx={{
              color: "#F5E3BC",
              fontSize: "0.68rem",
              fontWeight: 600,
              fontVariantNumeric: "tabular-nums",
              minWidth: 28,
              flexShrink: 0,
              letterSpacing: "0.02em",
            }}
          >
            {formatTime(currentTime)}
          </Typography>

          <Slider
            size="small"
            aria-label="Video progress"
            min={0}
            max={duration || 100}
            value={Math.min(currentTime, duration || 100)}
            onChange={handleSeek}
            sx={{
              flex: "1 1 0%",
              minWidth: 0,
              width: "auto",
              color: "#D2A65A",
              height: 4,
              py: 1,
              "& .MuiSlider-track": {
                border: "none",
                background: "linear-gradient(90deg, #AA7A32 0%, #F5E3BC 100%)",
              },
              "& .MuiSlider-thumb": {
                width: 12,
                height: 12,
                bgcolor: "#FFF8ED",
                border: "2px solid #AA7A32",
                boxShadow: "0 0 0 3px rgba(210, 166, 90, 0.25)",
                "&:hover, &.Mui-focusVisible": {
                  boxShadow: "0 0 0 5px rgba(210, 166, 90, 0.38)",
                },
              },
              "& .MuiSlider-rail": {
                bgcolor: "rgba(245, 227, 188, 0.22)",
                opacity: 1,
              },
            }}
          />

          <Typography
            variant="caption"
            sx={{
              color: "rgba(245, 227, 188, 0.78)",
              fontSize: "0.68rem",
              fontWeight: 500,
              fontVariantNumeric: "tabular-nums",
              minWidth: 28,
              textAlign: "right",
              flexShrink: 0,
              letterSpacing: "0.02em",
            }}
          >
            {formatTime(duration)}
          </Typography>

          <Stack
            direction="row"
            spacing={0.5}
            sx={{ alignItems: "center", flexShrink: 0 }}
          >
            <Tooltip title={isMuted ? "Unmute" : "Mute"} arrow>
              <IconButton
                size="small"
                aria-label={isMuted ? "Unmute video" : "Mute video"}
                onClick={toggleMute}
                sx={{
                  width: 28,
                  height: 28,
                  bgcolor: "rgba(245, 227, 188, 0.1)",
                  border: "1px solid rgba(210, 166, 90, 0.38)",
                  color: "#F5E3BC",
                  transition:
                    "background-color 160ms ease, border-color 160ms ease",
                  "&:hover": {
                    bgcolor: "rgba(210, 166, 90, 0.24)",
                    borderColor: "rgba(245, 227, 188, 0.65)",
                  },
                }}
              >
                {isMuted ? (
                  <VolumeX size={13} strokeWidth={2.2} />
                ) : (
                  <Volume2 size={13} strokeWidth={2.2} />
                )}
              </IconButton>
            </Tooltip>
            <Tooltip
              title={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
              arrow
            >
              <IconButton
                size="small"
                aria-label={
                  isFullscreen ? "Exit fullscreen" : "Fullscreen video"
                }
                onClick={handleFullscreen}
                sx={{
                  width: 28,
                  height: 28,
                  bgcolor: "rgba(245, 227, 188, 0.1)",
                  border: "1px solid rgba(210, 166, 90, 0.38)",
                  color: "#F5E3BC",
                  transition:
                    "background-color 160ms ease, border-color 160ms ease",
                  "&:hover": {
                    bgcolor: "rgba(210, 166, 90, 0.24)",
                    borderColor: "rgba(245, 227, 188, 0.65)",
                  },
                }}
              >
                {isFullscreen ? (
                  <Minimize size={13} strokeWidth={2.2} />
                ) : (
                  <Maximize size={13} strokeWidth={2.2} />
                )}
              </IconButton>
            </Tooltip>
          </Stack>
        </Box>
      </Box>
    </Box>
  );
};
