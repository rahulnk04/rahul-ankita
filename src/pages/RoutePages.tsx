import React, { useEffect } from 'react';
import { Button, Container, Stack, Typography } from '@mui/material';
import { ArrowLeft } from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';
import { INVITATION_JOURNEYS, ROUTES, WEDDING_META } from '../content';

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
    const previousDesc = metaDesc?.getAttribute('content') ?? null;
    document.title = `${title} | Rahul Ranjan Nayak & Ankita Behera — Wedding`;
    if (metaDesc) {
      metaDesc.setAttribute('content', `${title} — ${subtitle}`);
    }
    return () => {
      document.title = previousTitle;
      if (metaDesc && previousDesc !== null) {
        metaDesc.setAttribute('content', previousDesc);
      }
    };
  }, [title, subtitle]);

  return (
  <Container maxWidth="md" sx={{ py: { xs: 10, md: 14 }, textAlign: 'center' }}>
    <Stack spacing={2.5} sx={{ alignItems: 'center' }}>
      <Typography variant="overline" color="primary.main">
        {eyebrow}
      </Typography>
      <Typography variant="h2" component="h1">
        {title}
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 560 }}>
        {subtitle}
      </Typography>
      {actions}
      <Button
        component={RouterLink}
        to={ROUTES.home}
        variant="text"
        color="primary"
        startIcon={<ArrowLeft size={15} />}
        sx={{ mt: 2 }}
      >
        Back to Wedding Celebration
      </Button>
    </Stack>
  </Container>
  );
};

export const InviteSelectorPage: React.FC = () => (
  <InvitationShell
    eyebrow={`${WEDDING_META.coupleDisplayName} · ${WEDDING_META.weddingDateDisplay}`}
    title="Choose Your Invitation"
    subtitle="Select either the Groom's side or Bride's side wedding invitation."
    actions={
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ pt: 1 }}>
        <Button component={RouterLink} to={ROUTES.inviteGroom} variant="contained" color="primary">
          Groom&apos;s Invitation
        </Button>
        <Button component={RouterLink} to={ROUTES.inviteBride} variant="outlined" color="primary">
          Bride&apos;s Invitation
        </Button>
      </Stack>
    }
  />
);

export const GroomInvitePage: React.FC = () => (
  <InvitationShell
    eyebrow={INVITATION_JOURNEYS.groom.eyebrow}
    title={INVITATION_JOURNEYS.groom.headline}
    subtitle={INVITATION_JOURNEYS.groom.subheadline}
  />
);

export const BrideInvitePage: React.FC = () => (
  <InvitationShell
    eyebrow={INVITATION_JOURNEYS.bride.eyebrow}
    title={INVITATION_JOURNEYS.bride.headline}
    subtitle={INVITATION_JOURNEYS.bride.subheadline}
  />
);

export const NotFoundPage: React.FC = () => (
  <InvitationShell
    eyebrow={WEDDING_META.coupleDisplayName}
    title="Page Not Found"
    subtitle="The requested page could not be found."
  />
);
