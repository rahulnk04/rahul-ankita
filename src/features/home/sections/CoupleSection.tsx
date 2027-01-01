import React, { useRef } from "react";
import { Box, Container, Grid, Stack, Typography } from "@mui/material";
import { motion, useScroll, useTransform } from "motion/react";
import {
  COUPLE_PROFILES,
  HERO_MEDIA,
  SECTION_IDS,
  formatCoupleImageAlt,
  resolveAssetUrl,
} from "../../../content";
import { useReducedMotionPreference } from "../../../hooks/useReducedMotionPreference";
import { BotanicalDivider } from "../components/BotanicalDivider";
import { EditorialReveal } from "../components/EditorialReveal";
import { SectionBackdrop } from "../components/SectionBackdrop";

export const CoupleSection: React.FC = () => {
  const { groom, bride } = COUPLE_PROFILES;
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotionPreference();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const groomMatY = useTransform(scrollYProgress, [0, 1], [-18, 18]);
  const brideMatY = useTransform(scrollYProgress, [0, 1], [18, -18]);

  return (
    <Box
      ref={sectionRef}
      id={SECTION_IDS.couple}
      component="section"
      aria-label="Meet the Couple"
      sx={{
        position: "relative",
        overflow: "hidden",
        py: { xs: 9, md: 14 },
        bgcolor: "#141D17",
        borderBottom: "1px solid",
        borderColor: "divider",
      }}
    >
      <SectionBackdrop
        imageUrl={HERO_MEDIA.storySecondaryUrl}
        opacity={0.85}
        darkScrim
      />
      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        <EditorialReveal>
          <Stack
            spacing={1}
            sx={{
              alignItems: "center",
              textAlign: "center",
              mb: { xs: 6, md: 9 },
            }}
          >
            <Typography
              variant="decorative"
              sx={{
                color: "#F5E3BC",
                textShadow: "0 2px 14px rgba(0, 0, 0, 0.55)",
              }}
            >
              Two Hearts, One Promise
            </Typography>
            <Typography
              variant="h2"
              component="h2"
              sx={{
                color: "#FFFDF9",
                textShadow: "0 2px 16px rgba(0, 0, 0, 0.6)",
              }}
            >
              Meet Rahul &amp; Ankita
            </Typography>
            <BotanicalDivider tone="gold" />
          </Stack>
        </EditorialReveal>

        {/* Asymmetrical Editorial Spread */}
        <Grid
          container
          spacing={{ xs: 6, md: 8 }}
          sx={{ alignItems: "center" }}
        >
          {/* Groom Spread (left-weighted with sage accent mat) */}
          <Grid size={{ xs: 12, md: 6 }}>
            <EditorialReveal>
              <Box sx={{ position: "relative", pl: { xs: 2, md: 3 }, pb: 3 }}>
                <motion.div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 24,
                    bottom: 0,
                    width: "82%",
                    backgroundColor: "#E9EFE9",
                    border: "1px solid rgba(95, 113, 97, 0.25)",
                    y: prefersReducedMotion ? 0 : groomMatY,
                  }}
                />
                {groom.photoUrl ? (
                  <motion.div
                    whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                    transition={{ type: "spring", stiffness: 260, damping: 24 }}
                    style={{ position: "relative", zIndex: 1 }}
                  >
                    <Box
                      sx={{
                        p: 1,
                        bgcolor: "background.paper",
                        boxShadow: "0 20px 48px rgba(41, 37, 31, 0.1)",
                        overflow: "hidden",
                      }}
                    >
                      <Box
                        component="img"
                        loading="lazy"
                        src={resolveAssetUrl(groom.photoUrl)}
                        alt={
                          groom.photoAlt ??
                          formatCoupleImageAlt(
                            `${groom.name} (${groom.nickname})`,
                          )
                        }
                        sx={{
                          width: "100%",
                          aspectRatio: "4 / 5",
                          objectFit: "cover",
                          objectPosition: "50% 30%",
                          display: "block",
                          transition: "transform 600ms ease",
                          "&:hover": { transform: "scale(1.02)" },
                        }}
                      />
                    </Box>
                  </motion.div>
                ) : null}
              </Box>
              <Stack
                spacing={1}
                sx={{
                  mt: 2.5,
                  pl: { xs: 2, md: 3 },
                  textShadow: "0 2px 10px rgba(0, 0, 0, 0.55)",
                }}
              >
                <Typography
                  variant="overline"
                  sx={{
                    color: "#F5E3BC",
                    letterSpacing: "0.2em",
                    fontWeight: 700,
                  }}
                >
                  {groom.roleTitle}
                </Typography>
                <Typography
                  variant="h3"
                  component="h3"
                  sx={{ color: "#FFFDF9" }}
                >
                  {groom.name}{" "}
                  <Box
                    component="span"
                    sx={{
                      fontStyle: "italic",
                      color: "rgba(255, 248, 237, 0.82)",
                      fontWeight: 400,
                    }}
                  >
                    ({groom.nickname})
                  </Box>
                </Typography>
                <Typography
                  variant="body1"
                  sx={{ color: "rgba(255, 248, 237, 0.9)" }}
                >
                  {groom.profession}
                </Typography>
              </Stack>
            </EditorialReveal>
          </Grid>

          {/* Bride Spread (offset vertical cadence + champagne arch detail) */}
          <Grid size={{ xs: 12, md: 6 }}>
            <EditorialReveal delay={0.14}>
              <Box sx={{ pt: { md: 10 } }}>
                <Box sx={{ position: "relative", pr: { xs: 2, md: 3 }, pb: 3 }}>
                  <motion.div
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      right: 0,
                      top: 24,
                      bottom: 0,
                      width: "82%",
                      backgroundColor: "#F3E9D2",
                      border: "1px solid rgba(170, 122, 50, 0.25)",
                      y: prefersReducedMotion ? 0 : brideMatY,
                    }}
                  />
                  {bride.photoUrl ? (
                    <motion.div
                      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                      transition={{
                        type: "spring",
                        stiffness: 260,
                        damping: 24,
                      }}
                      style={{ position: "relative", zIndex: 1 }}
                    >
                      <Box
                        sx={{
                          p: 1,
                          bgcolor: "background.paper",
                          boxShadow: "0 20px 48px rgba(41, 37, 31, 0.1)",
                          overflow: "hidden",
                        }}
                      >
                        <Box
                          component="img"
                          loading="lazy"
                          src={resolveAssetUrl(bride.photoUrl)}
                          alt={
                            bride.photoAlt ??
                            formatCoupleImageAlt(
                              `${bride.name} (${bride.nickname})`,
                            )
                          }
                          sx={{
                            width: "100%",
                            aspectRatio: "4 / 5",
                            objectFit: "cover",
                            objectPosition: "50% 22%",
                            display: "block",
                            transition: "transform 600ms ease",
                            "&:hover": { transform: "scale(1.02)" },
                          }}
                        />
                      </Box>
                    </motion.div>
                  ) : null}
                </Box>
                <Stack
                  spacing={1}
                  sx={{
                    mt: 2.5,
                    pr: { xs: 2, md: 3 },
                    textShadow: "0 2px 10px rgba(0, 0, 0, 0.55)",
                  }}
                >
                  <Typography
                    variant="overline"
                    sx={{
                      color: "#F5E3BC",
                      letterSpacing: "0.2em",
                      fontWeight: 700,
                    }}
                  >
                    {bride.roleTitle}
                  </Typography>
                  <Typography
                    variant="h3"
                    component="h3"
                    sx={{ color: "#FFFDF9" }}
                  >
                    {bride.name}{" "}
                    <Box
                      component="span"
                      sx={{
                        fontStyle: "italic",
                        color: "rgba(255, 248, 237, 0.82)",
                        fontWeight: 400,
                      }}
                    >
                      ({bride.nickname})
                    </Box>
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{ color: "rgba(255, 248, 237, 0.9)" }}
                  >
                    {bride.profession}
                  </Typography>
                </Stack>
              </Box>
            </EditorialReveal>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};
