import React from 'react';
import { Box, Button, Container, Grid, Stack, Typography } from '@mui/material';
import { ArrowRight } from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';
import { HERO_MEDIA, ROUTES, STORY_MILESTONES } from '../../../content';
import { EditorialReveal } from '../components/EditorialReveal';

export const StoryPreviewSection: React.FC = () => {
  return (
    <Box
      component="section"
      aria-label="Our Story Preview"
      sx={{
        py: { xs: 9, md: 13 },
        bgcolor: 'background.paper',
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 5, md: 8 }} sx={{ alignItems: 'center' }}>
          <Grid size={{ xs: 12, md: 6 }}>
            <EditorialReveal>
              <Box sx={{ position: 'relative', pb: { xs: 4, md: 6 }, pr: { xs: 3, md: 5 } }}>
                <Box
                  sx={{
                    p: 1,
                    bgcolor: 'background.default',
                    border: '1px solid',
                    borderColor: 'divider',
                    boxShadow: '0 20px 50px rgba(41, 37, 31, 0.1)',
                  }}
                >
                  <Box
                    component="img"
                    loading="lazy"
                    src={`${process.env.PUBLIC_URL}${HERO_MEDIA.storyPrimaryUrl}`}
                    alt="Rahul and Ankita by the waterfall"
                    sx={{
                      width: '100%',
                      aspectRatio: '4 / 5',
                      objectFit: 'cover',
                      display: 'block',
                    }}
                  />
                </Box>

                <Box
                  sx={{
                    position: 'absolute',
                    right: 0,
                    bottom: 0,
                    width: { xs: '46%', md: '44%' },
                    p: 0.75,
                    bgcolor: 'background.paper',
                    border: '1px solid',
                    borderColor: 'champagne.dark',
                    boxShadow: '0 16px 36px rgba(41, 37, 31, 0.16)',
                  }}
                >
                  <Box
                    component="img"
                    loading="lazy"
                    src={`${process.env.PUBLIC_URL}${HERO_MEDIA.storySecondaryUrl}`}
                    alt="Rahul and Ankita forest story"
                    sx={{
                      width: '100%',
                      aspectRatio: '4 / 5',
                      objectFit: 'cover',
                      objectPosition: '50% 45%',
                      display: 'block',
                    }}
                  />
                </Box>
              </Box>
            </EditorialReveal>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <EditorialReveal delay={0.1}>
              <Stack spacing={3}>
                <Typography variant="overline" color="primary.main">
                  Our Story
                </Typography>
                <Typography variant="h2" component="h2">
                  Two Journeys Becoming One
                </Typography>

                <Stack spacing={2.5} sx={{ pt: 1 }}>
                  {STORY_MILESTONES.map((milestone) => (
                    <Box
                      key={milestone.id}
                      sx={{
                        pl: 2.5,
                        borderLeft: '2px solid',
                        borderColor: milestone.isPending ? 'divider' : 'primary.main',
                      }}
                    >
                      <Typography variant="overline" color="text.secondary">
                        {milestone.dateLabel}
                      </Typography>
                      <Typography variant="h5" component="h3" sx={{ mt: 0.25 }}>
                        {milestone.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                        {milestone.description}
                      </Typography>
                    </Box>
                  ))}
                </Stack>

                <Box sx={{ pt: 1 }}>
                  <Button
                    component={RouterLink}
                    to={ROUTES.ourStory}
                    variant="text"
                    color="primary"
                    endIcon={<ArrowRight size={16} />}
                    sx={{ px: 0 }}
                  >
                    Read Full Story
                  </Button>
                </Box>
              </Stack>
            </EditorialReveal>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};
