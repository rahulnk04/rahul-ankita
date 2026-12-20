import React from 'react';
import { Box, Button, Chip, Container, Divider, Stack, Typography } from '@mui/material';
import { ArrowRight, Calendar, MapPin } from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';
import { ROUTES, VENUES, WEDDING_EVENTS } from '../../../content';
import { EditorialReveal } from '../components/EditorialReveal';

function getSideLabel(side: 'groom' | 'bride' | 'shared'): string {
  if (side === 'groom') return "Groom's Side";
  if (side === 'bride') return "Bride's Side";
  return 'Shared Celebration';
}

export const CelebrationsPreviewSection: React.FC = () => {
  return (
    <Box
      component="section"
      aria-label="Wedding Celebrations Preview"
      sx={{
        py: { xs: 9, md: 13 },
        bgcolor: 'background.default',
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Container maxWidth="lg">
        <EditorialReveal>
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            spacing={2}
            sx={{
              justifyContent: 'space-between',
              alignItems: { xs: 'flex-start', md: 'flex-end' },
              mb: { xs: 5, md: 7 },
            }}
          >
            <Stack spacing={1.5}>
              <Typography variant="overline" color="primary.main">
                Celebrations
              </Typography>
              <Typography variant="h2" component="h2">
                Wedding Schedule
              </Typography>
            </Stack>
            <Button
              component={RouterLink}
              to={ROUTES.events}
              variant="outlined"
              color="primary"
              endIcon={<ArrowRight size={16} />}
            >
              View All Events
            </Button>
          </Stack>
        </EditorialReveal>

        <Stack divider={<Divider />} sx={{ borderTop: '1px solid', borderBottom: '1px solid', borderColor: 'divider' }}>
          {WEDDING_EVENTS.map((event, index) => {
            const venue = VENUES[event.venueId];
            const safeLocation = venue
              ? venue.isResidential && !venue.isPublicAddressApproved
                ? `${venue.name} · ${venue.areaLabel}`
                : `${venue.name} · ${venue.areaLabel}`
              : 'Venue Pending';

            return (
              <EditorialReveal key={event.id} delay={index * 0.05} yOffset={14}>
                <Box
                  sx={{
                    py: { xs: 3, md: 3.5 },
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', md: '220px 1fr auto' },
                    gap: { xs: 1.5, md: 4 },
                    alignItems: 'center',
                  }}
                >
                  <Stack spacing={0.5}>
                    <Stack direction="row" spacing={1} sx={{ alignItems: 'center', color: 'primary.dark' }}>
                      <Calendar size={14} />
                      <Typography variant="subtitle2">{event.displayDate}</Typography>
                    </Stack>
                    <Typography variant="caption" color="text.secondary">
                      {event.displayTime}
                    </Typography>
                  </Stack>

                  <Stack spacing={0.5}>
                    <Typography variant="h4" component="h3">
                      {event.title}
                    </Typography>
                    <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center', color: 'text.secondary' }}>
                      <MapPin size={14} />
                      <Typography variant="body2" color="text.secondary">
                        {safeLocation}
                      </Typography>
                    </Stack>
                  </Stack>

                  <Stack direction="row" spacing={1} sx={{ alignItems: 'center', flexWrap: 'wrap' }}>
                    <Chip
                      label={getSideLabel(event.side)}
                      size="small"
                      variant="outlined"
                    />
                    <Chip
                      label={event.status === 'completed' ? 'Completed' : 'Upcoming'}
                      size="small"
                      color={event.status === 'completed' ? 'default' : 'primary'}
                      variant={event.status === 'completed' ? 'outlined' : 'filled'}
                    />
                  </Stack>
                </Box>
              </EditorialReveal>
            );
          })}
        </Stack>
      </Container>
    </Box>
  );
};
