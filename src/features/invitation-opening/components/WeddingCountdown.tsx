import React from 'react';
import { Box, Stack, Typography } from '@mui/material';
import { WEDDING_META } from '../../../content';
import { useCountdown } from '../../../hooks/useCountdown';

/**
 * Isolated live IST wedding countdown (`2027-01-29T19:00:00+05:30`).
 * Owns its own 1-second interval so parent invitation/video components never rerender on ticks.
 */
export const WeddingCountdown: React.FC = () => {
  const countdown = useCountdown(WEDDING_META.weddingDateISO);

  return (
    <Box sx={{ pt: { xs: 0.25, md: 0.5 }, pb: 0.25 }}>
      {countdown.hasPassed ? (
        <Stack spacing={0.25} sx={{ alignItems: 'center' }}>
          <Typography
            sx={{
              fontFamily: '"Great Vibes", cursive',
              color: '#F5E3BC',
              fontSize: { xs: '1.6rem', md: '1.95rem' },
              lineHeight: 1.15,
              textShadow: '0 2px 14px rgba(0, 0, 0, 0.68)',
            }}
          >
            And Our Forever Begins…
          </Typography>
          <Typography
            variant="overline"
            sx={{
              fontFamily: '"Manrope", sans-serif',
              fontWeight: 600,
              color: '#FFF8ED',
              fontSize: { xs: '0.68rem', md: '0.76rem' },
              letterSpacing: '0.2em',
              textShadow: '0 2px 12px rgba(0, 0, 0, 0.65)',
            }}
          >
            Together since 29 January 2027
          </Typography>
        </Stack>
      ) : (
        <Stack spacing={0.75} sx={{ alignItems: 'center' }}>
          <Typography
            variant="overline"
            sx={{
              fontFamily: '"Manrope", sans-serif',
              fontWeight: 600,
              color: '#F5E3BC',
              fontSize: { xs: '0.66rem', md: '0.74rem' },
              letterSpacing: '0.22em',
              lineHeight: 1.2,
              textShadow: '0 2px 12px rgba(0, 0, 0, 0.65)',
            }}
          >
            Counting down to our forever
          </Typography>
          <Stack
            direction="row"
            spacing={{ xs: 2.5, sm: 3.75 }}
            sx={{ alignItems: 'center', justifyContent: 'center' }}
          >
            {[
              { label: 'Days', value: countdown.days },
              { label: 'Hours', value: countdown.hours },
              { label: 'Min', value: countdown.minutes },
              { label: 'Sec', value: countdown.seconds },
            ].map((unit) => (
              <Stack
                key={unit.label}
                spacing={0.25}
                sx={{ alignItems: 'center', minWidth: { xs: 42, md: 52 } }}
              >
                <Typography
                  sx={{
                    fontFamily: '"Cormorant Garamond", Georgia, serif',
                    fontWeight: 600,
                    fontSize: { xs: '1.65rem', md: '2.1rem' },
                    lineHeight: 1,
                    color: '#FFF8ED',
                    fontVariantNumeric: 'tabular-nums lining-nums',
                    fontFeatureSettings: '"tnum" 1, "lnum" 1',
                    textShadow: '0 2px 14px rgba(0, 0, 0, 0.7)',
                  }}
                >
                  {String(unit.value).padStart(2, '0')}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: '"Manrope", sans-serif',
                    fontWeight: 600,
                    fontSize: { xs: '0.6rem', md: '0.66rem' },
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: '#F5E3BC',
                    textShadow: '0 2px 10px rgba(0, 0, 0, 0.65)',
                  }}
                >
                  {unit.label}
                </Typography>
              </Stack>
            ))}
          </Stack>
        </Stack>
      )}
    </Box>
  );
};
