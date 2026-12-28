import React, { useState } from "react";
import {
  Box,
  Container,
  Dialog,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import { motion } from "motion/react";
import { Play, X } from "lucide-react";
import {
  EXPERIMENTAL_INVITATION_REEL_POC,
  GALLERY_ITEMS,
  SECTION_IDS,
  formatCoupleImageAlt,
  resolveAssetUrl,
  type GalleryItem,
} from "../../../content";
import { DirectMediaVideo } from "../../social-gallery/DirectMediaVideo";
import { BotanicalDivider } from "../components/BotanicalDivider";
import { EditorialReveal } from "../components/EditorialReveal";
import { SectionBackdrop } from "../components/SectionBackdrop";

export const MediaPreviewSection: React.FC = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);
  const [isFilmOpen, setIsFilmOpen] = useState(false);

  const readyPhotos = GALLERY_ITEMS.filter(
    (item) => !item.isPending && item.thumbnailUrl,
  );

  return (
    <Box
      id={SECTION_IDS.gallery}
      component="section"
      aria-label="Gallery and Film Preview"
      sx={{
        position: "relative",
        overflow: "hidden",
        py: { xs: 9, md: 14 },
        bgcolor: "#141D17",
        borderBottom: "1px solid",
        borderColor: "divider",
      }}
    >
      <SectionBackdrop
        imageUrl="/images/rahul-ankita-our-dream-world-invitation-backdrop.webp"
        opacity={0.85}
        darkScrim
      />
      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        <EditorialReveal>
          <Stack
            spacing={1}
            sx={{
              alignItems: "center",
              textAlign: "center",
              mb: { xs: 5, md: 7 },
              textShadow: "0 2px 14px rgba(0, 0, 0, 0.55)",
            }}
          >
            <Typography variant="decorative" sx={{ color: "#F5E3BC" }}>
              Captured Memories
            </Typography>
            <Typography variant="h2" component="h2" sx={{ color: "#FFFDF9" }}>
              Photographs &amp; Films
            </Typography>
            <BotanicalDivider tone="gold" />
          </Stack>
        </EditorialReveal>

        {/* Editorial Masonry Grid */}
        <Box
          sx={{
            columnCount: { xs: 2, md: 3 },
            columnGap: { xs: "16px", md: "26px" },
          }}
        >
          {readyPhotos.map((item, index) => (
            <Box
              key={item.id}
              sx={{
                breakInside: "avoid",
                mb: { xs: 2, md: 3.25 },
              }}
            >
              <EditorialReveal delay={(index % 3) * 0.08}>
                <motion.div
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                >
                  <Box
                    role="button"
                    tabIndex={0}
                    aria-label={`View ${item.title} full screen`}
                    onClick={() => setSelectedPhoto(item)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedPhoto(item);
                      }
                    }}
                    sx={{
                      position: "relative",
                      p: 0.75,
                      bgcolor: "background.paper",
                      border: "1px solid",
                      borderColor: "divider",
                      cursor: "pointer",
                      overflow: "hidden",
                      boxShadow: "0 10px 28px rgba(41, 37, 31, 0.06)",
                      "&:hover img": { transform: "scale(1.03)" },
                      "&:hover .photo-caption": { opacity: 1 },
                    }}
                  >
                    <Box
                      component="img"
                      loading="lazy"
                      decoding="async"
                      src={resolveAssetUrl(item.thumbnailUrl ?? "")}
                      alt={item.alt}
                      sx={{
                        width: "100%",
                        height: "auto",
                        aspectRatio: index % 2 === 0 ? "4 / 5" : "3 / 4",
                        objectFit: "cover",
                        display: "block",
                        transition: "transform 550ms ease",
                      }}
                    />
                    <Box
                      className="photo-caption"
                      sx={{
                        position: "absolute",
                        inset: 6,
                        background:
                          "linear-gradient(180deg, rgba(25,22,18,0) 60%, rgba(25,22,18,0.68) 100%)",
                        display: "flex",
                        alignItems: "flex-end",
                        p: 2,
                        opacity: 0,
                        transition: "opacity 300ms ease",
                      }}
                    >
                      <Typography
                        variant="caption"
                        sx={{ color: "#FFF8ED", letterSpacing: "0.1em" }}
                      >
                        {item.title}
                      </Typography>
                    </Box>
                  </Box>
                </motion.div>
              </EditorialReveal>
            </Box>
          ))}
        </Box>

        {/* Cinematic Playable Wedding Film Banner */}
        <Box sx={{ mt: { xs: 4, md: 6 } }}>
          <EditorialReveal delay={0.12}>
            <Box
              role="button"
              tabIndex={0}
              aria-label="Play Wedding Celebration Film"
              onClick={() => setIsFilmOpen(true)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setIsFilmOpen(true);
                }
              }}
              sx={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                aspectRatio: { xs: "16 / 9", md: "21 / 8" },
                bgcolor: "#1F2A22",
                overflow: "hidden",
                border: "1px solid",
                borderColor: "divider",
                cursor: "pointer",
                "&:hover img": { transform: "scale(1.03)" },
              }}
            >
              <Box
                component="img"
                loading="lazy"
                src={EXPERIMENTAL_INVITATION_REEL_POC.posterUrl}
                alt={formatCoupleImageAlt("Wedding Film Highlights Preview")}
                sx={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  opacity: 0.55,
                  transition: "transform 600ms ease",
                }}
              />
              <Stack
                spacing={1.5}
                sx={{
                  position: "relative",
                  zIndex: 2,
                  alignItems: "center",
                  textAlign: "center",
                  px: 3,
                }}
              >
                <Box
                  sx={{
                    width: 60,
                    height: 60,
                    borderRadius: "50%",
                    bgcolor: "rgba(170, 122, 50, 0.92)",
                    color: "#FFF8ED",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "1px solid rgba(232, 217, 188, 0.65)",
                    boxShadow: "0 10px 28px rgba(0, 0, 0, 0.35)",
                  }}
                >
                  <Play size={22} />
                </Box>
                <Typography
                  variant="overline"
                  sx={{ color: "champagne.main", letterSpacing: "0.2em" }}
                >
                  Wedding Film &amp; Reels
                </Typography>
                <Typography variant="h4" sx={{ color: "#FFF8ED" }}>
                  Watch Our Celebration Film
                </Typography>
              </Stack>
            </Box>
          </EditorialReveal>
        </Box>
      </Container>

      {/* Full-Screen Photo Lightbox */}
      <Dialog
        fullScreen
        open={Boolean(selectedPhoto)}
        onClose={() => setSelectedPhoto(null)}
        slotProps={{
          paper: {
            sx: {
              bgcolor: "rgba(22, 31, 24, 0.96)",
              color: "#FFF8ED",
            },
          },
        }}
      >
        <Box
          sx={{
            position: "relative",
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            p: { xs: 2, md: 5 },
          }}
        >
          <IconButton
            onClick={() => setSelectedPhoto(null)}
            aria-label="Close full-screen photo"
            sx={{
              position: "absolute",
              top: 20,
              right: 20,
              color: "#FFF8ED",
              border: "1px solid rgba(232, 217, 188, 0.35)",
            }}
          >
            <X size={20} />
          </IconButton>

          {selectedPhoto?.fullUrl ? (
            <Stack
              spacing={2}
              sx={{ alignItems: "center", maxWidth: "90vw", maxHeight: "85vh" }}
            >
              <Box
                component="img"
                src={resolveAssetUrl(selectedPhoto.fullUrl ?? "")}
                alt={selectedPhoto.alt}
                sx={{
                  maxWidth: "100%",
                  maxHeight: "78vh",
                  objectFit: "contain",
                  display: "block",
                }}
              />
              <Typography
                variant="overline"
                sx={{ color: "champagne.main", letterSpacing: "0.18em" }}
              >
                {selectedPhoto.title}
              </Typography>
            </Stack>
          ) : null}
        </Box>
      </Dialog>

      {/* Cinematic Film Playback Modal */}
      <Dialog
        open={isFilmOpen}
        onClose={() => setIsFilmOpen(false)}
        maxWidth="xs"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              bgcolor: "transparent",
              boxShadow: "none",
              overflow: "visible",
            },
          },
        }}
      >
        <Box sx={{ position: "relative" }}>
          <IconButton
            onClick={() => setIsFilmOpen(false)}
            aria-label="Close celebration film"
            sx={{
              position: "absolute",
              top: -44,
              right: 0,
              color: "#FFF8ED",
              bgcolor: "rgba(25, 22, 18, 0.65)",
              border: "1px solid rgba(232, 217, 188, 0.35)",
            }}
          >
            <X size={18} />
          </IconButton>
          {isFilmOpen ? (
            <DirectMediaVideo
              variant="card"
              videoUrl={EXPERIMENTAL_INVITATION_REEL_POC.videoUrl}
              posterUrl={EXPERIMENTAL_INVITATION_REEL_POC.posterUrl}
              originalUrl={EXPERIMENTAL_INVITATION_REEL_POC.originalUrl}
              title="Rahul & Ankita — Celebration Film"
              maxWidth={360}
              shouldAutoplay
            />
          ) : null}
        </Box>
      </Dialog>
    </Box>
  );
};
