import React, { useState } from "react";
import {
  Box,
  Button,
  ClickAwayListener,
  Divider,
  Fade,
  IconButton,
  Paper,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import { Clock, Compass, ExternalLink, MapPin, X } from "lucide-react";
import { INVITATION_REEL_URL, VENUES, WEDDING_META } from "../../../content";
import { useCountdown } from "../../../hooks/useCountdown";

const InstagramIcon: React.FC = () => (
  <Box
    component="svg"
    viewBox="0 0 24 24"
    sx={{ width: 14, height: 14, flexShrink: 0 }}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </Box>
);

const INSTAGRAM_LINKS = [
  { label: "@rahulnk04", url: "https://www.instagram.com/rahulnk04/" },
  {
    label: "@scarlett.ankita",
    url: "https://www.instagram.com/scarlett.ankita/",
  },
  { label: "Wedding Reel", url: INVITATION_REEL_URL },
];

const PUBLIC_VENUES = [
  {
    key: "sindoor-convention",
    eventLabel: "Wedding & Reception",
    venue: VENUES["sindoor-convention"],
  },
  {
    key: "bride-haldi-venue",
    eventLabel: "Bride's Haldi & Mehendi",
    venue: VENUES["bride-haldi-venue"],
  },
  {
    key: "prakash-mandap",
    eventLabel: "Engagement",
    venue: VENUES["prakash-mandap"],
  },
].filter(
  (item) =>
    item.venue &&
    !item.venue.isResidential &&
    item.venue.isPublicAddressApproved &&
    item.venue.googleMapsUrl,
);

/**
 * Floating Quick Links action button providing instant access to Instagram profiles,
 * live wedding countdown, and approved Google Maps venue links.
 */
export const QuickLinksFab: React.FC = () => {
  const [open, setOpen] = useState(false);
  const countdown = useCountdown(WEDDING_META.weddingDateISO);

  return (
    <ClickAwayListener onClickAway={() => setOpen(false)}>
      <Box
        sx={{
          position: "fixed",
          bottom: {
            xs: "calc(86px + env(safe-area-inset-bottom))",
            md: 24,
          },
          left: { xs: 16, md: 24 },
          zIndex: 1100,
        }}
      >
        <Fade in={open} unmountOnExit>
          <Paper
            elevation={0}
            sx={{
              position: "absolute",
              bottom: 58,
              left: 0,
              width: { xs: "min(310px, calc(100vw - 32px))", sm: 330 },
              bgcolor: "rgba(248, 245, 239, 0.98)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              border: "1px solid rgba(170, 122, 50, 0.32)",
              boxShadow: "0 18px 44px rgba(31, 42, 34, 0.18)",
              borderRadius: 2,
              p: 2.25,
            }}
          >
            <Stack spacing={1.75}>
              {/* Header */}
              <Stack
                direction="row"
                sx={{ alignItems: "center", justifyContent: "space-between" }}
              >
                <Typography
                  variant="overline"
                  sx={{
                    color: "primary.dark",
                    fontWeight: 700,
                    letterSpacing: "0.18em",
                  }}
                >
                  Quick Links
                </Typography>
                <IconButton
                  size="small"
                  onClick={() => setOpen(false)}
                  aria-label="Close quick links"
                  sx={{ p: 0.5, color: "text.secondary" }}
                >
                  <X size={16} />
                </IconButton>
              </Stack>

              {/* 1. Wedding Time Countdown */}
              <Box
                sx={{
                  p: 1.5,
                  bgcolor: "#1F2A22",
                  color: "#FFF8ED",
                  borderRadius: 1,
                }}
              >
                <Stack
                  direction="row"
                  spacing={0.75}
                  sx={{
                    alignItems: "center",
                    color: "champagne.main",
                    mb: 0.5,
                  }}
                >
                  <Clock size={13} />
                  <Typography
                    variant="caption"
                    sx={{
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      fontSize: "0.62rem",
                      fontWeight: 600,
                    }}
                  >
                    {countdown.hasPassed
                      ? "Forever Begins · 29 Jan 2027"
                      : "29 Jan 2027 · 7:00 PM IST"}
                  </Typography>
                </Stack>
                {countdown.hasPassed ? (
                  <Typography
                    variant="body2"
                    sx={{ color: "#F5E3BC", fontWeight: 500 }}
                  >
                    And Our Forever Begins…
                  </Typography>
                ) : (
                  <Stack
                    direction="row"
                    spacing={1.5}
                    sx={{ alignItems: "baseline" }}
                  >
                    {[
                      { label: "d", value: countdown.days },
                      { label: "h", value: countdown.hours },
                      { label: "m", value: countdown.minutes },
                      { label: "s", value: countdown.seconds },
                    ].map((unit) => (
                      <Typography
                        key={unit.label}
                        sx={{
                          fontFamily: '"Cormorant Garamond", Georgia, serif',
                          fontSize: "1.25rem",
                          fontWeight: 600,
                          fontVariantNumeric: "tabular-nums",
                          color: "#FFF8ED",
                        }}
                      >
                        {String(unit.value).padStart(2, "0")}
                        <Box
                          component="span"
                          sx={{
                            fontFamily: '"Manrope", sans-serif',
                            fontSize: "0.65rem",
                            color: "champagne.main",
                            ml: 0.25,
                          }}
                        >
                          {unit.label}
                        </Box>
                      </Typography>
                    ))}
                  </Stack>
                )}
              </Box>

              {/* 2. Instagram Links */}
              <Box>
                <Typography
                  variant="caption"
                  sx={{
                    color: "text.secondary",
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    fontSize: "0.64rem",
                    fontWeight: 600,
                    display: "block",
                    mb: 0.75,
                  }}
                >
                  Instagram
                </Typography>
                <Stack
                  direction="row"
                  spacing={0.75}
                  useFlexGap
                  sx={{ flexWrap: "wrap" }}
                >
                  {INSTAGRAM_LINKS.map((item) => (
                    <Button
                      key={item.label}
                      component="a"
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="outlined"
                      color="primary"
                      size="small"
                      startIcon={<InstagramIcon />}
                      sx={{
                        px: 1.25,
                        py: 0.45,
                        fontSize: "0.72rem",
                        textTransform: "none",
                      }}
                    >
                      {item.label}
                    </Button>
                  ))}
                </Stack>
              </Box>

              <Divider />

              {/* 3. Venues (Google Maps) */}
              <Box>
                <Typography
                  variant="caption"
                  sx={{
                    color: "text.secondary",
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    fontSize: "0.64rem",
                    fontWeight: 600,
                    display: "block",
                    mb: 0.75,
                  }}
                >
                  Venues · Google Maps
                </Typography>
                <Stack spacing={0.75}>
                  {PUBLIC_VENUES.map(({ key, eventLabel, venue }) => (
                    <Button
                      key={key}
                      component="a"
                      href={venue.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="text"
                      size="small"
                      sx={{
                        justifyContent: "space-between",
                        textAlign: "left",
                        px: 1,
                        py: 0.75,
                        color: "text.primary",
                        bgcolor: "rgba(170, 122, 50, 0.06)",
                        "&:hover": { bgcolor: "rgba(170, 122, 50, 0.14)" },
                      }}
                      endIcon={<ExternalLink size={13} />}
                    >
                      <Stack
                        direction="row"
                        spacing={1}
                        sx={{ alignItems: "center", minWidth: 0 }}
                      >
                        <MapPin
                          size={14}
                          style={{ flexShrink: 0, color: "#AA7A32" }}
                        />
                        <Box sx={{ minWidth: 0 }}>
                          <Typography
                            variant="body2"
                            sx={{
                              fontWeight: 600,
                              fontSize: "0.76rem",
                              lineHeight: 1.2,
                            }}
                          >
                            {venue.name}
                          </Typography>
                          <Typography
                            variant="caption"
                            sx={{
                              color: "text.secondary",
                              fontSize: "0.66rem",
                              display: "block",
                            }}
                          >
                            {eventLabel}
                          </Typography>
                        </Box>
                      </Stack>
                    </Button>
                  ))}
                </Stack>
              </Box>
            </Stack>
          </Paper>
        </Fade>

        <Tooltip
          title={
            open
              ? "Close Quick Links"
              : "Quick Links · Insta, Countdown & Venues"
          }
          placement="right"
        >
          <IconButton
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? "Close quick links" : "Open quick links"}
            aria-expanded={open}
            sx={{
              width: 46,
              height: 46,
              bgcolor: open ? "#1F2A22" : "rgba(248, 245, 239, 0.94)",
              color: open ? "#F5E3BC" : "primary.dark",
              border: "1px solid",
              borderColor: open
                ? "rgba(232, 217, 188, 0.5)"
                : "rgba(170, 122, 50, 0.45)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              boxShadow: "0 10px 26px rgba(31, 42, 34, 0.16)",
              transition:
                "transform 200ms ease, background-color 200ms ease, color 200ms ease",
              "&:hover": {
                bgcolor: "#1F2A22",
                color: "#F5E3BC",
                transform: "translateY(-2px)",
              },
            }}
          >
            {open ? <X size={19} /> : <Compass size={19} />}
          </IconButton>
        </Tooltip>
      </Box>
    </ClickAwayListener>
  );
};
