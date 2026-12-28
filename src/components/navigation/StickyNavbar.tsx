import React, { useEffect, useState } from "react";
import {
  AppBar,
  Box,
  Button,
  Container,
  Divider,
  Drawer,
  IconButton,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import {
  CalendarHeart,
  Heart,
  Image as ImageIcon,
  Mail,
  MapPin,
  RotateCcw,
  Users,
  X,
} from "lucide-react";
import { Link as RouterLink } from "react-router-dom";
import {
  NAVIGATION_ITEMS,
  resolveAssetUrl,
  ROUTES,
  SECTION_IDS,
  WEDDING_META,
} from "../../content";
import { useScrollController } from "../../experience/scroll/ScrollProvider";

export interface StickyNavbarProps {
  onReplayOpening: () => void;
}

/**
 * Responsive sticky navigation bar for the unified single-page wedding experience.
 * Uses Lenis smooth scrolling for section links and preserves separate Groom/Bride invitation routes.
 */
export const StickyNavbar: React.FC<StickyNavbarProps> = ({
  onReplayOpening,
}) => {
  const { scrollToTarget } = useScrollController();
  const [activeSection, setActiveSection] = useState<string>(
    `#${SECTION_IDS.couple}`,
  );
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    document.documentElement.style.setProperty("--page-background", "#141D17");
    return () => {
      document.documentElement.style.setProperty(
        "--page-background",
        "#F8F5EF",
      );
    };
  }, []);

  const sectionItems = NAVIGATION_ITEMS.filter(
    (item) => item.group === "primary",
  );

  const handleNavigateSection = (hashPath: string) => {
    setDrawerOpen(false);
    setActiveSection(hashPath);
    scrollToTarget(hashPath, -24);
  };

  const mobileTabs = [
    {
      label: "Couple",
      path: `#${SECTION_IDS.couple}`,
      icon: <Heart size={20} />,
    },
    {
      label: "Story",
      path: `#${SECTION_IDS.ourStory}`,
      icon: <CalendarHeart size={20} />,
    },
    {
      label: "Venues",
      path: `#${SECTION_IDS.venues}`,
      icon: <MapPin size={20} />,
    },
    {
      label: "Families",
      path: `#${SECTION_IDS.families}`,
      icon: <Users size={20} />,
    },
    {
      label: "Gallery",
      path: `#${SECTION_IDS.gallery}`,
      icon: <ImageIcon size={20} />,
    },
  ];

  return (
    <>
      {/* Desktop Sticky Top Navbar (hidden on mobile in favor of bottom navigation) */}
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          display: { xs: "none", md: "block" },
          bgcolor: "transparent",
          color: "#FFF8ED",
          borderBottom: "1px solid transparent",
          textShadow: "0 2px 10px rgba(0, 0, 0, 0.45)",
          zIndex: 1150,
        }}
      >
        <Container maxWidth="lg">
          <Toolbar
            disableGutters
            sx={{
              minHeight: { xs: 60, md: 68 },
              justifyContent: "space-between",
            }}
          >
            <Button
              variant="text"
              onClick={() => handleNavigateSection(`#${SECTION_IDS.top}`)}
              sx={{
                px: 0,
                color: "inherit",
                fontFamily: '"Cormorant Garamond", Georgia, serif',
                fontWeight: 600,
                fontSize: { xs: "1.1rem", md: "1.25rem" },
                letterSpacing: "0.1em",
                "&:hover": { bgcolor: "transparent", color: "primary.main" },
              }}
            >
              {WEDDING_META.coupleDisplayName}
            </Button>

            {/* Desktop Section Links */}
            <Stack
              direction="row"
              spacing={0.5}
              sx={{ display: { xs: "none", md: "flex" }, alignItems: "center" }}
            >
              {sectionItems.map((item) => (
                <Button
                  key={item.path}
                  variant="text"
                  size="small"
                  onClick={() => handleNavigateSection(item.path)}
                  sx={{
                    color: "inherit",
                    px: 1.5,
                    fontSize: "0.75rem",
                    letterSpacing: "0.12em",
                    "&:hover": {
                      bgcolor: "rgba(255, 248, 237, 0.12)",
                    },
                  }}
                >
                  {item.label}
                </Button>
              ))}
              <Button
                component={RouterLink}
                to={ROUTES.invite}
                variant="outlined"
                size="small"
                sx={{
                  ml: 1,
                  px: 1.75,
                  py: 0.5,
                  color: "champagne.main",
                  borderColor: "rgba(232, 217, 188, 0.5)",
                  bgcolor: "rgba(20, 29, 23, 0.35)",
                  backdropFilter: "blur(8px)",
                  "&:hover": {
                    borderColor: "#F5E3BC",
                    bgcolor: "rgba(20, 29, 23, 0.58)",
                  },
                }}
              >
                Invitations
              </Button>
              <IconButton
                size="small"
                onClick={onReplayOpening}
                aria-label="Replay 3D wedding invitation"
                sx={{ color: "inherit", ml: 0.5 }}
              >
                <RotateCcw size={15} />
              </IconButton>
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Permanent Floating Glass Pill Bottom Navigation with Center Couple Cameo */}
      <Box
        component="nav"
        aria-label="Floating Bottom Navigation"
        sx={{
          display: "flex",
          position: "fixed",
          bottom: "calc(14px + env(safe-area-inset-bottom))",
          left: "50%",
          transform: "translateX(-50%)",
          width: "calc(100% - 20px)",
          maxWidth: 540,
          zIndex: 1150,
          borderRadius: "999px",
          bgcolor: "rgba(31, 42, 34, 0.58)",
          backdropFilter: "blur(20px) saturate(180%)",
          WebkitBackdropFilter: "blur(20px) saturate(180%)",
          border: "1px solid rgba(255, 248, 237, 0.28)",
          boxShadow: "0 12px 32px rgba(10, 14, 11, 0.28)",
          py: 0.65,
          px: 1,
          overflow: "visible",
          justifyContent: "space-between",
          alignItems: "center",
          transition: "background-color 260ms ease, border-color 260ms ease",
        }}
      >
        {mobileTabs.slice(0, 3).map((tab) => {
          const isActive = activeSection === tab.path && !drawerOpen;
          return (
            <Button
              key={tab.path}
              variant="text"
              aria-label={tab.label}
              onClick={() => handleNavigateSection(tab.path)}
              sx={{
                minWidth: 0,
                flex: 1,
                py: 0.85,
                px: 0.25,
                borderRadius: "999px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 0.25,
                bgcolor: isActive ? "rgba(255, 248, 237, 0.18)" : "transparent",
                color: isActive ? "#F5E3BC" : "#FFF8ED",
                "&:hover": {
                  bgcolor: "rgba(255, 248, 237, 0.12)",
                },
              }}
            >
              {tab.icon}
              <Typography
                variant="caption"
                sx={{
                  fontSize: "0.58rem",
                  fontWeight: isActive ? 700 : 500,
                  letterSpacing: "0.03em",
                  lineHeight: 1,
                  color: "inherit",
                  textTransform: "none",
                }}
              >
                {tab.label}
              </Typography>
            </Button>
          );
        })}

        <Button
          variant="text"
          aria-label="Back to top"
          onClick={() => handleNavigateSection(`#${SECTION_IDS.top}`)}
          sx={{
            minWidth: 0,
            flex: "0 0 auto",
            py: 0,
            px: 0,
            mx: { xs: 0.5, sm: 0.75 },
            borderRadius: "999px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            "&:hover": { bgcolor: "transparent" },
          }}
        >
          <Box
            sx={{
              width: { xs: 56, sm: 62 },
              height: { xs: 56, sm: 62 },
              my: "-14px",
              borderRadius: "50%",
              overflow: "hidden",
              border: "2.5px solid #AA7A32",
              boxShadow:
                "0 0 0 3px rgba(31, 42, 34, 0.8), 0 8px 22px rgba(0, 0, 0, 0.35)",
              flexShrink: 0,
              transition: "transform 200ms ease",
              "&:hover": { transform: "scale(1.06)" },
            }}
          >
            <Box
              component="img"
              src={resolveAssetUrl(
                "/images/rahul-ankita-our-dream-world-invitation-backdrop.webp",
              )}
              alt="Rahul & Ankita"
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center center",
                transform: "scale(6.2)",
                transformOrigin: "56% 48%",
                display: "block",
              }}
            />
          </Box>
        </Button>

        {mobileTabs.slice(3).map((tab) => {
          const isActive = activeSection === tab.path && !drawerOpen;
          return (
            <Button
              key={tab.path}
              variant="text"
              aria-label={tab.label}
              onClick={() => handleNavigateSection(tab.path)}
              sx={{
                minWidth: 0,
                flex: 1,
                py: 0.85,
                px: 0.25,
                borderRadius: "999px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 0.25,
                bgcolor: isActive ? "rgba(255, 248, 237, 0.18)" : "transparent",
                color: isActive ? "#F5E3BC" : "#FFF8ED",
                "&:hover": {
                  bgcolor: "rgba(255, 248, 237, 0.12)",
                },
              }}
            >
              {tab.icon}
              <Typography
                variant="caption"
                sx={{
                  fontSize: "0.58rem",
                  fontWeight: isActive ? 700 : 500,
                  letterSpacing: "0.03em",
                  lineHeight: 1,
                  color: "inherit",
                  textTransform: "none",
                }}
              >
                {tab.label}
              </Typography>
            </Button>
          );
        })}

        <Button
          variant="text"
          aria-label="Invites"
          onClick={() => setDrawerOpen(true)}
          sx={{
            minWidth: 0,
            flex: 1,
            py: 1,
            px: 0.5,
            borderRadius: "999px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 0.25,
            bgcolor: drawerOpen ? "rgba(255, 248, 237, 0.18)" : "transparent",
            color: drawerOpen ? "#F5E3BC" : "#FFF8ED",
            "&:hover": {
              bgcolor: "rgba(255, 248, 237, 0.12)",
            },
          }}
        >
          <Mail size={20} />
          <Typography
            variant="caption"
            sx={{
              fontSize: "0.58rem",
              fontWeight: drawerOpen ? 700 : 500,
              letterSpacing: "0.03em",
              lineHeight: 1,
              color: "inherit",
              textTransform: "none",
            }}
          >
            Invites
          </Typography>
        </Button>
      </Box>

      {/* Mobile Invitations & More Bottom Sheet */}
      <Drawer
        anchor="bottom"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        slotProps={{
          paper: {
            sx: {
              bgcolor: "background.default",
              borderTopLeftRadius: 16,
              borderTopRightRadius: 16,
              p: 3,
              pb: "calc(24px + env(safe-area-inset-bottom))",
            },
          },
        }}
      >
        <Box>
          <Stack
            direction="row"
            sx={{
              alignItems: "center",
              justifyContent: "space-between",
              mb: 2,
            }}
          >
            <Typography variant="overline" color="primary.main">
              {WEDDING_META.coupleDisplayName}
            </Typography>
            <IconButton
              onClick={() => setDrawerOpen(false)}
              aria-label="Close menu"
            >
              <X size={20} />
            </IconButton>
          </Stack>

          <Stack spacing={1}>
            <Button
              component={RouterLink}
              to={ROUTES.invite}
              variant="contained"
              color="primary"
              onClick={() => setDrawerOpen(false)}
            >
              Main Invitation
            </Button>
            <Button
              component={RouterLink}
              to={ROUTES.inviteGroom}
              variant="outlined"
              color="primary"
              onClick={() => setDrawerOpen(false)}
            >
              Groom&apos;s Invitation
            </Button>
            <Button
              component={RouterLink}
              to={ROUTES.inviteBride}
              variant="outlined"
              color="primary"
              onClick={() => setDrawerOpen(false)}
            >
              Bride&apos;s Invitation
            </Button>
          </Stack>

          <Divider sx={{ my: 2 }} />

          <Stack spacing={0.5}>
            <Button
              variant="text"
              onClick={() => handleNavigateSection(`#${SECTION_IDS.memories}`)}
              sx={{ justifyContent: "flex-start", color: "text.primary" }}
            >
              Social Memories
            </Button>
            <Button
              variant="text"
              onClick={() => {
                setDrawerOpen(false);
                onReplayOpening();
              }}
              startIcon={<RotateCcw size={14} />}
              sx={{ color: "text.secondary", justifyContent: "flex-start" }}
            >
              Replay 3D Invitation
            </Button>
          </Stack>
        </Box>
      </Drawer>
    </>
  );
};
