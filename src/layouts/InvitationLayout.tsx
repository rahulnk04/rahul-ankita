import React from 'react';
import { Box } from '@mui/material';
import { Outlet } from 'react-router-dom';
import type { FamilySide } from '../content';

export interface InvitationLayoutProps {
  side?: FamilySide;
}

/**
 * Dedicated layout shell for the invitation selector and Groom/Bride invitation journeys.
 * Supports distinct visual treatments per family side while sharing core wedding infrastructure.
 */
export const InvitationLayout: React.FC<InvitationLayoutProps> = ({ side }) => {
  return (
    <Box
      data-invitation-side={side ?? 'selector'}
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        bgcolor:
          side === 'bride' ? 'champagne.light' : 'background.default',
        color: 'text.primary',
      }}
    >
      <Box component="main" sx={{ flex: 1 }}>
        <Outlet />
      </Box>
    </Box>
  );
};
