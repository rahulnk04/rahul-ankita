import React, { useCallback, useState } from 'react';
import { Box } from '@mui/material';
import { AnimatePresence } from 'motion/react';
import { useAudio } from '../../experience/audio/AudioProvider';
import { InvitationOpening } from '../invitation-opening/InvitationOpening';
import { MusicControl } from '../music/MusicControl';
import { FloatingPetals } from './components/FloatingPetals';
import { CelebrationsPreviewSection } from './sections/CelebrationsPreviewSection';
import { ClosingInvitationSection } from './sections/ClosingInvitationSection';
import { CoupleSection } from './sections/CoupleSection';
import { FamiliesPreviewSection } from './sections/FamiliesPreviewSection';
import { HeroSection } from './sections/HeroSection';
import { MediaPreviewSection } from './sections/MediaPreviewSection';
import { SocialMemoryPreviewSection } from './sections/SocialMemoryPreviewSection';
import { StoryPreviewSection } from './sections/StoryPreviewSection';

// In-memory flag resets on every browser page load/reload while preserving
// normal client-side navigation without replaying the intro.
let hasCompletedOpeningInMemory = false;

/**
 * Phase 5.3 Luxury Editorial Wedding Homepage:
 * Stage A — Frozen 3D Invitation Opening (shown on every fresh page load or replay).
 * Stage B — Fine-Art Editorial Wedding Experience.
 */
export const HomePage: React.FC = () => {
  const { startCelebrationMusic } = useAudio();
  const [showOpening, setShowOpening] = useState<boolean>(
    () => !hasCompletedOpeningInMemory
  );

  const handleCompleteOpening = useCallback(() => {
    hasCompletedOpeningInMemory = true;
    setShowOpening(false);
    void startCelebrationMusic();
  }, [startCelebrationMusic]);

  const handleReplayOpening = useCallback(() => {
    setShowOpening(true);
  }, []);

  return (
    <Box>
      <AnimatePresence>
        {showOpening ? (
          <InvitationOpening key="invitation-opening" onComplete={handleCompleteOpening} />
        ) : null}
      </AnimatePresence>

      {!showOpening ? <FloatingPetals /> : null}

      <HeroSection onReplayOpening={handleReplayOpening} />
      <CoupleSection />
      <StoryPreviewSection />
      <CelebrationsPreviewSection />
      <FamiliesPreviewSection />
      <MediaPreviewSection />
      <SocialMemoryPreviewSection />
      <ClosingInvitationSection onReplayOpening={handleReplayOpening} />

      {/* Floating Soundtrack Control */}
      {!showOpening ? (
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
      ) : null}
    </Box>
  );
};

export default HomePage;
