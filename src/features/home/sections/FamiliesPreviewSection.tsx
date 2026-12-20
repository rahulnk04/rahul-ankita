import React from 'react';
import { Box, Button, Container, Grid, Stack, Typography } from '@mui/material';
import { ArrowRight } from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';
import { BRIDE_FAMILY, GROOM_FAMILY, HERO_MEDIA, ROUTES } from '../../../content';
import { BotanicalDivider } from '../components/BotanicalDivider';
import { EditorialReveal } from '../components/EditorialReveal';

export const FamiliesPreviewSection: React.FC = () => {
  const albums = [
    {
      directory: GROOM_FAMILY,
      route: ROUTES.familyGroom,
      subtitle: 'Bhubaneswar, Odisha',
      photoUrl: HERO_MEDIA.familiesAccentUrl,
      toneBg: '#E9EFE9',
      highlights: GROOM_FAMILY.coreFamily.slice(0, 4),
    },
    {
      directory: BRIDE_FAMILY,
      route: ROUTES.familyBride,
      subtitle: 'Jajpur, Odisha',
      photoUrl: '/images/dhhdhyoe4fz/slide-2.jpg',
      toneBg: '#F3EBD9',
      highlights: BRIDE_FAMILY.coreFamily,
    },
  ];

  return (
    <Box
      component="section"
      aria-label="Families Introduction"
      sx={{
        py: { xs: 9, md: 14 },
        bgcolor: 'background.paper',
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Container maxWidth="lg">
        <EditorialReveal>
          <Stack spacing={1} sx={{ alignItems: 'center', textAlign: 'center', mb: { xs: 6, md: 8 } }}>
            <Typography variant="decorative" color="primary.main">
              With Love &amp; Blessings
            </Typography>
            <Typography variant="h2" component="h2">
              Our Family Album
            </Typography>
            <BotanicalDivider tone="sage" />
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 540, pt: 1 }}>
              Honoring the parents, grandparents, siblings, and loved ones who bring our two families together.
            </Typography>
          </Stack>
        </EditorialReveal>

        <Grid container spacing={{ xs: 4, md: 6 }}>
          {albums.map((album, idx) => (
            <Grid key={album.directory.side} size={{ xs: 12, md: 6 }}>
              <EditorialReveal delay={idx * 0.1}>
                <Box
                  sx={{
                    p: { xs: 3, md: 4 },
                    bgcolor: album.toneBg,
                    border: '1px solid',
                    borderColor: 'divider',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <Stack spacing={3}>
                    <Box
                      sx={{
                        p: 1,
                        bgcolor: 'background.paper',
                        boxShadow: '0 14px 32px rgba(41, 37, 31, 0.08)',
                      }}
                    >
                      <Box
                        component="img"
                        loading="lazy"
                        src={`${process.env.PUBLIC_URL}${album.photoUrl}`}
                        alt={album.directory.title}
                        sx={{
                          width: '100%',
                          aspectRatio: '16 / 10',
                          objectFit: 'cover',
                          objectPosition: '50% 28%',
                          display: 'block',
                        }}
                      />
                    </Box>

                    <Box sx={{ textAlign: 'center' }}>
                      <Typography variant="overline" color="primary.dark">
                        {album.subtitle}
                      </Typography>
                      <Typography variant="h3" component="h3" sx={{ mt: 0.5 }}>
                        {album.directory.title}
                      </Typography>
                    </Box>

                    <Stack spacing={1}>
                      {album.highlights.map((member) => (
                        <Stack
                          key={member.id}
                          direction="row"
                          sx={{
                            justifyContent: 'space-between',
                            py: 0.75,
                            borderBottom: '1px solid rgba(41, 37, 31, 0.08)',
                          }}
                        >
                          <Typography variant="body2" color="text.secondary">
                            {member.relationship}
                          </Typography>
                          <Typography variant="body2" sx={{ fontWeight: 500 }}>
                            {member.name}
                          </Typography>
                        </Stack>
                      ))}
                    </Stack>
                  </Stack>

                  <Box sx={{ pt: 3, textAlign: 'center' }}>
                    <Button
                      component={RouterLink}
                      to={album.route}
                      variant="outlined"
                      color="primary"
                      endIcon={<ArrowRight size={16} />}
                    >
                      Explore Family Directory
                    </Button>
                  </Box>
                </Box>
              </EditorialReveal>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ mt: 6, textAlign: 'center' }}>
          <Button component={RouterLink} to={ROUTES.families} variant="text" color="primary">
            View Both Families Overview
          </Button>
        </Box>
      </Container>
    </Box>
  );
};
