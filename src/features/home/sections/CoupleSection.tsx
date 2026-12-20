import React from 'react';
import { Box, Button, Container, Grid, Stack, Typography } from '@mui/material';
import { ArrowRight } from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';
import { COUPLE_PROFILES, ROUTES } from '../../../content';
import { BotanicalDivider } from '../components/BotanicalDivider';
import { EditorialReveal } from '../components/EditorialReveal';

export const CoupleSection: React.FC = () => {
  const { groom, bride } = COUPLE_PROFILES;

  return (
    <Box
      component="section"
      aria-label="Meet the Couple"
      sx={{
        py: { xs: 9, md: 14 },
        bgcolor: 'background.default',
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Container maxWidth="lg">
        <EditorialReveal>
          <Stack spacing={1} sx={{ alignItems: 'center', textAlign: 'center', mb: { xs: 6, md: 9 } }}>
            <Typography variant="decorative" color="primary.main">
              Two Hearts, One Promise
            </Typography>
            <Typography variant="h2" component="h2">
              Meet Rahul &amp; Ankita
            </Typography>
            <BotanicalDivider tone="sage" />
          </Stack>
        </EditorialReveal>

        {/* Asymmetrical Editorial Spread */}
        <Grid container spacing={{ xs: 6, md: 8 }} sx={{ alignItems: 'center' }}>
          {/* Groom Spread (left-weighted with sage accent mat) */}
          <Grid size={{ xs: 12, md: 6 }}>
            <EditorialReveal>
              <Box sx={{ position: 'relative', pl: { xs: 2, md: 3 }, pb: 3 }}>
                <Box
                  aria-hidden="true"
                  sx={{
                    position: 'absolute',
                    left: 0,
                    top: 24,
                    bottom: 0,
                    width: '82%',
                    bgcolor: '#E9EFE9',
                    border: '1px solid rgba(95, 113, 97, 0.25)',
                  }}
                />
                {groom.photoUrl ? (
                  <Box
                    sx={{
                      position: 'relative',
                      zIndex: 1,
                      p: 1,
                      bgcolor: 'background.paper',
                      boxShadow: '0 20px 48px rgba(41, 37, 31, 0.1)',
                      overflow: 'hidden',
                    }}
                  >
                    <Box
                      component="img"
                      loading="lazy"
                      src={`${process.env.PUBLIC_URL}${groom.photoUrl}`}
                      alt={`${groom.name} (${groom.nickname})`}
                      sx={{
                        width: '100%',
                        aspectRatio: '4 / 5',
                        objectFit: 'cover',
                        objectPosition: '50% 30%',
                        display: 'block',
                        transition: 'transform 600ms ease',
                        '&:hover': { transform: 'scale(1.02)' },
                      }}
                    />
                  </Box>
                ) : null}
              </Box>
              <Stack spacing={1} sx={{ mt: 2.5, pl: { xs: 2, md: 3 } }}>
                <Typography variant="overline" sx={{ color: '#5F7161', letterSpacing: '0.2em' }}>
                  {groom.roleTitle}
                </Typography>
                <Typography variant="h3" component="h3">
                  {groom.name}{' '}
                  <Box component="span" sx={{ fontStyle: 'italic', color: 'text.secondary', fontWeight: 400 }}>
                    ({groom.nickname})
                  </Box>
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  {groom.profession}
                </Typography>
              </Stack>
            </EditorialReveal>
          </Grid>

          {/* Bride Spread (offset vertical cadence + champagne arch detail) */}
          <Grid size={{ xs: 12, md: 6 }}>
            <EditorialReveal delay={0.14}>
              <Box sx={{ pt: { md: 10 } }}>
                <Box sx={{ position: 'relative', pr: { xs: 2, md: 3 }, pb: 3 }}>
                  <Box
                    aria-hidden="true"
                    sx={{
                      position: 'absolute',
                      right: 0,
                      top: 24,
                      bottom: 0,
                      width: '82%',
                      bgcolor: 'champagne.light',
                      border: '1px solid rgba(170, 122, 50, 0.25)',
                    }}
                  />
                  {bride.photoUrl ? (
                    <Box
                      sx={{
                        position: 'relative',
                        zIndex: 1,
                        p: 1,
                        bgcolor: 'background.paper',
                        boxShadow: '0 20px 48px rgba(41, 37, 31, 0.1)',
                        overflow: 'hidden',
                      }}
                    >
                      <Box
                        component="img"
                        loading="lazy"
                        src={`${process.env.PUBLIC_URL}${bride.photoUrl}`}
                        alt={`${bride.name} (${bride.nickname})`}
                        sx={{
                          width: '100%',
                          aspectRatio: '4 / 5',
                          objectFit: 'cover',
                          objectPosition: '50% 22%',
                          display: 'block',
                          transition: 'transform 600ms ease',
                          '&:hover': { transform: 'scale(1.02)' },
                        }}
                      />
                    </Box>
                  ) : null}
                </Box>
                <Stack spacing={1} sx={{ mt: 2.5, pr: { xs: 2, md: 3 } }}>
                  <Typography variant="overline" color="primary.main" sx={{ letterSpacing: '0.2em' }}>
                    {bride.roleTitle}
                  </Typography>
                  <Typography variant="h3" component="h3">
                    {bride.name}{' '}
                    <Box component="span" sx={{ fontStyle: 'italic', color: 'text.secondary', fontWeight: 400 }}>
                      ({bride.nickname})
                    </Box>
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {bride.profession}
                  </Typography>
                </Stack>
              </Box>
            </EditorialReveal>
          </Grid>
        </Grid>

        <Box sx={{ mt: { xs: 6, md: 8 }, textAlign: 'center' }}>
          <Button
            component={RouterLink}
            to={ROUTES.couple}
            variant="outlined"
            color="primary"
            endIcon={<ArrowRight size={16} />}
          >
            Couple Introductions
          </Button>
        </Box>
      </Container>
    </Box>
  );
};
