import React, { useState } from "react";
import {
  Box,
  Button,
  Chip,
  Container,
  Grid,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import { motion } from "motion/react";
import {
  Check,
  Clock,
  Compass,
  Copy,
  Image as ImageIcon,
  Lock,
  Map as MapIcon,
  MapPin,
  Navigation,
  QrCode,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import {
  HERO_MEDIA,
  SECTION_IDS,
  VENUES,
  WEDDING_EVENTS,
  formatCoupleImageAlt,
  resolveAssetUrl,
  type Venue,
} from "../../../content";
import { BotanicalDivider } from "../components/BotanicalDivider";
import { EditorialReveal } from "../components/EditorialReveal";
import { SectionBackdrop } from "../components/SectionBackdrop";

interface VenueScheduleItem {
  label: string;
  dateUpper: string;
  dayTimeLine: string;
}

type CardEventKind =
  | "wedding"
  | "reception"
  | "engagement"
  | "groomHaldi"
  | "brideHaldi"
  | "familyHome";

interface VenueGroupEntry {
  key: string;
  eventKind: CardEventKind;
  venue: Venue;
  occasionTag: string;
  regionLabel: string;
  photoUrl: string;
  photoPosition: string;
  schedule: VenueScheduleItem;
}

interface VenueGroup {
  id: "main" | "other";
  eyebrow: string;
  heading: string;
  subtitle: string;
  dividerTone: "sage" | "gold";
  items: VenueGroupEntry[];
}

function getWeekdayName(dateISO: string): string {
  const parsed = new Date(dateISO);
  if (Number.isNaN(parsed.getTime())) return "";
  return parsed.toLocaleDateString("en-US", {
    weekday: "long",
    timeZone: "Asia/Kolkata",
  });
}

function getScheduleForEvent(eventId: string): VenueScheduleItem {
  const ev = WEDDING_EVENTS.find((item) => item.id === eventId);
  if (ev) {
    const weekday = getWeekdayName(ev.dateISO);
    return {
      label: ev.title,
      dateUpper: ev.displayDate.toUpperCase(),
      dayTimeLine: weekday ? `${weekday} · ${ev.displayTime}` : ev.displayTime,
    };
  }
  return {
    label: "Family Hospitality & Ceremonies",
    dateUpper: "28 – 29 JANUARY 2027",
    dayTimeLine: "Thursday – Friday · All Day",
  };
}

const VENUE_GROUPS: VenueGroup[] = [
  {
    id: "main",
    eyebrow: "Main Celebrations",
    heading: "Wedding & Reception",
    subtitle:
      "Sacred wedding vows in Jajpur followed by the grand evening reception in Bhubaneswar",
    dividerTone: "gold",
    items: [
      {
        key: "wedding-prakash-mandap",
        eventKind: "wedding",
        venue: VENUES["prakash-mandap"],
        occasionTag: "Sacred Wedding",
        regionLabel: "Murbil · Jajpur",
        photoUrl:
          "/images/couple/rahul-ranjan-nayak-ankita-behera-pre-wedding-story.webp",
        photoPosition: "50% 18%",
        schedule: getScheduleForEvent("wedding"),
      },
      {
        key: "sindoor-convention",
        eventKind: "reception",
        venue: VENUES["sindoor-convention"],
        occasionTag: "Grand Reception",
        regionLabel: "Cuttack–Puri Bypass · Bhubaneswar",
        photoUrl:
          "/images/couple/rahul-ranjan-nayak-ankita-behera-wedding-reception.webp",
        photoPosition: "50% 20%",
        schedule: getScheduleForEvent("reception"),
      },
    ],
  },
  {
    id: "other",
    eyebrow: "Pre-Wedding & Family",
    heading: "Engagement, Haldi & Family Venues",
    subtitle: "Intimate pre-wedding rituals, blessings, and family gatherings",
    dividerTone: "sage",
    items: [
      {
        key: "engagement-prakash-mandap",
        eventKind: "engagement",
        venue: VENUES["prakash-mandap"],
        occasionTag: "Engagement",
        regionLabel: "Murbil · Jajpur",
        photoUrl:
          "/images/couple/rahul-ankita-engagement-milestone-portrait.webp",
        photoPosition: "50% 18%",
        schedule: getScheduleForEvent("engagement"),
      },
      {
        key: "groom-haldi-venue",
        eventKind: "groomHaldi",
        venue: VENUES["groom-haldi-venue"],
        occasionTag: "Groom's Haldi & Mehendi",
        regionLabel: "Bomikhal · Bhubaneswar",
        photoUrl:
          "/images/couple/rahul-lucky-ankita-pooja-bhubaneswar-celebration.webp",
        photoPosition: "50% 18%",
        schedule: getScheduleForEvent("groom-haldi-mehendi"),
      },
      {
        key: "bride-haldi-venue",
        eventKind: "brideHaldi",
        venue: VENUES["bride-haldi-venue"],
        occasionTag: "Bride's Haldi & Mehendi",
        regionLabel: "Binjharpur · Jajpur",
        photoUrl:
          "/images/couple/ankita-pooja-rahul-lucky-haldi-celebration.webp",
        photoPosition: "50% 18%",
        schedule: getScheduleForEvent("bride-haldi-mehendi"),
      },
      {
        key: "bride-residence",
        eventKind: "familyHome",
        venue: VENUES["bride-residence"],
        occasionTag: "Bride's Family Home",
        regionLabel: "Kanikapada · Jajpur",
        photoUrl:
          "/images/couple/rahul-ankita-family-love-jajpur-portrait.webp",
        photoPosition: "50% 12%",
        schedule: getScheduleForEvent("bride-residence"),
      },
    ],
  },
];

function buildGoogleMapEmbedUrl(venue: Venue): string | null {
  if (!venue.coordinates) return null;
  const { lat, lng } = venue.coordinates;
  return `https://maps.google.com/maps?q=${lat},${lng}&z=15&output=embed`;
}

/** Delicate botanical leaf flourish flanking the occasion title */
const LeafFlourish: React.FC<{ flip?: boolean }> = ({ flip = false }) => (
  <Box
    component="svg"
    viewBox="0 0 28 14"
    aria-hidden="true"
    sx={{
      width: 24,
      height: 12,
      color: "primary.main",
      opacity: 0.85,
      transform: flip ? "scaleX(-1)" : "none",
      flexShrink: 0,
    }}
  >
    <path
      d="M2 12 C8 12, 14 8, 22 2 M8 10 C10 6, 14 4, 18 4 M12 8 C15 9, 19 8, 24 6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
    />
  </Box>
);

/** Bespoke fine-art SVG crest tailored to each ceremony */
const EventCrest: React.FC<{ kind: CardEventKind }> = ({ kind }) => {
  switch (kind) {
    case "wedding":
      return (
        <Box
          component="svg"
          viewBox="0 0 120 34"
          aria-hidden="true"
          sx={{ width: 108, height: 32, color: "primary.main" }}
        >
          <g
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M22 31 L22 15 C22 7, 42 3, 60 3 C78 3, 98 7, 98 15 L98 31" />
            <path d="M34 14 Q47 21 60 14 Q73 21 86 14" />
            <circle cx="60" cy="21" r="2" fill="currentColor" />
            <path d="M12 31 L108 31" opacity="0.5" />
          </g>
        </Box>
      );
    case "reception":
      return (
        <Box
          component="svg"
          viewBox="0 0 120 34"
          aria-hidden="true"
          sx={{ width: 108, height: 32, color: "primary.main" }}
        >
          <g
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          >
            <path d="M60 2 L60 10" />
            <path d="M40 16 C48 10, 72 10, 80 16" />
            <path d="M32 21 C44 15, 76 15, 88 21" />
            <circle cx="40" cy="10.5" r="1.3" fill="currentColor" />
            <circle cx="60" cy="7" r="1.5" fill="currentColor" />
            <circle cx="80" cy="10.5" r="1.3" fill="currentColor" />
            <path d="M48 22 L48 27 M60 22 L60 29 M72 22 L72 27" opacity="0.7" />
          </g>
        </Box>
      );
    case "engagement":
      return (
        <Box
          component="svg"
          viewBox="0 0 100 32"
          aria-hidden="true"
          sx={{ width: 92, height: 30, color: "primary.main" }}
        >
          <g
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          >
            <circle cx="43" cy="18" r="9" />
            <circle cx="57" cy="18" r="9" />
            <path
              d="M50 7 L53 3.5 L50 1.5 L47 3.5 Z"
              fill="currentColor"
              opacity="0.75"
            />
          </g>
        </Box>
      );
    case "groomHaldi":
      return (
        <Box
          component="svg"
          viewBox="0 0 100 32"
          aria-hidden="true"
          sx={{ width: 92, height: 30, color: "primary.main" }}
        >
          <g
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          >
            <path d="M32 18 C32 28, 68 28, 68 18 Z" />
            <path d="M36 18 C42 11, 58 11, 64 18" />
            <circle cx="24" cy="22" r="3.5" />
            <circle cx="76" cy="22" r="3.5" />
          </g>
        </Box>
      );
    case "brideHaldi":
      return (
        <Box
          component="svg"
          viewBox="0 0 100 32"
          aria-hidden="true"
          sx={{ width: 92, height: 30, color: "primary.main" }}
        >
          <g
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          >
            <path d="M22 22 C32 10, 46 10, 50 18 C54 10, 68 10, 78 22" />
            <circle cx="50" cy="9" r="2" fill="currentColor" opacity="0.8" />
            <path
              d="M35 16 C36 22, 41 26, 50 26 C59 26, 64 22, 65 16"
              opacity="0.7"
            />
          </g>
        </Box>
      );
    case "familyHome":
    default:
      return (
        <Box
          component="svg"
          viewBox="0 0 100 32"
          aria-hidden="true"
          sx={{ width: 92, height: 30, color: "primary.main" }}
        >
          <g
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          >
            <path d="M16 9 Q33 22 50 9 Q67 22 84 9" />
            <path
              d="M33 16 L33 23 M50 13 L50 25 M67 16 L67 23"
              opacity="0.75"
            />
            <circle cx="33" cy="24.5" r="1.5" fill="currentColor" />
            <circle cx="50" cy="26.5" r="1.7" fill="currentColor" />
            <circle cx="67" cy="24.5" r="1.5" fill="currentColor" />
          </g>
        </Box>
      );
  }
};

const VenueCard: React.FC<{
  entry: VenueGroupEntry;
  delay: number;
}> = ({ entry, delay }) => {
  const [showMap, setShowMap] = useState(false);
  const [copiedKey, setCopiedKey] = useState<"copy" | "instagram" | null>(null);
  const {
    eventKind,
    venue,
    occasionTag,
    regionLabel,
    photoUrl,
    photoPosition,
    schedule,
  } = entry;
  const mapEmbedUrl = buildGoogleMapEmbedUrl(venue);
  const addressText = venue.publicAddress ?? venue.areaLabel;
  const mapUrl = venue.googleMapsUrl;

  const shareText = `Rahul & Ankita — ${occasionTag}\n${schedule.dateUpper} (${schedule.dayTimeLine})\n${venue.name}\n${addressText}${mapUrl ? `\nGoogle Maps: ${mapUrl}` : ""}`;

  const whatsappShareUrl = mapUrl
    ? `https://wa.me/?text=${encodeURIComponent(shareText)}`
    : null;

  const facebookShareUrl = mapUrl
    ? `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(mapUrl)}&quote=${encodeURIComponent(shareText)}`
    : null;

  const copyToClipboard = async (mode: "copy" | "instagram") => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareText);
      }
      setCopiedKey(mode);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === mode ? null : prev));
      }, 2200);
    } catch {
      // Ignore clipboard failures on restricted contexts
    }
  };

  const handleInstagramShare = () => {
    const shareUrl =
      mapUrl ??
      (typeof window !== "undefined"
        ? `${window.location.origin}/#${SECTION_IDS.venues}`
        : "");

    void copyToClipboard("instagram");

    if (
      typeof navigator !== "undefined" &&
      typeof navigator.share === "function"
    ) {
      void navigator
        .share({
          title: `Rahul & Ankita — ${occasionTag}`,
          text: shareText,
          url: shareUrl,
        })
        .catch(() => {
          // User cancelled or share sheet unavailable
        });
      return;
    }

    if (typeof window !== "undefined") {
      window.open(
        "https://www.instagram.com/direct/inbox/",
        "_blank",
        "noopener,noreferrer",
      );
    }
  };

  return (
    <EditorialReveal delay={delay} yOffset={18} fullHeight>
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ type: "spring", stiffness: 280, damping: 24 }}
        style={{ height: "100%" }}
      >
        <Box
          sx={{
            height: "100%",
            display: "flex",
            flexDirection: "column",
            position: "relative",
            borderRadius: "14px",
            background: "linear-gradient(180deg, #FCF9F2 0%, #F7F0E2 100%)",
            border: "1px solid rgba(170, 122, 50, 0.45)",
            boxShadow:
              "0 18px 44px rgba(41, 37, 31, 0.08), inset 0 0 0 6px rgba(252, 249, 242, 0.8), inset 0 0 0 7px rgba(170, 122, 50, 0.2)",
            overflow: "hidden",
            p: { xs: 2, md: 2.5 },
          }}
        >
          {/* Clean Couple Photo (Default) or Interactive Google Map (On Toggle) */}
          <Box
            sx={{
              position: "relative",
              width: "100%",
              height: 235,
              borderRadius: "10px",
              bgcolor: "champagne.light",
              border: "1px solid rgba(170, 122, 50, 0.35)",
              overflow: "hidden",
            }}
          >
            <Chip
              label={regionLabel}
              size="small"
              sx={{
                position: "absolute",
                top: 10,
                left: 10,
                zIndex: 3,
                bgcolor: "rgba(252, 249, 242, 0.94)",
                color: "text.primary",
                backdropFilter: "blur(6px)",
                border: "1px solid rgba(170, 122, 50, 0.4)",
                fontSize: "0.68rem",
                letterSpacing: "0.06em",
                fontWeight: 600,
              }}
            />

            {mapEmbedUrl ? (
              <Button
                size="small"
                variant="contained"
                onClick={() => setShowMap((prev) => !prev)}
                startIcon={
                  showMap ? <ImageIcon size={13} /> : <MapIcon size={13} />
                }
                sx={{
                  position: "absolute",
                  top: 10,
                  right: 10,
                  zIndex: 3,
                  minHeight: 28,
                  px: 1.25,
                  py: 0.25,
                  fontSize: "0.68rem",
                  letterSpacing: "0.06em",
                  bgcolor: "rgba(31, 42, 34, 0.88)",
                  color: "#FFF8ED",
                  border: "1px solid rgba(232, 217, 188, 0.45)",
                  "&:hover": { bgcolor: "#1F2A22" },
                }}
              >
                {showMap ? "Show Photo" : "View Map"}
              </Button>
            ) : null}

            {showMap && mapEmbedUrl ? (
              <Box
                component="iframe"
                title={`Google Map for ${venue.name}`}
                src={mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                sx={{
                  width: "100%",
                  height: "100%",
                  border: 0,
                  display: "block",
                }}
              />
            ) : (
              <Box sx={{ position: "relative", width: "100%", height: "100%" }}>
                <Box
                  component="img"
                  loading="lazy"
                  decoding="async"
                  src={resolveAssetUrl(photoUrl)}
                  alt={formatCoupleImageAlt(`Rahul and Ankita — ${venue.name}`)}
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: photoPosition,
                    display: "block",
                  }}
                />
                {!mapEmbedUrl ? (
                  <>
                    <Box
                      aria-hidden="true"
                      sx={{
                        position: "absolute",
                        inset: 0,
                        background:
                          "linear-gradient(180deg, rgba(41, 37, 31, 0.04) 45%, rgba(41, 37, 31, 0.72) 100%)",
                      }}
                    />
                    <Stack
                      direction="row"
                      spacing={0.75}
                      sx={{
                        position: "absolute",
                        bottom: 12,
                        left: 12,
                        right: 12,
                        zIndex: 2,
                        alignItems: "center",
                        color: "#FFF8ED",
                      }}
                    >
                      <Lock size={14} />
                      <Typography
                        variant="caption"
                        sx={{ color: "#FFF8ED", fontWeight: 500 }}
                      >
                        Private family residence · Address shared personally
                      </Typography>
                    </Stack>
                  </>
                ) : null}
              </Box>
            )}
          </Box>

          {/* Reception-Style Centered Luxury Invitation Typography */}
          <Stack
            spacing={2.25}
            sx={{
              pt: { xs: 2, md: 2.25 },
              px: { xs: 0.75, md: 1.5 },
              flex: 1,
              justifyContent: "space-between",
            }}
          >
            <Stack
              spacing={1.15}
              sx={{ alignItems: "center", textAlign: "center" }}
            >
              <EventCrest kind={eventKind} />

              <Stack
                direction="row"
                spacing={1.25}
                sx={{ alignItems: "center", justifyContent: "center" }}
              >
                <LeafFlourish />
                <Typography
                  sx={{
                    fontFamily: '"Cormorant Garamond", Georgia, serif',
                    fontWeight: 600,
                    fontSize: { xs: "0.95rem", md: "1.05rem" },
                    letterSpacing: "0.26em",
                    textTransform: "uppercase",
                    color: "primary.dark",
                  }}
                >
                  {occasionTag}
                </Typography>
                <LeafFlourish flip />
              </Stack>

              <Typography
                sx={{
                  fontFamily: '"Cormorant Garamond", Georgia, serif',
                  fontWeight: 600,
                  fontSize: { xs: "1.7rem", sm: "1.95rem", md: "2.1rem" },
                  letterSpacing: "0.07em",
                  lineHeight: 1.1,
                  color: "primary.dark",
                  fontVariantNumeric: "lining-nums",
                }}
              >
                {schedule.dateUpper}
              </Typography>

              <Box
                sx={{
                  width: "72%",
                  height: "1px",
                  background:
                    "linear-gradient(90deg, transparent 0%, rgba(170, 122, 50, 0.55) 50%, transparent 100%)",
                }}
              />

              <Stack
                direction="row"
                spacing={0.75}
                sx={{
                  alignItems: "center",
                  justifyContent: "center",
                  color: "text.primary",
                }}
              >
                <Clock size={15} color="#8E6222" />
                <Typography
                  sx={{
                    fontFamily: '"Cormorant Garamond", Georgia, serif',
                    fontStyle: "italic",
                    fontWeight: 500,
                    fontSize: { xs: "1.12rem", md: "1.22rem" },
                    color: "text.primary",
                  }}
                >
                  {schedule.dayTimeLine}
                </Typography>
              </Stack>

              <Stack spacing={0.5} sx={{ alignItems: "center", pt: 0.5 }}>
                <Stack
                  direction="row"
                  spacing={0.65}
                  sx={{ alignItems: "center", justifyContent: "center" }}
                >
                  <MapPin size={16} color="#8E6222" style={{ flexShrink: 0 }} />
                  <Typography
                    component="h4"
                    sx={{
                      fontFamily: '"Cormorant Garamond", Georgia, serif',
                      fontWeight: 700,
                      fontSize: { xs: "1.22rem", md: "1.32rem" },
                      lineHeight: 1.25,
                      color: "text.primary",
                    }}
                  >
                    {venue.name}
                  </Typography>
                </Stack>
                <Typography
                  variant="body2"
                  sx={{
                    fontFamily: '"Cormorant Garamond", Georgia, serif',
                    fontSize: "0.98rem",
                    fontWeight: 500,
                    color: "text.secondary",
                    lineHeight: 1.45,
                    maxWidth: 380,
                  }}
                >
                  {addressText}
                </Typography>
              </Stack>
            </Stack>

            {/* Rounded Gold-Bordered QR Navigation & Share Strip */}
            {mapUrl ? (
              <Box
                sx={{
                  p: 1.5,
                  borderRadius: "10px",
                  bgcolor: "rgba(255, 253, 249, 0.8)",
                  border: "1px solid rgba(170, 122, 50, 0.38)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 2,
                  flexWrap: { xs: "wrap", sm: "nowrap" },
                  minHeight: 108,
                }}
              >
                <Stack
                  direction="row"
                  spacing={1.5}
                  sx={{ alignItems: "center", flexShrink: 0 }}
                >
                  <Box
                    sx={{
                      p: 0.65,
                      borderRadius: "6px",
                      bgcolor: "#FFFFFF",
                      border: "1px solid rgba(170, 122, 50, 0.35)",
                      display: "inline-flex",
                      flexShrink: 0,
                    }}
                  >
                    <QRCodeSVG
                      value={mapUrl}
                      size={68}
                      bgColor="#FFFFFF"
                      fgColor="#29251F"
                      level="M"
                    />
                  </Box>
                  <Stack spacing={0.2}>
                    <Stack
                      direction="row"
                      spacing={0.5}
                      sx={{ alignItems: "center", color: "primary.dark" }}
                    >
                      <QrCode size={13} />
                      <Typography
                        variant="overline"
                        sx={{ fontSize: "0.62rem", letterSpacing: "0.14em" }}
                      >
                        Venue Navigation
                      </Typography>
                    </Stack>
                    <Typography
                      sx={{
                        fontFamily: '"Cormorant Garamond", Georgia, serif',
                        fontStyle: "italic",
                        fontSize: "0.96rem",
                        color: "text.secondary",
                        lineHeight: 1.25,
                      }}
                    >
                      Scan for directions
                    </Typography>
                  </Stack>
                </Stack>

                <Stack
                  spacing={1}
                  sx={{ flex: { xs: "1 1 100%", sm: "0 1 200px" } }}
                >
                  <Button
                    component="a"
                    href={mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="contained"
                    color="primary"
                    size="small"
                    startIcon={<Navigation size={13} />}
                    fullWidth
                    sx={{ whiteSpace: "nowrap" }}
                  >
                    Get Directions
                  </Button>

                  <Stack
                    direction="row"
                    spacing={1}
                    sx={{ alignItems: "center", justifyContent: "center" }}
                  >
                    <Tooltip
                      title={
                        copiedKey === "copy"
                          ? "Copied!"
                          : "Copy details & map link"
                      }
                    >
                      <IconButton
                        size="small"
                        aria-label={`Copy ${venue.name} details`}
                        onClick={() => void copyToClipboard("copy")}
                        sx={{
                          border: "1px solid rgba(170, 122, 50, 0.4)",
                          borderRadius: "50%",
                          color:
                            copiedKey === "copy"
                              ? "success.main"
                              : "primary.dark",
                          bgcolor: "background.default",
                          "&:hover": { bgcolor: "champagne.light" },
                        }}
                      >
                        {copiedKey === "copy" ? (
                          <Check size={15} />
                        ) : (
                          <Copy size={15} />
                        )}
                      </IconButton>
                    </Tooltip>

                    {whatsappShareUrl ? (
                      <Tooltip title="Share on WhatsApp">
                        <IconButton
                          component="a"
                          href={whatsappShareUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          size="small"
                          aria-label={`Share ${venue.name} on WhatsApp`}
                          sx={{
                            border: "1px solid rgba(170, 122, 50, 0.4)",
                            borderRadius: "50%",
                            color: "#1F7A4C",
                            bgcolor: "background.default",
                            "&:hover": { bgcolor: "champagne.light" },
                          }}
                        >
                          <Box
                            component="svg"
                            viewBox="0 0 24 24"
                            sx={{ width: 15, height: 15 }}
                            fill="currentColor"
                          >
                            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.12c-.25.7-1.45 1.34-2 1.42-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.29-5.07-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.85 2.07.92 2.22.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.17-.32.39-.45.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.66 2.06 1.14 1.02 2.1 1.33 2.4 1.48.3.15.47.12.65-.08.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.34.07.12.07.7-.18 1.4z" />
                          </Box>
                        </IconButton>
                      </Tooltip>
                    ) : null}

                    <Tooltip
                      title={
                        copiedKey === "instagram"
                          ? "Details copied for Instagram!"
                          : "Share on Instagram"
                      }
                    >
                      <IconButton
                        size="small"
                        aria-label={`Share ${venue.name} on Instagram`}
                        onClick={() => void handleInstagramShare()}
                        sx={{
                          border: "1px solid rgba(170, 122, 50, 0.4)",
                          borderRadius: "50%",
                          color: "#B1356B",
                          bgcolor: "background.default",
                          "&:hover": { bgcolor: "champagne.light" },
                        }}
                      >
                        <Box
                          component="svg"
                          viewBox="0 0 24 24"
                          sx={{ width: 15, height: 15 }}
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
                      </IconButton>
                    </Tooltip>

                    {facebookShareUrl ? (
                      <Tooltip title="Share on Facebook">
                        <IconButton
                          component="a"
                          href={facebookShareUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          size="small"
                          aria-label={`Share ${venue.name} on Facebook`}
                          sx={{
                            border: "1px solid rgba(170, 122, 50, 0.4)",
                            borderRadius: "50%",
                            color: "#1877F2",
                            bgcolor: "background.default",
                            "&:hover": { bgcolor: "champagne.light" },
                          }}
                        >
                          <Box
                            component="svg"
                            viewBox="0 0 24 24"
                            sx={{ width: 15, height: 15 }}
                            fill="currentColor"
                          >
                            <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                          </Box>
                        </IconButton>
                      </Tooltip>
                    ) : null}
                  </Stack>
                </Stack>
              </Box>
            ) : (
              <Box
                sx={{
                  p: 1.5,
                  borderRadius: "10px",
                  bgcolor: "rgba(255, 253, 249, 0.8)",
                  border: "1px solid rgba(170, 122, 50, 0.38)",
                  minHeight: 108,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: '"Cormorant Garamond", Georgia, serif',
                    fontStyle: "italic",
                    fontSize: "1.02rem",
                    color: "text.secondary",
                    lineHeight: 1.45,
                  }}
                >
                  {venue.privacyNote ??
                    "Exact residential address and coordinates are shared personally with invited family and guests."}
                </Typography>
              </Box>
            )}
          </Stack>
        </Box>
      </motion.div>
    </EditorialReveal>
  );
};

export const VenuesSection: React.FC = () => {
  return (
    <Box
      id={SECTION_IDS.venues}
      component="section"
      aria-label="Wedding Venues and Directions"
      sx={{
        position: "relative",
        overflow: "hidden",
        scrollMarginTop: { xs: "72px", md: "84px" },
        py: { xs: 9, md: 14 },
        bgcolor: "#141D17",
        borderBottom: "1px solid",
        borderColor: "divider",
      }}
    >
      <SectionBackdrop
        imageUrl={HERO_MEDIA.celebrationsBackdropUrl}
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
              mb: { xs: 6, md: 9 },
              textShadow: "0 2px 14px rgba(0, 0, 0, 0.55)",
            }}
          >
            <Stack
              direction="row"
              spacing={0.75}
              sx={{ alignItems: "center", color: "#F5E3BC" }}
            >
              <Compass size={18} />
              <Typography variant="decorative" sx={{ color: "#F5E3BC" }}>
                The Wedding Celebrations
              </Typography>
            </Stack>
            <Typography variant="h2" component="h2" sx={{ color: "#FFFDF9" }}>
              Wedding Venues
            </Typography>
            <Typography
              variant="body1"
              sx={{ maxWidth: 580, color: "rgba(255, 248, 237, 0.9)" }}
            >
              Wedding, Reception, and pre-wedding celebration venues — with
              ceremony timings, addresses, interactive maps, and scannable QR
              codes.
            </Typography>
            <BotanicalDivider tone="gold" />
          </Stack>
        </EditorialReveal>

        <Stack spacing={{ xs: 8, md: 10 }}>
          {VENUE_GROUPS.map((group) => (
            <Box key={group.id}>
              <EditorialReveal>
                <Stack
                  spacing={0.5}
                  sx={{
                    alignItems: "center",
                    textAlign: "center",
                    mb: { xs: 4, md: 5 },
                    textShadow: "0 2px 12px rgba(0, 0, 0, 0.55)",
                  }}
                >
                  <Typography
                    variant="decorative"
                    sx={{
                      fontSize: { xs: "1.85rem", md: "2.2rem" },
                      color: "#F5E3BC",
                    }}
                  >
                    {group.eyebrow}
                  </Typography>
                  <Typography
                    variant="h3"
                    component="h3"
                    sx={{ color: "#FFFDF9" }}
                  >
                    {group.heading}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ maxWidth: 480, color: "rgba(255, 248, 237, 0.88)" }}
                  >
                    {group.subtitle}
                  </Typography>
                  <BotanicalDivider tone={group.dividerTone} />
                </Stack>
              </EditorialReveal>

              <Grid
                container
                spacing={{ xs: 3, md: 4 }}
                sx={{ justifyContent: "center", alignItems: "stretch" }}
              >
                {group.items.map((entry, idx) => (
                  <Grid
                    key={entry.key}
                    size={{ xs: 12, md: 6 }}
                    sx={{ display: "flex" }}
                  >
                    <Box sx={{ width: "100%" }}>
                      <VenueCard entry={entry} delay={idx * 0.08} />
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Box>
          ))}
        </Stack>
      </Container>
    </Box>
  );
};
