import React from "react";
import { Box, ButtonBase, Divider, Stack, Typography } from "@mui/material";
import {
  COUPLE_PROFILES,
  WEDDING_META,
  formatCoupleImageAlt,
  resolveAssetUrl,
} from "../../../content";
import type { OpeningStage } from "../scene/EnvelopeScene";

export interface EnvelopeFallbackProps {
  stage: OpeningStage;
  onActivate: () => void;
}

/**
 * Luxury 2D stationery fallback for reduced-motion users or non-WebGL devices.
 */
export const EnvelopeFallback: React.FC<EnvelopeFallbackProps> = ({
  stage,
  onActivate,
}) => {
  const isOpen =
    stage === "opening" ||
    stage === "card-revealed" ||
    stage === "reel-revealed";

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 440,
        mx: "auto",
        px: 2,
      }}
    >
      <ButtonBase
        onClick={!isOpen ? onActivate : undefined}
        disabled={isOpen}
        aria-label={
          isOpen
            ? "Wedding invitation opened"
            : "Select the invitation to open it"
        }
        sx={{
          width: "100%",
          display: "block",
          textAlign: "center",
          position: "relative",
          py: isOpen ? 1.5 : { xs: 5, sm: 6 },
          px: isOpen ? 1.5 : { xs: 3, sm: 5 },
          bgcolor: "#FAF6EE",
          border: "1px solid rgba(170, 122, 50, 0.28)",
          boxShadow: "0 24px 60px rgba(41, 37, 31, 0.14)",
          transition: "transform 260ms ease, border-color 260ms ease",
          "&:hover": !isOpen
            ? {
                transform: "translateY(-3px)",
                borderColor: "primary.main",
              }
            : undefined,
        }}
      >
        {isOpen ? (
          <Box
            component="img"
            src={resolveAssetUrl(
              "/images/rahul-ankita-invitation-envelope-card.webp",
            )}
            alt={formatCoupleImageAlt(
              "Rahul and Ankita wedding invitation card",
            )}
            sx={{
              width: "100%",
              maxWidth: 280,
              aspectRatio: "4 / 5",
              objectFit: "contain",
              mx: "auto",
              display: "block",
            }}
          />
        ) : (
          <>
            {/* Horizontal silk ribbon accent */}
            <Box
              aria-hidden="true"
              sx={{
                position: "absolute",
                left: 0,
                right: 0,
                top: "50%",
                height: 22,
                transform: "translateY(-50%)",
                bgcolor: "rgba(215, 195, 163, 0.55)",
                borderTop: "1px solid rgba(170, 122, 50, 0.18)",
                borderBottom: "1px solid rgba(170, 122, 50, 0.18)",
              }}
            />

            <Stack
              spacing={2}
              sx={{ position: "relative", zIndex: 1, alignItems: "center" }}
            >
              <Typography variant="overline" color="primary.dark">
                {WEDDING_META.weddingDateDisplay} ·{" "}
                {WEDDING_META.primaryLocation}
              </Typography>

              <Box
                sx={{
                  width: 64,
                  height: 64,
                  borderRadius: "50%",
                  bgcolor: "primary.main",
                  color: "primary.contrastText",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "2px solid",
                  borderColor: "champagne.main",
                  boxShadow: "0 8px 20px rgba(41, 37, 31, 0.2)",
                }}
              >
                <Typography
                  variant="h6"
                  sx={{ fontSize: "1.05rem", letterSpacing: "0.1em" }}
                >
                  R&amp;A
                </Typography>
              </Box>

              <Divider sx={{ width: 64, borderColor: "primary.main" }} />

              <Typography variant="h4" component="p">
                {COUPLE_PROFILES.groom.name.replace("Sri ", "")} &amp;{" "}
                {COUPLE_PROFILES.bride.name.replace("Srimati ", "")}
              </Typography>
            </Stack>
          </>
        )}
      </ButtonBase>
    </Box>
  );
};
