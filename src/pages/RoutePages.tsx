import React, { useEffect } from "react";
import { Box, Button, Container, Stack, Typography } from "@mui/material";
import { ArrowLeft } from "lucide-react";
import { Link as RouterLink } from "react-router-dom";
import { ROUTES, ROUTE_SEO, WEDDING_META, resolveAssetUrl } from "../content";
import { QuickLinksFab } from "../features/home/components/QuickLinksFab";
import { MusicControl } from "../features/music/MusicControl";
import { SideInvitationPage } from "../features/invitation/SideInvitationPage";
import { useRouteSeo } from "../hooks/useRouteSeo";

export const GroomInvitePage: React.FC = () => (
  <SideInvitationPage side="groom" />
);
export const BrideInvitePage: React.FC = () => (
  <SideInvitationPage side="bride" />
);

interface InvitationShellProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  actions?: React.ReactNode;
}

const InvitationShell: React.FC<InvitationShellProps> = ({
  eyebrow,
  title,
  subtitle,
  actions,
}) => {
  useEffect(() => {
    const previousTitle = document.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    const previousDesc = metaDesc?.getAttribute("content") ?? null;
    document.title = `${title} | Rahul Ranjan Nayak & Ankita Behera — Wedding`;
    if (metaDesc) {
      metaDesc.setAttribute("content", `${title} — ${subtitle}`);
    }
    return () => {
      document.title = previousTitle;
      if (metaDesc && previousDesc !== null) {
        metaDesc.setAttribute("content", previousDesc);
      }
    };
  }, [title, subtitle]);

  return (
    <Box
      sx={{
        position: "relative",
        minHeight: "100dvh",
        bgcolor: "transparent",
        display: "flex",
        alignItems: "center",
        pt: { xs: "calc(24px + env(safe-area-inset-top))", md: 12 },
        pb: { xs: "calc(32px + env(safe-area-inset-bottom))", md: 12 },
      }}
    >
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
          overflow: "hidden",
        }}
      >
        <Box
          component="img"
          src={resolveAssetUrl(
            "/images/rahul-ankita-our-dream-world-invitation-backdrop.webp",
          )}
          alt=""
          sx={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "50% 35%",
            opacity: 0.42,
          }}
        />
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 50% 35%, rgba(31, 42, 34, 0.38) 0%, rgba(20, 29, 23, 0.8) 100%)",
          }}
        />
      </Box>
      <Container maxWidth="sm" sx={{ position: "relative", zIndex: 1 }}>
        <Box
          sx={{
            borderRadius: "18px",
            background: "linear-gradient(180deg, #FCF8EF 0%, #F6EFE0 100%)",
            border: "1px solid rgba(170, 122, 50, 0.45)",
            boxShadow:
              "0 24px 60px rgba(20, 29, 23, 0.35), inset 0 0 0 8px rgba(252, 248, 239, 0.75), inset 0 0 0 9px rgba(170, 122, 50, 0.22)",
            px: { xs: 3, sm: 5 },
            py: { xs: 5, sm: 6 },
            textAlign: "center",
          }}
        >
          <Stack spacing={2.5} sx={{ alignItems: "center" }}>
            <Typography
              variant="overline"
              color="primary.main"
              sx={{ letterSpacing: "0.18em" }}
            >
              {eyebrow}
            </Typography>
            <Typography variant="h2" component="h1">
              {title}
            </Typography>
            <Typography
              variant="body1"
              color="text.secondary"
              sx={{ maxWidth: 460 }}
            >
              {subtitle}
            </Typography>
            {actions}
            <Button
              component={RouterLink}
              to={ROUTES.home}
              variant="text"
              color="primary"
              startIcon={<ArrowLeft size={15} />}
              sx={{ mt: 1, width: { xs: "100%", sm: "auto" } }}
            >
              Back to Wedding Celebration
            </Button>
          </Stack>
        </Box>
      </Container>

      <QuickLinksFab />

      <Box
        sx={{
          position: "fixed",
          bottom: {
            xs: "calc(86px + env(safe-area-inset-bottom))",
            md: 24,
          },
          right: { xs: 16, md: 24 },
          zIndex: 1100,
        }}
      >
        <MusicControl floating />
      </Box>
    </Box>
  );
};

export const InviteSelectorPage: React.FC = () => {
  useRouteSeo(ROUTE_SEO.invite);
  return (
    <InvitationShell
      eyebrow={`${WEDDING_META.coupleDisplayName} · ${WEDDING_META.weddingDateDisplay}`}
      title="Choose Your Invitation"
      subtitle="Select either the Groom's side or Bride's side wedding invitation."
      actions={
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{ pt: 1, width: { xs: "100%", sm: "auto" } }}
        >
          <Button
            component={RouterLink}
            to={ROUTES.inviteGroom}
            variant="contained"
            color="primary"
            sx={{ width: { xs: "100%", sm: "auto" } }}
          >
            Groom&apos;s Invitation
          </Button>
          <Button
            component={RouterLink}
            to={ROUTES.inviteBride}
            variant="outlined"
            color="primary"
            sx={{ width: { xs: "100%", sm: "auto" } }}
          >
            Bride&apos;s Invitation
          </Button>
        </Stack>
      }
    />
  );
};

export const NotFoundPage: React.FC = () => {
  useRouteSeo(
    {
      ...ROUTE_SEO.home,
      title: "Page Not Found | Rahul & Ankita Wedding",
      description: "The requested wedding page could not be found.",
    },
    "noindex, nofollow",
  );
  return (
    <InvitationShell
      eyebrow={WEDDING_META.coupleDisplayName}
      title="Page Not Found"
      subtitle="The requested page could not be found."
    />
  );
};
