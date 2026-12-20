import React from 'react';
import { Box, Button, Container, Grid, Stack, Typography } from '@mui/material';
import { ArrowRight } from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';
import { ROUTES, STORY_MILESTONES } from '../../../content';
import { EditorialReveal } from '../components/EditorialReveal';
import { MediaPlaceholderFrame } from '../components/MediaPlaceholderFrame';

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
          <Grid size={{ xs: 12, md: 5 }}>
            <EditorialReveal>
              <MediaPlaceholderFrame
                label="Engagement Memory Pending"
                caption="Engagement & story photographs will appear here."
                aspectRatio="3 / 4"
              />
            </EditorialReveal>
          </Grid>

          <Grid size={{ xs: 12, md: 7 }}>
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
