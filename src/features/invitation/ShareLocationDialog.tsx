import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Box,
  Button,
  Checkbox,
  CircularProgress,
  Dialog,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import { Check, Copy, Download, MapPin, Share2, X } from "lucide-react";
import { QRCodeCanvas } from "qrcode.react";

export interface ShareVenueOption {
  id: string;
  title: string;
  dateTime: string;
  venueName: string;
  address: string;
  mapsUrl: string;
}

export interface ShareLocationDialogProps {
  open: boolean;
  onClose: () => void;
  coupleHeading: string;
  weddingStoryUrl: string;
  venues: ShareVenueOption[];
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export const ShareLocationDialog: React.FC<ShareLocationDialogProps> = ({
  open,
  onClose,
  coupleHeading,
  weddingStoryUrl,
  venues,
}) => {
  const [selectedIds, setSelectedIds] = useState<string[]>(() =>
    venues.map((v) => v.id),
  );
  const [previewDataUrl, setPreviewDataUrl] = useState<string | null>(null);
  const [copiedText, setCopiedText] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const qrRefs = useRef<Record<string, HTMLCanvasElement | null>>({});

  useEffect(() => {
    if (open) {
      setSelectedIds(venues.map((v) => v.id));
    }
  }, [open, venues]);

  const selectedVenues = useMemo(
    () => venues.filter((v) => selectedIds.includes(v.id)),
    [venues, selectedIds],
  );

  const locationShareText = useMemo(() => {
    if (selectedVenues.length === 0) return "";
    const blocks = selectedVenues.map(
      (v) =>
        `*${v.title}*\n${v.dateTime}\n${v.venueName}\n${v.address}\nGoogle Maps: ${v.mapsUrl}`,
    );
    return `ॐ नमो भगवते वासुदेवाय\nଓଁ ନମୋ ଭଗବତେ ବାସୁଦେବାୟ\nOm Namo Bhagavate Vasudevaya\n\n${coupleHeading} — Wedding Venue Locations\n\n${blocks.join("\n\n")}\n\nWedding Story & Details: ${weddingStoryUrl}`;
  }, [coupleHeading, selectedVenues, weddingStoryUrl]);

  useEffect(() => {
    if (!open || selectedVenues.length === 0) {
      setPreviewDataUrl(null);
      return;
    }

    const timer = window.setTimeout(() => {
      const width = 960;
      const headerHeight = 160;
      const cardHeight = 250;
      const cardGap = 24;
      const footerHeight = 76;
      const totalHeight =
        headerHeight +
        selectedVenues.length * cardHeight +
        Math.max(0, selectedVenues.length - 1) * cardGap +
        footerHeight;

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = totalHeight;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      // Warm ivory background
      ctx.fillStyle = "#FBF5EA";
      ctx.fillRect(0, 0, width, totalHeight);

      // Outer & inner antique-gold borders
      ctx.strokeStyle = "#C99B55";
      ctx.lineWidth = 3;
      ctx.strokeRect(20, 20, width - 40, totalHeight - 40);
      ctx.strokeStyle = "#EAD8B9";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(30, 30, width - 60, totalHeight - 60);

      // Header
      ctx.textAlign = "center";
      ctx.fillStyle = "#8E6222";
      ctx.font = '600 36px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(coupleHeading, width / 2, 86);

      ctx.fillStyle = "#4C3024";
      ctx.font = '600 18px "Manrope", Arial, sans-serif';
      ctx.fillText("VENUE LOCATIONS & GOOGLE MAPS SCANNERS", width / 2, 122);

      // Thin divider under header
      ctx.strokeStyle = "#D6B782";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(220, 140);
      ctx.lineTo(width - 220, 140);
      ctx.stroke();

      // Venue cards
      selectedVenues.forEach((venue, index) => {
        const cardX = 56;
        const cardY = headerHeight + index * (cardHeight + cardGap);
        const cardW = width - 112;

        drawRoundedRect(ctx, cardX, cardY, cardW, cardHeight, 16);
        ctx.fillStyle = "#FFFDF9";
        ctx.fill();
        ctx.strokeStyle = "#DEC293";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Left text column
        const textX = cardX + 32;
        const textMaxW = cardW - 290;
        ctx.textAlign = "left";

        ctx.fillStyle = "#A9782F";
        ctx.font = '700 18px "Manrope", Arial, sans-serif';
        ctx.fillText(venue.title.toUpperCase(), textX, cardY + 46);

        ctx.fillStyle = "#6B503F";
        ctx.font = '600 17px "Manrope", Arial, sans-serif';
        ctx.fillText(venue.dateTime, textX, cardY + 76);

        ctx.fillStyle = "#2E1C14";
        ctx.font = '700 24px "Cormorant Garamond", Georgia, serif';
        const nameLines = wrapLines(ctx, venue.venueName, textMaxW);
        let yCursor = cardY + 114;
        nameLines.slice(0, 2).forEach((line) => {
          ctx.fillText(line, textX, yCursor);
          yCursor += 28;
        });

        ctx.fillStyle = "#5B4437";
        ctx.font = '500 16px "Manrope", Arial, sans-serif';
        const addrLines = wrapLines(ctx, venue.address, textMaxW);
        yCursor += 6;
        addrLines.slice(0, 3).forEach((line) => {
          ctx.fillText(line, textX, yCursor);
          yCursor += 22;
        });

        // Right QR scanner box
        const qrBoxSize = 186;
        const qrX = cardX + cardW - qrBoxSize - 28;
        const qrY = cardY + 22;
        drawRoundedRect(ctx, qrX - 6, qrY - 6, qrBoxSize + 12, qrBoxSize + 12, 10);
        ctx.fillStyle = "#FFFFFF";
        ctx.fill();
        ctx.strokeStyle = "#EAD8B9";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        const qrCanvas = qrRefs.current[venue.id];
        if (qrCanvas) {
          ctx.drawImage(qrCanvas, qrX, qrY, qrBoxSize, qrBoxSize);
        }

        ctx.textAlign = "center";
        ctx.fillStyle = "#806B58";
        ctx.font = '600 13px "Manrope", Arial, sans-serif';
        ctx.fillText(
          "Scan for Google Maps",
          qrX + qrBoxSize / 2,
          qrY + qrBoxSize + 24,
        );
      });

      // Footer
      ctx.textAlign = "center";
      ctx.fillStyle = "#806B58";
      ctx.font = 'italic 18px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(
        "Scan any QR code above to open directions directly in Google Maps",
        width / 2,
        totalHeight - 36,
      );

      setPreviewDataUrl(canvas.toDataURL("image/png"));
    }, 60);

    return () => window.clearTimeout(timer);
  }, [open, coupleHeading, selectedVenues]);

