import React from 'react';
import { Box } from '@mui/material';
import { resolveAssetUrl } from '../../../content';

export interface SectionBackdropProps {
  imageUrl: string;
  opacity?: number;
  objectPosition?: string;
}

/**
 * Atmospheric editorial background image for content sections.
 * Pairs a visible photo layer with a soft warm-ivory wash so foreground text stays crisp.
 */
export const SectionBackdrop: React.FC<SectionBackdropProps> = ({
  imageUrl,
  opacity = 0.24,
  objectPosition = '50% 35%',
}) => (
  <>
    <Box
      component="img"
      loading="lazy"
      decoding="async"
      src={resolveAssetUrl(imageUrl)}
      alt=""
      aria-hidden="true"
      sx={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition,
        opacity,
        pointerEvents: 'none',
      }}
    />
    <Box
      aria-hidden="true"
      sx={{
        position: 'absolute',
        inset: 0,
        background:
          'linear-gradient(180deg, rgba(248, 245, 239, 0.68) 0%, rgba(248, 245, 239, 0.35) 50%, rgba(248, 245, 239, 0.68) 100%)',
        pointerEvents: 'none',
      }}
    />
  </>
);
