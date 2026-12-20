import React from 'react';
import { Box, Button, Chip, Container, Grid, Stack, Typography } from '@mui/material';
import { ArrowRight, Calendar, MapPin } from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';
import { HERO_MEDIA, ROUTES, VENUES, WEDDING_EVENTS, type WeddingEvent } from '../../../content';
import { BotanicalDivider } from '../components/BotanicalDivider';
import { EditorialReveal } from '../components/EditorialReveal';

function getSideLabel(side: 'groom' | 'bride' | 'shared'): string {
  if (side === 'groom') return "Groom's Side";
  if (side === 'bride') return "Bride's Side";
  return 'Shared Celebration';
}

function getEventCardStyle(event: WeddingEvent) {
  if (event.id === 'wedding') {
    return {
      bgcolor: '#1F2A22',
      color: '#FFF8ED',
      accent: '#E8D9BC',
      border: 'rgba(232, 217, 188, 0.4)',
      muted: 'rgba(255, 248, 237, 0.78)',
    };
  }
  if (event.id === 'groom-haldi-mehendi') {
    return {
      bgcolor: '#E9EFE9',
      color: '#29251F',
      accent: '#5F7161',
      border: 'rgba(95, 113, 97, 0.35)',
      muted: '#576158',
    };
  }
  if (event.id === 'bride-haldi-mehendi') {
    return {
      bgcolor: '#F3EBD9',
      color: '#29251F',
      accent: '#875E22',
      border: 'rgba(170, 122, 50, 0.35)',
      muted: '#73685B',
    };
  }
  if (event.id === 'reception') {
    return {
      bgcolor: '#FFFFFF',
      color: '#29251F',
      accent: '#AA7A32',
      border: 'rgba(170, 122, 50, 0.28)',
      muted: '#81796E',
    };
  }
  return {
    bgcolor: '#F8F5EF',
    color: '#29251F',
    accent: '#81796E',
    border: 'rgba(170, 122, 50, 0.22)',
    muted: '#81796E',
  };
}

export const CelebrationsPreviewSection: React.FC = () => {
  return (
    <Box
      component="section"
      aria-label="Wedding Celebrations Preview"
      sx={{
        position: 'relative',
        py: { xs: 9, md: 14 },
        bgcolor: '#F8F5EF',
        overflow: 'hidden',
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      {/* Subtle atmospheric photography in background */}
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
          opacity: 0.08,
          pointerEvents: 'none',
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
        <EditorialReveal>
          <Stack spacing={1} sx={{ alignItems: 'center', textAlign: 'center', mb: { xs: 5, md: 8 } }}>
            <Typography variant="decorative" color="primary.main">
              The Festivities
            </Typography>
            <Typography variant="h2" component="h2">
              Wedding Celebrations
            </Typography>
            <BotanicalDivider tone="gold" />
          </Stack>
        </EditorialReveal>

        <Grid container spacing={{ xs: 3, md: 3.5 }}>
          {WEDDING_EVENTS.map((event, index) => {
            const venue = VENUES[event.venueId];
            const safeLocation = venue
              ? `${venue.name} · ${venue.areaLabel}`
              : 'Venue Pending';
            const style = getEventCardStyle(event);
            const isHeroEvent = event.id === 'wedding';

            return (
              <Grid key={event.id} size={{ xs: 12, md: isHeroEvent ? 12 : 6 }}>
                <EditorialReveal delay={index * 0.06} yOffset={16}>
                  <Box
                    sx={{
                      p: { xs: 3.5, md: 4.5 },
                      height: '100%',
                      bgcolor: style.bgcolor,
                      color: style.color,
                      border: '1px solid',
                      borderColor: style.border,
                      boxShadow: '0 14px 36px rgba(41, 37, 31, 0.06)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: 2.5,
                    }}
                  >
                    <Stack
                      direction="row"
                      spacing={1}
                      sx={{ justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}
                    >
                      <Typography variant="overline" sx={{ color: style.accent, letterSpacing: '0.18em' }}>
                        {getSideLabel(event.side)}
                      </Typography>
                      <Chip
                        label={event.status === 'completed' ? 'Completed' : 'Upcoming'}
                        size="small"
                        variant={event.status === 'completed' ? 'outlined' : 'filled'}
                        color={event.status === 'completed' ? 'default' : 'primary'}
                        sx={
                          isHeroEvent
                            ? { bgcolor: 'primary.main', color: '#FFF8ED' }
                            : undefined
                        }
                      />
                    </Stack>

                    <Stack spacing={1}>
                      <Typography variant="h3" component="h3" sx={{ color: style.color }}>
                        {event.title}
                      </Typography>
                      <Stack direction="row" spacing={1} sx={{ alignItems: 'center', color: style.accent }}>
                        <Calendar size={14} />
                        <Typography variant="subtitle2" sx={{ color: style.accent }}>
                          {event.displayDate} · {event.displayTime}
                        </Typography>
                      </Stack>
                      <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center', color: style.muted }}>
                        <MapPin size={14} />
                        <Typography variant="body2" sx={{ color: style.muted }}>
                          {safeLocation}
                        </Typography>
                      </Stack>
                    </Stack>
                  </Box>
                </EditorialReveal>
              </Grid>
            );
          })}
        </Grid>

        <Box sx={{ mt: { xs: 5, md: 7 }, textAlign: 'center' }}>
          <Button
            component={RouterLink}
            to={ROUTES.events}
            variant="outlined"
            color="primary"
            endIcon={<ArrowRight size={16} />}
          >
            Explore Full Schedule &amp; Venues
          </Button>
        </Box>
      </Container>
    </Box>
  );
};
