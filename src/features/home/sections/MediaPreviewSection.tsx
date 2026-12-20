import React from 'react';
import { Box, Button, Container, Grid, Stack, Typography } from '@mui/material';
import { ArrowRight, Play } from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';
import {
  EXPERIMENTAL_INVITATION_REEL_POC,
  GALLERY_ITEMS,
  ROUTES,
} from '../../../content';
import { EditorialReveal } from '../components/EditorialReveal';

export const MediaPreviewSection: React.FC = () => {
  const readyPhotos = GALLERY_ITEMS.filter(
    (item) => !item.isPending && item.thumbnailUrl
  ).slice(0, 4);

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

        <Grid container spacing={{ xs: 2.5, md: 3.5 }}>
          {readyPhotos.map((item, index) => (
            <Grid key={item.id} size={{ xs: 6, md: 3 }}>
              <EditorialReveal delay={index * 0.08}>
                <Box
                  sx={{
                    p: 0.75,
                    bgcolor: 'background.paper',
                    border: '1px solid',
                    borderColor: 'divider',
                    overflow: 'hidden',
                  }}
                >
                  <Box
                    component="img"
                    loading="lazy"
                    src={`${process.env.PUBLIC_URL}${item.thumbnailUrl}`}
                    alt={item.alt}
                    sx={{
                      width: '100%',
                      aspectRatio: '4 / 5',
                      objectFit: 'cover',
                      display: 'block',
                      transition: 'transform 550ms ease',
                      '&:hover': { transform: 'scale(1.03)' },
                    }}
                  />
                </Box>
              </EditorialReveal>
            </Grid>
          ))}
        </Grid>

        {/* Featured Wedding Film Card */}
        <Box sx={{ mt: { xs: 4, md: 5 } }}>
          <EditorialReveal delay={0.15}>
            <Box
              component={RouterLink}
              to={ROUTES.films}
              sx={{
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                aspectRatio: { xs: '16 / 9', md: '21 / 8' },
                bgcolor: '#29251F',
                overflow: 'hidden',
                border: '1px solid',
                borderColor: 'divider',
                textDecoration: 'none',
                '&:hover img': { transform: 'scale(1.03)' },
              }}
            >
              <Box
                component="img"
                loading="lazy"
                src={EXPERIMENTAL_INVITATION_REEL_POC.posterUrl}
                alt="Wedding Film Highlights Preview"
                sx={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  opacity: 0.55,
                  transition: 'transform 600ms ease',
                }}
              />
              <Stack
                spacing={1.5}
                sx={{
                  position: 'relative',
                  zIndex: 2,
                  alignItems: 'center',
                  textAlign: 'center',
                  px: 3,
                }}
              >
                <Box
                  sx={{
                    width: 56,
                    height: 56,
                    borderRadius: '50%',
                    bgcolor: 'rgba(170, 122, 50, 0.92)',
                    color: '#FFF8ED',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid rgba(232, 217, 188, 0.65)',
                  }}
                >
                  <Play size={22} />
                </Box>
                <Typography variant="overline" sx={{ color: 'champagne.main', letterSpacing: '0.2em' }}>
                  Wedding Film &amp; Reels
                </Typography>
                <Typography variant="h4" sx={{ color: '#FFF8ED' }}>
                  Watch Our Celebration Films
                </Typography>
              </Stack>
            </Box>
          </EditorialReveal>
        </Box>
      </Container>
    </Box>
  );
};
