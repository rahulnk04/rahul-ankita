import React from 'react';
import { Container, Stack, Typography } from '@mui/material';
import { WEDDING_META } from '../content';

export interface RoutePlaceholderProps {
  title: string;
  subtitle?: string;
}

/**
 * Minimal architectural route placeholder used in Phase 3 to verify routing and theme integration.
 */
export const RoutePlaceholder: React.FC<RoutePlaceholderProps> = ({
  title,
  subtitle,
}) => {
  return (
    <Container maxWidth="md" sx={{ py: { xs: 8, md: 12 } }}>
      <Stack spacing={2}>
        <Typography variant="overline" color="primary.main">
          {WEDDING_META.coupleDisplayName} · {WEDDING_META.weddingDateDisplay}
        </Typography>
        <Typography variant="h2" component="h1">
          {title}
        </Typography>
        {subtitle ? (
          <Typography variant="body1" color="text.secondary">
            {subtitle}
          </Typography>
        ) : null}
      </Stack>
    </Container>
  );
};
