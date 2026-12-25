import React, { useEffect, useState } from 'react';
import { Box, Button, Chip, Container, Grid, Stack, Typography } from '@mui/material';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  Calendar,
  CalendarPlus,
  Check,
  Clock,
  Copy,
  MapPin,
  Navigation,
  Printer,
  Share2,
  Sparkles,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { Link as RouterLink } from 'react-router-dom';
import {
  ROUTES,
  VENUES,
  WEDDING_META,
  formatCoupleImageAlt,
  resolveAssetUrl,
  type FamilySide,
} from '../../content';
import { useCountdown } from '../../hooks/useCountdown';
import { BotanicalDivider } from '../home/components/BotanicalDivider';

const LeafPair: React.FC<{ flip?: boolean }> = ({ flip = false }) => (
  <Box
    component="svg"
    viewBox="0 0 28 14"
    aria-hidden="true"
    sx={{
      width: 24,
      height: 12,
      color: 'primary.main',
      opacity: 0.85,
      transform: flip ? 'scaleX(-1)' : 'none',
      flexShrink: 0,
    }}
  >
    <path
      d="M2 12 C8 12, 14 8, 22 2 M8 10 C10 6, 14 4, 18 4 M12 8 C15 9, 19 8, 24 6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
    />
  </Box>
);

const CornerGarland: React.FC<{
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}> = ({ position }) => {
  const transformMap = {
    'top-left': 'none',
    'top-right': 'scaleX(-1)',
    'bottom-left': 'scaleY(-1)',
    'bottom-right': 'scale(-1, -1)',
  };
  const posStyles = {
    'top-left': { top: 14, left: 14 },
    'top-right': { top: 14, right: 14 },
    'bottom-left': { bottom: 14, left: 14 },
    'bottom-right': { bottom: 14, right: 14 },
  };

  return (
    <Box
      component="svg"
      viewBox="0 0 64 64"
      aria-hidden="true"
      sx={{
        position: 'absolute',
        ...posStyles[position],
        width: { xs: 36, sm: 48 },
        height: { xs: 36, sm: 48 },
        color: 'primary.main',
        opacity: 0.42,
        transform: transformMap[position],
        pointerEvents: 'none',
      }}
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
        <path d="M4 4 C20 4, 34 10, 46 22" />
        <path d="M4 4 C4 20, 10 34, 22 46" />
        <path d="M16 7 C20 13, 26 16, 33 14" />
        <path d="M7 16 C13 20, 16 26, 14 33" />
        <circle cx="8" cy="8" r="2.2" fill="currentColor" opacity="0.65" />
      </g>
    </Box>
  );
};

const GaneshaCrest: React.FC = () => (
  <Box
    component="svg"
    viewBox="0 0 80 56"
    aria-hidden="true"
    sx={{ width: 72, height: 50, color: 'primary.main' }}
  >
    <g fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
      <path d="M40 8 C32 8, 26 14, 26 22 C26 28, 30 33, 35 35 C37 36, 38 41, 35 45 C33 47, 29 46, 29 43" />
      <path d="M40 8 C48 8, 54 14, 54 22 C54 28, 50 32, 46 34" />
      <path d="M26 20 C19 18, 16 24, 19 29 C22 33, 27 31, 28 27" />
      <path d="M54 20 C61 18, 64 24, 61 29 C58 33, 53 31, 52 27" />
      <path d="M35 12 C37 7, 43 7, 45 12" />
      <circle cx="40" cy="5" r="1.5" fill="currentColor" />
      <circle cx="35" cy="21" r="1.1" fill="currentColor" />
      <circle cx="45" cy="21" r="1.1" fill="currentColor" />
      <path d="M18 50 Q40 44 62 50" opacity="0.6" />
    </g>
  </Box>
);

const JagannathCrest: React.FC = () => (
  <Box
    component="svg"
    viewBox="0 0 110 46"
    aria-hidden="true"
    sx={{ width: 100, height: 42, color: 'primary.main' }}
  >
    <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
      <rect x="16" y="14" width="20" height="22" rx="8" />
      <circle cx="22" cy="23" r="2.2" />
      <circle cx="30" cy="23" r="2.2" />
      <rect x="45" y="16" width="20" height="20" rx="8" />
      <circle cx="51" cy="24" r="1.8" />
      <circle cx="59" cy="24" r="1.8" />
      <rect x="74" y="14" width="20" height="22" rx="8" />
      <circle cx="80" cy="23" r="2.5" />
      <circle cx="88" cy="23" r="2.5" />
      <path d="M22 14 L26 7 L30 14 M51 16 L55 10 L59 16 M80 14 L84 7 L88 14" />
      <path d="M10 40 L100 40" opacity="0.55" />
    </g>
  </Box>
);

