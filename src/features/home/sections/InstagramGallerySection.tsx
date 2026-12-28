import React, { useEffect, useRef, useState } from "react";
import { Box, Button, Container, Grid, Stack, Typography } from "@mui/material";
import { ExternalLink } from "lucide-react";
import { SECTION_IDS, SOCIAL_MEDIA_ITEMS } from "../../../content";
import { InstagramEmbed } from "../../social-gallery/InstagramEmbed";
import { BotanicalDivider } from "../components/BotanicalDivider";
import { EditorialReveal } from "../components/EditorialReveal";
import { SectionBackdrop } from "../components/SectionBackdrop";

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
    if (!el || typeof IntersectionObserver === "undefined") {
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
      { rootMargin: "300px" },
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
        position: "relative",
        overflow: "hidden",
        scrollMarginTop: { xs: "64px", md: "72px" },
        py: { xs: 9, md: 13 },
        bgcolor: "#141D17",
        borderBottom: "1px solid",
        borderColor: "divider",
      }}
    >
      <SectionBackdrop
        imageUrl="/images/rahul-ranjan-nayak-ankita-behera-forest-walk-portrait.webp"
        opacity={0.85}
        darkScrim
      />
      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        <EditorialReveal>
          <Stack
            spacing={1.25}
            sx={{
              alignItems: "center",
              textAlign: "center",
              mb: { xs: 5, md: 7 },
              textShadow: "0 2px 14px rgba(0, 0, 0, 0.55)",
            }}
          >
            <Typography variant="decorative" sx={{ color: "#F5E3BC" }}>
              From Our Instagram
            </Typography>
            <Typography variant="h2" component="h2" sx={{ color: "#FFFDF9" }}>
              Instagram Gallery
            </Typography>
            <BotanicalDivider tone="gold" />
            <Stack
              direction="row"
              spacing={2}
              useFlexGap
              sx={{ pt: 1, flexWrap: "wrap", justifyContent: "center" }}
            >
              <Button
                component="a"
                href="https://www.instagram.com/rahulnk04/"
                target="_blank"
                rel="noopener noreferrer"
                variant="outlined"
                size="small"
                endIcon={<ExternalLink size={13} />}
                sx={{
                  textTransform: "none",
                  color: "#FFF8ED",
                  borderColor: "rgba(245, 227, 188, 0.55)",
                  bgcolor: "rgba(20, 29, 23, 0.38)",
                  backdropFilter: "blur(8px)",
                  "&:hover": {
                    borderColor: "#F5E3BC",
                    bgcolor: "rgba(20, 29, 23, 0.6)",
                  },
                }}
              >
                @rahulnk04
              </Button>
              <Button
                component="a"
                href="https://www.instagram.com/scarlett.ankita/"
                target="_blank"
                rel="noopener noreferrer"
                variant="outlined"
                size="small"
                endIcon={<ExternalLink size={13} />}
                sx={{
                  textTransform: "none",
                  color: "#FFF8ED",
                  borderColor: "rgba(245, 227, 188, 0.55)",
                  bgcolor: "rgba(20, 29, 23, 0.38)",
                  backdropFilter: "blur(8px)",
                  "&:hover": {
                    borderColor: "#F5E3BC",
                    bgcolor: "rgba(20, 29, 23, 0.6)",
                  },
                }}
              >
                @scarlett.ankita
              </Button>
            </Stack>
          </Stack>
        </EditorialReveal>

        <Grid
          container
          spacing={{ xs: 3, md: 3.5 }}
          sx={{ alignItems: "stretch", justifyContent: "center" }}
        >
          {items.map((item, idx) => (
            <Grid key={item.id} size={{ xs: 12, sm: 6, md: 4 }}>
              <EditorialReveal delay={(idx % 3) * 0.06} yOffset={16}>
                {shouldMountEmbeds ? (
                  <InstagramEmbed
                    url={item.url}
                    title={item.title}
                    maxWidth="100%"
                  />
                ) : (
                  <Box
                    sx={{
                      width: "100%",
                      aspectRatio: "4 / 5",
                      bgcolor: "background.paper",
                      border: "1px solid",
                      borderColor: "divider",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      p: 3,
                      textAlign: "center",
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
