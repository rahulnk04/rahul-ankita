import React, { lazy, useCallback, useEffect, useRef, useState } from "react";
import { Box, Button, Container, Stack, Typography } from "@mui/material";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";
import {
  COUPLE_PROFILES,
  EXPERIMENTAL_INVITATION_REEL_POC,
  WEDDING_META,
} from "../../content";
import { SceneBoundary } from "../../experience/three/SceneBoundary";
import { useAudio } from "../../experience/audio/AudioProvider";
import { useDeviceCapabilities } from "../../hooks/useDeviceCapabilities";
import { useReducedMotionPreference } from "../../hooks/useReducedMotionPreference";
import { MusicControl } from "../music/MusicControl";
import { DirectMediaVideo } from "../social-gallery/DirectMediaVideo";
import { EnvelopeFallback } from "./components/EnvelopeFallback";
import { StationeryBackdrop } from "./components/StationeryBackdrop";
import { WeddingCountdown } from "./components/WeddingCountdown";
import type { OpeningStage } from "./scene/EnvelopeScene";

const loadEnvelopeScene = () => import("./scene/EnvelopeScene");
const EnvelopeScene = lazy(loadEnvelopeScene);

export interface InvitationOpeningProps {
  onComplete: () => void;
}

/**
 * Phase 4.7 Cinematic Landing -> One-Click Floating Envelope Entrance ->
 * Card Emergence (1.55s) -> Full-Screen Wedding Film -> Celebration.
 */