const StationerySheet: React.FC<{ children: React.ReactNode; delay?: number }> = ({
  children,
  delay = 0,
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    <Box
      sx={{
        position: 'relative',
        borderRadius: '18px',
        background:
          'radial-gradient(circle at 15% 12%, rgba(232, 217, 188, 0.36) 0%, transparent 40%), radial-gradient(circle at 88% 88%, rgba(190, 204, 189, 0.25) 0%, transparent 42%), linear-gradient(180deg, #FCF8EF 0%, #F6EFE0 100%)',
        border: '1px solid rgba(170, 122, 50, 0.45)',
        boxShadow:
          '0 24px 60px rgba(41, 37, 31, 0.1), inset 0 0 0 8px rgba(252, 248, 239, 0.75), inset 0 0 0 9px rgba(170, 122, 50, 0.22)',
        px: { xs: 2.5, sm: 5, md: 7 },
        py: { xs: 4.5, sm: 5.5, md: 6.5 },
        overflow: 'hidden',
      }}
    >
      <CornerGarland position="top-left" />
      <CornerGarland position="top-right" />
      <CornerGarland position="bottom-left" />
      <CornerGarland position="bottom-right" />
      <Box sx={{ position: 'relative', zIndex: 1 }}>{children}</Box>
    </Box>
  </motion.div>
);

function buildGoogleCalendarUrl(params: {
  title: string;
  startUTC: string;
  endUTC: string;
  location: string;
  details: string;
}): string {
  const query = new URLSearchParams({
    action: 'TEMPLATE',
    text: params.title,
    dates: `${params.startUTC}/${params.endUTC}`,
    location: params.location,
    details: params.details,
  });
  return `https://calendar.google.com/calendar/render?${query.toString()}`;
}

interface SideInviteConfig {
  pageTitle: string;
  route: string;
  monogram: string;
  hostsLine: string;
  firstPersonName: string;
  secondPersonName: string;
  parentageLine: string;
  portraitUrl: string;
  familyLines: string[];
  whatsappIntro: string;
  haldi: {
    imageUrl: string;
    venueName: string;
    venueAddress: string;
    attire: string;
    mapsUrl: string;
    calendarTitle: string;
    calendarDetails: string;
  };
}

const SIDE_INVITE_CONFIG: Record<FamilySide, SideInviteConfig> = {
  groom: {
    pageTitle: "Groom's Wedding Invitation | Rahul Ranjan Nayak & Ankita Behera",
    route: ROUTES.inviteGroom,
    monogram: 'R & A',
    hostsLine: 'Sri Rabi Narayan Nayak & Srimati Rashmi Rekha Nayak',
    firstPersonName: 'Rahul Ranjan Nayak (Lucky)',
    secondPersonName: 'Ankita Behera (Pooja)',
    parentageLine: 'Daughter of Sri Gautam Behera & Srimati Anupama Behera',
    portraitUrl: '/images/invite-couple-portrait.webp',
    familyLines: [
      'Biraja Prasad Nath & Sulagna Dash',
      'Rohan Ranjan Nayak & Rohit Nath',
      'Babaji Nayak & Manjulata Nayak',
      'Cousins: Manoj, Manas, Monorama, Biswa & Dharma',
      'Paw Family: Jackleen, Cuty, Beauty & Sweety 🐾',
    ],
    whatsappIntro:
      'Sri Rabi Narayan Nayak & Srimati Rashmi Rekha Nayak cordially invite you to celebrate the wedding of Rahul Ranjan Nayak (Lucky) & Ankita Behera (Pooja) on 29 January 2027.',
    haldi: {
      imageUrl: '/images/events/groom-haldi.webp',
      venueName: 'Parbati Palace',
      venueAddress: 'Plot No. 606, Bomikhal, Bhubaneswar, Odisha – 751010',
      attire: 'Attire: Festive Yellow & Marigold',
      mapsUrl: VENUES['groom-haldi-venue'].googleMapsUrl ?? '',
      calendarTitle: "Rahul & Ankita — Groom's Haldi & Mehendi",
      calendarDetails: 'Turmeric blessings, folk music, and family celebrations.',
    },
  },
  bride: {
    pageTitle: "Bride's Wedding Invitation | Ankita Behera & Rahul Ranjan Nayak",
    route: ROUTES.inviteBride,
    monogram: 'A & R',
    hostsLine: 'Sri Gautam Behera & Srimati Anupama Behera',
    firstPersonName: 'Ankita Behera (Pooja)',
    secondPersonName: 'Rahul Ranjan Nayak (Lucky)',
    parentageLine: 'Son of Sri Rabi Narayan Nayak & Srimati Rashmi Rekha Nayak',
    portraitUrl: '/images/invite-couple-portrait.webp',
    familyLines: [
      'Sri Govardhan Behera & Srimati Parbati',
      'Sri Ankit Behera',
      'Sri Susant Kumar & Srimati Shika',
      'Sri Amar Kumar, Sri Biswanath & Srimati Sorojini',
      'Cousins: Anshuman, Ayushman, Krishna, Itishree, Charchika & Bijay',
    ],
    whatsappIntro:
      'Sri Gautam Behera & Srimati Anupama Behera cordially invite you to celebrate the wedding of Ankita Behera (Pooja) & Rahul Ranjan Nayak (Lucky) on 29 January 2027.',
    haldi: {
      imageUrl: '/images/events/bride-haldi-mehendi.webp',
      venueName: 'Binjharpur, Mohanty Sahi',
      venueAddress: 'Near Binjharpur Police Station, Jajpur, Odisha – 755004',
      attire: 'Attire: Henna Green & Festive Pastels',
      mapsUrl: VENUES['bride-haldi-venue'].googleMapsUrl ?? '',
      calendarTitle: "Rahul & Ankita — Bride's Haldi & Mehendi",
      calendarDetails: 'Henna, folk songs, and traditional blessings at Binjharpur.',
    },
  },
};

export const SideInvitationPage: React.FC<{ side: FamilySide }> = ({ side }) => {
  const [copied, setCopied] = useState(false);
  const countdown = useCountdown(WEDDING_META.weddingDateISO);
  const config = SIDE_INVITE_CONFIG[side];

  useEffect(() => {
    const previousTitle = document.title;
    document.title = config.pageTitle;
    return () => {
      document.title = previousTitle;
    };
  }, [config.pageTitle]);

  const websiteUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${config.route}`
      : `https://rahul-ankita.vercel.app${config.route}`;

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(
    `${config.whatsappIntro}\n\nView Invitation: ${websiteUrl}`
  )}`;

  const handleCopyLink = async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(websiteUrl);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      }
    } catch {
      // Ignore clipboard errors
    }
  };

  const qrItems = [
    {
      label: 'Wedding website',
      url: typeof window !== 'undefined' ? window.location.origin : websiteUrl,
    },
    {
      label: 'Haldi & Mehendi',
      url: config.haldi.mapsUrl || websiteUrl,
    },
    {
      label: 'Wedding venue',
      url: VENUES['prakash-mandap'].googleMapsUrl ?? websiteUrl,
    },
    {
      label: 'Reception venue',
      url: VENUES['sindoor-convention'].googleMapsUrl ?? websiteUrl,
    },
  ];

  const haldiCalUrl = buildGoogleCalendarUrl({
    title: config.haldi.calendarTitle,
    startUTC: '20270128T043000Z',
    endUTC: '20270128T163000Z',
    location: `${config.haldi.venueName}, ${config.haldi.venueAddress}`,
    details: config.haldi.calendarDetails,
  });

  const weddingCalUrl = buildGoogleCalendarUrl({
    title: 'Rahul & Ankita — Wedding Ceremony',
    startUTC: '20270129T133000Z',
    endUTC: '20270129T183000Z',
    location: 'Prakash Mandap and Conference Hall, Baruneswar Road, Murbil, Jajpur, Odisha – 755027',
    details: 'Sacred wedding ceremony of Rahul Ranjan Nayak & Ankita Behera.',
  });

  const receptionCalUrl = buildGoogleCalendarUrl({
    title: 'Rahul & Ankita — Wedding Reception',
    startUTC: '20270131T133000Z',
    endUTC: '20270131T173000Z',
    location:
      'Sindoor Convention & Residency, Plot No. 1122/225, Cuttack–Puri Bypass Road, Bhubaneswar, Odisha – 751002',
    details: 'Grand evening wedding reception.',
  });

  const countdownUnits = [
    { label: 'Days', value: countdown.days },
    { label: 'Hours', value: countdown.hours },
    { label: 'Min', value: countdown.minutes },
    { label: 'Sec', value: countdown.seconds },
  ];

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: 'background.default',
        py: { xs: 4, md: 7 },
        '@media print': {
          py: 0,
          bgcolor: '#FFFFFF',
        },
      }}
    >
      <Container maxWidth="md">
        {/* Top Action Bar (hidden when printing) */}
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1.5}
          sx={{
            mb: 4,
            alignItems: 'center',
            justifyContent: 'space-between',
            '@media print': { display: 'none' },
          }}
        >
          <Button
            component={RouterLink}
            to={ROUTES.home}
            variant="text"
            color="primary"
            startIcon={<ArrowLeft size={16} />}
          >
            Back to Wedding Celebration
          </Button>

          <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', justifyContent: 'center' }}>
            <Button
              variant="outlined"
              color="primary"
              size="small"
              startIcon={copied ? <Check size={14} /> : <Copy size={14} />}
              onClick={() => void handleCopyLink()}
            >
              {copied ? 'Link Copied' : 'Copy Invite Link'}
            </Button>
            <Button
              component="a"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="outlined"
              color="primary"
              size="small"
              startIcon={<Share2 size={14} />}
            >
              Share on WhatsApp
            </Button>
            <Button
              variant="contained"
              color="primary"
              size="small"
              startIcon={<Printer size={14} />}
              onClick={() => window.print()}
            >
              Print / Save PDF
            </Button>
          </Stack>
        </Stack>

        <Stack spacing={5}>
          {/* PAGE 1 — WEDDING INVITATION CARD */}
          <StationerySheet>
            <Stack spacing={2.5} sx={{ alignItems: 'center', textAlign: 'center' }}>
              <Stack spacing={0.5} sx={{ alignItems: 'center' }}>
                <Typography
                  sx={{
                    fontFamily: '"Great Vibes", cursive',
                    fontSize: '1.5rem',
                    color: 'primary.main',
                    lineHeight: 1,
                  }}
                >
                  {config.monogram}
                </Typography>
                <GaneshaCrest />
              </Stack>

              <Stack direction="row" spacing={2} sx={{ alignItems: 'center', width: '100%', justifyContent: 'center' }}>
                <Box sx={{ width: 48, height: '1px', bgcolor: 'primary.main', opacity: 0.45 }} />
                <Typography
                  sx={{
                    fontFamily: '"Cormorant Garamond", Georgia, serif',
                    fontStyle: 'italic',
                    fontSize: { xs: '1rem', md: '1.12rem' },
                    color: 'primary.dark',
                  }}
                >
                  omm namah ganesya namah
                </Typography>
                <Box sx={{ width: 48, height: '1px', bgcolor: 'primary.main', opacity: 0.45 }} />
              </Stack>

              <BotanicalDivider tone="gold" />

              <Typography
                component="h1"
                sx={{
                  fontFamily: '"Cormorant Garamond", Georgia, serif',
                  fontWeight: 600,
                  fontSize: { xs: '1.55rem', sm: '2.1rem', md: '2.4rem' },
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'primary.dark',
                }}
              >
                Wedding Invitation
              </Typography>

              <Stack spacing={0.5} sx={{ pt: 0.5 }}>
                <Typography
                  sx={{
                    fontFamily: '"Cormorant Garamond", Georgia, serif',
                    fontWeight: 600,
                    fontSize: { xs: '1.05rem', md: '1.22rem' },
                    color: 'text.primary',
                  }}
                >
                  {config.hostsLine}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: '"Cormorant Garamond", Georgia, serif',
                    fontStyle: 'italic',
                    fontSize: { xs: '1rem', md: '1.12rem' },
                    color: 'text.secondary',
                  }}
                >
                  cordially invite you to celebrate the wedding of
                </Typography>
              </Stack>

              {/* Couple Names in Calligraphic Script */}
              <Stack spacing={0.25} sx={{ py: 0.5 }}>
                <Typography
                  sx={{
                    fontFamily: '"Great Vibes", cursive',
                    fontSize: { xs: '2.2rem', sm: '2.9rem', md: '3.25rem' },
                    color: 'primary.dark',
                    lineHeight: 1.15,
                  }}
                >
                  {config.firstPersonName}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: '"Cormorant Garamond", Georgia, serif',
                    fontStyle: 'italic',
                    fontSize: '1.5rem',
                    color: 'primary.main',
                    lineHeight: 1,
                  }}
                >
                  &amp;
                </Typography>
                <Typography
                  sx={{
                    fontFamily: '"Great Vibes", cursive',
                    fontSize: { xs: '2.2rem', sm: '2.9rem', md: '3.25rem' },
                    color: 'primary.dark',
                    lineHeight: 1.15,
                  }}
                >
                  {config.secondPersonName}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: '"Cormorant Garamond", Georgia, serif',
                    fontWeight: 600,
                    fontSize: { xs: '0.96rem', md: '1.08rem' },
                    color: 'text.primary',
                    pt: 0.75,
                  }}
                >
                  {config.parentageLine}
                </Typography>
              </Stack>

              {/* Arched Couple Portrait */}
              <Box
                sx={{
                  width: '100%',
                  maxWidth: 440,
                  p: 1,
                  borderRadius: '220px 220px 12px 12px',
                  bgcolor: '#FFFDF9',
                  border: '1px solid rgba(170, 122, 50, 0.55)',
                  boxShadow: '0 18px 42px rgba(41, 37, 31, 0.12)',
                  overflow: 'hidden',
                }}
              >
                <Box
                  component="img"
                  src={resolveAssetUrl(config.portraitUrl)}
                  alt={formatCoupleImageAlt('Rahul Ranjan Nayak and Ankita Behera')}
                  sx={{
                    width: '100%',
                    aspectRatio: '1 / 1',
                    borderRadius: '210px 210px 8px 8px',
                    objectFit: 'cover',
                    objectPosition: '50% 32%',
                    display: 'block',
                  }}
                />
              </Box>

              {/* Wedding Date + Live Countdown */}
              <Stack spacing={1.25} sx={{ alignItems: 'center', width: '100%', maxWidth: 480, pt: 1 }}>
                <BotanicalDivider tone="gold" />
                <Typography
                  sx={{
                    fontFamily: '"Cormorant Garamond", Georgia, serif',
                    fontWeight: 600,
                    fontSize: { xs: '1.75rem', sm: '2.2rem' },
                    letterSpacing: '0.12em',
                    color: 'primary.dark',
                    lineHeight: 1.1,
                  }}
                >
                  29 JANUARY 2027
                </Typography>
                {!countdown.hasPassed ? (
                  <Box
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(4, minmax(58px, 1fr))',
                      gap: 1,
                      px: 2,
                      py: 1,
                      borderRadius: '10px',
                      bgcolor: 'rgba(255, 253, 249, 0.72)',
                      border: '1px solid rgba(170, 122, 50, 0.3)',
                      '@media print': { display: 'none' },
                    }}
                  >
                    {countdownUnits.map((u) => (
                      <Box key={u.label} sx={{ textAlign: 'center' }}>
                        <Typography
                          sx={{
                            fontFamily: '"Cormorant Garamond", Georgia, serif',
                            fontWeight: 700,
                            fontSize: '1.25rem',
                            lineHeight: 1,
                            color: 'primary.dark',
                            fontVariantNumeric: 'tabular-nums',
                          }}
                        >
                          {String(u.value).padStart(2, '0')}
                        </Typography>
                        <Typography
                          variant="caption"
                          sx={{
                            fontSize: '0.58rem',
                            letterSpacing: '0.14em',
                            textTransform: 'uppercase',
                            color: 'text.secondary',
                          }}
                        >
                          {u.label}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                ) : null}
                <BotanicalDivider tone="gold" />
              </Stack>

              {/* From the Family of */}
              <Box
                sx={{
                  width: '100%',
                  maxWidth: 540,
                  p: { xs: 2, sm: 2.5 },
                  borderRadius: '12px',
                  bgcolor: 'rgba(255, 253, 249, 0.65)',
                  border: '1px solid rgba(170, 122, 50, 0.28)',
                }}
              >
                <Stack spacing={1} sx={{ alignItems: 'center' }}>
                  <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center' }}>
                    <LeafPair />
                    <Typography
                      sx={{
                        fontFamily: '"Cormorant Garamond", Georgia, serif',
                        fontStyle: 'italic',
                        fontWeight: 600,
                        fontSize: { xs: '1.25rem', md: '1.4rem' },
                        color: 'primary.dark',
                      }}
                    >
                      From the Family of
                    </Typography>
                    <LeafPair flip />
                  </Stack>

                  <Stack
                    spacing={0.4}
                    sx={{
                      fontFamily: '"Cormorant Garamond", Georgia, serif',
                      fontSize: { xs: '0.98rem', md: '1.08rem' },
                      fontWeight: 600,
                      color: 'text.primary',
                    }}
                  >
                    {config.familyLines.map((line) => (
                      <Typography key={line} variant="body1" sx={{ fontFamily: 'inherit', fontWeight: 600 }}>
                        {line}
                      </Typography>
                    ))}
                  </Stack>
                </Stack>
              </Box>

              <Stack direction="row" spacing={2} sx={{ alignItems: 'center', pt: 1 }}>
                <Box sx={{ width: 42, height: '1px', bgcolor: 'primary.main', opacity: 0.45 }} />
                <Typography
                  sx={{
                    fontFamily: '"Cormorant Garamond", Georgia, serif',
                    fontStyle: 'italic',
                    fontSize: { xs: '1.05rem', md: '1.15rem' },
                    color: 'primary.dark',
                  }}
                >
                  Your presence and blessings are our greatest joy.
                </Typography>
                <Box sx={{ width: 42, height: '1px', bgcolor: 'primary.main', opacity: 0.45 }} />
              </Stack>
            </Stack>
          </StationerySheet>

          {/* PAGE 2 — THE WEDDING CELEBRATIONS & VENUE NAVIGATION */}
          <StationerySheet delay={0.12}>
            <Stack spacing={4} sx={{ alignItems: 'center' }}>
              <Stack spacing={0.75} sx={{ alignItems: 'center', textAlign: 'center' }}>
                <JagannathCrest />
                <Typography
                  sx={{
                    fontFamily: '"Cormorant Garamond", Georgia, serif',
                    fontStyle: 'italic',
                    fontSize: { xs: '0.98rem', md: '1.08rem' },
                    color: 'primary.dark',
                  }}
                >
                  omm shree shree prajapataye Namah
                </Typography>
                <Typography
                  sx={{
                    fontFamily: '"Cormorant Garamond", Georgia, serif',
                    fontStyle: 'italic',
                    fontSize: { xs: '0.96rem', md: '1.04rem' },
                    color: 'text.secondary',
                  }}
                >
                  With the blessings of Lord Sri Jagarnath
                </Typography>
                <Typography
                  component="h2"
                  sx={{
                    fontFamily: '"Great Vibes", cursive',
                    fontSize: { xs: '2.35rem', sm: '3rem' },
                    color: 'primary.dark',
                    lineHeight: 1.15,
                    pt: 0.5,
                  }}
                >
                  The Wedding Celebrations
                </Typography>
                <BotanicalDivider tone="gold" />
              </Stack>

              {/* Haldi & Mehendi */}
              <Grid container spacing={3} sx={{ alignItems: 'center', width: '100%' }}>
                <Grid size={{ xs: 12, sm: 5 }}>
                  <Box
                    sx={{
                      p: 0.75,
                      borderRadius: '12px',
                      bgcolor: '#FFFDF9',
                      border: '1px solid rgba(170, 122, 50, 0.35)',
                      boxShadow: '0 10px 26px rgba(41, 37, 31, 0.08)',
                    }}
                  >
                    <Box
                      component="img"
                      src={resolveAssetUrl(config.haldi.imageUrl)}
                      alt="Haldi & Mehendi"
                      sx={{ width: '100%', borderRadius: '8px', display: 'block', aspectRatio: '16 / 10', objectFit: 'cover' }}
                    />
                  </Box>
                </Grid>
                <Grid size={{ xs: 12, sm: 7 }}>
                  <Stack spacing={0.9} sx={{ pl: { sm: 2 }, borderLeft: { sm: '1px solid rgba(170, 122, 50, 0.35)' } }}>
                    <Stack direction="row" spacing={1} sx={{ alignItems: 'center', flexWrap: 'wrap' }}>
                      <LeafPair />
                      <Typography
                        sx={{
                          fontFamily: '"Cormorant Garamond", Georgia, serif',
                          fontWeight: 600,
                          fontSize: '1.18rem',
                          letterSpacing: '0.2em',
                          color: 'primary.dark',
                        }}
                      >
                        HALDI &amp; MEHENDI
                      </Typography>
                      <LeafPair flip />
                    </Stack>
                    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                      <Calendar size={15} color="#8E6222" />
                      <Typography sx={{ fontFamily: '"Cormorant Garamond", Georgia, serif', fontSize: '1.08rem', fontWeight: 600 }}>
                        Thursday · 28 January 2027
                      </Typography>
                    </Stack>
                    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                      <Clock size={15} color="#8E6222" />
                      <Typography sx={{ fontFamily: '"Cormorant Garamond", Georgia, serif', fontSize: '1.05rem' }}>
                        10:00 AM – 10:00 PM
                      </Typography>
                    </Stack>
                    <Stack direction="row" spacing={1} sx={{ alignItems: 'flex-start' }}>
                      <MapPin size={15} color="#8E6222" style={{ marginTop: 4, flexShrink: 0 }} />
                      <Box>
                        <Typography sx={{ fontFamily: '"Cormorant Garamond", Georgia, serif', fontWeight: 700, fontSize: '1.1rem' }}>
                          {config.haldi.venueName}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ fontFamily: '"Cormorant Garamond", Georgia, serif', fontSize: '0.98rem' }}>
                          {config.haldi.venueAddress}
                        </Typography>
                      </Box>
                    </Stack>
                    <Chip
                      icon={<Sparkles size={12} />}
                      label={config.haldi.attire}
                      size="small"
                      sx={{
                        alignSelf: 'flex-start',
                        bgcolor: 'champagne.light',
                        color: 'primary.dark',
                        border: '1px solid rgba(170, 122, 50, 0.3)',
                        fontSize: '0.72rem',
                      }}
                    />
                    <Stack direction="row" spacing={1} useFlexGap sx={{ pt: 0.5, flexWrap: 'wrap', '@media print': { display: 'none' } }}>
                      <Button
                        component="a"
                        href={config.haldi.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        size="small"
                        variant="outlined"
                        color="primary"
                        startIcon={<Navigation size={12} />}
                      >
                        Get Directions
                      </Button>
                      <Button
                        component="a"
                        href={haldiCalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        size="small"
                        variant="text"
                        color="primary"
                        startIcon={<CalendarPlus size={12} />}
                      >
                        Add to Calendar
                      </Button>
                    </Stack>
                  </Stack>
                </Grid>
              </Grid>

              <BotanicalDivider tone="gold" />

              {/* Wedding */}
              <Grid container spacing={3} sx={{ alignItems: 'center', width: '100%' }}>
                <Grid size={{ xs: 12, sm: 5 }}>
                  <Box
                    sx={{
                      p: 0.75,
                      borderRadius: '12px',
                      bgcolor: '#FFFDF9',
                      border: '1px solid rgba(170, 122, 50, 0.35)',
                      boxShadow: '0 10px 26px rgba(41, 37, 31, 0.08)',
                    }}
                  >
                    <Box
                      component="img"
                      src={resolveAssetUrl('/images/events/wedding-ceremony.webp')}
                      alt="Wedding Ceremony"
                      sx={{ width: '100%', borderRadius: '8px', display: 'block', aspectRatio: '16 / 10', objectFit: 'cover' }}
                    />
                  </Box>
                </Grid>
                <Grid size={{ xs: 12, sm: 7 }}>
                  <Stack spacing={0.9} sx={{ pl: { sm: 2 }, borderLeft: { sm: '1px solid rgba(170, 122, 50, 0.35)' } }}>
                    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                      <LeafPair />
                      <Typography
                        sx={{
                          fontFamily: '"Cormorant Garamond", Georgia, serif',
                          fontWeight: 600,
                          fontSize: '1.18rem',
                          letterSpacing: '0.2em',
                          color: 'primary.dark',
                        }}
                      >
                        WEDDING
                      </Typography>
                      <LeafPair flip />
                    </Stack>
                    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                      <Calendar size={15} color="#8E6222" />
                      <Typography sx={{ fontFamily: '"Cormorant Garamond", Georgia, serif', fontSize: '1.08rem', fontWeight: 600 }}>
                        Friday · 29 January 2027
                      </Typography>
                    </Stack>
                    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                      <Clock size={15} color="#8E6222" />
                      <Typography sx={{ fontFamily: '"Cormorant Garamond", Georgia, serif', fontSize: '1.05rem' }}>
                        7:00 PM onwards
                      </Typography>
                    </Stack>
                    <Stack direction="row" spacing={1} sx={{ alignItems: 'flex-start' }}>
                      <MapPin size={15} color="#8E6222" style={{ marginTop: 4, flexShrink: 0 }} />
                      <Box>
                        <Typography sx={{ fontFamily: '"Cormorant Garamond", Georgia, serif', fontWeight: 700, fontSize: '1.1rem' }}>
                          Prakash Mandap and Conference Hall
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ fontFamily: '"Cormorant Garamond", Georgia, serif', fontSize: '0.98rem' }}>
                          Baruneswar Road, Murbil, Jajpur, Odisha – 755027
                        </Typography>
                      </Box>
                    </Stack>
                    <Chip
                      icon={<Sparkles size={12} />}
                      label="Attire: Traditional Ethnic & Silk"
                      size="small"
                      sx={{
                        alignSelf: 'flex-start',
                        bgcolor: 'champagne.light',
                        color: 'primary.dark',
                        border: '1px solid rgba(170, 122, 50, 0.3)',
                        fontSize: '0.72rem',
                      }}
                    />
                    <Stack direction="row" spacing={1} useFlexGap sx={{ pt: 0.5, flexWrap: 'wrap', '@media print': { display: 'none' } }}>
                      <Button
                        component="a"
                        href={VENUES['prakash-mandap'].googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        size="small"
                        variant="outlined"
                        color="primary"
                        startIcon={<Navigation size={12} />}
                      >
                        Get Directions
                      </Button>
                      <Button
                        component="a"
                        href={weddingCalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        size="small"
                        variant="text"
                        color="primary"
                        startIcon={<CalendarPlus size={12} />}
                      >
                        Add to Calendar
                      </Button>
                    </Stack>
                  </Stack>
                </Grid>
              </Grid>

              {/* Featured Reception Box */}
              <Box
                sx={{
                  width: '100%',
                  borderRadius: '14px',
                  p: { xs: 2.5, sm: 3.5 },
                  bgcolor: 'rgba(255, 253, 249, 0.72)',
                  border: '1px solid rgba(170, 122, 50, 0.5)',
                  boxShadow: 'inset 0 0 0 5px rgba(252, 248, 239, 0.8), inset 0 0 0 6px rgba(170, 122, 50, 0.22)',
                  textAlign: 'center',
                }}
              >
                <Stack spacing={1.15} sx={{ alignItems: 'center' }}>
                  <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center' }}>
                    <LeafPair />
                    <Typography
                      sx={{
                        fontFamily: '"Cormorant Garamond", Georgia, serif',
                        fontWeight: 600,
                        fontSize: { xs: '1.1rem', md: '1.25rem' },
                        letterSpacing: '0.26em',
                        color: 'primary.dark',
                      }}
                    >
                      RECEPTION
                    </Typography>
                    <LeafPair flip />
                  </Stack>

                  <Typography
                    sx={{
                      fontFamily: '"Cormorant Garamond", Georgia, serif',
                      fontWeight: 600,
                      fontSize: { xs: '1.85rem', sm: '2.4rem' },
                      letterSpacing: '0.08em',
                      color: 'primary.dark',
                      lineHeight: 1.1,
                    }}
                  >
                    31 JANUARY 2027
                  </Typography>

                  <Box sx={{ width: '60%', height: '1px', bgcolor: 'rgba(170, 122, 50, 0.45)' }} />

                  <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center' }}>
                    <Clock size={15} color="#8E6222" />
                    <Typography
                      sx={{
                        fontFamily: '"Cormorant Garamond", Georgia, serif',
                        fontStyle: 'italic',
                        fontSize: { xs: '1.15rem', md: '1.25rem' },
                      }}
                    >
                      Sunday · 7:00 PM onwards
                    </Typography>
                  </Stack>

                  <Stack direction="row" spacing={0.65} sx={{ alignItems: 'center', pt: 0.5 }}>
                    <MapPin size={16} color="#8E6222" />
                    <Typography
                      sx={{
                        fontFamily: '"Cormorant Garamond", Georgia, serif',
                        fontWeight: 700,
                        fontSize: { xs: '1.18rem', md: '1.3rem' },
                      }}
                    >
                      Sindoor Convention &amp; Residency
                    </Typography>
                  </Stack>
                  <Typography
                    sx={{
                      fontFamily: '"Cormorant Garamond", Georgia, serif',
                      fontSize: '1rem',
                      color: 'text.secondary',
                      maxWidth: 460,
                    }}
                  >
                    Plot No. 1122/225, Cuttack–Puri Bypass Road, Near SR Valley, Bhubaneswar, Odisha – 751002
                  </Typography>

                  <Chip
                    icon={<Sparkles size={12} />}
                    label="Attire: Evening Ethnic & Festive Gala"
                    size="small"
                    sx={{
                      mt: 0.5,
                      bgcolor: 'champagne.light',
                      color: 'primary.dark',
                      border: '1px solid rgba(170, 122, 50, 0.3)',
                      fontSize: '0.72rem',
                    }}
                  />

                  <Stack direction="row" spacing={1} useFlexGap sx={{ pt: 0.75, flexWrap: 'wrap', justifyContent: 'center', '@media print': { display: 'none' } }}>
                    <Button
                      component="a"
                      href={VENUES['sindoor-convention'].googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      size="small"
                      variant="contained"
                      color="primary"
                      startIcon={<Navigation size={12} />}
                    >
                      Get Directions
                    </Button>
                    <Button
                      component="a"
                      href={receptionCalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      size="small"
                      variant="outlined"
                      color="primary"
                      startIcon={<CalendarPlus size={12} />}
                    >
                      Add to Calendar
                    </Button>
                  </Stack>
                </Stack>
              </Box>

              {/* Venue Navigation QR Strip */}
              <Stack spacing={2} sx={{ width: '100%', alignItems: 'center' }}>
                <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center' }}>
                  <LeafPair />
                  <Typography
                    sx={{
                      fontFamily: '"Cormorant Garamond", Georgia, serif',
                      fontStyle: 'italic',
                      fontWeight: 600,
                      fontSize: '1.35rem',
                      color: 'primary.dark',
                    }}
                  >
                    Venue navigation
                  </Typography>
                  <LeafPair flip />
                </Stack>

                <Box
                  sx={{
                    width: '100%',
                    p: { xs: 2, sm: 2.5 },
                    borderRadius: '12px',
                    bgcolor: 'rgba(255, 253, 249, 0.85)',
                    border: '1px solid rgba(170, 122, 50, 0.45)',
                    display: 'grid',
                    gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(4, 1fr)' },
                    gap: 2.5,
                    justifyItems: 'center',
                  }}
                >
                  {qrItems.map((item) => (
                    <Box
                      key={item.label}
                      component="a"
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        textDecoration: 'none',
                        color: 'text.primary',
                        transition: 'transform 200ms ease',
                        '&:hover': { transform: 'translateY(-3px)', color: 'primary.dark' },
                      }}
                    >
                      <Box
                        sx={{
                          p: 0.75,
                          borderRadius: '6px',
                          bgcolor: '#FFFFFF',
                          border: '1px solid rgba(170, 122, 50, 0.35)',
                          mb: 0.85,
                        }}
                      >
                        <QRCodeSVG
                          value={item.url}
                          size={86}
                          bgColor="#FFFFFF"
                          fgColor="#29251F"
                          level="M"
                        />
                      </Box>
                      <Typography
                        variant="caption"
                        sx={{
                          fontFamily: '"Cormorant Garamond", Georgia, serif',
                          fontWeight: 600,
                          fontSize: '0.9rem',
                          textAlign: 'center',
                        }}
                      >
                        {item.label}
                      </Typography>
                    </Box>
                  ))}
                </Box>

                <Stack direction="row" spacing={2} sx={{ alignItems: 'center', pt: 0.5 }}>
                  <Box sx={{ width: 42, height: '1px', bgcolor: 'primary.main', opacity: 0.45 }} />
                  <Typography
                    sx={{
                      fontFamily: '"Cormorant Garamond", Georgia, serif',
                      fontStyle: 'italic',
                      fontSize: { xs: '1.08rem', md: '1.18rem' },
                      color: 'primary.dark',
                    }}
                  >
                    We look forward to celebrating with you!
                  </Typography>
                  <Box sx={{ width: 42, height: '1px', bgcolor: 'primary.main', opacity: 0.45 }} />
                </Stack>
              </Stack>
            </Stack>
          </StationerySheet>
        </Stack>
      </Container>
    </Box>
  );
};