  const toggleVenue = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleCopyText = async () => {
    if (!locationShareText) return;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(locationShareText);
        setCopiedText(true);
        window.setTimeout(() => setCopiedText(false), 2000);
      }
    } catch {
      // Ignore clipboard errors
    }
  };

  const handleDownloadImage = () => {
    if (!previewDataUrl) return;
    const link = document.createElement("a");
    link.href = previewDataUrl;
    link.download = "Wedding-Venue-Locations-QR.png";
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const handleShareImageAndText = async () => {
    if (!previewDataUrl || !locationShareText) return;
    setIsSharing(true);
    try {
      const response = await fetch(previewDataUrl);
      const blob = await response.blob();
      const file = new File([blob], "Wedding-Venue-Locations-QR.png", {
        type: "image/png",
      });
      if (
        typeof navigator !== "undefined" &&
        typeof navigator.share === "function" &&
        typeof navigator.canShare === "function" &&
        navigator.canShare({ files: [file] })
      ) {
        await navigator.share({
          title: `${coupleHeading} — Venue Locations`,
          text: locationShareText,
          files: [file],
        });
        return;
      }
    } catch {
      return;
    } finally {
      setIsSharing(false);
    }

    // Fallback on desktop: open WhatsApp with formatted text & links
    window.open(
      `https://wa.me/?text=${encodeURIComponent(locationShareText)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  const handleShareWhatsAppText = () => {
    if (!locationShareText) return;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(locationShareText)}`,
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
          <MapPin size={20} color="#8E6222" />
          <Typography
            sx={{
              fontFamily: '"Cormorant Garamond", Georgia, serif',
              fontWeight: 700,
              fontSize: "1.45rem",
              color: "#3F2418",
            }}
          >
            Share Venue Locations
          </Typography>
        </Stack>
        <IconButton size="small" onClick={onClose} aria-label="Close">
          <X size={18} />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ pt: 2 }}>
        {/* Offscreen QR canvases for crisp composite image generation */}
        <Box sx={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}>
          {venues.map((v) => (
            <QRCodeCanvas
              key={v.id}
              value={v.mapsUrl}
              size={220}
              level="M"
              includeMargin
              bgColor="#FFFFFF"
              fgColor="#1A1410"
              ref={(el) => {
                qrRefs.current[v.id] = el;
              }}
            />
          ))}
        </Box>

        <Stack spacing={2.5} sx={{ mt: 1 }}>
          {/* 1. Venue Selection Checkboxes */}
          <Box
            sx={{
              p: 1.75,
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
              Select Venues to Share
            </Typography>
            <Stack spacing={0.5}>
              {venues.map((venue) => (
                <FormControlLabel
                  key={venue.id}
                  control={
                    <Checkbox
                      checked={selectedIds.includes(venue.id)}
                      onChange={() => toggleVenue(venue.id)}
                      sx={{
                        color: "#AA7A32",
                        "&.Mui-checked": { color: "#8E6222" },
                      }}
                    />
                  }
                  label={
                    <Box>
                      <Typography
                        sx={{
                          fontWeight: 700,
                          fontSize: "0.9rem",
                          color: "#3F2418",
                        }}
                      >
                        {venue.title} — {venue.venueName}
                      </Typography>
                      <Typography
                        sx={{ fontSize: "0.78rem", color: "#7B6554" }}
                      >
                        {venue.dateTime}
                      </Typography>
                    </Box>
                  }
                />
              ))}
            </Stack>
          </Box>

          {selectedVenues.length === 0 ? (
            <Typography
              sx={{
                textAlign: "center",
                color: "#806B58",
                py: 2,
                fontStyle: "italic",
              }}
            >
              Select at least one venue above to generate scanners and location
              details.
            </Typography>
          ) : (
            <>
              {/* 2. Combined QR Scanners Image */}
              <Box
                sx={{
                  p: 1.75,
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
                    mb: 1,
                  }}
                >
                  1. Combined Scanners Image
                </Typography>

                {previewDataUrl ? (
                  <Box
                    component="img"
                    src={previewDataUrl}
                    alt="Selected wedding venue QR scanners"
                    sx={{
                      width: "100%",
                      height: "auto",
                      borderRadius: "10px",
                      border: "1px solid rgba(170, 122, 50, 0.3)",
                      display: "block",
                      mb: 1.5,
                    }}
                  />
                ) : null}

                <Stack direction={{ xs: "column", sm: "row" }} spacing={1}>
                  <Button
                    variant="contained"
                    size="small"
                    startIcon={<Download size={15} />}
                    onClick={handleDownloadImage}
                    disabled={!previewDataUrl}
                    sx={{ flex: 1, borderRadius: "999px" }}
                  >
                    Download Image
                  </Button>
                  <Button
                    variant="outlined"
                    size="small"
                    disabled={!previewDataUrl || isSharing}
                    startIcon={
                      isSharing ? (
                        <CircularProgress size={14} color="inherit" />
                      ) : (
                        <Share2 size={15} />
                      )
                    }
                    onClick={() => void handleShareImageAndText()}
                    sx={{ flex: 1, borderRadius: "999px" }}
                  >
                    {isSharing ? "Preparing..." : "Share Image & Links"}
                  </Button>
                </Stack>
              </Box>

              {/* 3. Text Details + Google Maps Links */}
              <Box
                sx={{
                  p: 1.75,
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
                    mb: 1,
                  }}
                >
                  2. Location Details &amp; Google Maps Links
                </Typography>

                <Box
                  component="pre"
                  sx={{
                    m: 0,
                    p: 1.5,
                    mb: 1.5,
                    borderRadius: "8px",
                    bgcolor: "#F7EFE2",
                    border: "1px solid rgba(170, 122, 50, 0.25)",
                    fontFamily: '"Manrope", sans-serif',
                    fontSize: "0.78rem",
                    lineHeight: 1.5,
                    color: "#3F2418",
                    whiteSpace: "pre-wrap",
                    wordBreak: "break-word",
                    maxHeight: 200,
                    overflowY: "auto",
                  }}
                >
                  {locationShareText}
                </Box>

                <Stack direction={{ xs: "column", sm: "row" }} spacing={1}>
                  <Button
                    variant="outlined"
                    size="small"
                    startIcon={
                      copiedText ? <Check size={15} /> : <Copy size={15} />
                    }
                    onClick={() => void handleCopyText()}
                    sx={{ flex: 1, borderRadius: "999px" }}
                  >
                    {copiedText ? "Copied Text" : "Copy Details & Links"}
                  </Button>
                  <Button
                    variant="contained"
                    size="small"
                    startIcon={<Share2 size={15} />}
                    onClick={handleShareWhatsAppText}
                    sx={{ flex: 1, borderRadius: "999px" }}
                  >
                    Share on WhatsApp
                  </Button>
                </Stack>
              </Box>
            </>
          )}
        </Stack>
      </DialogContent>
    </Dialog>
  );
};
