import React from 'react';
import { Box, Button, Container, Divider, Grid, Stack, Typography } from '@mui/material';
import { ArrowRight } from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';
import { COUPLE_PROFILES, ROUTES } from '../../../content';
import { EditorialReveal } from '../components/EditorialReveal';
import { MediaPlaceholderFrame } from '../components/MediaPlaceholderFrame';

export const CoupleSection: React.FC = () => {
  const coupleList = [COUPLE_PROFILES.groom, COUPLE_PROFILES.bride];

  return (
    <Box
      component="section"
      aria-label="Meet the Couple"
      sx={{
        py: { xs: 9, md: 13 },
        bgcolor: 'background.default',
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Container maxWidth="lg">
        <EditorialReveal>
          <Stack spacing={2} sx={{ alignItems: 'center', textAlign: 'center', mb: { xs: 6, md: 8 } }}>
            <Typography variant="overline" color="primary.main">
              The Couple
            </Typography>
            <Typography variant="h2" component="h2">
              Meet Rahul &amp; Ankita
            </Typography>
          </Stack>
        </EditorialReveal>

        <Grid container spacing={{ xs: 5, md: 8 }} sx={{ alignItems: 'stretch' }}>
          {coupleList.map((person, index) => (
            <Grid key={person.id} size={{ xs: 12, md: 6 }}>
              <EditorialReveal delay={index * 0.12}>
                <Stack
                  spacing={3}
                  sx={{
                    height: '100%',
                    pt: { md: index === 1 ? 5 : 0 },
                  }}
                >
                  <MediaPlaceholderFrame
                    label={`${person.roleTitle} Portrait Pending`}
                    caption={`Individual portrait of ${person.name} (${person.nickname}).`}
                    aspectRatio="4 / 5"
                  />
                  <Stack spacing={1}>
                    <Typography variant="overline" color="primary.main">
                      {person.roleTitle}
                    </Typography>
                    <Typography variant="h3" component="h3">
                      {person.name}{' '}
                      <Box
                        component="span"
                        sx={{ color: 'text.secondary', fontStyle: 'italic', fontWeight: 400 }}
                      >
                        ({person.nickname})
                      </Box>
                    </Typography>
                    <Divider sx={{ my: 1, maxWidth: 72, borderColor: 'primary.main' }} />
                    <Typography variant="body1" color="text.secondary">
                      {person.profession}
                    </Typography>
                  </Stack>
                </Stack>
              </EditorialReveal>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ mt: { xs: 6, md: 8 }, textAlign: 'center' }}>
          <Button
            component={RouterLink}
            to={ROUTES.couple}
            variant="outlined"
            color="primary"
            endIcon={<ArrowRight size={16} />}
          >
            Couple Introductions
          </Button>
        </Box>
      </Container>
    </Box>
  );
};
