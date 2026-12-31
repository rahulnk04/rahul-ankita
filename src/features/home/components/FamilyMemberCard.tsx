import React, { useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { motion } from "motion/react";
import { resolveAssetUrl } from "../../../content";

export interface FamilyMemberCardProps {
  name: string;
  relationship: string;
  photoUrl?: string;
  notes?: string;
  status?: "late" | "living";
  prominent?: boolean;
  compact?: boolean;
}

function getMemberInitials(name: string): string {
  const cleaned = name.replace(/\b(Late|Sri|Srimati)\b/gi, "").trim();
  const words = cleaned.split(/\s+/).filter(Boolean);
  if (words.length === 0) return "RA";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase();
}

/**
 * Editorial wedding-album portrait card for an individual family member or beloved pet.
 * Falls back gracefully to a botanical & initial-based monogram frame when no portrait is available.
 */
export const FamilyMemberCard: React.FC<FamilyMemberCardProps> = ({
  name,
  relationship,
  photoUrl,
  notes,
  status,
  prominent = false,
  compact = false,
}) => {
  const [imageFailed, setImageFailed] = useState(false);
  const showPhoto = Boolean(photoUrl && !imageFailed);
  const initials = getMemberInitials(name);

  return (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
      }}
    >
      {/* Portrait Frame */}
      <motion.div
        whileHover={{ y: -4, scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        transition={{ type: "spring", stiffness: 320, damping: 24 }}
        style={{ width: "100%", maxWidth: compact ? 168 : "100%" }}
      >
        <Box
          sx={{
            width: "100%",
            p: prominent ? { xs: 1, md: 1.25 } : compact ? 0.6 : 0.85,
            bgcolor: "#FFFFFF",
            border: "1px solid",
            borderColor: prominent
              ? "rgba(170, 122, 50, 0.42)"
              : "rgba(170, 122, 50, 0.25)",
            boxShadow: prominent
              ? "0 18px 42px rgba(31, 42, 34, 0.1)"
              : compact
                ? "0 6px 16px rgba(31, 42, 34, 0.05)"
                : "0 12px 28px rgba(31, 42, 34, 0.06)",
            position: "relative",
            transition: "box-shadow 260ms ease",
            "&:hover": {
              boxShadow: prominent
                ? "0 22px 48px rgba(31, 42, 34, 0.14)"
                : "0 16px 34px rgba(31, 42, 34, 0.1)",
            },
          }}
        >
          <Box
            sx={{
              position: "relative",
              width: "100%",
              aspectRatio: "4 / 5",
              overflow: "hidden",
              bgcolor: status === "late" ? "#1F2A22" : "#F3EDE1",
            }}
          >
            {showPhoto ? (
              <Box
                component="img"
                width={300}
                height={360}
                loading="lazy"
                decoding="async"
                src={resolveAssetUrl(photoUrl ?? "")}
                alt={name}
                onError={() => setImageFailed(true)}
                sx={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "50% 20%",
                  display: "block",
                }}
              />
            ) : (
              /* Tasteful Botanical & Initial-Based Placeholder */
              <Box
                sx={{
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  p: 2,
                  position: "relative",
                  background:
                    status === "late"
                      ? "radial-gradient(circle at 50% 38%, rgba(45, 62, 50, 0.95) 0%, #1F2A22 100%)"
                      : "radial-gradient(circle at 50% 38%, #FAF6EE 0%, #EFE6D5 100%)",
                }}
              >
                <Box
                  aria-hidden="true"
                  sx={{
                    position: "absolute",
                    inset: 10,
                    border: "1px solid",
                    borderColor:
                      status === "late"
                        ? "rgba(232, 217, 188, 0.32)"
                        : "rgba(170, 122, 50, 0.28)",
                    pointerEvents: "none",
                  }}
                />

                <Box
                  component="svg"
                  viewBox="0 0 80 32"
                  sx={{
                    width: compact ? 36 : 56,
                    height: compact ? 16 : 22,
                    mb: compact ? 0.5 : 1,
                    color: status === "late" ? "#E8D9BC" : "#AA7A32",
                    opacity: 0.78,
                  }}
                >
                  <g
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  >
                    <path d="M40 28 C40 16, 28 10, 14 8 C22 18, 30 22, 40 22" />
                    <path d="M40 28 C40 16, 52 10, 66 8 C58 18, 50 22, 40 22" />
                    <circle cx="40" cy="11" r="2.5" />
                  </g>
                </Box>

                <Typography
                  sx={{
                    fontFamily: '"Cormorant Garamond", Georgia, serif',
                    fontWeight: 500,
                    fontSize: prominent
                      ? { xs: "2rem", md: "2.35rem" }
                      : compact
                        ? { xs: "1.25rem", md: "1.35rem" }
                        : { xs: "1.65rem", md: "1.85rem" },
                    letterSpacing: "0.1em",
                    color: status === "late" ? "#F5E3BC" : "#29251F",
                    lineHeight: 1,
                  }}
                >
                  {initials}
                </Typography>

                {status === "late" ? (
                  <Typography
                    variant="caption"
                    sx={{
                      mt: compact ? 0.75 : 1.25,
                      color: "rgba(232, 217, 188, 0.85)",
                      fontSize: compact ? "0.52rem" : "0.62rem",
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                    }}
                  >
                    Forever Remembered
                  </Typography>
                ) : null}
              </Box>
            )}
          </Box>
        </Box>
      </motion.div>

      {/* Member Name & Relationship */}
      <Stack
        spacing={compact ? 0.2 : 0.35}
        sx={{
          pt: compact ? 1 : 1.5,
          px: 0.5,
          alignItems: "center",
          textShadow: "0 2px 10px rgba(0, 0, 0, 0.65)",
        }}
      >
        <Typography
          variant={prominent ? "h5" : "h6"}
          component="h4"
          sx={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontWeight: 600,
            fontSize: prominent
              ? { xs: "1.22rem", md: "1.38rem" }
              : compact
                ? { xs: "0.96rem", md: "1.02rem" }
                : { xs: "1.08rem", md: "1.18rem" },
            color: "#FFFDF9",
            lineHeight: 1.2,
          }}
        >
          {name}
        </Typography>

        <Typography
          variant="overline"
          sx={{
            color: "#F5E3BC",
            fontWeight: 600,
            fontSize: prominent ? "0.68rem" : compact ? "0.56rem" : "0.62rem",
            letterSpacing: compact ? "0.12em" : "0.16em",
            lineHeight: 1.35,
          }}
        >
          {relationship}
        </Typography>

        {notes ? (
          <Typography
            variant="caption"
            sx={{
              color: "rgba(255, 248, 237, 0.85)",
              fontStyle: "italic",
              fontSize: "0.76rem",
              lineHeight: 1.35,
            }}
          >
            {notes}
          </Typography>
        ) : null}
      </Stack>
    </Box>
  );
};
