import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  MenuItem,
  Stack,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import { Check, Copy, Send, Share2, X } from "lucide-react";
import {
  BRIDE_FAMILY,
  GROOM_FAMILY,
  SITE_ORIGIN,
  VENUES,
  type FamilyDirectory,
} from "../../../content";

interface SenderOption {
  id: string;
  side: "groom" | "bride";
  label: string;
  openingLine: string;
  signature: string;
}

function buildOpeningLine(
  side: "groom" | "bride",
  relationship: string,
): string {
  const subject = side === "groom" ? "Rahul" : "Ankita";
  const partner = side === "groom" ? "Ankita" : "Rahul";
  const rel = relationship.toLowerCase();

  if (rel.includes("father") && !rel.includes("grand")) {
    const childWord = side === "groom" ? "son" : "daughter";
    return `With great joy, my family and I invite you to celebrate the wedding of our ${childWord} ${subject} with ${partner}! We would be honoured to have your presence and blessings at our celebrations:`;
  }
  if (rel.includes("mother") && !rel.includes("grand")) {
    const childWord = side === "groom" ? "son" : "daughter";
    return `With great joy, my family and I invite you to celebrate the wedding of our ${childWord} ${subject} with ${partner}! We would be honoured to have your presence and blessings at our celebrations:`;
  }
  if (rel.includes("brother")) {
    const siblingWord = side === "groom" ? "brother" : "sister";
    return `I'm happy to share that my ${siblingWord} ${subject} is getting married to ${partner}! My family and I would be honoured to have your presence and blessings at our celebrations:`;
  }
  if (rel.includes("sister")) {
    const siblingWord = side === "groom" ? "brother" : "sister";
    return `I'm happy to share that my ${siblingWord} ${subject} is getting married to ${partner}! My family and I would be honoured to have your presence and blessings at our celebrations:`;
  }
  if (rel.includes("grandfather") || rel.includes("grandmother")) {
    const grandWord = side === "groom" ? "grandson" : "granddaughter";
    return `With blessings and joy, our family invites you to celebrate the wedding of our ${grandWord} ${subject} with ${partner}! We would be honoured by your presence:`;
  }
  return `With great joy, our family invites you to celebrate the wedding of ${subject} with ${partner}! We would be honoured to have your presence and blessings at our celebrations:`;
}

function buildSideSenders(family: FamilyDirectory): SenderOption[] {
  const side = family.side;
  const selfName = side === "groom" ? "Rahul" : "Ankita";
  const partnerName = side === "groom" ? "Ankita" : "Rahul";
  const ownerLabel = side === "groom" ? "Rahul's" : "Ankita's";

  const list: SenderOption[] = [
    {
      id: `${side}-self`,
      side,
      label: `${selfName} (${side === "groom" ? "Groom" : "Bride"})`,
      openingLine: `I'm happy to share that I'm getting married to ${partnerName}! My family and I would be honoured to have your presence and blessings at our celebrations:`,
      signature: selfName,
    },
  ];

  const seen = new Set<string>([selfName.toLowerCase()]);
  const pushMember = (id: string, name: string, role: string) => {
    const raw = name.trim();
    if (!raw || /^late\b/i.test(raw)) return;
    const cleanName = raw.replace(/^(?:Sri|Srimati)\s+/i, "");
    const key = cleanName.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    const sig = `${cleanName} (${ownerLabel} ${role})`;
    list.push({
      id,
      side,
      label: sig,
      openingLine: buildOpeningLine(side, role),
      signature: sig,
    });
  };

  family.coreFamily.forEach((m) => pushMember(m.id, m.name, m.relationship));
  family.grandparents
    .filter((m) => m.status !== "late")
    .forEach((m) => pushMember(m.id, m.name, m.relationship));
  family.unclesAndAunts?.forEach((m) =>
    pushMember(m.id, m.name, m.relationship),
  );
  family.maternalExtended?.forEach((m) =>
    pushMember(m.id, m.name, "Maternal Family"),
  );
  family.directCousinsWithSpouses?.forEach((c) => {
    pushMember(`${c.id}-c`, c.cousin, "Cousin");
    if (c.spouse) pushMember(`${c.id}-s`, c.spouse, "Family");
  });
  family.otherCousins?.forEach((name, idx) =>
    pushMember(`${side}-cousin-${idx}`, name, "Cousin"),
  );
  return list;
}

