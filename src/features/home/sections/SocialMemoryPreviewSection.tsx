import React, { useState } from "react";
import { Box, Button, Container, Stack, Typography } from "@mui/material";
import { ArrowRight, ExternalLink } from "lucide-react";
import {
  EXPERIMENTAL_INVITATION_REEL_POC,
  SECTION_IDS,
  SOCIAL_MEDIA_ITEMS,
  formatCoupleImageAlt,
} from "../../../content";
import { useScrollController } from "../../../experience/scroll/ScrollProvider";
import { BotanicalDivider } from "../components/BotanicalDivider";
import { EditorialReveal } from "../components/EditorialReveal";

/**
 * Curated Social Memory Wall section with the invitation Reel playing silently
 * as a full-bleed background <video> behind the centered editorial content.
 */
export const SocialMemoryPreviewSection: React.FC = () => {
  const { scrollToTarget } = useScrollController();
  const [videoFailed, setVideoFailed] = useState(false);

  const featuredReel = SOCIAL_MEDIA_ITEMS[0];

  return (
    <Box
      id={SECTION_IDS.memories}
      component="section"
      aria-label="Social Memory Wall"
      sx={{
        position: "relative",
        scrollMarginTop: { xs: "64px", md: "72px" },
        py: { xs: 11, md: 16 },
        bgcolor: "#1F2A22",
        color: "#FFF8ED",
        overflow: "hidden",
        borderBottom: "1px solid",
        borderColor: "divider",
      }}
    >
      {/* Silent Background Video (same native <video> source as intro) */}
      {!videoFailed ? (
        <Box
          component="video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={EXPERIMENTAL_INVITATION_REEL_POC.posterUrl}
          onError={() => setVideoFailed(true)}
          aria-hidden="true"
          sx={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "50% 42%",
            pointerEvents: "none",
          }}
        >
          <source
            src={EXPERIMENTAL_INVITATION_REEL_POC.videoUrl}
            type="video/mp4"
          />
        </Box>
      ) : (
        <Box
          component="img"
          src={EXPERIMENTAL_INVITATION_REEL_POC.posterUrl}
          alt={formatCoupleImageAlt("Rahul and Ankita Wedding Film Backdrop")}
          aria-hidden="true"
          sx={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "50% 42%",
            pointerEvents: "none",
          }}
        />
      )}

      {/* Subtle cinematic dark overlay for text legibility */}
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 50%, rgba(18, 24, 20, 0.54) 0%, rgba(18, 24, 20, 0.78) 100%)",
          pointerEvents: "none",
        }}
      />

      <Container
        maxWidth="md"
        sx={{ position: "relative", zIndex: 2, textAlign: "center" }}
      >
        <EditorialReveal>
          <Stack spacing={2.5} sx={{ alignItems: "center" }}>
            <Typography
              variant="overline"
              sx={{
                color: "#F5E3BC",
                letterSpacing: "0.24em",
                fontWeight: 600,
                textShadow: "0 2px 10px rgba(0, 0, 0, 0.55)",
              }}
            >
              Social Memory Wall
            </Typography>

            <Typography
              variant="h2"
              component="h2"
              sx={{
                color: "#FFF8ED",
                textShadow: "0 2px 16px rgba(0, 0, 0, 0.55)",
              }}
            >
              Every Moment, A Memory
            </Typography>

            <BotanicalDivider tone="gold" />

            <Typography
              variant="body1"
              sx={{
                maxWidth: 560,
                color: "rgba(255, 248, 237, 0.92)",
                textShadow: "0 1px 10px rgba(0, 0, 0, 0.55)",
              }}
            >
              Selected Reels, engagement moments, and celebrations from our
              shared journey—curated into one editorial collection.
            </Typography>

            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              sx={{ pt: 1.5, justifyContent: "center", alignItems: "center" }}
            >
              <Button
                variant="contained"
                color="primary"
                onClick={() => scrollToTarget(`#${SECTION_IDS.gallery}`, -72)}
                endIcon={<ArrowRight size={16} />}
                sx={{ border: "1px solid rgba(232, 217, 188, 0.55)" }}
              >
                Explore Photo Gallery
              </Button>
              {featuredReel ? (
                <Button
                  component="a"
                  href={featuredReel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outlined"
                  endIcon={<ExternalLink size={15} />}
                  sx={{
                    color: "#FFF8ED",
                    borderColor: "rgba(255, 248, 237, 0.5)",
                    "&:hover": {
                      borderColor: "champagne.main",
                      bgcolor: "rgba(255, 248, 237, 0.12)",
                    },
                  }}
                >
                  View on Instagram
                </Button>
              ) : null}
            </Stack>
          </Stack>
        </EditorialReveal>
      </Container>
    </Box>
  );
};
