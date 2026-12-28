import React, { useRef } from "react";
import { Box, Button, Chip, Container, Stack, Typography } from "@mui/material";
import { motion, useScroll, useTransform } from "motion/react";
import {
  Calendar,
  Crown,
  ExternalLink,
  Heart,
  MapPin,
  MessageCircle,
  Sparkles,
  Sun,
  Wine,
} from "lucide-react";
import {
  INVITATION_REEL_URL,
  SECTION_IDS,
  VENUES,
  WEDDING_EVENTS,
  formatCoupleImageAlt,
  resolveAssetUrl,
} from "../../../content";
import { useReducedMotionPreference } from "../../../hooks/useReducedMotionPreference";
import { BotanicalDivider } from "../components/BotanicalDivider";
import { CeremonyArtwork } from "../components/CeremonyArtwork";
import { EditorialReveal } from "../components/EditorialReveal";
import { EventCountdown } from "../components/EventCountdown";
import { SectionBackdrop } from "../components/SectionBackdrop";

const MILESTONE_META: Record<
  string,
  {
    headline: string;
    artworkSubtitle: string;
    icon: React.ReactNode;
  }
> = {
  engagement: {
    headline: "Engagement: A Promise of Forever",
    artworkSubtitle: "A Promise of Forever",
    icon: <Heart size={16} />,
  },
  "groom-haldi-mehendi": {
    headline: "Groom's Haldi & Mehendi",
    artworkSubtitle: "Blessings of Turmeric & Joy",
    icon: <Sun size={16} />,
  },
  "bride-haldi-mehendi": {
    headline: "Bride's Haldi & Mehendi",
    artworkSubtitle: "Henna, Song & Tradition",
    icon: <Sparkles size={16} />,
  },
  wedding: {
    headline: "Wedding: Two Hearts, One Forever",
    artworkSubtitle: "Sacred Vows Under the Mandap",
    icon: <Crown size={16} />,
  },
  reception: {
    headline: "Reception: Celebrating Our Forever",
    artworkSubtitle: "An Evening of Love & Gratitude",
    icon: <Wine size={16} />,
  },
};

function getSideLabel(side: "groom" | "bride" | "shared"): string {
  if (side === "groom") return "Groom's Side";
  if (side === "bride") return "Bride's Side";
  return "Shared Celebration";
}

