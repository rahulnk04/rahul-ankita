import React from 'react';
import { Box } from '@mui/material';

export interface BotanicalDividerProps {
  tone?: 'gold' | 'champagne' | 'sage';
}

/**
 * Fine-art botanical leaf-and-hairline divider for editorial section breaks.
 */
export const BotanicalDivider: React.FC<BotanicalDividerProps> = ({
  tone = 'gold',
}) => {
  const color =
    tone === 'champagne'
      ? '#E8D9BC'
      : tone === 'sage'
      ? '#5F7161'
      : '#AA7A32';

  return (
    <Box
      aria-hidden="true"
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 2,
        my: 1.5,
        color,
      }}
    >
      <Box sx={{ width: 48, height: '1px', bgcolor: 'currentColor', opacity: 0.45 }} />
      <Box
        component="svg"
        viewBox="0 0 36 20"
        sx={{ width: 28, height: 16, opacity: 0.85 }}
      >
        <path
          d="M18 18 C18 10, 12 4, 4 3 C7 10, 12 14, 18 15 M18 18 C18 10, 24 4, 32 3 C29 10, 24 14, 18 15 M18 18 L18 2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </Box>
      <Box sx={{ width: 48, height: '1px', bgcolor: 'currentColor', opacity: 0.45 }} />
    </Box>
  );
};
