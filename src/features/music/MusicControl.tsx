import React from "react";
import { IconButton, Tooltip } from "@mui/material";
import { Music, Pause } from "lucide-react";
import { useAudio } from "../../experience/audio/AudioProvider";

export interface MusicControlProps {
  compact?: boolean;
  floating?: boolean;
  tone?: "dark" | "light";
}

/**
 * Minimal, editorial music play/pause icon control integrated with AudioProvider.
 */
export const MusicControl: React.FC<MusicControlProps> = ({
  floating = false,
  tone = "dark",
}) => {
  const { isAvailable, isPlaying, togglePlay } = useAudio();
  const isLight = tone === "light";

  const label = !isAvailable
    ? "Wedding music unavailable"
    : isPlaying
      ? "Pause background music"
      : "Play background music";

  return (
    <Tooltip title={label} placement="left">
      <span>
        <IconButton
          onClick={() => {
            void togglePlay();
          }}
          disabled={!isAvailable}
          aria-label={label}
          sx={{
            width: floating ? 46 : 36,
            height: floating ? 46 : 36,
            bgcolor: floating
              ? "rgba(248, 245, 239, 0.92)"
              : isLight
                ? "rgba(255, 248, 237, 0.14)"
                : "rgba(255, 255, 255, 0.85)",
            color: isLight && !floating ? "#FFF8ED" : "primary.dark",
            border: "1px solid",
            borderColor:
              isLight && !floating
                ? "rgba(255, 248, 237, 0.38)"
                : "rgba(170, 122, 50, 0.35)",
            boxShadow: floating ? "0 8px 24px rgba(41, 37, 31, 0.16)" : "none",
            transition:
              "transform 200ms ease, background-color 200ms ease, border-color 200ms ease",
            "&:hover": {
              bgcolor: floating ? "background.paper" : undefined,
              borderColor: "primary.main",
              transform: "translateY(-1px)",
            },
            "&.Mui-disabled": {
              color:
                isLight && !floating
                  ? "rgba(255, 248, 237, 0.45)"
                  : "text.disabled",
              borderColor:
                isLight && !floating ? "rgba(255, 248, 237, 0.2)" : "divider",
            },
          }}
        >
          {isPlaying ? (
            <Pause size={floating ? 18 : 15} />
          ) : (
            <Music size={floating ? 18 : 15} />
          )}
        </IconButton>
      </span>
    </Tooltip>
  );
};
