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
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>(`#${SECTION_IDS.couple}`);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroEl = document.getElementById(SECTION_IDS.top);
      let scrolledPastHero = window.scrollY > 48;
      if (heroEl) {
        const heroBottom = heroEl.getBoundingClientRect().bottom;
        scrolledPastHero = heroBottom <= 72;
      }
      setIsScrolled(scrolledPastHero);
      document.documentElement.style.setProperty(
        "--page-background",
        scrolledPastHero ? "#F8F5EF" : "#1F2A22",
      );
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      document.documentElement.style.setProperty("--page-background", "#F8F5EF");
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
    { label: "Couple", path: `#${SECTION_IDS.couple}`, icon: <Heart size={20} /> },
    { label: "Story", path: `#${SECTION_IDS.ourStory}`, icon: <CalendarHeart size={20} /> },
    { label: "Venues", path: `#${SECTION_IDS.venues}`, icon: <MapPin size={20} /> },
    { label: "Families", path: `#${SECTION_IDS.families}`, icon: <Users size={20} /> },
    { label: "Gallery", path: `#${SECTION_IDS.gallery}`, icon: <ImageIcon size={20} /> },
  ];

  return (
    <>
      {/* Desktop Sticky Top Navbar (hidden on mobile in favor of bottom navigation) */}
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          display: { xs: "none", md: "block" },
          bgcolor: isScrolled ? "rgba(248, 245, 239, 0.96)" : "transparent",
          color: isScrolled ? "text.primary" : "#FFF8ED",
          borderBottom: isScrolled
            ? "1px solid rgba(170, 122, 50, 0.22)"
            : "1px solid transparent",
          transition:
            "background-color 260ms ease, color 260ms ease, border-color 260ms ease",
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
                      bgcolor: isScrolled
                        ? "rgba(170, 122, 50, 0.08)"
                        : "rgba(255, 248, 237, 0.12)",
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
                  color: isScrolled ? "primary.dark" : "champagne.main",
                  borderColor: isScrolled
                    ? "rgba(170, 122, 50, 0.45)"
                    : "rgba(232, 217, 188, 0.5)",
                  "&:hover": {
                    borderColor: "primary.main",
                    bgcolor: "rgba(170, 122, 50, 0.08)",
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

      {/* Instagram-style Floating Glass Pill Mobile Bottom Navigation */}
      <Box
        component="nav"
        aria-label="Mobile Bottom Navigation"
        sx={{
          display: { xs: "flex", md: "none" },
          position: "fixed",
          bottom: "calc(12px + env(safe-area-inset-bottom))",
          left: 16,
          right: 16,
          maxWidth: 420,
          mx: "auto",
          zIndex: 1150,
          borderRadius: "999px",
          bgcolor: isScrolled
            ? "rgba(248, 245, 239, 0.72)"
            : "rgba(31, 42, 34, 0.45)",
          backdropFilter: "blur(20px) saturate(180%)",
          WebkitBackdropFilter: "blur(20px) saturate(180%)",
          border: isScrolled
            ? "1px solid rgba(170, 122, 50, 0.25)"
            : "1px solid rgba(255, 248, 237, 0.28)",
          py: 0.65,
          px: 1,
          justifyContent: "space-between",
          alignItems: "center",
          transition:
            "background-color 260ms ease, border-color 260ms ease",
        }}
      >
        {mobileTabs.map((tab) => {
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
                py: 1,
                px: 0.5,
                borderRadius: "999px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 0.25,
                bgcolor: isActive
                  ? isScrolled
                    ? "rgba(170, 122, 50, 0.14)"
                    : "rgba(255, 248, 237, 0.18)"
                  : "transparent",
                color: isActive
                  ? isScrolled
                    ? "primary.dark"
                    : "#F5E3BC"
                  : isScrolled
                  ? "text.primary"
                  : "#FFF8ED",
                "&:hover": {
                  bgcolor: isScrolled
                    ? "rgba(170, 122, 50, 0.1)"
                    : "rgba(255, 248, 237, 0.12)",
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
            bgcolor: drawerOpen
              ? isScrolled
                ? "rgba(170, 122, 50, 0.14)"
                : "rgba(255, 248, 237, 0.18)"
              : "transparent",
            color: drawerOpen
              ? isScrolled
                ? "primary.dark"
                : "#F5E3BC"
              : isScrolled
              ? "text.primary"
              : "#FFF8ED",
            "&:hover": {
              bgcolor: isScrolled
                ? "rgba(170, 122, 50, 0.1)"
                : "rgba(255, 248, 237, 0.12)",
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
