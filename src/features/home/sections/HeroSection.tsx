import React, { useEffect, useRef, useState } from "react";
import { Box, Button, Container, Grid, Stack, Typography } from "@mui/material";
import { differenceInSeconds } from "date-fns";
import { motion, useScroll, useTransform } from "motion/react";
import {
  HERO_MEDIA,
  SECTION_IDS,
  WEDDING_META,
  formatCoupleImageAlt,
  resolveAssetUrl,
} from "../../../content";
import { useScrollController } from "../../../experience/scroll/ScrollProvider";
import { useReducedMotionPreference } from "../../../hooks/useReducedMotionPreference";

export interface HeroSectionProps {}

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  hasPassed: boolean;
}

function getCountdownParts(targetISO: string): CountdownParts {
  const totalSeconds = differenceInSeconds(new Date(targetISO), new Date());
  if (totalSeconds <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, hasPassed: true };
  }
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    hasPassed: false,
  };
}

export const HeroSection: React.FC<HeroSectionProps> = () => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollToTarget } = useScrollController();
  const prefersReducedMotion = useReducedMotionPreference();
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    getCountdownParts(WEDDING_META.weddingDateISO),
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getCountdownParts(WEDDING_META.weddingDateISO));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const frameY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, prefersReducedMotion ? 0 : 40],
  );

  const countdownUnits = [
    { label: "Days", value: countdown.days },
    { label: "Hours", value: countdown.hours },
    { label: "Min", value: countdown.minutes },
    { label: "Sec", value: countdown.seconds },
  ];

  return (
    <Box
      id={SECTION_IDS.top}
      ref={heroRef}
      component="section"
      aria-label="Couple Hero"
      sx={{
        position: "relative",
        minHeight: { xs: "120vh", md: "100dvh" },
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        overflow: "hidden",
        bgcolor: "#1F2A22",
        pt: { xs: 10, md: 12 },
        pb: { xs: 6, md: 8 },
      }}
    >
      {/* Full-bleed Deep Forest Couple Photography */}
      <Box
        component="img"
        src={resolveAssetUrl(HERO_MEDIA.backdropUrl)}
        alt={formatCoupleImageAlt("Rahul and Ankita in the forest")}
        sx={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: { xs: "55% 42%", md: "60% 40%" },
          opacity: 0.58,
          pointerEvents: "none",
        }}
      />

      {/* Deep Forest & Warm Scrim */}
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(110deg, rgba(22, 31, 24, 0.88) 0%, rgba(22, 31, 24, 0.56) 52%, rgba(22, 31, 24, 0.34) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Main Asymmetrical Fine-Art Composition */}
      <Container
        maxWidth="lg"
        sx={{
          my: "auto",
          pt: { xs: 5, md: 7 },
          position: "relative",
          zIndex: 2,
        }}
      >
        <Grid
          container
          spacing={{ xs: 5, md: 8 }}
          sx={{ alignItems: "center" }}
        >
          <Grid size={{ xs: 12, md: 7 }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            >
              <Stack
                spacing={2.75}
                sx={{
                  alignItems: { xs: "center", md: "flex-start" },
                  textAlign: { xs: "center", md: "left" },
                }}
              >
                <Typography
                  variant="overline"
                  sx={{ color: "champagne.main", letterSpacing: "0.24em" }}
                >
                  {WEDDING_META.weddingDateDisplay} ·{" "}
                  {WEDDING_META.primaryLocation}
                </Typography>

                <Typography
                  variant="h1"
                  component="h1"
                  sx={{
                    color: "#FFF8ED",
                    fontSize: { xs: "3rem", sm: "4.1rem", md: "5.1rem" },
                    lineHeight: 0.98,
                  }}
                >
                  {WEDDING_META.groomDisplayName}
                  <Box
                    component="span"
                    sx={{
                      display: { xs: "block", md: "inline-block" },
                      fontFamily: '"Great Vibes", cursive',
                      color: "champagne.main",
                      fontSize: "0.68em",
                      mx: { xs: 0, md: 2 },
                      my: { xs: 0.35, md: 0 },
                    }}
                  >
                    &amp;
                  </Box>
                  <Box
                    component="span"
                    sx={{ display: "block", pl: { xs: 0, md: 6 } }}
                  >
                    {WEDDING_META.brideDisplayName}
                  </Box>
                </Typography>

                <Typography
                  variant="subtitle1"
                  sx={{
                    maxWidth: 460,
                    color: "rgba(255, 248, 237, 0.86)",
                    fontSize: "1.3rem",
                  }}
                >
                  {WEDDING_META.tagline}
                </Typography>

                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={2}
                  sx={{
                    pt: 0.5,
                    width: { xs: "100%", sm: "auto" },
                    alignItems: "center",
                    justifyContent: { xs: "center", md: "flex-start" },
                  }}
                >
                  <Button
                    variant="outlined"
                    onClick={() =>
                      scrollToTarget(`#${SECTION_IDS.ourStory}`, -72)
                    }
                    sx={{
                      color: "#FFF8ED",
                      borderColor: "rgba(255, 248, 237, 0.45)",
                      "&:hover": {
                        borderColor: "champagne.main",
                        bgcolor: "rgba(255, 248, 237, 0.1)",
                      },
                    }}
                  >
                    Explore Celebrations
                  </Button>
                </Stack>

                {/* Couple Instagram Profiles */}
                <Stack
                  spacing={0.5}
                  sx={{
                    pt: 0.75,
                    alignItems: { xs: "center", md: "flex-start" },
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: "0.72rem",
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: "rgba(248, 245, 239, 0.65)",
                      fontWeight: 500,
                    }}
                  >
                    Follow us on Instagram
                  </Typography>
                  <Stack
                    direction="row"
                    spacing={2.5}
                    useFlexGap
                    sx={{
                      flexWrap: "wrap",
                      alignItems: "center",
                      justifyContent: { xs: "center", md: "flex-start" },
                    }}
                  >
                  {[
                    {
                      handle: "@rahulnk04",
                      label: "Rahul on Instagram",
                      url: "https://www.instagram.com/rahulnk04/",
                    },
                    {
                      handle: "@scarlett.ankita",
                      label: "Ankita on Instagram",
                      url: "https://www.instagram.com/scarlett.ankita/",
                    },
                  ].map((profile) => (
                    <Button
                      key={profile.handle}
                      component="a"
                      href={profile.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="text"
                      size="small"
                      aria-label={profile.label}
                      startIcon={
                        <Box
                          component="svg"
                          viewBox="0 0 24 24"
                          sx={{ width: 15, height: 15 }}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.9"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <rect
                            width="20"
                            height="20"
                            x="2"
                            y="2"
                            rx="5"
                            ry="5"
                          />
                          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                        </Box>
                      }
                      sx={{
                        px: 0,
                        py: 0.25,
                        color: "champagne.main",
                        fontSize: "0.78rem",
                        letterSpacing: "0.08em",
                        textTransform: "none",
                        "&:hover": {
                          bgcolor: "transparent",
                          color: "#FFF8ED",
                        },
                      }}
                    >
                      {profile.handle}
                    </Button>
                  ))}
                  </Stack>
                </Stack>
              </Stack>
            </motion.div>
          </Grid>

          {/* Arch-framed Couple Portrait (non-rectangular editorial silhouette) */}
          <Grid size={{ xs: 12, md: 5 }}>
            <motion.div style={{ y: frameY }}>
              <Box
                sx={{
                  position: "relative",
                  maxWidth: { xs: 340, md: 410 },
                  mx: "auto",
                  "&::before": {
                    content: '""',
                    position: "absolute",
                    inset: -10,
                    borderRadius: "220px 220px 10px 10px",
                    border: "1px solid rgba(232, 217, 188, 0.35)",
                    pointerEvents: "none",
                  },
                }}
              >
                <Box
                  component="img"
                  src={resolveAssetUrl(HERO_MEDIA.portraitUrl)}
                  alt={formatCoupleImageAlt(
                    "Rahul and Ankita pre-wedding portrait",
                  )}
                  sx={{
                    width: "100%",
                    aspectRatio: "4 / 5",
                    objectFit: "cover",
                    objectPosition: "50% 35%",
                    borderRadius: "220px 220px 6px 6px",
                    display: "block",
                    boxShadow: "0 28px 64px rgba(0, 0, 0, 0.45)",
                  }}
                />
              </Box>
            </motion.div>
          </Grid>
        </Grid>
      </Container>

      {/* Integrated Centered Four-Column Editorial Countdown */}
      <Box
        sx={{
          position: "relative",
          zIndex: 2,
          width: "100%",
          mt: { xs: 5, md: 7 },
          pt: { xs: 4.5, md: 6 },
          pb: { xs: 1, md: 2 },
          background:
            "linear-gradient(180deg, rgba(16, 22, 18, 0) 0%, rgba(16, 22, 18, 0.52) 38%, rgba(16, 22, 18, 0.76) 100%)",
        }}
      >
        <Container maxWidth="lg">
          <Stack
            spacing={{ xs: 2.5, md: 3.5 }}
            sx={{
              pt: { xs: 3, md: 4 },
              borderTop: "1px solid rgba(232, 217, 188, 0.28)",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <Typography
              variant="overline"
              sx={{
                color: "champagne.main",
                letterSpacing: { xs: "0.2em", md: "0.26em" },
                fontSize: { xs: "0.7rem", md: "0.8rem" },
                fontWeight: 600,
                textShadow: "0 2px 12px rgba(0, 0, 0, 0.55)",
              }}
            >
              {countdown.hasPassed
                ? "The Wedding Celebrations Have Begun"
                : "Counting Down to Our Forever"}
            </Typography>

            {!countdown.hasPassed ? (
              <Box
                sx={{
                  width: "100%",
                  maxWidth: 880,
                  display: "grid",
                  gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
                  alignItems: "center",
                }}
              >
                {countdownUnits.map((unit, index) => (
                  <Stack
                    key={unit.label}
                    spacing={{ xs: 0.75, md: 1 }}
                    sx={{
                      alignItems: "center",
                      justifyContent: "center",
                      px: { xs: 0.75, sm: 2, md: 3 },
                      py: { xs: 0.5, md: 1 },
                      borderRight:
                        index < countdownUnits.length - 1
                          ? "1px solid rgba(232, 217, 188, 0.28)"
                          : "none",
                    }}
                  >
                    <Typography
                      component="p"
                      sx={{
                        fontFamily: '"Cormorant Garamond", Georgia, serif',
                        fontWeight: 500,
                        fontSize: { xs: "2.35rem", sm: "3rem", md: "4.5rem" },
                        lineHeight: 1,
                        color: "#FFF8ED",
                        fontVariantNumeric: "tabular-nums lining-nums",
                        fontFeatureSettings: '"tnum" 1, "lnum" 1',
                        textShadow: "0 4px 18px rgba(0, 0, 0, 0.5)",
                      }}
                    >
                      {String(unit.value).padStart(2, "0")}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{
                        fontFamily: '"Manrope", sans-serif',
                        fontWeight: 600,
                        color: "champagne.main",
                        letterSpacing: { xs: "0.14em", md: "0.2em" },
                        textTransform: "uppercase",
                        fontSize: {
                          xs: "0.62rem",
                          sm: "0.7rem",
                          md: "0.75rem",
                        },
                        textShadow: "0 1px 10px rgba(0, 0, 0, 0.5)",
                      }}
                    >
                      {unit.label}
                    </Typography>
                  </Stack>
                ))}
              </Box>
            ) : null}
          </Stack>
        </Container>
      </Box>
    </Box>
  );
};
