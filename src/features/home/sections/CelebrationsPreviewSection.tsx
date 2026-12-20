import React from 'react';
import { Box, Button, Chip, Container, Divider, Stack, Typography } from '@mui/material';
import { ArrowRight, Calendar, MapPin } from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';
import { HERO_MEDIA, ROUTES, VENUES, WEDDING_EVENTS } from '../../../content';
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
        position: 'relative',
        py: { xs: 9, md: 13 },
        bgcolor: '#29251F',
        color: '#FFF8ED',
        overflow: 'hidden',
        borderBottom: '1px solid rgba(232, 217, 188, 0.2)',
      }}
    >
      {/* Subtle Photographic Atmosphere */}
      <Box
        component="img"
        loading="lazy"
        src={`${process.env.PUBLIC_URL}${HERO_MEDIA.celebrationsBackdropUrl}`}
        alt=""
        aria-hidden="true"
        sx={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: 0.16,
          pointerEvents: 'none',
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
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
              <Typography variant="overline" sx={{ color: 'champagne.main' }}>
                Celebrations
              </Typography>
              <Typography variant="h2" component="h2" sx={{ color: '#FFF8ED' }}>
                Wedding Schedule
              </Typography>
            </Stack>
            <Button
              component={RouterLink}
              to={ROUTES.events}
              variant="outlined"
              endIcon={<ArrowRight size={16} />}
              sx={{
                color: 'champagne.main',
                borderColor: 'rgba(232, 217, 188, 0.5)',
                '&:hover': {
                  borderColor: 'champagne.main',
                  bgcolor: 'rgba(232, 217, 188, 0.1)',
                },
              }}
            >
              View All Events
            </Button>
          </Stack>
        </EditorialReveal>

        <Stack
          divider={<Divider sx={{ borderColor: 'rgba(232, 217, 188, 0.18)' }} />}
          sx={{
            borderTop: '1px solid rgba(232, 217, 188, 0.22)',
            borderBottom: '1px solid rgba(232, 217, 188, 0.22)',
          }}
        >
          {WEDDING_EVENTS.map((event, index) => {
            const venue = VENUES[event.venueId];
            const safeLocation = venue
              ? `${venue.name} · ${venue.areaLabel}`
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
                    <Stack direction="row" spacing={1} sx={{ alignItems: 'center', color: 'champagne.main' }}>
                      <Calendar size={14} />
                      <Typography variant="subtitle2" sx={{ color: 'champagne.main' }}>
                        {event.displayDate}
                      </Typography>
                    </Stack>
                    <Typography variant="caption" sx={{ color: 'rgba(255, 248, 237, 0.72)' }}>
                      {event.displayTime}
                    </Typography>
                  </Stack>

                  <Stack spacing={0.5}>
                    <Typography variant="h4" component="h3" sx={{ color: '#FFF8ED' }}>
                      {event.title}
                    </Typography>
                    <Stack
                      direction="row"
                      spacing={0.75}
                      sx={{ alignItems: 'center', color: 'rgba(255, 248, 237, 0.76)' }}
                    >
                      <MapPin size={14} />
                      <Typography variant="body2" sx={{ color: 'rgba(255, 248, 237, 0.78)' }}>
                        {safeLocation}
                      </Typography>
                    </Stack>
                  </Stack>

                  <Stack direction="row" spacing={1} sx={{ alignItems: 'center', flexWrap: 'wrap' }}>
                    <Chip
                      label={getSideLabel(event.side)}
                      size="small"
                      variant="outlined"
                      sx={{
                        color: 'champagne.main',
                        borderColor: 'rgba(232, 217, 188, 0.4)',
                      }}
                    />
                    <Chip
                      label={event.status === 'completed' ? 'Completed' : 'Upcoming'}
                      size="small"
                      color={event.status === 'completed' ? 'default' : 'primary'}
                      variant={event.status === 'completed' ? 'outlined' : 'filled'}
                      sx={
                        event.status === 'completed'
                          ? { color: 'rgba(255, 248, 237, 0.7)', borderColor: 'rgba(255, 248, 237, 0.3)' }
                          : undefined
                      }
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
