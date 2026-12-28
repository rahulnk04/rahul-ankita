import React from "react";
import { Box } from "@mui/material";
import { formatCoupleImageAlt, resolveAssetUrl } from "../../../content";

export interface CeremonyArtworkProps {
  eventId: string;
  subtitle?: string;
}

const EVENT_ARTWORK_MAP: Record<string, { src: string; alt: string }> = {
  "groom-haldi-mehendi": {
    src: "/images/events/groom-haldi.webp",
    alt: "Rahul (Lucky) Haldi and Mehendi Ceremony",
  },
  "bride-haldi-mehendi": {
    src: "/images/events/bride-haldi-mehendi.webp",
    alt: "Ankita (Pooja) Haldi and Mehendi Ceremony",
  },
  wedding: {
    src: "/images/events/wedding-ceremony.webp",
    alt: "Wedding Ceremony of Ankita and Rahul",
  },
  reception: {
    src: "/images/events/reception.webp",
    alt: "Wedding Reception of Ankita and Rahul",
  },
};

/**
 * Renders the bespoke illustrated ceremony stationery card for each upcoming milestone
 * with its full natural aspect ratio preserved and zero text overlays.
 */
export const CeremonyArtwork: React.FC<CeremonyArtworkProps> = ({
  eventId,
  subtitle,
}) => {
  const artwork = EVENT_ARTWORK_MAP[eventId];
  if (!artwork) {
    return null;
  }

  return (
    <Box
      sx={{
        p: 1,
        bgcolor: "background.default",
        border: "1px solid",
        borderColor: "divider",
        boxShadow: "0 18px 44px rgba(41, 37, 31, 0.1)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        maxWidth: { xs: "100%", md: 440 },
        mx: "auto",
      }}
    >
      <Box
        component="img"
        loading="lazy"
        decoding="async"
        src={resolveAssetUrl(artwork.src)}
        alt={formatCoupleImageAlt(
          subtitle ? `${artwork.alt} — ${subtitle}` : artwork.alt,
        )}
        sx={{
          width: "100%",
          height: "auto",
          objectFit: "contain",
          display: "block",
        }}
      />
    </Box>
  );
};
