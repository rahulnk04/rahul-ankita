import React, { useRef } from 'react';
import { Box, Button, Container, Grid, Stack, Typography } from '@mui/material';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight, RotateCcw } from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';
import { ROUTES, WEDDING_META } from '../../../content';
import { useReducedMotionPreference } from '../../../hooks/useReducedMotionPreference';
import { MusicControl } from '../../music/MusicControl';
import { MediaPlaceholderFrame } from '../components/MediaPlaceholderFrame';

export interface HeroSectionProps {
  onReplayOpening: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onReplayOpening }) => {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotionPreference();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const frameY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : 48]);

  return (
    <Box
      ref={heroRef}
      component="section"
      aria-label="Couple Hero"
      sx={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        bgcolor: 'background.default',
        borderBottom: '1px solid',
        borderColor: 'divider',
        pt: { xs: 3, md: 4 },
        pb: { xs: 8, md: 10 },
      }}
    >
      {/* Top Minimal Utility Bar */}
      <Container maxWidth="lg">
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: 'center', justifyContent: 'space-between' }}
        >
          <Typography variant="overline" color="primary.dark">
            {WEDDING_META.coupleDisplayName}
          </Typography>
          <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
            <MusicControl compact />
            <Button
              variant="text"
              color="primary"
              size="small"
              onClick={onReplayOpening}
              startIcon={<RotateCcw size={14} />}
              aria-label="Replay 3D wedding invitation"
            >
              Replay Invite
            </Button>
          </Stack>
        </Stack>
      </Container>

      {/* Main Asymmetric Editorial Composition */}
      <Container maxWidth="lg" sx={{ my: 'auto', pt: { xs: 6, md: 8 } }}>
        <Grid container spacing={{ xs: 5, md: 8 }} sx={{ alignItems: 'center' }}>
          <Grid size={{ xs: 12, md: 7 }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            >
              <Stack spacing={3}>
              <Typography variant="overline" color="primary.main">
                {WEDDING_META.weddingDateDisplay} · {WEDDING_META.primaryLocation}
              </Typography>

              <Typography variant="h1" component="h1">
                {WEDDING_META.groomDisplayName}
                <Box
                  component="span"
                  sx={{
                    display: 'block',
                    fontFamily: '"Great Vibes", cursive',
                    color: 'primary.main',
                    fontSize: '0.62em',
                    my: 0.5,
                  }}
                >
                  &amp;
                </Box>
                {WEDDING_META.brideDisplayName}
              </Typography>

              <Typography
                variant="subtitle1"
                color="text.secondary"
                sx={{ maxWidth: 480 }}
              >
                {WEDDING_META.tagline}
              </Typography>

              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={2}
                sx={{ pt: 1 }}
              >
                <Button
                  component={RouterLink}
                  to={ROUTES.invite}
                  variant="contained"
                  color="primary"
                  endIcon={<ArrowDownRight size={16} />}
                >
                  View Invitation
                </Button>
                <Button
                  component={RouterLink}
                  to={ROUTES.events}
                  variant="outlined"
                  color="primary"
                >
                  Explore Celebrations
                </Button>
              </Stack>
              </Stack>
            </motion.div>
          </Grid>

          <Grid size={{ xs: 12, md: 5 }}>
            <motion.div style={{ y: frameY }}>
              <MediaPlaceholderFrame
                label="Hero Couple Portrait Pending"
                caption="Editorial portrait photograph of Rahul & Ankita will be placed here."
                aspectRatio="4 / 5"
              />
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};
