import React from 'react';
import { Box, Button, Container, Stack, Typography } from '@mui/material';
import { RotateCcw } from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';
import { HERO_MEDIA, ROUTES, SECTION_IDS, WEDDING_META } from '../../../content';
import { useScrollController } from '../../../experience/scroll/ScrollProvider';
import { EditorialReveal } from '../components/EditorialReveal';

export interface ClosingInvitationSectionProps {
  onReplayOpening: () => void;
}

export const ClosingInvitationSection: React.FC<ClosingInvitationSectionProps> = ({
  onReplayOpening,
}) => {
  const { scrollToTarget } = useScrollController();

  return (
    <Box
      id={SECTION_IDS.invitation}
      component="section"
      aria-label="Closing Invitation"
      sx={{
        position: 'relative',
        py: { xs: 11, md: 15 },
        bgcolor: '#1F2A22',
        color: '#FFF8ED',
        textAlign: 'center',
        overflow: 'hidden',
      }}
    >
      <Box
        component="img"
        loading="lazy"
        src={`${process.env.PUBLIC_URL}${HERO_MEDIA.closingBackdropUrl}`}
        alt=""
        aria-hidden="true"
        sx={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: '50% 45%',
          opacity: 0.35,
          pointerEvents: 'none',
        }}
      />

      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 50%, rgba(25, 22, 18, 0.45) 0%, rgba(25, 22, 18, 0.78) 100%)',
          pointerEvents: 'none',
        }}
      />

      <Container maxWidth="md" sx={{ position: 'relative', zIndex: 2 }}>
        <EditorialReveal>
          <Stack spacing={3} sx={{ alignItems: 'center' }}>
            <Typography variant="decorative" sx={{ color: 'champagne.main' }}>
              With love from both families
            </Typography>
            <Typography variant="h2" component="h2" sx={{ color: '#FFF8ED' }}>
              Join Us in Celebration
            </Typography>
            <Typography
              variant="body1"
              sx={{ maxWidth: 520, color: 'rgba(255, 248, 237, 0.85)' }}
            >
              {WEDDING_META.coupleDisplayName} · {WEDDING_META.weddingDateDisplay} ·{' '}
              {WEDDING_META.primaryLocation}
            </Typography>

            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={1.5}
              sx={{ pt: 2, justifyContent: 'center', flexWrap: 'wrap' }}
            >
              <Button
                component={RouterLink}
                to={ROUTES.invite}
                variant="contained"
                color="primary"
                sx={{ border: '1px solid rgba(232, 217, 188, 0.55)' }}
              >
                Main Invitation
              </Button>
              <Button
                component={RouterLink}
                to={ROUTES.inviteGroom}
                variant="outlined"
                sx={{
                  color: '#FFF8ED',
                  borderColor: 'rgba(255, 248, 237, 0.45)',
                  '&:hover': { borderColor: 'champagne.main', bgcolor: 'rgba(255, 248, 237, 0.1)' },
                }}
              >
                Groom&apos;s Invitation
              </Button>
              <Button
                component={RouterLink}
                to={ROUTES.inviteBride}
                variant="outlined"
                sx={{
                  color: '#FFF8ED',
                  borderColor: 'rgba(255, 248, 237, 0.45)',
                  '&:hover': { borderColor: 'champagne.main', bgcolor: 'rgba(255, 248, 237, 0.1)' },
                }}
              >
                Bride&apos;s Invitation
              </Button>
              <Button
                variant="text"
                onClick={() => scrollToTarget(`#${SECTION_IDS.ourStory}`, -72)}
                sx={{ color: 'champagne.main' }}
              >
                Wedding Schedule
              </Button>
            </Stack>

            <Box sx={{ pt: 3 }}>
              <Button
                variant="text"
                size="small"
                onClick={onReplayOpening}
                startIcon={<RotateCcw size={14} />}
                sx={{ color: 'rgba(255, 248, 237, 0.78)' }}
              >
                Replay 3D Invitation
              </Button>
            </Box>
          </Stack>
        </EditorialReveal>
      </Container>
    </Box>
  );
};
