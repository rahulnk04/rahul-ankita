import React, { useEffect, useRef, useState } from 'react';
import { Box, Button, Container, Grid, Stack, Typography } from '@mui/material';
import { differenceInSeconds } from 'date-fns';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight, RotateCcw } from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';
import { HERO_MEDIA, ROUTES, WEDDING_META } from '../../../content';
import { useReducedMotionPreference } from '../../../hooks/useReducedMotionPreference';

export interface HeroSectionProps {
  onReplayOpening: () => void;
}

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

export const HeroSection: React.FC<HeroSectionProps> = ({ onReplayOpening }) => {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotionPreference();
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    getCountdownParts(WEDDING_META.weddingDateISO)
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getCountdownParts(WEDDING_META.weddingDateISO));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const frameY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : 40]);

  const countdownUnits = [
    { label: 'Days', value: countdown.days },
    { label: 'Hours', value: countdown.hours },
    { label: 'Min', value: countdown.minutes },
    { label: 'Sec', value: countdown.seconds },
  ];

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
        bgcolor: '#1F2A22',
        pt: { xs: 3, md: 4 },
        pb: { xs: 6, md: 8 },
      }}
    >
      {/* Full-bleed Deep Forest Couple Photography */}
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
          objectPosition: { xs: '55% 42%', md: '60% 40%' },
          opacity: 0.58,
          pointerEvents: 'none',
        }}
      />

      {/* Deep Forest & Warm Scrim */}
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(110deg, rgba(22, 31, 24, 0.88) 0%, rgba(22, 31, 24, 0.56) 52%, rgba(22, 31, 24, 0.34) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Top Editorial Bar */}
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: 'center', justifyContent: 'space-between' }}
        >
          <Typography
            variant="overline"
            sx={{ color: 'champagne.main', letterSpacing: '0.24em' }}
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

      {/* Main Asymmetrical Fine-Art Composition */}
      <Container maxWidth="lg" sx={{ my: 'auto', pt: { xs: 5, md: 7 }, position: 'relative', zIndex: 2 }}>
        <Grid container spacing={{ xs: 5, md: 8 }} sx={{ alignItems: 'center' }}>
          <Grid size={{ xs: 12, md: 7 }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            >
              <Stack spacing={2.75}>
                <Typography variant="overline" sx={{ color: 'champagne.main', letterSpacing: '0.24em' }}>
                  {WEDDING_META.weddingDateDisplay} · {WEDDING_META.primaryLocation}
                </Typography>

                <Typography
                  variant="h1"
                  component="h1"
                  sx={{
                    color: '#FFF8ED',
                    fontSize: { xs: '3rem', sm: '4.1rem', md: '5.1rem' },
                    lineHeight: 0.98,
                  }}
                >
                  {WEDDING_META.groomDisplayName}
                  <Box
                    component="span"
                    sx={{
                      display: 'inline-block',
                      fontFamily: '"Great Vibes", cursive',
                      color: 'champagne.main',
                      fontSize: '0.68em',
                      mx: 2,
                    }}
                  >
                    &amp;
                  </Box>
                  <Box component="span" sx={{ display: 'block', pl: { xs: 2, md: 6 } }}>
                    {WEDDING_META.brideDisplayName}
                  </Box>
                </Typography>

                <Typography
                  variant="subtitle1"
                  sx={{ maxWidth: 460, color: 'rgba(255, 248, 237, 0.86)', fontSize: '1.3rem' }}
                >
                  {WEDDING_META.tagline}
                </Typography>

                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ pt: 0.5 }}>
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

          {/* Arch-framed Couple Portrait (non-rectangular editorial silhouette) */}
          <Grid size={{ xs: 12, md: 5 }}>
            <motion.div style={{ y: frameY }}>
              <Box
                sx={{
                  position: 'relative',
                  maxWidth: { xs: 340, md: 410 },
                  mx: 'auto',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    inset: -10,
                    borderRadius: '220px 220px 10px 10px',
                    border: '1px solid rgba(232, 217, 188, 0.35)',
                    pointerEvents: 'none',
                  },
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
                    borderRadius: '220px 220px 6px 6px',
                    display: 'block',
                    boxShadow: '0 28px 64px rgba(0, 0, 0, 0.45)',
                  }}
                />
              </Box>
            </motion.div>
          </Grid>
        </Grid>
      </Container>

      {/* Integrated Editorial Countdown Strip */}
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2, pt: { xs: 5, md: 6 } }}>
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={3}
          sx={{
            pt: 3,
            borderTop: '1px solid rgba(232, 217, 188, 0.25)',
            alignItems: { xs: 'flex-start', md: 'center' },
            justifyContent: 'space-between',
          }}
        >
          <Typography variant="overline" sx={{ color: 'champagne.main', letterSpacing: '0.2em' }}>
            {countdown.hasPassed
              ? 'The Wedding Celebrations Have Begun'
              : 'Counting Down to 29 January 2027 · IST'}
          </Typography>

          {!countdown.hasPassed ? (
            <Stack direction="row" spacing={{ xs: 3, sm: 5 }}>
              {countdownUnits.map((unit) => (
                <Stack key={unit.label} spacing={0.25} sx={{ alignItems: 'center' }}>
                  <Typography
                    variant="h4"
                    component="p"
                    sx={{
                      color: '#FFF8ED',
                      fontVariantNumeric: 'tabular-nums',
                      lineHeight: 1,
                    }}
                  >
                    {String(unit.value).padStart(2, '0')}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{ color: 'rgba(232, 217, 188, 0.8)', letterSpacing: '0.14em', textTransform: 'uppercase', fontSize: '0.65rem' }}
                  >
                    {unit.label}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          ) : null}
        </Stack>
      </Container>
    </Box>
  );
};