const ALL_SENDERS: SenderOption[] = [
  ...buildSideSenders(GROOM_FAMILY),
  ...buildSideSenders(BRIDE_FAMILY),
];

export interface ShareWebsiteDialogProps {
  open: boolean;
  onClose: () => void;
  defaultSide?: "groom" | "bride";
  lockedSide?: "groom" | "bride";
  inviteUrl?: string;
}

export const ShareWebsiteDialog: React.FC<ShareWebsiteDialogProps> = ({
  open,
  onClose,
  defaultSide = "groom",
  lockedSide,
  inviteUrl = SITE_ORIGIN,
}) => {
  const [guestName, setGuestName] = useState("");
  const [side, setSide] = useState<"groom" | "bride">(
    lockedSide ?? defaultSide,
  );
  const effectiveSide = lockedSide ?? side;
  const availableSenders = useMemo(
    () => ALL_SENDERS.filter((s) => s.side === effectiveSide),
    [effectiveSide],
  );
  const [senderId, setSenderId] = useState<string>(
    `${lockedSide ?? defaultSide}-self`,
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (open) {
      const targetSide = lockedSide ?? defaultSide;
      setSide(targetSide);
      setSenderId(`${targetSide}-self`);
    }
  }, [open, defaultSide, lockedSide]);

  const activeSender = useMemo(
    () =>
      availableSenders.find((s) => s.id === senderId) ?? availableSenders[0],
    [availableSenders, senderId],
  );

  const shareMessage = useMemo(() => {
    const trimmedName = guestName.trim();
    const greeting = trimmedName ? `Hi ${trimmedName},` : "Hi,";
    const weddingMapUrl =
      VENUES["prakash-mandap"].googleMapsUrl ??
      `https://www.google.com/maps?q=${VENUES["prakash-mandap"].coordinates?.lat},${VENUES["prakash-mandap"].coordinates?.lng}`;
    const receptionMapUrl =
      VENUES["sindoor-convention"].googleMapsUrl ??
      `https://www.google.com/maps?q=${VENUES["sindoor-convention"].coordinates?.lat},${VENUES["sindoor-convention"].coordinates?.lng}`;

    const inviteLine =
      inviteUrl !== SITE_ORIGIN
        ? `\nView your ${effectiveSide}-side invitation here: ${inviteUrl}\n`
        : "";

    return `ॐ नमो भगवते वासुदेवाय
ଓଁ ନମୋ ଭଗବତେ ବାସୁଦେବାୟ
Om Namo Bhagavate Vasudevaya

${greeting}

${activeSender.openingLine}

Wedding Website & Story: ${SITE_ORIGIN}
${inviteLine}
• Wedding: Friday, 29 Jan 2027 (7:00 PM onwards) — Prakash Mandap & Conference Hall, Jajpur
  Location: ${weddingMapUrl}

• Reception: Sunday, 31 Jan 2027 (7:00 PM onwards) — Sindoor Convention & Residency, Bhubaneswar
  Location: ${receptionMapUrl}

Hope to celebrate with you and your family!

Warm regards,
${activeSender.signature}`;
  }, [guestName, activeSender, inviteUrl, effectiveSide]);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareMessage);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      // Ignore clipboard errors
    }
  };

  const handleShare = () => {
    if (
      typeof navigator !== "undefined" &&
      typeof navigator.share === "function"
    ) {
      void navigator
        .share({
          title: "Rahul & Ankita — Wedding Invitation",
          text: shareMessage,
        })
        .catch(() => {
          // User cancelled share sheet
        });
      return;
    }
    window.open(
      `https://wa.me/?text=${encodeURIComponent(shareMessage)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  const handleWhatsApp = () => {
    window.open(
      `https://wa.me/?text=${encodeURIComponent(shareMessage)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      slotProps={{
        paper: {
          sx: {
            bgcolor: "#FBF5EA",
            border: "1px solid rgba(170, 122, 50, 0.45)",
            borderRadius: "18px",
          },
        },
      }}
    >
      <DialogTitle
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          pb: 1,
          borderBottom: "1px solid rgba(170, 122, 50, 0.2)",
        }}
      >
        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
          <Send size={19} color="#8E6222" />
          <Typography
            sx={{
              fontFamily: '"Cormorant Garamond", Georgia, serif',
              fontWeight: 700,
              fontSize: "1.45rem",
              color: "#3F2418",
            }}
          >
            Share Personal Wedding Invite
          </Typography>
        </Stack>
        <IconButton size="small" onClick={onClose} aria-label="Close">
          <X size={18} />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ pt: 2 }}>
        <Stack spacing={2.25} sx={{ mt: 1 }}>
          <TextField
            label="Guest Name (optional)"
            placeholder="e.g. John"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            size="small"
            fullWidth
            sx={{
              "& .MuiOutlinedInput-root": {
                bgcolor: "#FFFDF9",
                borderRadius: "10px",
              },
            }}
          />

          {!lockedSide ? (
            <Box>
              <Typography
                variant="overline"
                sx={{
                  color: "#8E6222",
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  display: "block",
                  mb: 0.75,
                }}
              >
                Family Side
              </Typography>
              <ToggleButtonGroup
                value={side}
                exclusive
                fullWidth
                size="small"
                onChange={(_, val: "groom" | "bride" | null) => {
                  if (val) {
                    setSide(val);
                    setSenderId(`${val}-self`);
                  }
                }}
                sx={{
                  "& .MuiToggleButton-root": {
                    borderRadius: "10px",
                    textTransform: "none",
                    fontWeight: 600,
                    color: "#4C3024",
                    borderColor: "rgba(170, 122, 50, 0.35)",
                    "&.Mui-selected": {
                      bgcolor: "#8E6222",
                      color: "#FFFDF9",
                      "&:hover": { bgcolor: "#775019" },
                    },
                  },
                }}
              >
                <ToggleButton value="groom">Groom Side (Rahul)</ToggleButton>
                <ToggleButton value="bride">Bride Side (Ankita)</ToggleButton>
              </ToggleButtonGroup>
            </Box>
          ) : null}

          <TextField
            select
            label="Sending As"
            value={activeSender.id}
            onChange={(e) => setSenderId(e.target.value)}
            size="small"
            fullWidth
            sx={{
              "& .MuiOutlinedInput-root": {
                bgcolor: "#FFFDF9",
                borderRadius: "10px",
              },
            }}
          >
            {availableSenders.map((option) => (
              <MenuItem key={option.id} value={option.id}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>

          <Box
            sx={{
              p: 1.5,
              borderRadius: "12px",
              bgcolor: "#FFFDF9",
              border: "1px solid rgba(170, 122, 50, 0.3)",
            }}
          >
            <Typography
              variant="overline"
              sx={{
                color: "#8E6222",
                fontWeight: 700,
                letterSpacing: "0.14em",
                display: "block",
                mb: 0.75,
              }}
            >
              Message Preview
            </Typography>
            <Box
              component="pre"
              sx={{
                m: 0,
                p: 1.25,
                borderRadius: "8px",
                bgcolor: "#F7EFE2",
                fontFamily: '"Manrope", sans-serif',
                fontSize: "0.8rem",
                lineHeight: 1.55,
                color: "#3F2418",
                whiteSpace: "pre-wrap",
                wordBreak: "break-word",
                maxHeight: 220,
                overflowY: "auto",
              }}
            >
              {shareMessage}
            </Box>
          </Box>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={1}>
            <Button
              variant="outlined"
              size="small"
              startIcon={copied ? <Check size={15} /> : <Copy size={15} />}
              onClick={() => void handleCopy()}
              sx={{ flex: 1, borderRadius: "999px" }}
            >
              {copied ? "Copied" : "Copy Message"}
            </Button>
            <Button
              variant="outlined"
              size="small"
              startIcon={<Share2 size={15} />}
              onClick={handleShare}
              sx={{ flex: 1, borderRadius: "999px" }}
            >
              Share
            </Button>
            <Button
              variant="contained"
              size="small"
              startIcon={<Send size={15} />}
              onClick={handleWhatsApp}
              sx={{ flex: 1, borderRadius: "999px" }}
            >
              WhatsApp
            </Button>
          </Stack>
        </Stack>
      </DialogContent>
    </Dialog>
  );
};
