import React from "react";
import { Box, Container, Grid, Stack, Typography } from "@mui/material";
import {
  BRIDE_FAMILY,
  GROOM_FAMILY,
  SECTION_IDS,
  type FamilyDirectory,
  type FamilyMember,
} from "../../../content";
import { BotanicalDivider } from "../components/BotanicalDivider";
import { EditorialReveal } from "../components/EditorialReveal";
import { FamilyMemberCard } from "../components/FamilyMemberCard";
import { SectionBackdrop } from "../components/SectionBackdrop";

interface MemberGroupProps {
  title: string;
  subtitle?: string;
  members: Array<{
    id: string;
    name: string;
    ext?: string;
    relationship: string;
    photoUrl?: string;
    notes?: string;
    status?: "late" | "living";
  }>;
  prominent?: boolean;
  compact?: boolean;
  columns?: { xs: number; sm: number; md: number };
  maxWidth?: number;
}

const MemberPortraitGroup: React.FC<MemberGroupProps> = ({
  title,
  subtitle,
  members,
  prominent = false,
  compact = false,
  columns = { xs: 6, sm: 4, md: 3 },
  maxWidth,
}) => {
  if (members.length === 0) return null;

  return (
    <Stack spacing={3} sx={{ alignItems: "center" }}>
      <Stack
        spacing={0.5}
        sx={{
          textAlign: "center",
          alignItems: "center",
          textShadow: "0 2px 10px rgba(0, 0, 0, 0.55)",
        }}
      >
        <Typography
          variant="overline"
          sx={{
            color: "#F5E3BC",
            letterSpacing: "0.2em",
            fontWeight: 700,
          }}
        >
          {title}
        </Typography>
        {subtitle ? (
          <Typography
            variant="body2"
            sx={{ maxWidth: 480, color: "rgba(255, 248, 237, 0.88)" }}
          >
            {subtitle}
          </Typography>
        ) : null}
      </Stack>

      <Box sx={{ width: "100%", maxWidth: maxWidth ?? "100%" }}>
        <Grid
          container
          spacing={
            compact ? { xs: 2, sm: 2.25, md: 2.5 } : { xs: 2.5, sm: 3, md: 3.5 }
          }
          sx={{ justifyContent: "center" }}
        >
          {members.map((member, index) => (
            <Grid
              key={member.id}
              size={{ xs: columns.xs, sm: columns.sm, md: columns.md }}
            >
              <EditorialReveal
                delay={Math.min(index * 0.04, 0.24)}
                yOffset={16}
              >
                <FamilyMemberCard
                  name={[member.ext, member.name].filter(Boolean).join(" ")}
                  relationship={member.relationship}
                  photoUrl={member.photoUrl}
                  notes={member.notes}
                  status={member.status}
                  prominent={prominent}
                  compact={compact}
                />
              </EditorialReveal>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Stack>
  );
};

interface FamilySideBlockProps {
  directory: FamilyDirectory;
  eyebrow: string;
  heading: string;
  locationLabel: string;
  backdropUrl: string;
  backdropPosition?: string | { xs?: string; sm?: string; md?: string };
  dividerTone: "gold" | "sage";
}

const FamilySideBlock: React.FC<FamilySideBlockProps> = ({
  directory,
  eyebrow,
  heading,
  locationLabel,
  backdropUrl,
  backdropPosition = "50% 35%",
  dividerTone,
}) => {
  const topElderIds = new Set(["gf-uncle", "gf-aunt"]);
  const parentsAndElders = directory.coreFamily.filter(
    (m) =>
      m.relationship === "Father" ||
      m.relationship === "Mother" ||
      (directory.side === "groom" && topElderIds.has(m.id)),
  );
  const siblings = directory.coreFamily.filter(
    (m) => m.relationship === "Brother" || m.relationship === "Sister",
  );
  const coreUnclesAunts = directory.coreFamily.filter(
    (m) =>
      (m.relationship === "Uncle" || m.relationship === "Aunt") &&
      !(directory.side === "groom" && topElderIds.has(m.id)),
  );

  const unclesAndAunts: FamilyMember[] = [
    ...coreUnclesAunts,
    ...(directory.unclesAndAunts ?? []),
    ...(directory.paternalExtended ?? []),
    ...(directory.maternalExtended ?? []),
  ];

  const hasExtended =
    Boolean(directory.directCousinsWithSpouses?.length) ||
    directory.otherCousins.length > 0 ||
    Boolean(directory.cousinsChildren?.length) ||
    Boolean(directory.otherExtendedFamily?.length);

  return (
    <Box
      component="section"
      aria-label={heading}
      sx={{
        position: "relative",
        overflow: "hidden",
        py: { xs: 8, md: 12 },
        bgcolor: "#141D17",
        borderBottom: "1px solid",
        borderColor: "divider",
      }}
    >
      <SectionBackdrop
        imageUrl={backdropUrl}
        opacity={0.78}
        objectPosition={backdropPosition}
        darkScrim
        repeat
      />
      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        <EditorialReveal>
          <Stack
            spacing={1}
            sx={{
              alignItems: "center",
              textAlign: "center",
              mb: { xs: 5, md: 7 },
              textShadow: "0 2px 14px rgba(0, 0, 0, 0.55)",
            }}
          >
            <Typography
              variant="overline"
              sx={{
                color: "#F5E3BC",
                letterSpacing: "0.22em",
                fontWeight: 700,
              }}
            >
              {eyebrow} · {locationLabel}
            </Typography>
            <Typography variant="h2" component="h2" sx={{ color: "#FFFDF9" }}>
              {heading}
            </Typography>
            <BotanicalDivider tone={dividerTone} />
          </Stack>
        </EditorialReveal>

        <Stack spacing={{ xs: 6, md: 8 }}>
          {/* 1. Parents (plus Biraja Prasad & Sulagna on Groom's side) */}
          <MemberPortraitGroup
            title={
              directory.side === "groom" ? "Parents, Uncle & Aunt" : "Parents"
            }
            members={parentsAndElders}
            prominent
            columns={
              parentsAndElders.length > 2
                ? { xs: 6, sm: 6, md: 3 }
                : { xs: 6, sm: 6, md: 6 }
            }
            maxWidth={parentsAndElders.length > 2 ? undefined : 680}
          />

          {/* 2. Brothers and Sisters (Rohan & Rohit next after Parents, Uncle & Aunt) */}
          <MemberPortraitGroup
            title="Brothers & Sisters"
            members={siblings}
            columns={{ xs: 6, sm: 4, md: 4 }}
            maxWidth={720}
          />

          {/* 3. Beloved Pets (right after Brothers & Sisters where applicable) */}
          {directory.pets && directory.pets.length > 0 ? (
            <MemberPortraitGroup
              title="Beloved Pets"
              subtitle="Cherished four-legged members of the family."
              members={directory.pets}
              columns={{ xs: 6, sm: 3, md: 3 }}
            />
          ) : null}

          {/* 4. Grandparents (Compact) */}
          <MemberPortraitGroup
            title="Grandparents"
            members={directory.grandparents}
            compact
            columns={{ xs: 6, sm: 3, md: 2 }}
          />

          {/* 5. Uncles and Aunts (Compact) */}
          <MemberPortraitGroup
            title="Uncles & Aunts"
            members={unclesAndAunts}
            compact
            columns={{ xs: 6, sm: 3, md: 2 }}
          />

          {/* 6. Cousins and Extended Family (Always visible, Compact) */}
          {hasExtended ? (
            <Stack spacing={{ xs: 4, md: 5 }}>
              {directory.directCousinsWithSpouses &&
              directory.directCousinsWithSpouses.length > 0 ? (
                <MemberPortraitGroup
                  title="Cousins & Spouses"
                  members={directory.directCousinsWithSpouses.flatMap(
                    (pair) => [
                      {
                        id: `${pair.id}-cousin`,
                        name: pair.cousin,
                        relationship: "Cousin",
                        photoUrl: pair.photoUrl,
                      },
                      {
                        id: `${pair.id}-spouse`,
                        name: pair.spouse,
                        relationship: `Spouse of ${pair.cousin}`,
                        photoUrl: pair.spousePhotoUrl,
                      },
                    ],
                  )}
                  compact
                  columns={{ xs: 6, sm: 3, md: 2 }}
                />
              ) : null}

              {directory.otherCousins.length > 0 ? (
                <MemberPortraitGroup
                  title="Cousins"
                  members={directory.otherCousins.map((name, idx) => ({
                    id: `${directory.side}-cousin-${idx}`,
                    name,
                    relationship: "Cousin",
                    photoUrl: directory.otherCousinPhotos?.[name],
                  }))}
                  compact
                  columns={{ xs: 6, sm: 3, md: 2 }}
                />
              ) : null}

              {directory.cousinsChildren &&
              directory.cousinsChildren.length > 0 ? (
                <MemberPortraitGroup
                  title="Kids — Daughters & Sons of Cousins"
                  members={directory.cousinsChildren}
                  compact
                  columns={{ xs: 6, sm: 3, md: 2 }}
                />
              ) : null}

              {directory.otherExtendedFamily &&
              directory.otherExtendedFamily.length > 0 ? (
                <MemberPortraitGroup
                  title="Extended Family"
                  members={directory.otherExtendedFamily.map((name, idx) => ({
                    id: `${directory.side}-extended-${idx}`,
                    name,
                    relationship: "Extended Family",
                    photoUrl: directory.otherExtendedFamilyPhotos?.[name],
                  }))}
                  compact
                  columns={{ xs: 6, sm: 3, md: 2 }}
                />
              ) : null}
            </Stack>
          ) : null}
        </Stack>
      </Container>
    </Box>
  );
};

export const FamiliesPreviewSection: React.FC = () => {
  return (
    <Box
      id={SECTION_IDS.families}
      aria-label="Families Album"
      sx={{
        position: "relative",
        overflow: "hidden",
        bgcolor: "#141D17",
        scrollMarginTop: { xs: "64px", md: "72px" },
      }}
    >
      <Box sx={{ position: "relative", zIndex: 1 }}>
        {/* 1. Rahul's Family — Groom's Side */}
        <FamilySideBlock
          directory={GROOM_FAMILY}
          eyebrow="Groom's Side"
          heading="Rahul's Family"
          locationLabel="Bhubaneswar, Odisha"
          backdropUrl="/images/couple/rahul-ranjan-nayak-ankita-behera-wedding-reception.webp"
          backdropPosition={{ xs: "50% 50%", md: "50% 45%" }}
          dividerTone="gold"
        />

        {/* 2. Ankita's Family — Bride's Side */}
        <FamilySideBlock
          directory={BRIDE_FAMILY}
          eyebrow="Bride's Side"
          heading="Ankita's Family"
          locationLabel="Jajpur, Odisha"
          backdropUrl="/images/couple/rahul-ranjan-nayak-ankita-behera-wedding-reception.webp"
          backdropPosition={{ xs: "50% 50%", md: "50% 45%" }}
          dividerTone="gold"
        />
      </Box>
    </Box>
  );
};
