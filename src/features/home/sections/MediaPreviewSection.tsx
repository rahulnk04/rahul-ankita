import React from 'react';
import { Box, Button, Container, Grid, Stack, Typography } from '@mui/material';
import { ArrowRight } from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';
import { FILM_ITEMS, GALLERY_ITEMS, ROUTES } from '../../../content';
import { EditorialReveal } from '../components/EditorialReveal';
import { MediaPlaceholderFrame } from '../components/MediaPlaceholderFrame';

export const MediaPreviewSection: React.FC = () => {
  return (
    <Box
      component="section"
      aria-label="Gallery and Film Preview"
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
                Captured Moments
              </Typography>
              <Typography variant="h2" component="h2">
                Photographs &amp; Films
              </Typography>
            </Stack>
            <Stack direction="row" spacing={1.5}>
              <Button
                component={RouterLink}
                to={ROUTES.gallery}
                variant="outlined"
                color="primary"
                endIcon={<ArrowRight size={16} />}
              >
                Gallery
              </Button>
              <Button
                component={RouterLink}
                to={ROUTES.films}
                variant="text"
                color="primary"
                endIcon={<ArrowRight size={16} />}
              >
                Films
              </Button>
            </Stack>
          </Stack>
        </EditorialReveal>

        <Grid container spacing={{ xs: 3, md: 4 }}>
          {GALLERY_ITEMS.map((item, index) => (
            <Grid key={item.id} size={{ xs: 12, sm: 4 }}>
              <EditorialReveal delay={index * 0.08}>
                <MediaPlaceholderFrame
                  label={item.title}
                  caption={item.alt}
                  aspectRatio="4 / 5"
                  kind="photo"
                />
              </EditorialReveal>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ mt: { xs: 4, md: 5 } }}>
          <EditorialReveal delay={0.15}>
            <MediaPlaceholderFrame
              label={FILM_ITEMS[0]?.title ?? 'Wedding Film Pending'}
              caption="Poster image and on-demand wedding film playback will appear here once media assets are supplied."
              aspectRatio="16 / 7"
              kind="video"
            />
          </EditorialReveal>
        </Box>
      </Container>
    </Box>
  );
};
