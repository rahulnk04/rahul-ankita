import React from 'react';
import { Box } from '@mui/material';

/**
 * Full-viewport background layer using the local Slide 3 photograph
 * (`public/images/envelope-background.jpg`) behind the transparent 3D envelope canvas.
 */
export const StationeryBackdrop: React.FC = () => {
  return (
    <Box
      aria-hidden="true"
      sx={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        bgcolor: '#EFE8DC',
      }}
    >
      <Box
        component="img"
        src={`${process.env.PUBLIC_URL}/images/envelope-background.jpg`}
        alt=""
        sx={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: { xs: '52% 48%', md: '50% 48%' },
          display: 'block',
        }}
      />

      {/* Subtle 25% cinematic dark base overlay + localized dark gradients behind text */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          bgcolor: 'rgba(0, 0, 0, 0.25)',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background: {
            xs: 'linear-gradient(180deg, rgba(0, 0, 0, 0.42) 0%, rgba(0, 0, 0, 0.22) 24%, rgba(0, 0, 0, 0) 42%, rgba(0, 0, 0, 0) 68%, rgba(0, 0, 0, 0.48) 100%)',
            md: 'linear-gradient(180deg, rgba(0, 0, 0, 0.28) 0%, rgba(0, 0, 0, 0) 24%, rgba(0, 0, 0, 0) 58%, rgba(0, 0, 0, 0.56) 100%)',
          },
        }}
      />
    </Box>
  );
};
