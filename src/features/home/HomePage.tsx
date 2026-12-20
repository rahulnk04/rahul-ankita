import React, { useCallback, useState } from 'react';
import { Box } from '@mui/material';
import { AnimatePresence } from 'motion/react';
import { InvitationOpening } from '../invitation-opening/InvitationOpening';
import { CelebrationsPreviewSection } from './sections/CelebrationsPreviewSection';
import { ClosingInvitationSection } from './sections/ClosingInvitationSection';
import { CountdownSection } from './sections/CountdownSection';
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
 * Phase 4 Hybrid Homepage:
 * Stage A — Interactive 3D Invitation Opening (shown on every fresh page load or replay).
 * Stage B — Editorial Cinematic Homepage.
 */
export const HomePage: React.FC = () => {
  const [showOpening, setShowOpening] = useState<boolean>(
    () => !hasCompletedOpeningInMemory
  );

  const handleCompleteOpening = useCallback(() => {
    hasCompletedOpeningInMemory = true;
    setShowOpening(false);
  }, []);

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

      <HeroSection onReplayOpening={handleReplayOpening} />
      <CountdownSection />
      <CoupleSection />
      <StoryPreviewSection />
      <CelebrationsPreviewSection />
      <FamiliesPreviewSection />
      <MediaPreviewSection />
      <SocialMemoryPreviewSection />
      <ClosingInvitationSection onReplayOpening={handleReplayOpening} />
    </Box>
  );
};

export default HomePage;
