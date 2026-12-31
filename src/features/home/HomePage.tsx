import React, { Suspense, lazy, useCallback, useEffect, useState } from "react";
import { Box, IconButton, Stack, Tooltip } from "@mui/material";
import { Send } from "lucide-react";
import { AnimatePresence } from "motion/react";
import { StickyNavbar } from "../../components/navigation/StickyNavbar";
import { InvitationOpening } from "../invitation-opening/InvitationOpening";
import { MusicControl } from "../music/MusicControl";
import {
  FollowInstagramDialog,
  InstagramIcon,
} from "./components/FollowInstagramDialog";
import { QuickLinksFab } from "./components/QuickLinksFab";
import { ShareWebsiteDialog } from "./components/ShareWebsiteDialog";
import { useAudio } from "../../experience/audio/AudioProvider";
import { CoupleSection } from "./sections/CoupleSection";
import { HeroSection } from "./sections/HeroSection";

const FollowUsSection = lazy(() =>
  import("./sections/FollowUsSection").then((m) => ({
    default: m.FollowUsSection,
  })),
);
const StoryPreviewSection = lazy(() =>
  import("./sections/StoryPreviewSection").then((m) => ({
    default: m.StoryPreviewSection,
  })),
);
const VenuesSection = lazy(() =>
  import("./sections/VenuesSection").then((m) => ({
    default: m.VenuesSection,
  })),
);
const MediaPreviewSection = lazy(() =>
  import("./sections/MediaPreviewSection").then((m) => ({
    default: m.MediaPreviewSection,
  })),
);
const SocialMemoryPreviewSection = lazy(() =>
  import("./sections/SocialMemoryPreviewSection").then((m) => ({
    default: m.SocialMemoryPreviewSection,
  })),
);
const InstagramGallerySection = lazy(() =>
  import("./sections/InstagramGallerySection").then((m) => ({
    default: m.InstagramGallerySection,
  })),
);
const FamiliesPreviewSection = lazy(() =>
  import("./sections/FamiliesPreviewSection").then((m) => ({
    default: m.FamiliesPreviewSection,
  })),
);
const ClosingInvitationSection = lazy(() =>
  import("./sections/ClosingInvitationSection").then((m) => ({
    default: m.ClosingInvitationSection,
  })),
);

// In-memory flag resets on every fresh browser page load/reload of `/`
// while preserving normal client-side navigation without replaying the intro.
let hasCompletedOpeningInMemory = false;

function shouldShowOpeningInitially(): boolean {
  if (typeof window !== "undefined" && window.location.hash) {
    return false;
  }
  return !hasCompletedOpeningInMemory;
}

/**
 * Phase 6 Unified Single-Page Wedding Experience:
 * Stage A — Frozen 3D Invitation Opening (shown on fresh `/` load or replay).
 * Stage B — Continuous single-page editorial wedding story with sticky smooth navigation.
 */
