import React from 'react';
import { Button, Stack, Typography } from '@mui/material';
import { Music, Volume2, VolumeX } from 'lucide-react';
import { useAudio } from '../../experience/audio/AudioProvider';

export interface MusicControlProps {
  compact?: boolean;
  tone?: 'dark' | 'light';
}

/**
 * Editorial audio control integrated with AudioProvider.
 * Displays a clean, guest-friendly control without technical status jargon.
 */
export const MusicControl: React.FC<MusicControlProps> = ({
  compact = false,
  tone = 'dark',
}) => {
  const { isAvailable, isPlaying, isMuted, togglePlay, setMuted } = useAudio();
  const isLight = tone === 'light';

  if (!isAvailable) {
    return (
      <Stack
        direction="row"
        spacing={0.75}
        aria-label="Wedding soundtrack"
        sx={{
          alignItems: 'center',
          px: 1.5,
          py: 0.6,
          border: '1px solid',
          borderColor: isLight ? 'rgba(255, 248, 237, 0.32)' : 'divider',
          borderRadius: 1,
          color: isLight ? '#FFF8ED' : 'text.secondary',
        }}
      >
        <Music size={14} />
        <Typography
          variant="caption"
          sx={{
            color: 'inherit',
            letterSpacing: '0.08em',
          }}
        >
          {compact ? 'Music' : 'Wedding Music'}
        </Typography>
      </Stack>
    );
  }

  return (
    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
      <Button
        variant="outlined"
        color="primary"
        size="small"
        onClick={() => {
          void togglePlay();
        }}
        startIcon={isPlaying ? <Volume2 size={15} /> : <Music size={15} />}
        aria-label={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
        sx={{ py: 0.75, px: 1.75 }}
      >
        {isPlaying ? 'Pause Music' : 'Play Music'}
      </Button>
      {isPlaying ? (
        <Button
          variant="text"
          color="primary"
          size="small"
          onClick={() => setMuted(!isMuted)}
          aria-label={isMuted ? 'Unmute wedding music' : 'Mute wedding music'}
          sx={{ minWidth: 'auto', px: 1 }}
        >
          {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </Button>
      ) : null}
    </Stack>
  );
};
