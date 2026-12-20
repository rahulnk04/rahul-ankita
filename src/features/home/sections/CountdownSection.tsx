import React, { useEffect, useState } from 'react';
import { Box, Container, Grid, Stack, Typography } from '@mui/material';
import { differenceInSeconds } from 'date-fns';
import { WEDDING_META } from '../../../content';
import { EditorialReveal } from '../components/EditorialReveal';

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  hasPassed: boolean;
}

function getCountdownParts(targetISO: string): CountdownParts {
  const targetDate = new Date(targetISO);
  const now = new Date();
  const totalSeconds = differenceInSeconds(targetDate, now);

  if (totalSeconds <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, hasPassed: true };
  }

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, hasPassed: false };
}

export const CountdownSection: React.FC = () => {
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    getCountdownParts(WEDDING_META.weddingDateISO)
  );

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCountdown(getCountdownParts(WEDDING_META.weddingDateISO));
    }, 1000);

    return () => window.clearInterval(interval);
  }, []);

  const units = [
    { label: 'Days', value: countdown.days },
    { label: 'Hours', value: countdown.hours },
    { label: 'Minutes', value: countdown.minutes },
    { label: 'Seconds', value: countdown.seconds },
  ];

  return (
    <Box
      component="section"
      aria-label="Wedding Countdown"
      sx={{
        py: { xs: 8, md: 11 },
        bgcolor: 'secondary.main',
        color: 'secondary.contrastText',
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Container maxWidth="lg">
        <EditorialReveal>
          <Stack spacing={4} sx={{ alignItems: 'center', textAlign: 'center' }}>
            <Typography variant="overline" sx={{ color: 'champagne.main' }}>
              Counting Down to {WEDDING_META.weddingDateDisplay} · IST
            </Typography>

            {countdown.hasPassed ? (
              <Typography variant="h3" component="h2" sx={{ color: 'background.paper' }}>
                The Wedding Celebrations Have Begun
              </Typography>
            ) : (
              <Grid container spacing={{ xs: 3, md: 6 }} sx={{ maxWidth: 820, justifyContent: 'center' }}>
                {units.map((unit) => (
                  <Grid key={unit.label} size={{ xs: 6, sm: 3 }}>
                    <Stack
                      spacing={0.5}
                      sx={{
                        alignItems: 'center',
                        py: 2,
                        borderBottom: '1px solid',
                        borderColor: 'rgba(232, 217, 188, 0.25)',
                      }}
                    >
                      <Typography
                        variant="h2"
                        component="p"
                        sx={{ fontVariantNumeric: 'tabular-nums', color: 'background.paper' }}
                      >
                        {String(unit.value).padStart(2, '0')}
                      </Typography>
                      <Typography variant="overline" sx={{ color: 'champagne.main' }}>
                        {unit.label}
                      </Typography>
                    </Stack>
                  </Grid>
                ))}
              </Grid>
            )}
          </Stack>
        </EditorialReveal>
      </Container>
    </Box>
  );
};
