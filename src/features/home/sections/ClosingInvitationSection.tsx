import React from 'react';
import { Box, Button, Container, Stack, Typography } from '@mui/material';
import { RotateCcw } from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';
import { ROUTES, WEDDING_META } from '../../../content';
import { EditorialReveal } from '../components/EditorialReveal';

export interface ClosingInvitationSectionProps {
  onReplayOpening: () => void;
}

export const ClosingInvitationSection: React.FC<ClosingInvitationSectionProps> = ({
  onReplayOpening,
}) => {
  return (
    <Box
      component="section"
      aria-label="Closing Invitation"
      sx={{
        py: { xs: 10, md: 14 },
        bgcolor: 'background.default',
        textAlign: 'center',
      }}
    >
      <Container maxWidth="md">
        <EditorialReveal>
          <Stack spacing={3} sx={{ alignItems: 'center' }}>
            <Typography variant="decorative" color="primary.main">
              With love from both families
            </Typography>
            <Typography variant="h2" component="h2">
              Join Us in Celebration
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 520 }}>
              {WEDDING_META.coupleDisplayName} · {WEDDING_META.weddingDateDisplay} ·{' '}
              {WEDDING_META.primaryLocation}
            </Typography>

            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={1.5}
              sx={{ pt: 2, justifyContent: 'center', flexWrap: 'wrap' }}
            >
              <Button component={RouterLink} to={ROUTES.invite} variant="contained" color="primary">
                Main Invitation
              </Button>
              <Button component={RouterLink} to={ROUTES.events} variant="outlined" color="primary">
                Wedding Events
              </Button>
              <Button component={RouterLink} to={ROUTES.venues} variant="outlined" color="primary">
                Venues &amp; Maps
              </Button>
              <Button component={RouterLink} to={ROUTES.rsvp} variant="text" color="primary">
                RSVP
              </Button>
            </Stack>

            <Box sx={{ pt: 3 }}>
              <Button
                variant="text"
                color="secondary"
                size="small"
                onClick={onReplayOpening}
                startIcon={<RotateCcw size={14} />}
              >
                Replay 3D Invitation
              </Button>
            </Box>
          </Stack>
        </EditorialReveal>
      </Container>
    </Box>
  );
};
