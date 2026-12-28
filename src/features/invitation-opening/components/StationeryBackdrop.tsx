import React from "react";
import { Box } from "@mui/material";
import { formatCoupleImageAlt, resolveAssetUrl } from "../../../content";

/**
 * Full-viewport background layer using the local Slide 3 photograph
 * (`public/images/rahul-ankita-our-dream-world-invitation-backdrop.webp`) behind the transparent 3D envelope canvas.
 */
export const StationeryBackdrop: React.FC = () => {
  return (
    <Box
      aria-hidden="true"
      sx={{
        position: "absolute",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        bgcolor: "#20342C",
        height: { xs: "120vh", md: "100%" },
      }}
    >
      <Box
        component="img"
        src={resolveAssetUrl(
          "/images/rahul-ankita-our-dream-world-invitation-backdrop.webp",
        )}
        alt={formatCoupleImageAlt(
          "Rahul and Ankita wedding invitation backdrop",
        )}
        fetchPriority="high"
        decoding="async"
        sx={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: { xs: "52% 48%", md: "50% 48%" },
          display: "block",
        }}
      />

      {/* 40% cinematic dark base overlay */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          bgcolor: "rgba(0, 0, 0, 0.40)",
        }}
      />

      {/* Soft radial gradient behind central/lower-third landing text (60% at darkest) */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background: {
            xs: "radial-gradient(ellipse 90% 42% at 50% 78%, rgba(0, 0, 0, 0.60) 0%, rgba(0, 0, 0, 0.25) 55%, rgba(0, 0, 0, 0) 100%)",
            md: "radial-gradient(ellipse 68% 42% at 50% 76%, rgba(0, 0, 0, 0.60) 0%, rgba(0, 0, 0, 0.25) 55%, rgba(0, 0, 0, 0) 100%)",
          },
        }}
      />

      {/* Subtle top gradient behind sacred mantra + bottom readability gradient */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background: {
            xs: "linear-gradient(180deg, rgba(0, 0, 0, 0.50) 0%, rgba(0, 0, 0, 0.24) 24%, rgba(0, 0, 0, 0) 42%, rgba(0, 0, 0, 0) 66%, rgba(0, 0, 0, 0.45) 100%)",
            md: "linear-gradient(180deg, rgba(0, 0, 0, 0.44) 0%, rgba(0, 0, 0, 0.14) 20%, rgba(0, 0, 0, 0) 34%, rgba(0, 0, 0, 0) 62%, rgba(0, 0, 0, 0.45) 100%)",
          },
        }}
      />
    </Box>
  );
};
