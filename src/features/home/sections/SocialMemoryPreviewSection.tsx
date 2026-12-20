import React, { useEffect, useRef, useState } from 'react';
import { Box, Button, Container, Grid, Stack, Typography } from '@mui/material';
import { ArrowRight, Camera, ExternalLink } from 'lucide-react';
import { SECTION_IDS, SOCIAL_MEDIA_ITEMS } from '../../../content';
import { useScrollController } from '../../../experience/scroll/ScrollProvider';
import { EditorialReveal } from '../components/EditorialReveal';
import { InstagramEmbed } from '../../social-gallery/InstagramEmbed';

/**
 * B8: Curated Social Memory Wall preview.
 * Represents the confirmed featured Instagram Reel without loading embed scripts
 * until the section approaches the viewport.
 */
export const SocialMemoryPreviewSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollToTarget } = useScrollController();
  const [shouldMountEmbed, setShouldMountEmbed] = useState(false);

  const featuredReel = SOCIAL_MEDIA_ITEMS[0];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldMountEmbed(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const upcomingSlots = [
    {
      id: 'social-slot-2',
      label: 'Engagement Highlights',
      detail: 'Curated Instagram carousel pending URL',
    },
    {
      id: 'social-slot-3',
      label: 'Behind-the-Scenes',
      detail: 'Additional wedding moments pending',
    },
  ];

  return (
    <Box
      id={SECTION_IDS.memories}
      ref={sectionRef}
      component="section"
      aria-label="Social Memory Wall Preview"
      sx={{
        py: { xs: 9, md: 13 },
        bgcolor: 'background.paper',
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 5, md: 7 }} sx={{ alignItems: 'center' }}>
          <Grid size={{ xs: 12, md: 5 }}>
            <EditorialReveal>
              <Stack spacing={2.5}>
                <Typography variant="overline" color="primary.main">
                  Social Memory Wall
                </Typography>
                <Typography variant="h2" component="h2">
                  Every Moment, A Memory
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Selected Reels, engagement moments, and celebrations from our shared journey—curated into one editorial collection.
                </Typography>

                <Stack spacing={1.5} sx={{ pt: 1 }}>
                  {upcomingSlots.map((slot) => (
                    <Box
                      key={slot.id}
                      sx={{
                        p: 2.25,
                        bgcolor: 'background.default',
                        borderLeft: '2px solid',
                        borderColor: 'champagne.dark',
                      }}
                    >
                      <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center' }}>
                        <Camera size={16} />
                        <Typography variant="subtitle2">{slot.label}</Typography>
                      </Stack>
                      <Typography variant="caption" color="text.secondary">
                        {slot.detail}
                      </Typography>
                    </Box>
                  ))}
                </Stack>

                <Stack direction="row" spacing={2} sx={{ pt: 1, flexWrap: 'wrap' }}>
                  <Button
                    variant="outlined"
                    color="primary"
                    onClick={() => scrollToTarget(`#${SECTION_IDS.gallery}`, -72)}
                    endIcon={<ArrowRight size={16} />}
                  >
                    Explore Photo Gallery
                  </Button>
                  {featuredReel ? (
                    <Button
                      component="a"
                      href={featuredReel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="text"
                      color="primary"
                      endIcon={<ExternalLink size={15} />}
                    >
                      View on Instagram
                    </Button>
                  ) : null}
                </Stack>
              </Stack>
            </EditorialReveal>
          </Grid>

          <Grid size={{ xs: 12, md: 7 }}>
            <EditorialReveal delay={0.1}>
              {featuredReel && shouldMountEmbed ? (
                <InstagramEmbed
                  url={featuredReel.url}
                  title={featuredReel.title}
                  maxWidth={380}
                />
              ) : (
                <Box
                  sx={{
                    maxWidth: 380,
                    mx: 'auto',
                    aspectRatio: '9 / 14',
                    bgcolor: 'background.default',
                    border: '1px dashed',
                    borderColor: 'champagne.dark',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    p: 4,
                    textAlign: 'center',
                  }}
                >
                  <Stack spacing={1} sx={{ alignItems: 'center' }}>
                    <Camera size={22} />
                    <Typography variant="overline" color="primary.dark">
                      Featured Wedding Reel
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Scroll to load official Instagram embed
                    </Typography>
                  </Stack>
                </Box>
              )}
            </EditorialReveal>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};
