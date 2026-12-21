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
import { Menu, RotateCcw, X } from "lucide-react";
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
    scrollToTarget(hashPath, -72);
  };

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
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

            {/* Mobile Menu Trigger */}
            <IconButton
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              sx={{
                display: { xs: "inline-flex", md: "none" },
                color: "inherit",
              }}
            >
              <Menu size={22} />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Navigation Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        slotProps={{
          paper: {
            sx: {
              width: 280,
              bgcolor: "background.default",
              p: 3,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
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
              mb: 3,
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

          <Stack spacing={0.5}>
            {sectionItems.map((item) => (
              <Button
                key={item.path}
                variant="text"
                onClick={() => handleNavigateSection(item.path)}
                sx={{
                  justifyContent: "flex-start",
                  py: 1.25,
                  color: "text.primary",
                }}
              >
                {item.label}
              </Button>
            ))}
          </Stack>

          <Divider sx={{ my: 2.5 }} />

          <Stack spacing={1}>
            <Typography variant="overline" color="text.secondary">
              Family Invitations
            </Typography>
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
        </Box>

        <Button
          variant="text"
          size="small"
          onClick={() => {
            setDrawerOpen(false);
            onReplayOpening();
          }}
          startIcon={<RotateCcw size={14} />}
          sx={{ color: "text.secondary", justifyContent: "flex-start" }}
        >
          Replay 3D Invitation
        </Button>
      </Drawer>
    </>
  );
};
