import React, { useState } from 'react';
import {
  Box,
  Button,
  Collapse,
  Container,
  Divider,
  Grid,
  Stack,
  Typography,
} from '@mui/material';
import { ChevronDown, ChevronUp } from 'lucide-react';
import {
  BRIDE_FAMILY,
  GROOM_FAMILY,
  HERO_MEDIA,
  SECTION_IDS,
  type FamilyDirectory,
} from '../../../content';
import { BotanicalDivider } from '../components/BotanicalDivider';
import { EditorialReveal } from '../components/EditorialReveal';

interface DirectoryGroupProps {
  title: string;
  items: Array<{ label: string; value?: string }>;
}

const DirectoryGroup: React.FC<DirectoryGroupProps> = ({ title, items }) => {
  if (items.length === 0) return null;
  return (
    <Box>
      <Typography variant="overline" color="primary.dark" sx={{ letterSpacing: '0.16em' }}>
        {title}
      </Typography>
      <Stack spacing={0.6} sx={{ mt: 0.75 }}>
        {items.map((item, idx) => (
          <Stack
            key={`${title}-${idx}`}
            direction="row"
            sx={{
              justifyContent: 'space-between',
              gap: 2,
              py: 0.5,
              borderBottom: '1px solid rgba(41, 37, 31, 0.06)',
            }}
          >
            <Typography variant="body2" color="text.secondary">
              {item.label}
            </Typography>
            {item.value ? (
              <Typography variant="body2" sx={{ fontWeight: 500, textAlign: 'right' }}>
                {item.value}
              </Typography>
            ) : null}
          </Stack>
        ))}
      </Stack>
    </Box>
  );
};

export const FamiliesPreviewSection: React.FC = () => {
  const [expandedSide, setExpandedSide] = useState<'groom' | 'bride' | null>(null);

  const albums: Array<{
    directory: FamilyDirectory;
    subtitle: string;
    photoUrl: string;
    toneBg: string;
  }> = [
    {
      directory: GROOM_FAMILY,
      subtitle: 'Bhubaneswar, Odisha',
      photoUrl: HERO_MEDIA.familiesAccentUrl,
      toneBg: '#E9EFE9',
    },
    {
      directory: BRIDE_FAMILY,
      subtitle: 'Jajpur, Odisha',
      photoUrl: '/images/dhhdhyoe4fz/slide-2.jpg',
      toneBg: '#F3EBD9',
    },
  ];

  return (
    <Box
      id={SECTION_IDS.families}
      component="section"
      aria-label="Families Introduction"
      sx={{
        py: { xs: 9, md: 14 },
        bgcolor: 'background.paper',
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Container maxWidth="lg">
        <EditorialReveal>
          <Stack spacing={1} sx={{ alignItems: 'center', textAlign: 'center', mb: { xs: 6, md: 8 } }}>
            <Typography variant="decorative" color="primary.main">
              With Love &amp; Blessings
            </Typography>
            <Typography variant="h2" component="h2">
              Our Family Album
            </Typography>
            <BotanicalDivider tone="sage" />
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 540, pt: 1 }}>
              Honoring the parents, grandparents, siblings, and loved ones who bring our two families together.
            </Typography>
          </Stack>
        </EditorialReveal>

        <Grid container spacing={{ xs: 4, md: 6 }} sx={{ alignItems: 'flex-start' }}>
          {albums.map((album, idx) => {
            const { directory } = album;
            const isExpanded = expandedSide === directory.side;

            return (
              <Grid key={directory.side} size={{ xs: 12, md: 6 }}>
                <EditorialReveal delay={idx * 0.1}>
                  <Box
                    sx={{
                      p: { xs: 3, md: 4 },
                      bgcolor: album.toneBg,
                      border: '1px solid',
                      borderColor: 'divider',
                    }}
                  >
                    <Stack spacing={3}>
                      <Box
                        sx={{
                          p: 1,
                          bgcolor: 'background.paper',
                          boxShadow: '0 14px 32px rgba(41, 37, 31, 0.08)',
                        }}
                      >
                        <Box
                          component="img"
                          loading="lazy"
                          src={`${process.env.PUBLIC_URL}${album.photoUrl}`}
                          alt={directory.title}
                          sx={{
                            width: '100%',
                            aspectRatio: '16 / 10',
                            objectFit: 'cover',
                            objectPosition: '50% 28%',
                            display: 'block',
                          }}
                        />
                      </Box>

                      <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="overline" color="primary.dark">
                          {album.subtitle}
                        </Typography>
                        <Typography variant="h3" component="h3" sx={{ mt: 0.5 }}>
                          {directory.title}
                        </Typography>
                      </Box>

                      <DirectoryGroup
                        title="Core Family"
                        items={directory.coreFamily.map((m) => ({
                          label: m.relationship,
                          value: m.name,
                        }))}
                      />

                      <Collapse in={isExpanded} timeout="auto" unmountOnExit>
                        <Stack spacing={2.5} sx={{ pt: 1 }}>
                          <Divider />
                          {directory.pets && directory.pets.length > 0 ? (
                            <DirectoryGroup
                              title="Pet Family"
                              items={directory.pets.map((p) => ({
                                label: p.notes ? `${p.relationship} (${p.notes})` : p.relationship,
                                value: p.name,
                              }))}
                            />
                          ) : null}

                          <DirectoryGroup
                            title="Grandparents"
                            items={directory.grandparents.map((g) => ({
                              label: g.relationship,
                              value: g.name,
                            }))}
                          />

                          {directory.paternalExtended ? (
                            <DirectoryGroup
                              title="Paternal Extended Family"
                              items={directory.paternalExtended.map((m) => ({
                                label: m.relationship,
                                value: m.name,
                              }))}
                            />
                          ) : null}

                          {directory.maternalExtended ? (
                            <DirectoryGroup
                              title="Mother's Extended Parental Family"
                              items={directory.maternalExtended.map((m) => ({
                                label: m.relationship,
                                value: m.name,
                              }))}
                            />
                          ) : null}

                          {directory.unclesAndAunts ? (
                            <DirectoryGroup
                              title="Uncles & Aunts"
                              items={directory.unclesAndAunts.map((m) => ({
                                label: m.relationship,
                                value: m.name,
                              }))}
                            />
                          ) : null}

                          {directory.directCousinsWithSpouses ? (
                            <DirectoryGroup
                              title="Direct Cousins & Spouses"
                              items={directory.directCousinsWithSpouses.map((c) => ({
                                label: c.cousin,
                                value: c.spouse,
                              }))}
                            />
                          ) : null}

                          {directory.otherCousins.length > 0 ? (
                            <DirectoryGroup
                              title="Cousins"
                              items={directory.otherCousins.map((name) => ({ label: name }))}
                            />
                          ) : null}

                          {directory.otherExtendedFamily && directory.otherExtendedFamily.length > 0 ? (
                            <DirectoryGroup
                              title="Extended Family"
                              items={directory.otherExtendedFamily.map((name) => ({ label: name }))}
                            />
                          ) : null}
                        </Stack>
                      </Collapse>

                      <Box sx={{ textAlign: 'center', pt: 1 }}>
                        <Button
                          variant="outlined"
                          color="primary"
                          onClick={() =>
                            setExpandedSide(isExpanded ? null : directory.side)
                          }
                          endIcon={
                            isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />
                          }
                        >
                          {isExpanded ? 'Hide Full Directory' : 'View Complete Family Directory'}
                        </Button>
                      </Box>
                    </Stack>
                  </Box>
                </EditorialReveal>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </Box>
  );
};
