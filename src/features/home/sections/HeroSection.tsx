import React, { useRef } from 'react';
import { Box, Button, Container, Grid, Stack, Typography } from '@mui/material';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight, RotateCcw } from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';
import { HERO_MEDIA, ROUTES, WEDDING_META } from '../../../content';
import { useReducedMotionPreference } from '../../../hooks/useReducedMotionPreference';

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
  const frameY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : 44]);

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
        overflow: 'hidden',
        bgcolor: '#29251F',
        pt: { xs: 3, md: 4 },
        pb: { xs: 8, md: 10 },
      }}
    >
      {/* Full-bleed Atmospheric Couple Photography */}
      <Box
        component="img"
        src={`${process.env.PUBLIC_URL}${HERO_MEDIA.backdropUrl}`}
        alt="Rahul and Ankita in the forest"
        sx={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: { xs: '55% 42%', md: '62% 40%' },
          opacity: 0.55,
          pointerEvents: 'none',
        }}
      />

      {/* Editorial Dark Gradient Scrim */}
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(105deg, rgba(25, 22, 18, 0.88) 0%, rgba(25, 22, 18, 0.64) 48%, rgba(25, 22, 18, 0.34) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Top Minimal Utility Bar */}
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: 'center', justifyContent: 'space-between' }}
        >
          <Typography
            variant="overline"
            sx={{ color: 'champagne.main', letterSpacing: '0.2em' }}
          >
            {WEDDING_META.coupleDisplayName}
          </Typography>
          <Button
            variant="text"
            size="small"
            onClick={onReplayOpening}
            startIcon={<RotateCcw size={14} />}
            aria-label="Replay 3D wedding invitation"
            sx={{
              color: '#FFF8ED',
              '&:hover': { bgcolor: 'rgba(255, 248, 237, 0.12)' },
            }}
          >
            Replay Invite
          </Button>
        </Stack>
      </Container>

      {/* Main Asymmetric Editorial Composition */}
      <Container maxWidth="lg" sx={{ my: 'auto', pt: { xs: 6, md: 8 }, position: 'relative', zIndex: 2 }}>
        <Grid container spacing={{ xs: 5, md: 8 }} sx={{ alignItems: 'center' }}>
          <Grid size={{ xs: 12, md: 7 }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            >
              <Stack spacing={3}>
                <Typography variant="overline" sx={{ color: 'champagne.main', letterSpacing: '0.22em' }}>
                  {WEDDING_META.weddingDateDisplay} · {WEDDING_META.primaryLocation}
                </Typography>

                <Typography variant="h1" component="h1" sx={{ color: '#FFF8ED' }}>
                  {WEDDING_META.groomDisplayName}
                  <Box
                    component="span"
                    sx={{
                      display: 'block',
                      fontFamily: '"Great Vibes", cursive',
                      color: 'champagne.main',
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
                  sx={{ maxWidth: 480, color: 'rgba(255, 248, 237, 0.86)' }}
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
                    sx={{ border: '1px solid rgba(232, 217, 188, 0.55)' }}
                  >
                    View Invitation
                  </Button>
                  <Button
                    component={RouterLink}
                    to={ROUTES.events}
                    variant="outlined"
                    sx={{
                      color: '#FFF8ED',
                      borderColor: 'rgba(255, 248, 237, 0.45)',
                      '&:hover': {
                        borderColor: 'champagne.main',
                        bgcolor: 'rgba(255, 248, 237, 0.1)',
                      },
                    }}
                  >
                    Explore Celebrations
                  </Button>
                </Stack>
              </Stack>
            </motion.div>
          </Grid>

          <Grid size={{ xs: 12, md: 5 }}>
            <motion.div style={{ y: frameY }}>
              <Box
                sx={{
                  p: 1.25,
                  bgcolor: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(232, 217, 188, 0.4)',
                  boxShadow: '0 24px 60px rgba(0, 0, 0, 0.45)',
                }}
              >
                <Box
                  component="img"
                  src={`${process.env.PUBLIC_URL}${HERO_MEDIA.portraitUrl}`}
                  alt="Rahul and Ankita pre-wedding portrait"
                  sx={{
                    width: '100%',
                    aspectRatio: '4 / 5',
                    objectFit: 'cover',
                    objectPosition: '50% 35%',
                    display: 'block',
                  }}
                />
              </Box>
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};
