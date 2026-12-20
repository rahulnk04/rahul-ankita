import React from 'react';
import { Box, Button, Card, CardContent, Container, Grid, Stack, Typography } from '@mui/material';
import { ArrowRight } from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';
import { BRIDE_FAMILY, GROOM_FAMILY, HERO_MEDIA, ROUTES } from '../../../content';
import { EditorialReveal } from '../components/EditorialReveal';

export const FamiliesPreviewSection: React.FC = () => {
  const families = [
    {
      directory: GROOM_FAMILY,
      route: ROUTES.familyGroom,
      subtitle: 'Bhubaneswar, Odisha',
      highlights: GROOM_FAMILY.coreFamily.slice(0, 4),
    },
    {
      directory: BRIDE_FAMILY,
      route: ROUTES.familyBride,
      subtitle: 'Jajpur, Odisha',
      highlights: BRIDE_FAMILY.coreFamily,
    },
  ];

  return (
    <Box
      component="section"
      aria-label="Families Introduction"
      sx={{
        py: { xs: 9, md: 13 },
        bgcolor: 'background.paper',
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Container maxWidth="lg">
        <EditorialReveal>
          <Stack spacing={1.5} sx={{ alignItems: 'center', textAlign: 'center', mb: { xs: 5, md: 6 } }}>
            <Typography variant="overline" color="primary.main">
              With Love &amp; Blessings
            </Typography>
            <Typography variant="h2" component="h2">
              Meet Our Families
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 560 }}>
              Explore the family directories of both sides—parents, grandparents, siblings, cousins, and beloved family members.
            </Typography>
          </Stack>
        </EditorialReveal>

        <EditorialReveal>
          <Box
            sx={{
              mb: { xs: 4, md: 5 },
              p: 1,
              bgcolor: 'background.default',
              border: '1px solid',
              borderColor: 'divider',
            }}
          >
            <Box
              component="img"
              loading="lazy"
              src={`${process.env.PUBLIC_URL}${HERO_MEDIA.familiesAccentUrl}`}
              alt="Rahul and Ankita joyful moment"
              sx={{
                width: '100%',
                aspectRatio: { xs: '16 / 9', md: '21 / 8' },
                objectFit: 'cover',
                objectPosition: '50% 25%',
                display: 'block',
              }}
            />
          </Box>
        </EditorialReveal>

        <Grid container spacing={{ xs: 3, md: 4 }}>
          {families.map((item, idx) => (
            <Grid key={item.directory.side} size={{ xs: 12, md: 6 }}>
              <EditorialReveal delay={idx * 0.1}>
                <Card sx={{ height: '100%' }}>
                  <CardContent
                    sx={{
                      p: { xs: 3.5, md: 4.5 },
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                    }}
                  >
                    <Stack spacing={2.5}>
                      <Box>
                        <Typography variant="overline" color="primary.main">
                          {item.subtitle}
                        </Typography>
                        <Typography variant="h3" component="h3" sx={{ mt: 0.5 }}>
                          {item.directory.title}
                        </Typography>
                      </Box>

                      <Stack spacing={1}>
                        {item.highlights.map((member) => (
                          <Stack
                            key={member.id}
                            direction="row"
                            sx={{
                              justifyContent: 'space-between',
                              py: 0.75,
                              borderBottom: '1px solid',
                              borderColor: 'divider',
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

                    <Box sx={{ pt: 3 }}>
                      <Button
                        component={RouterLink}
                        to={item.route}
                        variant="text"
                        color="primary"
                        endIcon={<ArrowRight size={16} />}
                        sx={{ px: 0 }}
                      >
                        Explore Family Directory
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </EditorialReveal>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ mt: 5, textAlign: 'center' }}>
          <Button component={RouterLink} to={ROUTES.families} variant="outlined" color="primary">
            View Both Families
          </Button>
        </Box>
      </Container>
    </Box>
  );
};
