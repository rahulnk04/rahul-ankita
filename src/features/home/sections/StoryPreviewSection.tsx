import React from 'react';
import { Box, Button, Container, Grid, Stack, Typography } from '@mui/material';
import { ArrowRight } from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';
import { HERO_MEDIA, ROUTES, STORY_MILESTONES } from '../../../content';
import { BotanicalDivider } from '../components/BotanicalDivider';
import { EditorialReveal } from '../components/EditorialReveal';

export const StoryPreviewSection: React.FC = () => {
  return (
    <Box
      component="section"
      aria-label="Our Story Preview"
      sx={{
        py: { xs: 9, md: 14 },
        bgcolor: 'background.paper',
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 6, md: 9 }} sx={{ alignItems: 'center' }}>
          <Grid size={{ xs: 12, md: 6 }}>
            <EditorialReveal>
              <Box sx={{ position: 'relative', pb: { xs: 5, md: 7 }, pr: { xs: 3, md: 6 } }}>
                <Box
                  sx={{
                    p: 1,
                    bgcolor: 'background.default',
                    border: '1px solid',
                    borderColor: 'divider',
                    boxShadow: '0 22px 54px rgba(41, 37, 31, 0.1)',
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
                    width: { xs: '48%', md: '46%' },
                    p: 0.75,
                    bgcolor: 'background.paper',
                    border: '1px solid',
                    borderColor: 'champagne.dark',
                    boxShadow: '0 18px 40px rgba(41, 37, 31, 0.16)',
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
              <Stack spacing={2.5}>
                <Typography variant="decorative" color="primary.main">
                  Written in Moments
                </Typography>
                <Typography variant="h2" component="h2">
                  Our Story
                </Typography>
                <Box sx={{ width: 'fit-content' }}>
                  <BotanicalDivider tone="gold" />
                </Box>

                <Stack spacing={3} sx={{ pt: 1 }}>
                  {STORY_MILESTONES.map((milestone) => (
                    <Box
                      key={milestone.id}
                      sx={{
                        position: 'relative',
                        pl: 3,
                        borderLeft: '1px solid',
                        borderColor: milestone.isPending ? 'divider' : 'primary.main',
                        '&::before': {
                          content: '""',
                          position: 'absolute',
                          left: -5,
                          top: 6,
                          width: 9,
                          height: 9,
                          borderRadius: '50%',
                          bgcolor: milestone.isPending ? 'champagne.main' : 'primary.main',
                        },
                      }}
                    >
                      <Typography variant="overline" color="text.secondary">
                        {milestone.dateLabel}
                      </Typography>
                      <Typography variant="h4" component="h3" sx={{ mt: 0.25 }}>
                        {milestone.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
                        {milestone.description}
                      </Typography>
                    </Box>
                  ))}
                </Stack>

                <Box sx={{ pt: 1.5 }}>
                  <Button
                    component={RouterLink}
                    to={ROUTES.ourStory}
                    variant="outlined"
                    color="primary"
                    endIcon={<ArrowRight size={16} />}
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
