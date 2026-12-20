import React, { useCallback, useEffect, useState } from 'react';
import { Box } from '@mui/material';
import { AnimatePresence } from 'motion/react';
import { StickyNavbar } from '../../components/navigation/StickyNavbar';
import { useAudio } from '../../experience/audio/AudioProvider';
import { InvitationOpening } from '../invitation-opening/InvitationOpening';
import { MusicControl } from '../music/MusicControl';
import { FloatingPetals } from './components/FloatingPetals';
import { ClosingInvitationSection } from './sections/ClosingInvitationSection';
import { CoupleSection } from './sections/CoupleSection';
import { FamiliesPreviewSection } from './sections/FamiliesPreviewSection';
import { HeroSection } from './sections/HeroSection';
import { MediaPreviewSection } from './sections/MediaPreviewSection';
import { SocialMemoryPreviewSection } from './sections/SocialMemoryPreviewSection';
import { StoryPreviewSection } from './sections/StoryPreviewSection';

// In-memory flag resets on every fresh browser page load/reload of `/`
// while preserving normal client-side navigation without replaying the intro.
let hasCompletedOpeningInMemory = false;

function shouldShowOpeningInitially(): boolean {
  if (typeof window !== 'undefined' && window.location.hash) {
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
  const [showOpening, setShowOpening] = useState<boolean>(shouldShowOpeningInitially);

  useEffect(() => {
    if (typeof document === 'undefined' || showOpening) {
      return;
    }
    document.documentElement.style.setProperty('--page-background', '#F8F5EF');
    const themeMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', '#F8F5EF');
    }
  }, [showOpening]);

  const handleCompleteOpening = useCallback(() => {
    hasCompletedOpeningInMemory = true;
    setShowOpening(false);
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
    resumeAfterVideo();
    void startCelebrationMusic();
    if (typeof window !== 'undefined') {
      window.setTimeout(() => {
        verifyPlaybackAfterTransition();
      }, 780);
    }
  }, [resumeAfterVideo, startCelebrationMusic, verifyPlaybackAfterTransition]);

  const handleReplayOpening = useCallback(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
    setShowOpening(true);
  }, []);

  return (
    <Box>
      <AnimatePresence>
        {showOpening ? (
          <InvitationOpening key="invitation-opening" onComplete={handleCompleteOpening} />
        ) : null}
      </AnimatePresence>

      {!showOpening ? (
        <>
          <StickyNavbar onReplayOpening={handleReplayOpening} />
          <FloatingPetals />

          <HeroSection />
          <CoupleSection />
          <StoryPreviewSection />
          <FamiliesPreviewSection />
          <MediaPreviewSection />
          <SocialMemoryPreviewSection />
          <ClosingInvitationSection onReplayOpening={handleReplayOpening} />

          {/* Floating Soundtrack Control */}
          <Box
            sx={{
              position: 'fixed',
              bottom: { xs: 'calc(18px + env(safe-area-inset-bottom))', md: 24 },
              right: { xs: 16, md: 24 },
              zIndex: 1100,
            }}
          >
            <MusicControl floating />
          </Box>
        </>
      ) : null}
    </Box>
  );
};

export default HomePage;
