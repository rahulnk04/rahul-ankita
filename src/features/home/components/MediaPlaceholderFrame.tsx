import React from 'react';
import { Box, Stack, Typography } from '@mui/material';
import { Camera, Film } from 'lucide-react';

export interface MediaPlaceholderFrameProps {
  label: string;
  caption?: string;
  aspectRatio?: string;
  kind?: 'photo' | 'video';
}

/**
 * Intentional architectural placeholder for pending photography or video assets.
 * Never fabricates couple imagery.
 */
export const MediaPlaceholderFrame: React.FC<MediaPlaceholderFrameProps> = ({
  label,
  caption,
  aspectRatio = '4 / 5',
  kind = 'photo',
}) => {
  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        aspectRatio,
        bgcolor: 'background.paper',
        border: '1px solid',
        borderColor: 'divider',
        p: 2,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundImage:
          'linear-gradient(145deg, rgba(255,255,255,1) 0%, rgba(248,245,239,0.85) 100%)',
      }}
    >
      <Box
        sx={{
          width: '100%',
          height: '100%',
          border: '1px dashed',
          borderColor: 'champagne.dark',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          px: 3,
          textAlign: 'center',
        }}
      >
        <Stack spacing={1.25} sx={{ alignItems: 'center' }}>
          <Box sx={{ color: 'primary.main', opacity: 0.85 }}>
            {kind === 'video' ? <Film size={22} /> : <Camera size={22} />}
          </Box>
          <Typography variant="overline" color="primary.dark">
            {label}
          </Typography>
          {caption ? (
            <Typography variant="caption" color="text.secondary" sx={{ maxWidth: 260 }}>
              {caption}
            </Typography>
          ) : null}
        </Stack>
      </Box>
    </Box>
  );
};
