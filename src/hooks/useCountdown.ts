import { useEffect, useState } from "react";
import { differenceInSeconds } from "date-fns";

export interface CountdownValues {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  hasPassed: boolean;
}

/**
 * Calculates remaining days, hours, minutes, and seconds to an ISO-8601 timestamp
 * (e.g. '2027-01-29T19:00:00+05:30' in IST), clamping at zero once reached.
 */
export function calculateCountdown(targetISO: string): CountdownValues {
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

/**
 * Live 1-second countdown hook driven by an explicit timezone-aware ISO timestamp.
 */
export function useCountdown(targetISO: string): CountdownValues {
  const [countdown, setCountdown] = useState<CountdownValues>(() =>
    calculateCountdown(targetISO),
  );

  useEffect(() => {
    setCountdown(calculateCountdown(targetISO));
    const timer = window.setInterval(() => {
      setCountdown(calculateCountdown(targetISO));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [targetISO]);

  return countdown;
}
