import React, { useRef, useState } from 'react';
import { Box, IconButton, Slider, Stack, Typography } from '@mui/material';
import { Maximize2, Pause, Play, Volume2, VolumeX } from 'lucide-react';

export interface LuxuryVideoPlayerProps {
  src: string;
  poster?: string;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

/**
 * Custom wedding-themed video player with gold medallion play overlay,
 * frosted dark-emerald control bar, seek slider, mute toggle, and fullscreen.
 */
export const LuxuryVideoPlayer: React.FC<LuxuryVideoPlayerProps> = ({ src, poster }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      void vid.play();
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
    if (!vid || typeof value !== 'number') return;
    vid.currentTime = value;
    setCurrentTime(value);
  };

  const handleFullscreen = () => {
    const el = containerRef.current;
    const vid = videoRef.current;
    if (el && el.requestFullscreen) {
      void el.requestFullscreen();
    } else if (vid && (vid as HTMLVideoElement & { webkitEnterFullscreen?: () => void }).webkitEnterFullscreen) {
      (vid as HTMLVideoElement & { webkitEnterFullscreen?: () => void }).webkitEnterFullscreen?.();
    }
  };

  return (
    <Box
      ref={containerRef}
      sx={{
        position: 'relative',
        width: '100%',
        maxWidth: { xs: 340, sm: 380 },
        p: 1,
        borderRadius: '16px',
        background: 'linear-gradient(180deg, #FFFDF9 0%, #F3EBD9 100%)',
        border: '1px solid rgba(170, 122, 50, 0.55)',
        boxShadow:
          '0 20px 48px rgba(41, 37, 31, 0.16), inset 0 0 0 4px rgba(255, 253, 249, 0.7), inset 0 0 0 5px rgba(170, 122, 50, 0.25)',
      }}
    >
      <Box
        sx={{
          position: 'relative',
          borderRadius: '11px',
          overflow: 'hidden',
          bgcolor: '#162019',
          border: '1px solid rgba(170, 122, 50, 0.4)',
          cursor: 'pointer',
        }}
        onClick={togglePlay}
      >
        <Box
          ref={videoRef}
          component="video"
          playsInline
          preload="metadata"
          poster={poster}
          src={src}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
          onTimeUpdate={(e: React.SyntheticEvent<HTMLVideoElement>) =>
            setCurrentTime(e.currentTarget.currentTime)
          }
          onLoadedMetadata={(e: React.SyntheticEvent<HTMLVideoElement>) =>
            setDuration(e.currentTarget.duration || 0)
          }
          sx={{
            width: '100%',
            height: 'auto',
            display: 'block',
            objectFit: 'cover',
            bgcolor: '#162019',
          }}
        />

        {/* Center Champagne-Gold Medallion Play Overlay (shown when paused) */}
        {!isPlaying ? (
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 1.25,
              background:
                'radial-gradient(circle at 50% 50%, rgba(20, 29, 23, 0.25) 0%, rgba(20, 29, 23, 0.58) 100%)',
              transition: 'opacity 250ms ease',
            }}
          >
            <Box
              sx={{
                width: 72,
                height: 72,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: 'rgba(248, 245, 239, 0.92)',
                color: '#8E6222',
                border: '2px solid #AA7A32',
                boxShadow:
                  '0 0 0 6px rgba(232, 217, 188, 0.35), 0 12px 30px rgba(0, 0, 0, 0.35)',
                transition: 'transform 220ms ease',
                '&:hover': { transform: 'scale(1.06)' },
              }}
            >
              <Play size={28} fill="#8E6222" style={{ marginLeft: 3 }} />
            </Box>
            <Typography
              sx={{
                fontFamily: '"Cormorant Garamond", Georgia, serif',
                fontStyle: 'italic',
                fontSize: '1.05rem',
                color: '#FFF8ED',
                letterSpacing: '0.04em',
                textShadow: '0 2px 10px rgba(0, 0, 0, 0.65)',
              }}
            >
              Tap to play invitation film
            </Typography>
          </Box>
        ) : null}

        {/* Frosted Dark-Emerald & Gold Control Bar */}
        <Box
          onClick={(e) => e.stopPropagation()}
          sx={{
            position: 'absolute',
            left: 10,
            right: 10,
            bottom: 10,
            px: { xs: 1, sm: 1.25 },
            py: 0.55,
            borderRadius: '999px',
            bgcolor: 'rgba(20, 29, 23, 0.84)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            border: '1px solid rgba(232, 217, 188, 0.32)',
            display: 'flex',
            alignItems: 'center',
            gap: { xs: 0.6, sm: 0.85 },
            overflow: 'hidden',
          }}
        >
          <IconButton
            size="small"
            aria-label={isPlaying ? 'Pause video' : 'Play video'}
            onClick={togglePlay}
            sx={{ color: '#F5E3BC', p: 0.55, flexShrink: 0 }}
          >
            {isPlaying ? <Pause size={16} /> : <Play size={16} fill="#F5E3BC" />}
          </IconButton>

          <Typography
            variant="caption"
            sx={{
              color: '#E8D9BC',
              fontSize: '0.68rem',
              fontVariantNumeric: 'tabular-nums',
              minWidth: 28,
              flexShrink: 0,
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
              flex: 1,
              minWidth: 0,
              width: 'auto',
              color: '#D2A65A',
              height: 3,
              py: 1,
              '& .MuiSlider-thumb': {
                width: 11,
                height: 11,
                bgcolor: '#F5E3BC',
                border: '1.5px solid #AA7A32',
              },
              '& .MuiSlider-rail': {
                bgcolor: 'rgba(232, 217, 188, 0.28)',
              },
            }}
          />

          <Typography
            variant="caption"
            sx={{
              color: 'rgba(232, 217, 188, 0.78)',
              fontSize: '0.68rem',
              fontVariantNumeric: 'tabular-nums',
              minWidth: 28,
              textAlign: 'right',
              flexShrink: 0,
            }}
          >
            {formatTime(duration)}
          </Typography>

          <Stack direction="row" spacing={0.25} sx={{ alignItems: 'center', flexShrink: 0 }}>
            <IconButton
              size="small"
              aria-label={isMuted ? 'Unmute video' : 'Mute video'}
              onClick={toggleMute}
              sx={{ color: '#E8D9BC', p: 0.55 }}
            >
              {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
            </IconButton>
            <IconButton
              size="small"
              aria-label="Fullscreen video"
              onClick={handleFullscreen}
              sx={{ color: '#E8D9BC', p: 0.55 }}
            >
              <Maximize2 size={14} />
            </IconButton>
          </Stack>
        </Box>
      </Box>
    </Box>
  );
};
