import React from "react";
import { Box } from "@mui/material";
import { resolveAssetUrl } from "../../../content";

export interface SectionBackdropProps {
  imageUrl: string;
  opacity?: number;
  objectPosition?: string | { xs?: string; sm?: string; md?: string };
  darkScrim?: boolean;
  repeat?: boolean;
}

/**
 * Atmospheric editorial background image for content sections.
 * Pairs a visible photo layer with a soft warm-ivory wash (or dark scrim) so foreground text stays crisp.
 */
export const SectionBackdrop: React.FC<SectionBackdropProps> = ({
  imageUrl,
  opacity = 0.42,
  objectPosition = "50% 35%",
  darkScrim = false,
  repeat = false,
}) => (
  <>
    {repeat ? (
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url("${resolveAssetUrl(imageUrl)}")`,
          backgroundRepeat: "repeat-y",
          backgroundSize: "100% auto",
          backgroundPosition: "top center",
          opacity,
          pointerEvents: "none",
        }}
      />
    ) : (
      <Box
        component="img"
        loading="lazy"
        decoding="async"
        src={resolveAssetUrl(imageUrl)}
        alt=""
        aria-hidden="true"
        sx={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition,
          opacity,
          pointerEvents: "none",
        }}
      />
    )}
    <Box
      aria-hidden="true"
      sx={{
        position: "absolute",
        inset: 0,
        background: darkScrim
          ? "linear-gradient(180deg, rgba(16, 23, 18, 0.82) 0%, rgba(16, 23, 18, 0.72) 50%, rgba(16, 23, 18, 0.84) 100%)"
          : "linear-gradient(180deg, rgba(248, 245, 239, 0.42) 0%, rgba(248, 245, 239, 0.16) 50%, rgba(248, 245, 239, 0.42) 100%)",
        pointerEvents: "none",
      }}
    />
  </>
);
