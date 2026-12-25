import React, { useEffect, useRef, useState } from 'react';
import { Box, Button, Container, Grid, Stack, Typography } from '@mui/material';
import { ExternalLink } from 'lucide-react';
import { SECTION_IDS, SOCIAL_MEDIA_ITEMS } from '../../../content';
import { InstagramEmbed } from '../../social-gallery/InstagramEmbed';
import { BotanicalDivider } from '../components/BotanicalDivider';
import { EditorialReveal } from '../components/EditorialReveal';

/**
 * Editorial Instagram Gallery showcasing curated posts, carousels, and Reels
 * using official Instagram embeds (lazily initialized on viewport approach)
 * with graceful fallback links to the original posts.
 */
export const InstagramGallerySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [shouldMountEmbeds, setShouldMountEmbeds] = useState(false);

  const items = SOCIAL_MEDIA_ITEMS.filter((item) => !item.isPending);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldMountEmbeds(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldMountEmbeds(true);
          observer.disconnect();
        }
      },
      { rootMargin: '300px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Box
      id={SECTION_IDS.instagramGallery}
      ref={sectionRef}
      component="section"
      aria-label="Instagram Gallery"
      sx={{
        scrollMarginTop: { xs: '64px', md: '72px' },
        py: { xs: 9, md: 13 },
        bgcolor: 'background.default',
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Container maxWidth="lg">
        <EditorialReveal>
          <Stack
            spacing={1.25}
            sx={{ alignItems: 'center', textAlign: 'center', mb: { xs: 5, md: 7 } }}
          >
            <Typography variant="decorative" color="primary.main">
              From Our Instagram
            </Typography>
            <Typography variant="h2" component="h2">
              Instagram Gallery
            </Typography>
            <BotanicalDivider tone="gold" />
            <Stack
              direction="row"
              spacing={2}
              useFlexGap
              sx={{ pt: 1, flexWrap: 'wrap', justifyContent: 'center' }}
            >
              <Button
                component="a"
                href="https://www.instagram.com/rahulnk04/"
                target="_blank"
                rel="noopener noreferrer"
                variant="outlined"
                color="primary"
                size="small"
                endIcon={<ExternalLink size={13} />}
                sx={{ textTransform: 'none' }}
              >
                @rahulnk04
              </Button>
              <Button
                component="a"
                href="https://www.instagram.com/scarlett.ankita/"
                target="_blank"
                rel="noopener noreferrer"
                variant="outlined"
                color="primary"
                size="small"
                endIcon={<ExternalLink size={13} />}
                sx={{ textTransform: 'none' }}
              >
                @scarlett.ankita
              </Button>
            </Stack>
          </Stack>
        </EditorialReveal>

        <Grid container spacing={{ xs: 3, md: 3.5 }} sx={{ alignItems: 'stretch', justifyContent: 'center' }}>
          {items.map((item, idx) => (
            <Grid key={item.id} size={{ xs: 12, sm: 6, md: 4 }}>
              <EditorialReveal delay={(idx % 3) * 0.06} yOffset={16}>
                {shouldMountEmbeds ? (
                  <InstagramEmbed url={item.url} title={item.title} maxWidth="100%" />
                ) : (
                  <Box
                    sx={{
                      width: '100%',
                      aspectRatio: '4 / 5',
                      bgcolor: 'background.paper',
                      border: '1px solid',
                      borderColor: 'divider',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      p: 3,
                      textAlign: 'center',
                    }}
                  >
                    <Typography variant="caption" color="text.secondary">
                      Loading Instagram post…
                    </Typography>
                  </Box>
                )}
              </EditorialReveal>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};