export const HomePage: React.FC = () => {
  const {
    startCelebrationMusic,
    resumeAfterVideo,
    verifyPlaybackAfterTransition,
  } = useAudio();
  const [showOpening, setShowOpening] = useState<boolean>(
    shouldShowOpeningInitially,
  );
  const [shareDialogOpen, setShareDialogOpen] = useState(false);
  const [instagramDialogOpen, setInstagramDialogOpen] = useState(false);

  useEffect(() => {
    if (typeof document === "undefined") return;
    if (showOpening) {
      if (typeof window !== "undefined") {
        window.scrollTo(0, 0);
      }
      document.documentElement.style.setProperty(
        "--page-background",
        "#1F2A22",
      );
      return undefined;
    }
    const heroEl = document.getElementById("top");
    const isHeroInView = heroEl
      ? heroEl.getBoundingClientRect().bottom > 72
      : false;
    document.documentElement.style.setProperty(
      "--page-background",
      isHeroInView ? "#141D17" : "#141D17",
    );
    return undefined;
  }, [showOpening]);

  const handleCompleteOpening = useCallback(() => {
    hasCompletedOpeningInMemory = true;
    setShowOpening(false);
    if (typeof window !== "undefined") window.scrollTo(0, 0);

    resumeAfterVideo();
    void startCelebrationMusic();
    if (typeof window !== "undefined") {
      window.setTimeout(() => {
        verifyPlaybackAfterTransition();
      }, 780);
    }
  }, [resumeAfterVideo, startCelebrationMusic, verifyPlaybackAfterTransition]);

  const handleReplayOpening = useCallback(() => {
    if (typeof window !== "undefined") {
      window.scrollTo(0, 0);
    }
    setShowOpening(true);
  }, []);

  return (
    <Box
      sx={
        showOpening
          ? {
              height: "120lvh",
              minHeight: "120vh",
              overflow: "hidden",
            }
          : undefined
      }
    >
      <AnimatePresence>
        {showOpening ? (
          <Box
            key="invitation-opening-overlay"
            sx={{
              position: "relative",
              minHeight: "100dvh",
              zIndex: 1400,
              bgcolor: "#1F2A22",
            }}
          >
            <InvitationOpening
              key="invitation-opening"
              onComplete={handleCompleteOpening}
            />
          </Box>
        ) : null}
      </AnimatePresence>

      <Box
        aria-hidden={showOpening || undefined}
        sx={{
          position: "relative",
          zIndex: 1,
          pointerEvents: showOpening ? "none" : "auto",
          ...(showOpening
            ? {
                height: 0,
                overflow: "hidden",
                visibility: "hidden",
              }
            : {}),
        }}
      >
        <StickyNavbar onReplayOpening={handleReplayOpening} />

        <HeroSection />
        <CoupleSection />
        <Suspense fallback={null}>
          <FollowUsSection />
          <StoryPreviewSection />
          <VenuesSection />
          <MediaPreviewSection />
          <SocialMemoryPreviewSection />
          <InstagramGallerySection />
          <FamiliesPreviewSection />
          <FollowUsSection />
          <ClosingInvitationSection onReplayOpening={handleReplayOpening} />
        </Suspense>

        {/* Floating Quick Links (Insta, Countdown, Venues) */}
        <QuickLinksFab />

        {/* Floating Share & Soundtrack Controls */}
        <Stack
          spacing={1.25}
          sx={{
            position: "fixed",
            bottom: {
              xs: "calc(86px + env(safe-area-inset-bottom))",
              md: 24,
            },
            right: { xs: 16, md: 24 },
            zIndex: 1100,
            alignItems: "center",
          }}
        >
          <Tooltip title="Follow Us on Instagram" arrow placement="left">
            <IconButton
              aria-label="Follow Us on Instagram"
              onClick={() => setInstagramDialogOpen(true)}
              sx={{
                width: 44,
                height: 44,
                bgcolor: "rgba(248, 245, 239, 0.92)",
                backdropFilter: "blur(14px)",
                WebkitBackdropFilter: "blur(14px)",
                color: "primary.dark",
                border: "1px solid rgba(170, 122, 50, 0.45)",
                boxShadow: "0 10px 26px rgba(31, 42, 34, 0.16)",
                transition: "transform 180ms ease, background-color 180ms ease",
                "&:hover": {
                  bgcolor: "#FFFDF9",
                  transform: "translateY(-1px)",
                },
              }}
            >
              <InstagramIcon size={18} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Share Wedding Website" arrow placement="left">
            <IconButton
              aria-label="Share Wedding Website"
              onClick={() => setShareDialogOpen(true)}
              sx={{
                width: 44,
                height: 44,
                bgcolor: "rgba(248, 245, 239, 0.92)",
                backdropFilter: "blur(14px)",
                WebkitBackdropFilter: "blur(14px)",
                color: "primary.dark",
                border: "1px solid rgba(170, 122, 50, 0.45)",
                boxShadow: "0 10px 26px rgba(31, 42, 34, 0.16)",
                transition: "transform 180ms ease, background-color 180ms ease",
                "&:hover": {
                  bgcolor: "#FFFDF9",
                  transform: "translateY(-1px)",
                },
              }}
            >
              <Send size={18} style={{ transform: "translate(-1px, 1px)" }} />
            </IconButton>
          </Tooltip>
          <MusicControl floating />
        </Stack>

        <FollowInstagramDialog
          open={instagramDialogOpen}
          onClose={() => setInstagramDialogOpen(false)}
        />
        <ShareWebsiteDialog
          open={shareDialogOpen}
          onClose={() => setShareDialogOpen(false)}
        />
      </Box>
    </Box>
  );
};

export default HomePage;