export const InvitationOpening: React.FC<InvitationOpeningProps> = ({
  onComplete,
}) => {
  const [stage, setStage] = useState<OpeningStage>("landing");
  const [isHovered, setIsHovered] = useState(false);
  const { isCoarsePointer } = useDeviceCapabilities();
  const prefersReducedMotion = useReducedMotionPreference();
  const containerRef = useRef<HTMLElement | null>(null);
  const { startCelebrationMusic, resumeAfterVideo } = useAudio();

  const stopInvitationVideo = useCallback(() => {
    const videos = containerRef.current?.querySelectorAll("video");
    videos?.forEach((video) => {
      if (!video.paused) {
        video.pause();
      }
    });
  }, []);

  const handleExitInvitation = useCallback(() => {
    stopInvitationVideo();
    resumeAfterVideo();
    onComplete();
  }, [onComplete, resumeAfterVideo, stopInvitationVideo]);

  // Dynamically set --page-background to #20342C while the cinematic introduction
  // is active (including replay), restoring #F8F5EF on exit.
  // Omit solid theme-color tinting during the opening so Safari lets the
  // full-bleed fixed photo/video extend behind the Dynamic Island & bottom bar.
  useEffect(() => {
    if (typeof document === "undefined") {
      return undefined;
    }
    const htmlEl = document.documentElement;
    const themeMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');

    htmlEl.style.setProperty("--page-background", "#20342C");
    if (themeMeta) {
      themeMeta.remove();
    }

    return () => {
      htmlEl.style.setProperty("--page-background", "#F8F5EF");
    };
  }, []);

  // Also apply the landing backdrop photograph to body during landing/envelope
  // stages so iOS 26 Safari Liquid Glass bars sample the photo instead of solid #20342C.
  useEffect(() => {
    if (typeof document === "undefined") {
      return undefined;
    }
    const bodyEl = document.body;
    if (stage !== "reel-revealed") {
      bodyEl.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url("${process.env.PUBLIC_URL}/images/envelope-background.jpg")`;
      bodyEl.style.backgroundSize = "cover";
      bodyEl.style.backgroundPosition = "52% 48%";
      bodyEl.style.backgroundRepeat = "no-repeat";
    } else {
      bodyEl.style.backgroundImage = "";
    }

    return () => {
      bodyEl.style.backgroundImage = "";
      bodyEl.style.backgroundSize = "";
      bodyEl.style.backgroundPosition = "";
      bodyEl.style.backgroundRepeat = "";
    };
  }, [stage]);

  // Preload 3D scene chunk and invitation card image on initial landing mount.
  useEffect(() => {
    void loadEnvelopeScene();
    if (typeof Image !== "undefined") {
      const preloadCard = new Image();
      preloadCard.src = `${process.env.PUBLIC_URL}/images/envelope-reference.jpg`;
    }
  }, []);

  const handleActivate = useCallback(() => {
    if (stage !== "landing" && stage !== "sealed") {
      return;
    }
    if (prefersReducedMotion) {
      setStage("reel-revealed");
      return;
    }
    void startCelebrationMusic();
    setStage("envelope-entering");
  }, [prefersReducedMotion, stage, startCelebrationMusic]);

  // One-click automatic choreography:
  // envelope-entering (750ms) -> opening (950ms) -> card-revealed (1550ms) -> reel-revealed
  useEffect(() => {
    if (stage === "envelope-entering") {
      const openTimer = window.setTimeout(() => {
        setStage("opening");
      }, 750);
      return () => window.clearTimeout(openTimer);
    }
    if (stage === "opening") {
      const cardTimer = window.setTimeout(() => {
        setStage("card-revealed");
      }, 950);
      return () => window.clearTimeout(cardTimer);
    }
    if (stage === "card-revealed") {
      const reelTimer = window.setTimeout(() => {
        setStage("reel-revealed");
      }, 1550);
      return () => window.clearTimeout(reelTimer);
    }
    return undefined;
  }, [stage]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleExitInvitation();
      } else if (
        (event.key === "Enter" || event.key === " ") &&
        stage === "landing" &&
        document.activeElement === document.body
      ) {
        event.preventDefault();
        handleActivate();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleActivate, handleExitInvitation, stage]);

  const showFilmCanvas = stage === "reel-revealed";
  const showEnvelopeStage = stage !== "landing" && !showFilmCanvas;

  return (
    <motion.section
      ref={containerRef}
      aria-label="Wedding Invitation Opening"
      initial={false}
      exit={{
        opacity: 0,
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
      }}
      style={{
        position: "relative",
        width: "100%",
        minHeight: "100dvh",
      }}
    >
      <Box
        sx={{
          position: "relative",
          width: "100%",
          minHeight: "100dvh",
          bgcolor: "transparent",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* Full-screen Background Photograph (Stages: landing -> card-revealed) */}
        {!showFilmCanvas ? <StationeryBackdrop /> : null}

        {/* Full-screen Video Canvas (preloads on click, fades in at Stage D) */}
        {stage !== "landing" ? (
          <motion.div
            initial={false}
            animate={{ opacity: showFilmCanvas ? 1 : 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 1,
              pointerEvents: showFilmCanvas ? "auto" : "none",
            }}
          >
            <DirectMediaVideo
              variant="fullscreen"
              videoUrl={EXPERIMENTAL_INVITATION_REEL_POC.videoUrl}
              posterUrl={EXPERIMENTAL_INVITATION_REEL_POC.posterUrl}
              originalUrl={EXPERIMENTAL_INVITATION_REEL_POC.originalUrl}
              title="Rahul & Ankita — Wedding Invitation Film"
              shouldAutoplay={showFilmCanvas}
            />
            {/* Subtle lower gradient over video for countdown & CTA readability */}
            <Box
              aria-hidden="true"
              sx={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                height: { xs: "46%", md: "40%" },
                background:
                  "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.25) 45%, rgba(0, 0, 0, 0.62) 100%)",
                pointerEvents: "none",
              }}
            />
          </motion.div>
        ) : null}

        {/* Top Editorial Bar */}
        <Container
          maxWidth="lg"
          sx={{
            pt: { xs: "calc(22px + env(safe-area-inset-top))", md: 4.5 },
            px: { xs: 3, md: 5 },
            zIndex: 5,
            position: "relative",
            pointerEvents: "none",
          }}
        >
          <Stack
            direction="row"
            sx={{
              alignItems: "center",
              justifyContent: "space-between",
              pointerEvents: "auto",
            }}
          >
            {showFilmCanvas ? (
              <Stack spacing={0.25}>
                <Typography
                  variant="overline"
                  sx={{
                    color: "background.default",
                    letterSpacing: "0.22em",
                    textShadow: "0 1px 10px rgba(0,0,0,0.45)",
                  }}
                >
                  {WEDDING_META.coupleDisplayName.toUpperCase()}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    color: "champagne.main",
                    letterSpacing: "0.18em",
                    textShadow: "0 1px 8px rgba(0,0,0,0.45)",
                  }}
                >
                  {WEDDING_META.weddingDateDisplay.toUpperCase()}
                </Typography>
              </Stack>
            ) : (
              <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Typography
                  variant="overline"
                  sx={{
                    color: "#FFF8ED",
                    letterSpacing: "0.18em",
                    display: { xs: "none", sm: "block" },
                    textShadow: "0 1px 10px rgba(0, 0, 0, 0.45)",
                  }}
                >
                  {WEDDING_META.weddingDateDisplay} ·{" "}
                  {WEDDING_META.primaryLocation}
                </Typography>
                <MusicControl compact tone="light" />
              </Stack>
            )}

            <Button
              variant="text"
              onClick={handleExitInvitation}
              aria-label="Skip invitation intro and enter website"
              sx={{
                px: 1.5,
                py: 0.75,
                color: "#FFF8ED",
                letterSpacing: "0.14em",
                textShadow: "0 1px 8px rgba(0, 0, 0, 0.45)",
                "&:hover": {
                  bgcolor: "rgba(255, 248, 237, 0.14)",
                },
              }}
            >
              Skip Intro
            </Button>
          </Stack>
        </Container>

        {/* Sacred Invocation — Upper Center below Navigation Controls (Landing only) */}
        <AnimatePresence>
          {stage === "landing" ? (
            <Box
              sx={{
                position: "relative",
                zIndex: 4,
                pt: { xs: 0.25, md: 1 },
                px: 2,
                textAlign: "center",
                pointerEvents: "none",
              }}
            >
              <motion.div
                key="sacred-invocation"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8, transition: { duration: 0.3 } }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              >
                <Stack spacing={0.4} sx={{ alignItems: "center" }}>
                  <Typography
                    sx={{
                      fontFamily: '"Noto Sans Devanagari", "Cormorant Garamond", serif',
                      fontWeight: 500,
                      color: "#F5E3BC",
                      fontSize: { xs: "0.92rem", sm: "1.02rem", md: "1.14rem" },
                      letterSpacing: "0.04em",
                      lineHeight: 1.35,
                      textShadow: "0 2px 12px rgba(0, 0, 0, 0.7)",
                    }}
                  >
                    ॐ नमो भगवते वासुदेवाय
                  </Typography>

                  <Stack
                    direction="row"
                    spacing={1}
                    sx={{ alignItems: "center", justifyContent: "center" }}
                  >
                    <Box
                      sx={{
                        width: { xs: 28, md: 40 },
                        height: "1px",
                        background:
                          "linear-gradient(to right, transparent, #F5E3BC)",
                      }}
                    />
                    <Box
                      sx={{
                        width: 4,
                        height: 4,
                        transform: "rotate(45deg)",
                        bgcolor: "#F5E3BC",
                      }}
                    />
                    <Box
                      sx={{
                        width: { xs: 28, md: 40 },
                        height: "1px",
                        background:
                          "linear-gradient(to left, transparent, #F5E3BC)",
                      }}
                    />
                  </Stack>

                  <Typography
                    sx={{
                      fontFamily: '"Cormorant Garamond", Georgia, serif',
                      fontStyle: "italic",
                      fontWeight: 600,
                      color: "#F5E3BC",
                      fontSize: { xs: "0.8rem", sm: "0.86rem", md: "0.94rem" },
                      letterSpacing: "0.14em",
                      textShadow: "0 2px 12px rgba(0, 0, 0, 0.68)",
                    }}
                  >
                    Om Namo Bhagavate Vasudevaya
                  </Typography>
                </Stack>
              </motion.div>
            </Box>
          ) : null}
        </AnimatePresence>

        {/* Mobile-only Upper Landing Composition (below top bar, above couple's faces) */}
        <AnimatePresence>
          {stage === "landing" ? (
            <Box
              sx={{
                display: { xs: "block", md: "none" },
                position: "relative",
                zIndex: 4,
                pt: 1.5,
                px: 2,
                pointerEvents: "none",
              }}
            >
              <motion.div
                key="mobile-landing-identity"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10, transition: { duration: 0.35 } }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <Stack
                  spacing={0.5}
                  sx={{ alignItems: "center", textAlign: "center" }}
                >
                  <Typography
                    variant="overline"
                    sx={{
                      color: "#FFF8ED",
                      fontWeight: 600,
                      fontSize: "0.64rem",
                      letterSpacing: "0.2em",
                      textShadow: "0 2px 10px rgba(0, 0, 0, 0.65)",
                    }}
                  >
                    Together with our families
                  </Typography>

                  <Typography
                    variant="decorative"
                    sx={{
                      fontFamily: '"Great Vibes", cursive',
                      color: "#F5E3BC",
                      fontSize: "clamp(1.35rem, 5.2vw, 1.75rem)",
                      lineHeight: 1.15,
                      textShadow: "0 2px 12px rgba(0, 0, 0, 0.68)",
                    }}
                  >
                    Our Forever Begins Here
                  </Typography>

                  <Typography
                    component="h1"
                    sx={{
                      fontFamily: '"Cormorant Garamond", Georgia, serif',
                      fontWeight: 500,
                      fontSize: "clamp(1.65rem, 7vw, 2.25rem)",
                      lineHeight: 1.04,
                      letterSpacing: "0.02em",
                      color: "#FFF8ED",
                      textShadow: "0 2px 16px rgba(0, 0, 0, 0.65)",
                      pt: 0.25,
                    }}
                  >
                    <Box component="span" sx={{ display: "block" }}>
                      {COUPLE_PROFILES.groom.name.replace("Sri ", "")} (
                      {COUPLE_PROFILES.groom.nickname})
                    </Box>
                    <Box
                      component="span"
                      sx={{
                        display: "block",
                        fontFamily: '"Great Vibes", cursive',
                        color: "#F5E3BC",
                        fontSize: "1.05em",
                        lineHeight: 0.9,
                        my: 0.2,
                        fontWeight: 400,
                      }}
                    >
                      &amp;
                    </Box>
                    <Box component="span" sx={{ display: "block" }}>
                      {COUPLE_PROFILES.bride.name.replace("Srimati ", "")} (
                      {COUPLE_PROFILES.bride.nickname})
                    </Box>
                  </Typography>

                  <Typography
                    variant="caption"
                    sx={{
                      fontFamily: '"Manrope", sans-serif',
                      fontWeight: 600,
                      color: "#F5E3BC",
                      fontSize: "0.74rem",
                      letterSpacing: "0.16em",
                      pt: 0.5,
                      textShadow: "0 2px 10px rgba(0, 0, 0, 0.65)",
                    }}
                  >
                    {WEDDING_META.weddingDateDisplay} ·{" "}
                    {WEDDING_META.primaryLocation}
                  </Typography>
                </Stack>
              </motion.div>
            </Box>
          ) : null}
        </AnimatePresence>

        {/* Centerpiece: Clear photo on landing, 3D Envelope on activation */}
        <Box
          sx={{
            position: "relative",
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 2,
            px: 2,
            pointerEvents:
              showFilmCanvas || stage === "landing" ? "none" : "auto",
          }}
        >
          {showEnvelopeStage ? (
            <motion.div
              key="envelope-canvas-wrap"
              initial={{ opacity: 0, y: 32, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Box
                sx={{
                  width: "100%",
                  height: { xs: "48vh", sm: "54vh", md: "58vh" },
                  minHeight: 300,
                  maxHeight: 540,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <SceneBoundary
                  fallback={
                    <EnvelopeFallback
                      stage={stage}
                      onActivate={handleActivate}
                    />
                  }
                  loadingFallback={
                    <EnvelopeFallback
                      stage={stage}
                      onActivate={handleActivate}
                    />
                  }
                >
                  <EnvelopeScene
                    stage={stage}
                    isHovered={isHovered}
                    isMobile={isCoarsePointer}
                    onActivate={handleActivate}
                    onHoverChange={setIsHovered}
                  />
                </SceneBoundary>
              </Box>
            </motion.div>
          ) : null}
        </Box>

        {/* Bottom Overlay: Lower-Third Landing Composition OR Stage D Film CTA */}
        <Container
          maxWidth="md"
          sx={{
            pb: { xs: "calc(36px + env(safe-area-inset-bottom))", md: 7 },
            textAlign: "center",
            zIndex: 5,
            position: "relative",
            pointerEvents: "none",
          }}
        >
          <AnimatePresence mode="wait">
            {stage === "landing" ? (
              <motion.div
                key="landing-lower-third"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10, transition: { duration: 0.35 } }}
                transition={{
                  duration: 0.75,
                  delay: 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ pointerEvents: "auto" }}
              >
                <Stack spacing={1.25} sx={{ alignItems: "center" }}>
                  <Typography
                    variant="overline"
                    sx={{
                      display: { xs: "none", md: "block" },
                      fontFamily: '"Manrope", sans-serif',
                      fontWeight: 600,
                      color: "#FFF8ED",
                      letterSpacing: "0.22em",
                      textShadow: "0 2px 12px rgba(0, 0, 0, 0.65)",
                    }}
                  >
                    Together with our families
                  </Typography>

                  <Typography
                    variant="decorative"
                    sx={{
                      display: { xs: "none", md: "block" },
                      fontFamily: '"Great Vibes", cursive',
                      color: "#F5E3BC",
                      fontSize: "2.15rem",
                      lineHeight: 1.1,
                      textShadow: "0 2px 14px rgba(0, 0, 0, 0.65)",
                    }}
                  >
                    Our Forever Begins Here
                  </Typography>

                  <Typography
                    variant="h1"
                    component="h1"
                    sx={{
                      display: { xs: "none", md: "block" },
                      fontFamily: '"Cormorant Garamond", Georgia, serif',
                      fontWeight: 500,
                      fontSize: "3.5rem",
                      lineHeight: 1.1,
                      letterSpacing: "0.02em",
                      color: "#FFF8ED",
                      textShadow: "0 2px 18px rgba(0, 0, 0, 0.65)",
                    }}
                  >
                    {COUPLE_PROFILES.groom.name.replace("Sri ", "")} (
                    {COUPLE_PROFILES.groom.nickname})
                    <Box
                      component="span"
                      sx={{
                        fontFamily: '"Great Vibes", cursive',
                        color: "#F5E3BC",
                        fontSize: "1.12em",
                        mx: 1.5,
                        fontWeight: 400,
                      }}
                    >
                      &amp;
                    </Box>
                    {COUPLE_PROFILES.bride.name.replace("Srimati ", "")} (
                    {COUPLE_PROFILES.bride.nickname})
                  </Typography>

                  <Typography
                    variant="caption"
                    sx={{
                      display: { xs: "none", md: "block" },
                      fontFamily: '"Manrope", sans-serif',
                      fontWeight: 600,
                      color: "#F5E3BC",
                      fontSize: "0.84rem",
                      letterSpacing: "0.18em",
                      textShadow: "0 2px 12px rgba(0, 0, 0, 0.65)",
                    }}
                  >
                    {WEDDING_META.weddingDateDisplay} ·{" "}
                    {WEDDING_META.primaryLocation}
                  </Typography>

                  <Typography
                    variant="subtitle1"
                    sx={{
                      fontFamily: '"Cormorant Garamond", Georgia, serif',
                      fontStyle: "italic",
                      fontWeight: 500,
                      color: "#FFF8ED",
                      fontSize: { xs: "1.06rem", md: "1.24rem" },
                      textShadow: "0 2px 12px rgba(0, 0, 0, 0.65)",
                    }}
                  >
                    Two hearts, one promise, a lifetime of love.
                  </Typography>

                  {/* Dynamic IST Wedding Countdown / Forever Begins Transition */}
                  <WeddingCountdown />

                  <Box sx={{ pt: 0.75 }}>
                    <Button
                      variant="contained"
                      size="large"
                      onClick={handleActivate}
                      startIcon={<Sparkles size={16} />}
                      sx={{
                        fontFamily: '"Manrope", sans-serif',
                        px: { xs: 3.5, md: 4.5 },
                        py: 1.45,
                        bgcolor: "rgba(170, 122, 50, 0.92)",
                        color: "#FFF8ED",
                        border: "1px solid rgba(232, 217, 188, 0.65)",
                        letterSpacing: "0.14em",
                        transition:
                          "transform 220ms ease, background-color 220ms ease, border-color 220ms ease",
                        "&:hover": {
                          bgcolor: "primary.dark",
                          borderColor: "champagne.main",
                          transform: "translateY(-2px)",
                        },
                      }}
                    >
                      Celebrate With Us
                    </Button>
                  </Box>
                </Stack>
              </motion.div>
            ) : showFilmCanvas ? (
              <motion.div
                key="film-lower-third"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.75,
                  delay: 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ pointerEvents: "auto" }}
              >
                <Stack spacing={{ xs: 1.5, md: 1.75 }} sx={{ alignItems: "center" }}>
                  <Typography
                    variant="decorative"
                    sx={{
                      color: "#F5E3BC",
                      fontSize: { xs: "1.85rem", md: "2.45rem" },
                      lineHeight: 1.1,
                      textShadow: "0 2px 16px rgba(0, 0, 0, 0.65)",
                    }}
                  >
                    Together with our families
                  </Typography>

                  <WeddingCountdown />

                  <Button
                    variant="contained"
                    size="large"
                    onClick={handleExitInvitation}
                    endIcon={<ArrowRight size={17} />}
                    sx={{
                      px: { xs: 3, md: 4 },
                      py: 1.45,
                      bgcolor: "rgba(170, 122, 50, 0.92)",
                      color: "common.white",
                      border: "1px solid rgba(232, 217, 188, 0.55)",
                      boxShadow: "0 10px 28px rgba(0, 0, 0, 0.32)",
                      letterSpacing: "0.14em",
                      "&:hover": {
                        bgcolor: "primary.dark",
                        borderColor: "champagne.main",
                        transform: "translateY(-1px)",
                      },
                      "&:active": {
                        transform: "translateY(0)",
                      },
                    }}
                  >
                    Enter the Celebration
                  </Button>
                </Stack>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </Container>
      </Box>
    </motion.section>
  );
};
