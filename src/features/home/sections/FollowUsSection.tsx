import React from "react";
import {
  Avatar,
  Box,
  Button,
  Container,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import {
  BadgeCheck,
  Bell,
  ChevronLeft,
  Clapperboard,
  Copy,
  Grid3X3,
  Home,
  Link2,
  MoreHorizontal,
  PlusSquare,
  Search,
  UserPlus,
  UserSquare2,
  Wifi,
} from "lucide-react";
import { COUPLE_PROFILES, resolveAssetUrl } from "../../../content";
import { BotanicalDivider } from "../components/BotanicalDivider";
import { EditorialReveal } from "../components/EditorialReveal";
import { SectionBackdrop } from "../components/SectionBackdrop";

interface PhoneProfileConfig {
  name: string;
  role: string;
  handle: string;
  url: string;
  avatarUrl: string;
  bioLines: string[];
  linkLabel: string;
  highlights: { label: string; imageUrl: string }[];
  gridItems: { imageUrl: string; badge?: "reel" | "carousel" }[];
}

const PHONE_PROFILES: PhoneProfileConfig[] = [
  {
    name: "Rahul Ranjan Nayak",
    role: "The Groom",
    handle: "rahulnk04",
    url: "https://www.instagram.com/rahulnk04/",
    avatarUrl: resolveAssetUrl(COUPLE_PROFILES.groom.photoUrl ?? ""),
    bioLines: ["Odisha, India", "Marrying Ankita — 29 Jan 2027"],
    linkLabel: "rahul-ankita.jivico.in",
    highlights: [
      {
        label: "Engagement",
        imageUrl: resolveAssetUrl(
          "/images/couple/rahul-ankita-engagement-milestone-portrait.webp",
        ),
      },
      {
        label: "Pre-Wed",
        imageUrl: resolveAssetUrl(
          "/images/couple/rahul-ranjan-nayak-ankita-behera-pre-wedding-story.webp",
        ),
      },
      {
        label: "Together",
        imageUrl: resolveAssetUrl(
          "/images/couple/rahul-ankita-two-hearts-editorial.webp",
        ),
      },
    ],
    gridItems: [
      {
        imageUrl: resolveAssetUrl(
          "/images/couple/rahul-ranjan-nayak-ankita-behera-odisha-hero.webp",
        ),
        badge: "carousel",
      },
      {
        imageUrl: resolveAssetUrl(
          "/images/couple/rahul-ankita-engagement-milestone-portrait.webp",
        ),
        badge: "reel",
      },
      {
        imageUrl: resolveAssetUrl(
          "/images/couple/rahul-ankita-odisha-waterfall-romance.webp",
        ),
      },
      {
        imageUrl: resolveAssetUrl(
          "/images/couple/rahul-ranjan-nayak-ankita-behera-celebrations.webp",
        ),
        badge: "carousel",
      },
      {
        imageUrl: resolveAssetUrl(
          "/images/couple/rahul-ankita-family-love-jajpur-portrait.webp",
        ),
      },
      {
        imageUrl: resolveAssetUrl(
          "/images/couple/rahul-ranjan-nayak-ankita-behera-wedding-reception.webp",
        ),
        badge: "reel",
      },
    ],
  },
  {
    name: "Ankita Behera",
    role: "The Bride",
    handle: "scarlett.ankita",
    url: "https://www.instagram.com/scarlett.ankita/",
    avatarUrl: resolveAssetUrl(COUPLE_PROFILES.bride.photoUrl ?? ""),
    bioLines: ["Jajpur, Odisha", "Marrying Rahul — 29 Jan 2027"],
    linkLabel: "rahul-ankita.jivico.in",
    highlights: [
      {
        label: "Haldi",
        imageUrl: resolveAssetUrl(
          "/images/couple/ankita-pooja-rahul-lucky-haldi-celebration.webp",
        ),
      },
      {
        label: "Story",
        imageUrl: resolveAssetUrl(
          "/images/couple/rahul-ankita-always-choose-you-waterfall.webp",
        ),
      },
      {
        label: "Moments",
        imageUrl: resolveAssetUrl(
          "/images/couple/rahul-lucky-ankita-pooja-bhubaneswar-celebration.webp",
        ),
      },
    ],
    gridItems: [
      {
        imageUrl: resolveAssetUrl(
          "/images/couple/ankita-pooja-rahul-lucky-haldi-celebration.webp",
        ),
        badge: "reel",
      },
      {
        imageUrl: resolveAssetUrl(
          "/images/couple/rahul-ankita-two-hearts-editorial.webp",
        ),
        badge: "carousel",
      },
      {
        imageUrl: resolveAssetUrl(
          "/images/couple/rahul-lucky-ankita-pooja-bhubaneswar-celebration.webp",
        ),
      },
      {
        imageUrl: resolveAssetUrl(
          "/images/couple/rahul-ankita-always-choose-you-waterfall.webp",
        ),
        badge: "reel",
      },
      {
        imageUrl: resolveAssetUrl(
          "/images/couple/rahul-ranjan-nayak-ankita-behera-pre-wedding-story.webp",
        ),
      },
      {
        imageUrl: resolveAssetUrl(
          "/images/rahul-ranjan-nayak-ankita-behera-forest-walk-portrait.webp",
        ),
        badge: "carousel",
      },
    ],
  },
];

const InstagramPhoneMockup: React.FC<{ profile: PhoneProfileConfig }> = ({
  profile,
}) => (
  <Box
    sx={{
      width: "100%",
      maxWidth: 326,
      mx: "auto",
      borderRadius: "46px",
      p: "8px",
      background:
        "linear-gradient(145deg, #3A3631 0%, #171614 45%, #342B20 100%)",
      border: "1.5px solid rgba(245, 227, 188, 0.38)",
      boxShadow:
        "0 30px 64px rgba(0, 0, 0, 0.6), inset 0 1px 1px rgba(255, 255, 255, 0.16)",
    }}
  >
    {/* OLED iPhone Screen */}
    <Box
      sx={{
        position: "relative",
        borderRadius: "38px",
        overflow: "hidden",
        bgcolor: "#000000",
        color: "#FFFFFF",
        border: "1px solid rgba(255, 255, 255, 0.08)",
      }}
    >
      {/* iOS Status Bar + Dynamic Island */}
      <Box
        sx={{
          px: 2.5,
          pt: 1.05,
          pb: 0.7,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Typography
          sx={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "-0.02em" }}
        >
          9:41
        </Typography>
        <Box
          sx={{
            width: 78,
            height: 20,
            borderRadius: "999px",
            bgcolor: "#09090B",
            border: "1px solid rgba(255,255,255,0.08)",
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            pr: 0.9,
          }}
        >
          <Box
            sx={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              bgcolor: "#141A29",
              border: "1px solid rgba(110, 140, 220, 0.35)",
            }}
          />
        </Box>
        <Stack direction="row" spacing={0.55} sx={{ alignItems: "center" }}>
          <Wifi size={11} color="#FFFFFF" />
          <Box
            sx={{
              width: 15,
              height: 8.5,
              borderRadius: "2.5px",
              border: "1px solid rgba(255,255,255,0.75)",
              p: "1px",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Box
              sx={{
                width: "82%",
                height: "100%",
                bgcolor: "#FFFFFF",
                borderRadius: "1px",
              }}
            />
          </Box>
        </Stack>
      </Box>

      {/* Latest Instagram Profile Top Bar */}
      <Box
        sx={{
          px: 1.75,
          py: 0.7,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Stack direction="row" spacing={0.85} sx={{ alignItems: "center" }}>
          <ChevronLeft size={20} color="#FFFFFF" />
          <Typography
            sx={{
              fontSize: "0.9rem",
              fontWeight: 700,
              letterSpacing: "-0.015em",
            }}
          >
            {profile.handle}
          </Typography>
          <BadgeCheck size={14} color="#0095F6" />
        </Stack>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
          <Bell size={17} color="#FFFFFF" />
          <MoreHorizontal size={18} color="#FFFFFF" />
        </Stack>
      </Box>

      {/* Profile Header */}
      <Box sx={{ px: 2, pt: 1.1, pb: 1.15 }}>
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", mb: 1.1 }}
        >
          <Box
            sx={{
              p: "2.5px",
              borderRadius: "50%",
              background:
                "linear-gradient(45deg, #feda75 0%, #fa7e1e 25%, #d62976 55%, #962fbf 80%, #4f5bd5 100%)",
              flexShrink: 0,
            }}
          >
            <Avatar
              src={profile.avatarUrl}
              alt={profile.name}
              sx={{
                width: 68,
                height: 68,
                border: "3px solid #000000",
              }}
            />
          </Box>

          <Stack
            direction="row"
            spacing={1}
            sx={{ flex: 1, justifyContent: "space-around", textAlign: "left" }}
          >
            <Box>
              <Typography sx={{ fontSize: "0.82rem", fontWeight: 700 }}>
                29
              </Typography>
              <Typography
                sx={{ fontSize: "0.66rem", color: "rgba(255,255,255,0.72)" }}
              >
                Jan
              </Typography>
            </Box>
            <Box>
              <Typography sx={{ fontSize: "0.82rem", fontWeight: 700 }}>
                2027
              </Typography>
              <Typography
                sx={{ fontSize: "0.66rem", color: "rgba(255,255,255,0.72)" }}
              >
                Wedding
              </Typography>
            </Box>
            <Box>
              <Typography sx={{ fontSize: "0.82rem", fontWeight: 700 }}>
                Odisha
              </Typography>
              <Typography
                sx={{ fontSize: "0.66rem", color: "rgba(255,255,255,0.72)" }}
              >
                India
              </Typography>
            </Box>
          </Stack>
        </Stack>

        {/* Name, Category & Bio */}
        <Typography sx={{ fontSize: "0.78rem", fontWeight: 700 }}>
          {profile.name}
        </Typography>
        <Typography
          sx={{
            fontSize: "0.66rem",
            color: "#A8A8A8",
            mb: 0.25,
          }}
        >
          {profile.role}
        </Typography>
        {profile.bioLines.map((line) => (
          <Typography
            key={line}
            sx={{
              fontSize: "0.68rem",
              lineHeight: 1.35,
              color: "#F5F5F5",
            }}
          >
            {line}
          </Typography>
        ))}
        <Stack
          direction="row"
          spacing={0.5}
          sx={{ alignItems: "center", mt: 0.3 }}
        >
          <Link2 size={12} color="#E0F1FF" />
          <Typography
            sx={{
              fontSize: "0.68rem",
              fontWeight: 600,
              color: "#E0F1FF",
            }}
          >
            {profile.linkLabel}
          </Typography>
        </Stack>

        {/* Latest Instagram 3-Button Row: Follow | Message | UserPlus */}
        <Stack direction="row" spacing={0.75} sx={{ mt: 1.25 }}>
          <Button
            component="a"
            href={profile.url}
            target="_blank"
            rel="noopener noreferrer"
            variant="contained"
            size="small"
            fullWidth
            sx={{
              height: 30,
              minHeight: 30,
              py: 0,
              borderRadius: "8px",
              fontFamily:
                '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
              textTransform: "none",
              fontSize: "0.75rem",
              fontWeight: 600,
              letterSpacing: 0,
              bgcolor: "#0095F6",
              color: "#FFFFFF",
              boxShadow: "none",
              "&:hover": { bgcolor: "#1877F2", boxShadow: "none" },
            }}
          >
            Follow
          </Button>
          <Button
            component="a"
            href={profile.url}
            target="_blank"
            rel="noopener noreferrer"
            variant="contained"
            size="small"
            fullWidth
            sx={{
              height: 30,
              minHeight: 30,
              py: 0,
              borderRadius: "8px",
              fontFamily:
                '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
              textTransform: "none",
              fontSize: "0.75rem",
              fontWeight: 600,
              letterSpacing: 0,
              bgcolor: "#262626",
              color: "#FFFFFF",
              boxShadow: "none",
              "&:hover": { bgcolor: "#363636", boxShadow: "none" },
            }}
          >
            Message
          </Button>
          <Button
            component="a"
            href={profile.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View @${profile.handle}`}
            variant="contained"
            size="small"
            sx={{
              height: 30,
              minHeight: 30,
              minWidth: 32,
              width: 32,
              px: 0,
              py: 0,
              borderRadius: "8px",
              bgcolor: "#262626",
              color: "#FFFFFF",
              boxShadow: "none",
              flexShrink: 0,
              "&:hover": { bgcolor: "#363636", boxShadow: "none" },
            }}
          >
            <UserPlus size={14} />
          </Button>
        </Stack>

        {/* Story Highlights */}
        <Stack direction="row" spacing={1.6} sx={{ mt: 1.4, pb: 0.15 }}>
          {profile.highlights.map((hl) => (
            <Stack
              key={hl.label}
              spacing={0.35}
              sx={{ alignItems: "center", width: 48 }}
            >
              <Box
                sx={{
                  p: "2px",
                  borderRadius: "50%",
                  border: "1.5px solid #363636",
                }}
              >
                <Avatar
                  src={hl.imageUrl}
                  alt={hl.label}
                  sx={{ width: 42, height: 42 }}
                />
              </Box>
              <Typography
                noWrap
                sx={{
                  fontSize: "0.6rem",
                  color: "#F5F5F5",
                  maxWidth: "100%",
                }}
              >
                {hl.label}
              </Typography>
            </Stack>
          ))}
        </Stack>
      </Box>

      {/* Latest 3-Tab Profile Bar: Grid | Reels | Tagged */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          borderTop: "1px solid rgba(255, 255, 255, 0.08)",
        }}
      >
        <Box
          sx={{
            py: 0.7,
            display: "flex",
            justifyContent: "center",
            borderBottom: "1.5px solid #FFFFFF",
          }}
        >
          <Grid3X3 size={16} color="#FFFFFF" />
        </Box>
        <Box
          sx={{
            py: 0.7,
            display: "flex",
            justifyContent: "center",
            opacity: 0.55,
          }}
        >
          <Clapperboard size={16} color="#FFFFFF" />
        </Box>
        <Box
          sx={{
            py: 0.7,
            display: "flex",
            justifyContent: "center",
            opacity: 0.55,
          }}
        >
          <UserSquare2 size={16} color="#FFFFFF" />
        </Box>
      </Box>

      {/* Latest Instagram 3:4 Portrait Grid */}
      <Box
        component="a"
        href={profile.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View @${profile.handle} on Instagram`}
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "1.5px",
          pb: 8.5,
          bgcolor: "#000000",
          textDecoration: "none",
        }}
      >
        {profile.gridItems.map((item, idx) => (
          <Box
            key={`${profile.handle}-grid-${idx}`}
            sx={{
              position: "relative",
              aspectRatio: "3 / 4",
              overflow: "hidden",
              bgcolor: "#141414",
            }}
          >
            <Box
              component="img"
              src={item.imageUrl}
              alt={`${profile.name} Instagram moment ${idx + 1}`}
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 22%",
                display: "block",
                transition: "transform 250ms ease",
                "&:hover": { transform: "scale(1.05)" },
              }}
            />
            {item.badge ? (
              <Box
                sx={{
                  position: "absolute",
                  top: 5,
                  right: 5,
                  color: "#FFFFFF",
                  filter: "drop-shadow(0 1px 3px rgba(0,0,0,0.75))",
                  display: "flex",
                }}
              >
                {item.badge === "reel" ? (
                  <Clapperboard size={11} />
                ) : (
                  <Copy size={11} />
                )}
              </Box>
            ) : null}
          </Box>
        ))}
      </Box>

      {/* Floating Liquid-Glass Instagram Bottom Nav + iPhone Home Indicator */}
      <Box
        sx={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          pt: 3,
          pb: 0.7,
          px: 1.75,
          background:
            "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.72) 60%, rgba(0,0,0,0.92) 100%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 0.75,
          pointerEvents: "none",
        }}
      >
        <Stack
          direction="row"
          sx={{
            width: "100%",
            px: 2.25,
            py: 0.9,
            borderRadius: "999px",
            bgcolor: "rgba(28, 28, 30, 0.78)",
            backdropFilter: "blur(18px)",
            WebkitBackdropFilter: "blur(18px)",
            border: "1px solid rgba(255, 255, 255, 0.14)",
            boxShadow: "0 10px 26px rgba(0, 0, 0, 0.55)",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Home size={16} color="rgba(255,255,255,0.78)" />
          <Search size={16} color="rgba(255,255,255,0.78)" />
          <PlusSquare size={16} color="rgba(255,255,255,0.78)" />
          <Clapperboard size={16} color="rgba(255,255,255,0.78)" />
          <Avatar
            src={profile.avatarUrl}
            alt={profile.handle}
            sx={{
              width: 19,
              height: 19,
              border: "1.5px solid #FFFFFF",
            }}
          />
        </Stack>
        <Box
          sx={{
            width: 92,
            height: 3.5,
            borderRadius: "999px",
            bgcolor: "rgba(255, 255, 255, 0.55)",
          }}
        />
      </Box>
    </Box>
  </Box>
);

/**
 * Editorial "Follow Us" section placed before the Our Story section,
 * displaying two latest-design iPhone mockups with Rahul & Ankita's
 * Instagram profiles open inside.
 */
export const FollowUsSection: React.FC = () => {
  return (
    <Box
      id="follow-us"
      component="section"
      aria-label="Follow Us on Instagram"
      sx={{
        position: "relative",
        overflow: "hidden",
        scrollMarginTop: { xs: "64px", md: "72px" },
        pt: { xs: 10, md: 13 },
        pb: { xs: 9, md: 12 },
        bgcolor: "#141D17",
        borderBottom: "1px solid",
        borderColor: "divider",
      }}
    >
      <SectionBackdrop
        imageUrl={resolveAssetUrl(
          "/images/couple/rahul-ankita-two-hearts-editorial.webp",
        )}
        opacity={0.85}
        darkScrim
      />

      <Container maxWidth="md" sx={{ position: "relative", zIndex: 1 }}>
        <EditorialReveal>
          <Stack
            spacing={1.25}
            sx={{
              alignItems: "center",
              textAlign: "center",
              mb: { xs: 5, md: 6 },
              textShadow: "0 2px 14px rgba(0, 0, 0, 0.55)",
            }}
          >
            <Typography variant="decorative" sx={{ color: "#F5E3BC" }}>
              Stay Connected
            </Typography>
            <Typography variant="h2" component="h2" sx={{ color: "#FFFDF9" }}>
              Follow Us
            </Typography>
            <BotanicalDivider tone="gold" />
            <Typography
              variant="body1"
              sx={{
                maxWidth: 620,
                color: "rgba(255, 248, 237, 0.88)",
                pt: 0.75,
                lineHeight: 1.75,
              }}
            >
              Our wedding journey is filled with little moments, laughter, and
              cherished memories. Follow us on Instagram to celebrate every
              chapter with us from engagement to the wedding festivities.
            </Typography>
          </Stack>
        </EditorialReveal>

        <Grid container spacing={4} sx={{ justifyContent: "center" }}>
          {PHONE_PROFILES.map((profile) => (
            <Grid key={profile.handle} size={{ xs: 12, sm: 6 }}>
              <EditorialReveal>
                <InstagramPhoneMockup profile={profile} />
              </EditorialReveal>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};
