import React from "react";
import { Stack, Typography } from "@mui/material";
import { useCountdown } from "../../../hooks/useCountdown";

export interface EventCountdownProps {
  targetISO: string;
  accentColor?: string;
  mutedColor?: string;
  justify?: "flex-start" | "flex-end" | "center";
}

/**
 * Compact, editorial per-event live IST countdown driven by centralized event dateISO.
 */
export const EventCountdown: React.FC<EventCountdownProps> = ({
  targetISO,
  accentColor = "primary.dark",
  mutedColor = "text.secondary",
  justify = "flex-start",
}) => {
  const countdown = useCountdown(targetISO);

  if (countdown.hasPassed) {
    return (
      <Typography
        variant="caption"
        sx={{ color: mutedColor, letterSpacing: "0.1em" }}
      >
        Celebration Underway / Completed
      </Typography>
    );
  }

  const parts = [
    { label: "d", value: countdown.days },
    { label: "h", value: countdown.hours },
    { label: "m", value: countdown.minutes },
    { label: "s", value: countdown.seconds },
  ];

  return (
    <Stack
      direction="row"
      spacing={1.5}
      sx={{ alignItems: "baseline", justifyContent: justify, flexWrap: "wrap" }}
    >
      {parts.map((part) => (
        <Stack
          key={part.label}
          direction="row"
          spacing={0.25}
          sx={{ alignItems: "baseline" }}
        >
          <Typography
            variant="subtitle2"
            component="span"
            sx={{
              color: accentColor,
              fontVariantNumeric: "tabular-nums",
              fontWeight: 600,
              letterSpacing: "0.04em",
            }}
          >
            {String(part.value).padStart(2, "0")}
          </Typography>
          <Typography
            variant="caption"
            component="span"
            sx={{
              color: mutedColor,
              textTransform: "uppercase",
              fontSize: "0.68rem",
            }}
          >
            {part.label}
          </Typography>
        </Stack>
      ))}
    </Stack>
  );
};
