import React from "react";
import { Box, Button, Container, Stack, Typography } from "@mui/material";
import { motion } from "motion/react";
import { RotateCcw } from "lucide-react";
import { Link as RouterLink } from "react-router-dom";
import {
  HERO_MEDIA,
  ROUTES,
  SECTION_IDS,
  WEDDING_META,
  formatCoupleImageAlt,
  resolveAssetUrl,
} from "../../../content";
import { useScrollController } from "../../../experience/scroll/ScrollProvider";
import { useCountdown } from "../../../hooks/useCountdown";
import { EditorialReveal } from "../components/EditorialReveal";

export interface ClosingInvitationSectionProps {
  onReplayOpening: () => void;
}

export const ClosingInvitationSection: React.FC<
  ClosingInvitationSectionProps
> = ({ onReplayOpening }) => {
  const { scrollToTarget } = useScrollController();
  const countdown = useCountdown(WEDDING_META.weddingDateISO);

  const countdownUnits = [
    { label: "Days", value: countdown.days },
    { label: "Hours", value: countdown.hours },
    { label: "Min", value: countdown.minutes },
    { label: "Sec", value: countdown.seconds },
  ];

  return (
    <Box
      id={SECTION_IDS.invitation}
      component="section"
      aria-label="Closing Invitation"
      sx={{
        position: "relative",
        pt: { xs: 11, md: 15 },
        pb: { xs: "calc(100px + env(safe-area-inset-bottom))", md: 15 },
        bgcolor: "#1F2A22",
        color: "#FFF8ED",
        textAlign: "center",
        overflow: "hidden",
      }}
    >
      <Box
        component="img"
        loading="lazy"
        src={resolveAssetUrl(HERO_MEDIA.closingBackdropUrl)}
        alt={formatCoupleImageAlt("Rahul and Ankita Closing Portrait Backdrop")}
        aria-hidden="true"
        sx={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "50% 45%",
          opacity: 0.35,
          pointerEvents: "none",
        }}
      />

      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 50%, rgba(25, 22, 18, 0.45) 0%, rgba(25, 22, 18, 0.78) 100%)",
          pointerEvents: "none",
        }}
      />

      <Container maxWidth="md" sx={{ position: "relative", zIndex: 2 }}>
        <EditorialReveal>
          <Stack spacing={3} sx={{ alignItems: "center" }}>
            <Typography variant="decorative" sx={{ color: "champagne.main" }}>
              With love from both families
            </Typography>
            <Typography variant="h2" component="h2" sx={{ color: "#FFF8ED" }}>
              Join Us in Celebration
            </Typography>
            <Typography
              variant="body1"
              sx={{ maxWidth: 520, color: "rgba(255, 248, 237, 0.85)" }}
            >
              {WEDDING_META.coupleDisplayName} ·{" "}
              {WEDDING_META.weddingDateDisplay} · {WEDDING_META.primaryLocation}
            </Typography>

            {/* Big Centered Four-Column Footer Countdown */}
            <Box
              sx={{
                width: "100%",
                maxWidth: 820,
                pt: { xs: 2, md: 3 },
                pb: { xs: 1, md: 1.5 },
                borderTop: "1px solid rgba(232, 217, 188, 0.28)",
                borderBottom: "1px solid rgba(232, 217, 188, 0.28)",
              }}
            >
              {countdown.hasPassed ? (
                <Stack spacing={0.5} sx={{ alignItems: "center", py: 1.5 }}>
                  <Typography
                    variant="decorative"
                    sx={{
                      color: "#F5E3BC",
                      fontSize: { xs: "1.8rem", md: "2.3rem" },
                    }}
                  >
                    And Our Forever Begins…
                  </Typography>
                  <Typography
                    variant="overline"
                    sx={{
                      color: "#FFF8ED",
                      letterSpacing: "0.2em",
                      fontWeight: 600,
                    }}
                  >
                    Together since 29 January 2027
                  </Typography>
                </Stack>
              ) : (
                <Stack
                  spacing={{ xs: 2, md: 2.5 }}
                  sx={{ alignItems: "center", py: 1 }}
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
                    Counting Down to Our Forever
                  </Typography>
                  <Box
                    sx={{
                      width: "100%",
                      display: "grid",
                      gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
                      alignItems: "center",
                    }}
                  >
                    {countdownUnits.map((unit, index) => (
                      <motion.div
                        key={unit.label}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{
                          duration: 0.55,
                          delay: index * 0.08,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        <Stack
                          spacing={{ xs: 0.5, md: 0.75 }}
                          sx={{
                            alignItems: "center",
                            justifyContent: "center",
                            px: { xs: 0.75, sm: 2, md: 3 },
                            py: { xs: 0.5, md: 0.75 },
                            borderRight:
                              index < countdownUnits.length - 1
                                ? "1px solid rgba(232, 217, 188, 0.28)"
                                : "none",
                          }}
                        >
                          <Typography
                            component="p"
                            sx={{
                              fontFamily:
                                '"Cormorant Garamond", Georgia, serif',
                              fontWeight: 500,
                              fontSize: {
                                xs: "2.35rem",
                                sm: "3rem",
                                md: "4.5rem",
                              },
                              lineHeight: 1,
                              color: "#FFF8ED",
                              fontVariantNumeric: "tabular-nums lining-nums",
                              fontFeatureSettings: '"tnum" 1, "lnum" 1',
                              textShadow: "0 4px 18px rgba(0, 0, 0, 0.55)",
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
                            }}
                          >
                            {unit.label}
                          </Typography>
                        </Stack>
                      </motion.div>
                    ))}
                  </Box>
                </Stack>
              )}
            </Box>

            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={1.5}
              sx={{ pt: 2, justifyContent: "center", flexWrap: "wrap" }}
            >
              <Button
                component={RouterLink}
                to={ROUTES.invite}
                variant="contained"
                color="primary"
                sx={{ border: "1px solid rgba(232, 217, 188, 0.55)" }}
              >
                Main Invitation
              </Button>
              <Button
                component={RouterLink}
                to={ROUTES.inviteGroom}
                variant="outlined"
                sx={{
                  color: "#FFF8ED",
                  borderColor: "rgba(255, 248, 237, 0.45)",
                  "&:hover": {
                    borderColor: "champagne.main",
                    bgcolor: "rgba(255, 248, 237, 0.1)",
                  },
                }}
              >
                Groom&apos;s Invitation
              </Button>
              <Button
                component={RouterLink}
                to={ROUTES.inviteBride}
                variant="outlined"
                sx={{
                  color: "#FFF8ED",
                  borderColor: "rgba(255, 248, 237, 0.45)",
                  "&:hover": {
                    borderColor: "champagne.main",
                    bgcolor: "rgba(255, 248, 237, 0.1)",
                  },
                }}
              >
                Bride&apos;s Invitation
              </Button>
              <Button
                variant="text"
                onClick={() => scrollToTarget(`#${SECTION_IDS.ourStory}`, -72)}
                sx={{ color: "champagne.main" }}
              >
                Wedding Schedule
              </Button>
            </Stack>

            <Box sx={{ pt: 3 }}>
              <Button
                variant="text"
                size="small"
                onClick={onReplayOpening}
                startIcon={<RotateCcw size={14} />}
                sx={{ color: "rgba(255, 248, 237, 0.78)" }}
              >
                Replay 3D Invitation
              </Button>
            </Box>
          </Stack>
        </EditorialReveal>
      </Container>
    </Box>
  );
};