export const StoryPreviewSection: React.FC = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotionPreference();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 80%"],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <Box
      id={SECTION_IDS.ourStory}
      component="section"
      aria-label="Our Journey to Forever Timeline"
      sx={{
        position: "relative",
        scrollMarginTop: { xs: "72px", md: "84px" },
        py: { xs: 7, md: 10 },
        bgcolor: "#141D17",
        borderBottom: "1px solid",
        borderColor: "divider",
        overflow: "hidden",
      }}
    >
      <SectionBackdrop
        imageUrl={resolveAssetUrl(
          "/images/couple/rahul-ankita-always-choose-you-waterfall.webp",
        )}
        opacity={0.85}
        objectPosition={{ xs: "46% 65%", md: "50% 60%" }}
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
            }}
          >
            <Typography
              variant="decorative"
              sx={{
                color: "#F5E3BC",
                textShadow: "0 2px 14px rgba(0, 0, 0, 0.55)",
              }}
            >
              Written in Moments
            </Typography>
            <Typography
              variant="h2"
              component="h2"
              sx={{
                color: "#FFFDF9",
                textShadow: "0 2px 16px rgba(0, 0, 0, 0.6)",
              }}
            >
              Our Journey to Forever
            </Typography>
            <BotanicalDivider tone="gold" />
          </Stack>
        </EditorialReveal>

        {/* Central Animated Timeline */}
        <Box ref={timelineRef} sx={{ position: "relative" }}>
          {/* Static Track */}
          <Box
            aria-hidden="true"
            sx={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: { xs: 20.5, md: "50%" },
              transform: { xs: "none", md: "translateX(-50%)" },
              width: "1px",
              bgcolor: "rgba(170, 122, 50, 0.22)",
            }}
          />

          {/* Scroll-Animated Champagne-Gold Progress Spine */}
          <Box
            aria-hidden="true"
            sx={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: { xs: 20.5, md: "50%" },
              transform: { xs: "none", md: "translateX(-50%)" },
              width: 2,
              pointerEvents: "none",
            }}
          >
            <motion.div
              style={{
                width: "100%",
                height: "100%",
                backgroundColor: "#AA7A32",
                transformOrigin: "top",
                scaleY: prefersReducedMotion ? 1 : lineScaleY,
              }}
            />
          </Box>

          <Stack spacing={{ xs: 4, md: 5.5 }}>
            {WEDDING_EVENTS.map((event, index) => {
              const meta = MILESTONE_META[event.id] ?? {
                headline: event.title,
                artworkSubtitle: event.title,
                icon: <Heart size={16} />,
              };
              const venue = VENUES[event.venueId];
              const venueLabel = venue
                ? venue.isResidential && !venue.isPublicAddressApproved
                  ? `${venue.name} · ${venue.areaLabel}`
                  : `${venue.name} · ${venue.publicAddress ?? venue.areaLabel}`
                : "Venue Pending";
              const canShowMap = Boolean(
                venue &&
                !venue.isResidential &&
                venue.isPublicAddressApproved &&
                venue.googleMapsUrl,
              );
              const shareTextLines = [
                `Rahul & Ankita — ${meta.headline}`,
                `Date: ${event.displayDate} · ${event.displayTime}`,
                `Venue: ${venueLabel}`,
                ...(canShowMap && venue?.googleMapsUrl
                  ? [`Location: ${venue.googleMapsUrl}`]
                  : []),
                ...(typeof window !== "undefined"
                  ? [
                      `Details: ${window.location.origin}/#${SECTION_IDS.ourStory}`,
                    ]
                  : []),
              ];
              const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(
                shareTextLines.join("\n"),
              )}`;
              const isCompleted = event.status === "completed";
              const isEven = index % 2 === 0;

              const visualNode =
                event.id === "engagement" ? (
                  <Box
                    sx={{
                      width: "fit-content",
                      maxWidth: { xs: "100%", md: 360 },
                      mx: "auto",
                      borderRadius: "14px",
                      overflow: "hidden",
                      border: "1.5px solid rgba(245, 227, 188, 0.55)",
                      boxShadow: "0 18px 44px rgba(10, 14, 11, 0.35)",
                    }}
                  >
                    <Box
                      component="img"
                      loading="lazy"
                      decoding="async"
                      src={resolveAssetUrl(
                        "/images/couple/rahul-ankita-engagement-milestone-portrait.webp",
                      )}
                      alt={formatCoupleImageAlt(
                        "Rahul and Ankita Engagement Milestone",
                      )}
                      sx={{
                        width: "100%",
                        height: "auto",
                        maxHeight: { xs: 380, md: 420 },
                        objectFit: "cover",
                        display: "block",
                      }}
                    />
                  </Box>
                ) : (
                  <CeremonyArtwork
                    eventId={event.id}
                    subtitle={meta.artworkSubtitle}
                  />
                );

              const contentNode = (
                <Stack
                  spacing={1.25}
                  sx={{
                    textAlign: { xs: "left", md: isEven ? "right" : "left" },
                    textShadow: "0 2px 10px rgba(0, 0, 0, 0.55)",
                  }}
                >
                  <Stack
                    direction="row"
                    spacing={1}
                    sx={{
                      alignItems: "center",
                      justifyContent: {
                        xs: "flex-start",
                        md: isEven ? "flex-end" : "flex-start",
                      },
                      flexWrap: "wrap",
                    }}
                  >
                    <Chip
                      label={isCompleted ? "Completed" : "Upcoming"}
                      size="small"
                      color={isCompleted ? "default" : "primary"}
                      variant={isCompleted ? "outlined" : "filled"}
                      sx={
                        isCompleted
                          ? {
                              color: "#FFF8ED",
                              borderColor: "rgba(255, 248, 237, 0.5)",
                              bgcolor: "rgba(20, 29, 23, 0.4)",
                            }
                          : undefined
                      }
                    />
                    <Stack
                      direction="row"
                      spacing={0.75}
                      sx={{ alignItems: "center", color: "#F5E3BC" }}
                    >
                      <Calendar size={14} />
                      <Typography
                        variant="overline"
                        sx={{
                          color: "#F5E3BC",
                          fontWeight: 700,
                          letterSpacing: "0.16em",
                        }}
                      >
                        {event.displayDate}
                      </Typography>
                    </Stack>
                  </Stack>

                  <Typography
                    variant="overline"
                    sx={{
                      color: "#F5E3BC",
                      fontWeight: 700,
                      letterSpacing: "0.18em",
                    }}
                  >
                    {getSideLabel(event.side)}
                  </Typography>

                  <Typography
                    variant="h3"
                    component="h3"
                    sx={{ color: "#FFFDF9", fontWeight: 600 }}
                  >
                    {meta.headline}
                  </Typography>

                  <Typography
                    variant="body2"
                    sx={{ color: "rgba(255, 248, 237, 0.92)", fontWeight: 600 }}
                  >
                    {event.displayTime}
                  </Typography>

                  <Stack
                    direction="row"
                    spacing={0.75}
                    sx={{
                      alignItems: "center",
                      justifyContent: {
                        xs: "flex-start",
                        md: isEven ? "flex-end" : "flex-start",
                      },
                      color: "rgba(255, 248, 237, 0.88)",
                    }}
                  >
                    <MapPin size={14} />
                    <Typography
                      variant="body2"
                      sx={{
                        color: "rgba(255, 248, 237, 0.88)",
                        fontWeight: 500,
                      }}
                    >
                      {venueLabel}
                    </Typography>
                  </Stack>

                  {!isCompleted ? (
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: {
                          xs: "flex-start",
                          md: isEven ? "flex-end" : "flex-start",
                        },
                      }}
                    >
                      <EventCountdown
                        targetISO={event.dateISO}
                        accentColor="#F5E3BC"
                        mutedColor="rgba(255, 248, 237, 0.85)"
                      />
                    </Box>
                  ) : null}

                  <Stack
                    direction="row"
                    spacing={1.5}
                    useFlexGap
                    sx={{
                      pt: 0.75,
                      flexWrap: "wrap",
                      alignItems: "center",
                      justifyContent: {
                        xs: "flex-start",
                        md: isEven ? "flex-end" : "flex-start",
                      },
                    }}
                  >
                    {canShowMap && venue?.googleMapsUrl ? (
                      <Button
                        component="a"
                        href={venue.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="outlined"
                        size="small"
                        endIcon={<ExternalLink size={13} />}
                        sx={{
                          color: "#FFF8ED",
                          borderColor: "rgba(245, 227, 188, 0.55)",
                          bgcolor: "rgba(20, 29, 23, 0.38)",
                          backdropFilter: "blur(8px)",
                          "&:hover": {
                            borderColor: "#F5E3BC",
                            bgcolor: "rgba(20, 29, 23, 0.6)",
                          },
                        }}
                      >
                        Open in Google Maps
                      </Button>
                    ) : null}

                    <Button
                      component="a"
                      href={whatsappShareUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="outlined"
                      size="small"
                      startIcon={<MessageCircle size={14} />}
                      sx={{
                        color: "#FFF8ED",
                        borderColor: "rgba(245, 227, 188, 0.55)",
                        bgcolor: "rgba(20, 29, 23, 0.38)",
                        backdropFilter: "blur(8px)",
                        "&:hover": {
                          borderColor: "#F5E3BC",
                          bgcolor: "rgba(20, 29, 23, 0.6)",
                        },
                      }}
                    >
                      Share on WhatsApp
                    </Button>

                    <Button
                      component="a"
                      href={INVITATION_REEL_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="outlined"
                      size="small"
                      sx={{
                        color: "#FFF8ED",
                        borderColor: "rgba(245, 227, 188, 0.55)",
                        bgcolor: "rgba(20, 29, 23, 0.38)",
                        backdropFilter: "blur(8px)",
                        "&:hover": {
                          borderColor: "#F5E3BC",
                          bgcolor: "rgba(20, 29, 23, 0.6)",
                        },
                      }}
                      startIcon={
                        <Box
                          component="svg"
                          viewBox="0 0 24 24"
                          sx={{ width: 14, height: 14 }}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <rect
                            width="20"
                            height="20"
                            x="2"
                            y="2"
                            rx="5"
                            ry="5"
                          />
                          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                        </Box>
                      }
                    >
                      Instagram
                    </Button>
                  </Stack>
                </Stack>
              );

              return (
                <EditorialReveal key={event.id} delay={0.05} yOffset={20}>
                  <Box
                    sx={{
                      position: "relative",
                      display: "grid",
                      gridTemplateColumns: {
                        xs: "42px 1fr",
                        md: "1fr 64px 1fr",
                      },
                      gap: { xs: 2.5, md: 4 },
                      alignItems: "center",
                    }}
                  >
                    {/* Desktop Left Column */}
                    <Box sx={{ display: { xs: "none", md: "block" } }}>
                      {isEven ? contentNode : visualNode}
                    </Box>

                    {/* Center / Left Timeline Marker */}
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        position: "relative",
                        zIndex: 2,
                      }}
                    >
                      <motion.div
                        initial={
                          prefersReducedMotion
                            ? false
                            : { scale: 0.72, opacity: 0 }
                        }
                        whileInView={{ scale: 1, opacity: 1 }}
                        whileHover={
                          prefersReducedMotion ? undefined : { scale: 1.1 }
                        }
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{
                          type: "spring",
                          stiffness: 280,
                          damping: 20,
                        }}
                      >
                        <Box
                          sx={{
                            width: 40,
                            height: 40,
                            borderRadius: "50%",
                            bgcolor: isCompleted
                              ? "primary.main"
                              : "background.paper",
                            color: isCompleted ? "#FFF8ED" : "primary.dark",
                            border: "1px solid",
                            borderColor: "primary.main",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            boxShadow: "0 6px 18px rgba(41, 37, 31, 0.1)",
                          }}
                        >
                          {meta.icon}
                        </Box>
                      </motion.div>
                    </Box>

                    {/* Desktop Right Column + Mobile Single Column */}
                    <Box>
                      <Box sx={{ display: { xs: "none", md: "block" } }}>
                        {isEven ? visualNode : contentNode}
                      </Box>
                      <Stack
                        spacing={2.5}
                        sx={{ display: { xs: "flex", md: "none" } }}
                      >
                        {visualNode}
                        {contentNode}
                      </Stack>
                    </Box>
                  </Box>
                </EditorialReveal>
              );
            })}
          </Stack>
        </Box>
      </Container>
    </Box>
  );
};
