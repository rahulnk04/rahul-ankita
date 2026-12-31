import React, { useEffect, useRef, useState } from "react";
import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Container,
  Grid,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import { motion } from "motion/react";
import {
  ArrowLeft,
  Calendar,
  CalendarPlus,
  Check,
  Clock,
  Compass,
  Copy,
  Crown,
  Download,
  Film,
  Globe,
  MapPin,
  MessageSquare,
  Navigation,
  Printer,
  Send,
  Share2,
  Sparkles,
  Sun,
  Wine,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { Link as RouterLink } from "react-router-dom";
import {
  ROUTES,
  ROUTE_SEO,
  SITE_ORIGIN,
  VENUES,
  WEDDING_META,
  formatCoupleImageAlt,
  resolveAssetUrl,
  type FamilySide,
} from "../../content";
import { resolvePdfUrl, resolveVideoUrl } from "../../content/media";
import { useCountdown } from "../../hooks/useCountdown";
import { useRouteSeo } from "../../hooks/useRouteSeo";
import { BotanicalDivider } from "../home/components/BotanicalDivider";
import {
  FollowInstagramDialog,
  InstagramIcon,
} from "../home/components/FollowInstagramDialog";
import { QuickLinksFab } from "../home/components/QuickLinksFab";
import { ShareWebsiteDialog } from "../home/components/ShareWebsiteDialog";
import { MusicControl } from "../music/MusicControl";
import { LuxuryVideoPlayer } from "./LuxuryVideoPlayer";
import {
  ShareLocationDialog,
  type ShareVenueOption,
} from "./ShareLocationDialog";

const LeafPair: React.FC<{ flip?: boolean }> = ({ flip = false }) => (
  <Box
    component="svg"
    viewBox="0 0 28 14"
    aria-hidden="true"
    sx={{
      width: 24,
      height: 12,
      color: "primary.main",
      opacity: 0.85,
      transform: flip ? "scaleX(-1)" : "none",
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
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}> = ({ position }) => {
  const transformMap = {
    "top-left": "none",
    "top-right": "scaleX(-1)",
    "bottom-left": "scaleY(-1)",
    "bottom-right": "scale(-1, -1)",
  };
  const posStyles = {
    "top-left": { top: 12, left: 12 },
    "top-right": { top: 12, right: 12 },
    "bottom-left": { bottom: 12, left: 12 },
    "bottom-right": { bottom: 12, right: 12 },
  };

  return (
    <Box
      component="svg"
      viewBox="0 0 96 96"
      aria-hidden="true"
      sx={{
        position: "absolute",
        ...posStyles[position],
        width: { xs: 56, sm: 76 },
        height: { xs: 56, sm: 76 },
        color: "primary.main",
        opacity: 0.48,
        transform: transformMap[position],
        pointerEvents: "none",
      }}
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Main sweeping vines */}
        <path d="M6 6 C28 6, 48 14, 68 32" />
        <path d="M6 6 C6 28, 14 48, 32 68" />
        {/* Corner blossom */}
        <circle cx="16" cy="16" r="4" fill="currentColor" opacity="0.22" />
        <path d="M16 9 C19 12, 19 14, 16 16 C13 14, 13 12, 16 9 Z" />
        <path d="M16 23 C19 20, 19 18, 16 16 C13 18, 13 20, 16 23 Z" />
        <path d="M9 16 C12 13, 14 13, 16 16 C14 19, 12 19, 9 16 Z" />
        <path d="M23 16 C20 13, 18 13, 16 16 C18 19, 20 19, 23 16 Z" />
        {/* Leaves along top vine */}
        <path d="M28 9 C33 15, 39 17, 45 14" />
        <path d="M44 15 C49 20, 54 21, 59 19" />
        {/* Leaves along left vine */}
        <path d="M9 28 C15 33, 17 39, 14 45" />
        <path d="M15 44 C20 49, 21 54, 19 59" />
        {/* Tiny buds */}
        <circle cx="72" cy="34" r="1.6" fill="currentColor" opacity="0.7" />
        <circle cx="34" cy="72" r="1.6" fill="currentColor" opacity="0.7" />
      </g>
    </Box>
  );
};

const LaurelMonogram: React.FC<{ monogram: string }> = ({ monogram }) => (
  <Box
    sx={{
      position: "relative",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      px: 3,
      py: 0.5,
    }}
  >
    <Box
      component="svg"
      viewBox="0 0 140 52"
      aria-hidden="true"
      sx={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        color: "primary.main",
        opacity: 0.65,
      }}
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      >
        <path d="M40 42 C20 34, 16 16, 30 8" />
        <path d="M100 42 C120 34, 124 16, 110 8" />
        <path d="M25 28 L18 23 M23 18 L18 12 M30 37 L24 38" />
        <path d="M115 28 L122 23 M117 18 L122 12 M110 37 L116 38" />
        <path
          d="M70 46 C67 43, 64 40, 67 38 C69 37, 70 39, 70 39 C70 39, 71 37, 73 38 C76 40, 73 43, 70 46 Z"
          fill="currentColor"
          opacity="0.45"
        />
      </g>
    </Box>
    <Typography
      sx={{
        fontFamily: '"Great Vibes", cursive',
        fontSize: "1.65rem",
        color: "primary.dark",
        lineHeight: 1,
        px: 1.5,
      }}
    >
      {monogram}
    </Typography>
  </Box>
);

const PeacockFeatherCornerSvg: React.FC<{
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}> = ({ position }) => {
  const isTop = position.startsWith("top");
  const isLeft = position.endsWith("left");
  const rotation =
    position === "top-right"
      ? "rotate(0deg)"
      : position === "top-left"
        ? "scaleX(-1)"
        : position === "bottom-left"
          ? "rotate(180deg)"
          : "scaleY(-1)";
  return (
    <Box
      component="svg"
      viewBox="0 0 90 90"
      aria-hidden="true"
      sx={{
        position: "absolute",
        top: isTop ? 10 : "auto",
        bottom: !isTop ? 10 : "auto",
        left: isLeft ? 10 : "auto",
        right: !isLeft ? 10 : "auto",
        width: { xs: 56, sm: 76 },
        height: { xs: 56, sm: 76 },
        transform: rotation,
        opacity: 0.72,
        pointerEvents: "none",
      }}
    >
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* Feather Quill Stem */}
        <path d="M78 12 Q52 34, 24 68" stroke="#AA7A32" strokeWidth="1.25" />
        {/* Delicate Emerald & Gold Barbs */}
        {[
          "M68 18 Q56 14, 48 20",
          "M62 24 Q48 20, 40 28",
          "M56 30 Q42 28, 34 37",
          "M50 37 Q36 37, 29 46",
          "M69 20 Q74 32, 66 40",
          "M63 26 Q68 39, 59 47",
          "M57 33 Q61 46, 51 54",
          "M51 40 Q54 53, 44 61",
        ].map((d, idx) => (
          <path
            key={idx}
            d={d}
            stroke={idx % 2 === 0 ? "#2E6F5E" : "#AA7A32"}
            strokeWidth="0.9"
            opacity="0.7"
          />
        ))}
        {/* Peacock Feather Eye (Mor Pankh) */}
        <ellipse
          cx="60"
          cy="26"
          rx="11"
          ry="14"
          transform="rotate(42 60 26)"
          fill="#2E6F5E"
          fillOpacity="0.22"
          stroke="#2E6F5E"
          strokeWidth="1"
        />
        <ellipse
          cx="60"
          cy="26"
          rx="7.5"
          ry="10"
          transform="rotate(42 60 26)"
          fill="#C99B55"
          fillOpacity="0.35"
          stroke="#AA7A32"
          strokeWidth="0.9"
        />
        <ellipse
          cx="60"
          cy="26"
          rx="4.2"
          ry="5.8"
          transform="rotate(42 60 26)"
          fill="#1B4D7A"
          fillOpacity="0.78"
        />
        <circle cx="61" cy="25" r="1.4" fill="#FFF8ED" opacity="0.9" />
      </g>
    </Box>
  );
};

const KrishnaBansuriSvg: React.FC = () => (
  <Box
    component="svg"
    viewBox="0 0 280 54"
    aria-hidden="true"
    sx={{
      width: { xs: 210, sm: 260 },
      height: { xs: 42, sm: 50 },
      my: 0.25,
    }}
  >
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* Flowing Silk Tassel / Ribbon from Bansuri */}
      <path
        d="M52 31 Q38 42, 24 38 Q16 36, 12 43"
        stroke="#C97B63"
        strokeWidth="1.2"
        opacity="0.75"
      />
      <path
        d="M52 32 Q42 46, 32 47"
        stroke="#AA7A32"
        strokeWidth="1.1"
        opacity="0.7"
      />
      <circle cx="12" cy="43" r="1.8" fill="#E5A93B" />
      <circle cx="32" cy="47" r="1.6" fill="#C97B63" />

      {/* Bamboo Bansuri (Flute) Body */}
      <g transform="rotate(-5 140 27)">
        <rect
          x="36"
          y="23"
          width="208"
          height="8.5"
          rx="4.2"
          fill="#E8C684"
          fillOpacity="0.45"
          stroke="#9E6E24"
          strokeWidth="1.25"
        />
        {/* Golden Decorative Rings */}
        {[46, 78, 198, 232].map((x) => (
          <line
            key={x}
            x1={x}
            y1="23"
            x2={x}
            y2="31.5"
            stroke="#8E6222"
            strokeWidth="1.5"
          />
        ))}
        {/* Flute Finger Holes */}
        {[106, 121, 136, 151, 166, 181].map((cx) => (
          <circle
            key={cx}
            cx={cx}
            cy="27.2"
            r="1.7"
            fill="#4C3024"
            opacity="0.82"
          />
        ))}
        {/* Blow Hole */}
        <circle cx="62" cy="27.2" r="2.1" fill="#4C3024" opacity="0.85" />
      </g>

      {/* Mor Pankh (Peacock Feather) Tucked into the Bansuri */}
      <g transform="translate(178, 4) rotate(12)">
        <path d="M4 28 Q24 18, 44 10" stroke="#AA7A32" strokeWidth="1.1" />
        {[
          "M14 23 Q22 13, 30 10",
          "M22 20 Q30 10, 38 7",
          "M16 24 Q28 28, 36 22",
          "M24 20 Q36 24, 44 18",
        ].map((d, i) => (
          <path
            key={i}
            d={d}
            stroke={i % 2 === 0 ? "#2E6F5E" : "#AA7A32"}
            strokeWidth="0.9"
            opacity="0.78"
          />
        ))}
        <ellipse
          cx="41"
          cy="11"
          rx="9"
          ry="6.5"
          transform="rotate(-18 41 11)"
          fill="#2E6F5E"
          fillOpacity="0.28"
          stroke="#2E6F5E"
          strokeWidth="0.9"
        />
        <ellipse
          cx="41"
          cy="11"
          rx="6"
          ry="4.2"
          transform="rotate(-18 41 11)"
          fill="#D2A65A"
          fillOpacity="0.45"
        />
        <ellipse
          cx="41"
          cy="11"
          rx="3.4"
          ry="2.5"
          transform="rotate(-18 41 11)"
          fill="#1B4D7A"
          fillOpacity="0.85"
        />
        <circle cx="42" cy="10.5" r="1" fill="#FFF8ED" />
      </g>
    </g>
  </Box>
);

const ChandelierSwagSvg: React.FC = () => (
  <Box
    component="svg"
    viewBox="0 0 360 76"
    aria-hidden="true"
    sx={{
      width: { xs: 250, sm: 330 },
      height: { xs: 54, sm: 68 },
      color: "primary.main",
      mb: 0.25,
    }}
  >
    <g
      fill="none"
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Draped Silk Swags */}
      <path d="M12 10 Q75 46 144 16" opacity="0.65" />
      <path d="M12 14 Q75 50 144 20" opacity="0.32" />
      <path d="M348 10 Q285 46 216 16" opacity="0.65" />
      <path d="M348 14 Q285 50 216 20" opacity="0.32" />

      {/* Hanging Floral & Pearl Toran Strands */}
      {[42, 68, 96, 264, 292, 318].map((x, idx) => {
        const drop = idx % 2 === 0 ? 22 : 16;
        const startY =
          idx === 0 || idx === 5 ? 24 : idx === 1 || idx === 4 ? 30 : 28;
        return (
          <g key={x} opacity="0.72">
            <line x1={x} y1={startY} x2={x} y2={startY + drop} />
            <circle cx={x} cy={startY + drop + 3} r="2.2" fill="#E8B89A" />
          </g>
        );
      })}

      {/* Left & Right Floral Rosettes with Sage Leaves */}
      {[
        { cx: 18, cy: 11, flip: 1 },
        { cx: 342, cy: 11, flip: -1 },
      ].map((pos) => (
        <g
          key={pos.cx}
          transform={`translate(${pos.cx}, ${pos.cy}) scale(${pos.flip}, 1)`}
        >
          <path
            d="M4 2 C11 -2, 16 1, 18 5 C12 7, 7 6, 4 2 Z"
            fill="#82906D"
            fillOpacity="0.45"
            stroke="#6F7D5B"
            strokeWidth="0.9"
          />
          <path
            d="M2 6 C4 14, 9 17, 14 16 C12 10, 7 7, 2 6 Z"
            fill="#82906D"
            fillOpacity="0.45"
            stroke="#6F7D5B"
            strokeWidth="0.9"
          />
          <circle cx="0" cy="0" r="5" fill="#F2C8AC" stroke="currentColor" />
          <circle cx="0" cy="0" r="1.8" fill="currentColor" />
        </g>
      ))}

      {/* Ornate Central Chandelier */}
      <path d="M180 4 L180 18" />
      <circle cx="180" cy="4" r="2" fill="currentColor" />
      <path d="M148 31 C160 20, 200 20, 212 31" />
      <path d="M134 39 C154 27, 206 27, 226 39" />
      <path d="M148 31 L148 22 M164 25 L164 17 M180 23 L180 14 M196 25 L196 17 M212 31 L212 22" />
      {[148, 164, 180, 196, 212].map((cx, idx) => (
        <ellipse
          key={cx}
          cx={cx}
          cy={idx === 2 ? 11 : idx === 1 || idx === 3 ? 14 : 19}
          rx="1.6"
          ry="2.6"
          fill="#E5A93B"
          stroke="currentColor"
          strokeWidth="0.7"
        />
      ))}
      <path
        d="M158 41 L158 51 M180 41 L180 57 M202 41 L202 51"
        opacity="0.75"
      />
      <circle cx="158" cy="54" r="1.5" fill="currentColor" opacity="0.75" />
      <circle cx="180" cy="60" r="2" fill="currentColor" opacity="0.85" />
      <circle cx="202" cy="54" r="1.5" fill="currentColor" opacity="0.75" />
    </g>
  </Box>
);

const FeaturedCornerSvg: React.FC<{
  corner: "tl" | "tr" | "bl" | "br";
}> = ({ corner }) => {
  const sx = corner === "tr" || corner === "br" ? -1 : 1;
  const sy = corner === "bl" || corner === "br" ? -1 : 1;
  return (
    <Box
      component="svg"
      viewBox="0 0 64 64"
      aria-hidden="true"
      sx={{
        position: "absolute",
        width: { xs: 42, sm: 54 },
        height: { xs: 42, sm: 54 },
        top: corner.startsWith("t") ? 8 : "auto",
        bottom: corner.startsWith("b") ? 8 : "auto",
        left: corner.endsWith("l") ? 8 : "auto",
        right: corner.endsWith("r") ? 8 : "auto",
        transform: `scale(${sx}, ${sy})`,
        color: "primary.main",
        opacity: 0.72,
        pointerEvents: "none",
      }}
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 44 C5 22, 22 5, 44 4" opacity="0.6" />
        <path
          d="M14 14 C22 10, 29 12, 32 18 C25 20, 18 19, 14 14 Z"
          fill="#82906D"
          fillOpacity="0.35"
          stroke="#6F7D5B"
        />
        <path
          d="M13 15 C9 23, 11 30, 17 33 C19 26, 18 19, 13 15 Z"
          fill="#82906D"
          fillOpacity="0.35"
          stroke="#6F7D5B"
        />
        <circle cx="12" cy="12" r="4.5" fill="#F2C8AC" />
        <circle cx="12" cy="12" r="1.5" fill="currentColor" />
        <circle cx="38" cy="9" r="1.4" fill="currentColor" opacity="0.65" />
        <circle cx="9" cy="38" r="1.4" fill="currentColor" opacity="0.65" />
      </g>
    </Box>
  );
};

const FeaturedMandalaWatermarkSvg: React.FC = () => (
  <Box
    component="svg"
    viewBox="0 0 240 240"
    aria-hidden="true"
    sx={{
      position: "absolute",
      top: "52%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      width: { xs: 210, sm: 270 },
      height: { xs: 210, sm: 270 },
      color: "primary.main",
      opacity: 0.075,
      pointerEvents: "none",
    }}
  >
    <g fill="none" stroke="currentColor" strokeWidth="1">
      <circle cx="120" cy="120" r="108" strokeDasharray="3 5" />
      <circle cx="120" cy="120" r="96" />
      <circle cx="120" cy="120" r="68" />
      <circle cx="120" cy="120" r="34" />
      {Array.from({ length: 16 }).map((_, i) => {
        const angle = (i * 360) / 16;
        return (
          <g key={i} transform={`rotate(${angle} 120 120)`}>
            <path d="M120 24 C128 42, 128 58, 120 72 C112 58, 112 42, 120 24 Z" />
            <path d="M120 76 C125 88, 125 98, 120 108 C115 98, 115 88, 120 76 Z" />
            <circle cx="120" cy="15" r="2.2" fill="currentColor" />
          </g>
        );
      })}
    </g>
  </Box>
);

const FeaturedSideGarlandSvg: React.FC<{ side: "left" | "right" }> = ({
  side,
}) => (
  <Box
    component="svg"
    viewBox="0 0 44 190"
    aria-hidden="true"
    sx={{
      position: "absolute",
      top: "50%",
      left: side === "left" ? { xs: 4, sm: 12 } : "auto",
      right: side === "right" ? { xs: 4, sm: 12 } : "auto",
      transform: `translateY(-50%) scaleX(${side === "right" ? -1 : 1})`,
      width: { xs: 26, sm: 38 },
      height: { xs: 130, sm: 175 },
      color: "primary.main",
      opacity: { xs: 0.42, sm: 0.65 },
      pointerEvents: "none",
    }}
  >
    <g
      fill="none"
      stroke="currentColor"
      strokeWidth="1.05"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Vertical Vine Stem */}
      <path
        d="M14 8 C20 45, 10 85, 18 125 C22 148, 14 168, 14 182"
        opacity="0.65"
      />
      {/* Hanging Temple Bell & Blossoms */}
      {[28, 66, 106, 146].map((y, idx) => (
        <g key={y}>
          <path
            d={`M15 ${y} C24 ${y - 6}, 30 ${y - 3}, 33 ${y + 3} C26 ${y + 5}, 20 ${y + 4}, 15 ${y} Z`}
            fill="#82906D"
            fillOpacity="0.35"
            stroke="#6F7D5B"
          />
          <circle
            cx={idx % 2 === 0 ? 11 : 21}
            cy={y + 14}
            r="4"
            fill="#F2C8AC"
          />
          <circle
            cx={idx % 2 === 0 ? 11 : 21}
            cy={y + 14}
            r="1.3"
            fill="currentColor"
          />
        </g>
      ))}
      {/* Bottom Auspicious Kalash / Bell Finial */}
      <path
        d="M10 176 L18 176 L20 183 L8 183 Z"
        fill="#C99B55"
        fillOpacity="0.45"
      />
      <circle cx="14" cy="186" r="1.8" fill="currentColor" />
    </g>
  </Box>
);

const FeaturedArchCanopySvg: React.FC = () => (
  <Box
    component="svg"
    viewBox="0 0 420 56"
    preserveAspectRatio="none"
    aria-hidden="true"
    sx={{
      position: "absolute",
      top: 6,
      left: "50%",
      transform: "translateX(-50%)",
      width: "92%",
      height: { xs: 38, sm: 50 },
      color: "primary.main",
      opacity: 0.42,
      pointerEvents: "none",
    }}
  >
    <g fill="none" stroke="currentColor" strokeWidth="1">
      <path d="M8 46 Q42 8, 84 28 Q126 4, 168 24 Q210 2, 252 24 Q294 4, 336 28 Q378 8, 412 46" />
      <path
        d="M16 50 Q48 16, 86 33 Q126 11, 168 29 Q210 9, 252 29 Q294 11, 334 33 Q372 16, 404 50"
        strokeDasharray="2.5 4"
        opacity="0.7"
      />
      {[84, 168, 210, 252, 336].map((cx, i) => (
        <circle
          key={cx}
          cx={cx}
          cy={i === 2 ? 12 : i === 1 || i === 3 ? 25 : 29}
          r="2"
          fill="#E8B89A"
        />
      ))}
    </g>
  </Box>
);

const FeaturedKalashFooterSvg: React.FC = () => (
  <Box
    component="svg"
    viewBox="0 0 320 42"
    aria-hidden="true"
    sx={{
      width: { xs: 220, sm: 290 },
      height: 36,
      color: "primary.main",
      mt: 0.5,
      opacity: 0.85,
    }}
  >
    <g
      fill="none"
      stroke="currentColor"
      strokeWidth="1.05"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Flanking Paisley & Dotted Flourishes */}
      <path
        d="M12 24 C42 24, 62 14, 88 24 C106 31, 122 26, 134 24"
        opacity="0.55"
      />
      <path
        d="M308 24 C278 24, 258 14, 232 24 C214 31, 198 26, 186 24"
        opacity="0.55"
      />
      <circle cx="52" cy="19" r="2" fill="#E8B89A" />
      <circle cx="268" cy="19" r="2" fill="#E8B89A" />
      <circle cx="106" cy="24" r="1.5" fill="currentColor" opacity="0.6" />
      <circle cx="214" cy="24" r="1.5" fill="currentColor" opacity="0.6" />

      {/* Center Auspicious Kalash with Mango Leaves & Coconut */}
      <path
        d="M150 18 C144 12, 141 9, 145 7 C149 8, 152 12, 154 17"
        fill="#82906D"
        fillOpacity="0.4"
        stroke="#6F7D5B"
      />
      <path
        d="M170 18 C176 12, 179 9, 175 7 C171 8, 168 12, 166 17"
        fill="#82906D"
        fillOpacity="0.4"
        stroke="#6F7D5B"
      />
      <path
        d="M160 15 C158 9, 160 5, 160 4 C160 5, 162 9, 160 15"
        fill="#82906D"
        fillOpacity="0.4"
        stroke="#6F7D5B"
      />
      {/* Coconut */}
      <circle cx="160" cy="14" r="4.5" fill="#C99B55" fillOpacity="0.35" />
      {/* Kalash Pot */}
      <path
        d="M152 19 L168 19 L165 22 C171 25, 171 34, 164 36 L156 36 C149 34, 149 25, 155 22 Z"
        fill="#E8C3A7"
        fillOpacity="0.45"
      />
      <path
        d="M154 36 L166 36 L168 39 L152 39 Z"
        fill="#C99B55"
        fillOpacity="0.4"
      />
      {/* Sacred Tilak Dot */}
      <circle cx="160" cy="28" r="1.6" fill="currentColor" />
    </g>
  </Box>
);

const DiyaDividerSvg: React.FC = () => (
  <Box
    component="svg"
    viewBox="0 0 260 22"
    aria-hidden="true"
    sx={{ width: { xs: 200, sm: 240 }, height: 20, color: "primary.main" }}
  >
    <g
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="8" y1="13" x2="94" y2="13" opacity="0.5" />
      <line x1="166" y1="13" x2="252" y2="13" opacity="0.5" />
      {/* Left Diya */}
      <path
        d="M102 13 C106 18, 116 18, 120 13 Z"
        fill="#C99B55"
        fillOpacity="0.35"
      />
      <path
        d="M111 4 C113 7, 113 10, 111 12 C109 10, 109 7, 111 4 Z"
        fill="#E5A93B"
      />
      {/* Center Lotus */}
      <path
        d="M130 7 C133 11, 133 15, 130 17 C127 15, 127 11, 130 7 Z"
        fill="#E8B89A"
        fillOpacity="0.65"
      />
      <path
        d="M130 16 C125 14, 123 11, 125 9 C127 10, 129 13, 130 16 Z"
        opacity="0.7"
      />
      <path
        d="M130 16 C135 14, 137 11, 135 9 C133 10, 131 13, 130 16 Z"
        opacity="0.7"
      />
      {/* Right Diya */}
      <path
        d="M140 13 C144 18, 154 18, 158 13 Z"
        fill="#C99B55"
        fillOpacity="0.35"
      />
      <path
        d="M149 4 C151 7, 151 10, 149 12 C147 10, 147 7, 149 4 Z"
        fill="#E5A93B"
      />
    </g>
  </Box>
);

const GaneshaCrest: React.FC = () => (
  <Box
    component="svg"
    viewBox="0 0 80 56"
    aria-hidden="true"
    sx={{ width: 72, height: 50, color: "primary.main" }}
  >
    <g
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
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
    sx={{ width: 100, height: 42, color: "primary.main" }}
  >
    <g
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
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

const StationerySheet: React.FC<{
  children: React.ReactNode;
  delay?: number;
}> = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    <Box
      sx={{
        position: "relative",
        borderRadius: "18px",
        background:
          "radial-gradient(circle at 15% 12%, rgba(232, 217, 188, 0.18) 0%, transparent 42%), radial-gradient(circle at 88% 88%, rgba(190, 204, 189, 0.12) 0%, transparent 44%), linear-gradient(180deg, #FFFDF9 0%, #FAF5EB 100%)",
        border: "1px solid rgba(170, 122, 50, 0.45)",
        boxShadow:
          "0 24px 60px rgba(41, 37, 31, 0.1), inset 0 0 0 8px rgba(252, 248, 239, 0.75), inset 0 0 0 9px rgba(170, 122, 50, 0.22)",
        px: { xs: 2.5, sm: 5, md: 7 },
        py: { xs: 4.5, sm: 5.5, md: 6.5 },
        overflow: "hidden",
      }}
    >
      <CornerGarland position="top-left" />
      <CornerGarland position="top-right" />
      <CornerGarland position="bottom-left" />
      <CornerGarland position="bottom-right" />
      <PeacockFeatherCornerSvg position="top-left" />
      <PeacockFeatherCornerSvg position="top-right" />
      <PeacockFeatherCornerSvg position="bottom-left" />
      <PeacockFeatherCornerSvg position="bottom-right" />
      {/* Subtle Background Bansuri & Mor Pankh Accents in Free Margin Space */}
      {[
        {
          top: "14%",
          left: { xs: -14, sm: 6 },
          rotate: "-32deg",
          opacity: 0.34,
          scale: 0.88,
        },
        {
          top: "38%",
          right: { xs: -14, sm: 6 },
          rotate: "28deg",
          opacity: 0.32,
          scale: 0.92,
        },
        {
          top: "58%",
          left: { xs: -14, sm: 6 },
          rotate: "-145deg",
          opacity: 0.3,
          scale: 0.86,
        },
        {
          top: "76%",
          right: { xs: -14, sm: 6 },
          rotate: "142deg",
          opacity: 0.34,
          scale: 0.9,
        },
      ].map((f, idx) => (
        <Box
          key={idx}
          aria-hidden="true"
          sx={{
            position: "absolute",
            top: f.top,
            left: f.left,
            right: f.right,
            transform: `rotate(${f.rotate}) scale(${f.scale})`,
            opacity: f.opacity,
            pointerEvents: "none",
            zIndex: 0,
            width: { xs: 52, sm: 72 },
            height: { xs: 52, sm: 72 },
          }}
        >
          <Box
            component="svg"
            viewBox="0 0 90 90"
            sx={{ width: "100%", height: "100%" }}
          >
            <g fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path
                d="M78 12 Q52 34, 24 68"
                stroke="#AA7A32"
                strokeWidth="1.25"
              />
              {[
                "M68 18 Q56 14, 48 20",
                "M62 24 Q48 20, 40 28",
                "M56 30 Q42 28, 34 37",
                "M50 37 Q36 37, 29 46",
                "M69 20 Q74 32, 66 40",
                "M63 26 Q68 39, 59 47",
                "M57 33 Q61 46, 51 54",
                "M51 40 Q54 53, 44 61",
              ].map((d, bi) => (
                <path
                  key={bi}
                  d={d}
                  stroke={bi % 2 === 0 ? "#2E6F5E" : "#AA7A32"}
                  strokeWidth="0.9"
                  opacity="0.7"
                />
              ))}
              <ellipse
                cx="60"
                cy="26"
                rx="11"
                ry="14"
                transform="rotate(42 60 26)"
                fill="#2E6F5E"
                fillOpacity="0.22"
                stroke="#2E6F5E"
                strokeWidth="1"
              />
              <ellipse
                cx="60"
                cy="26"
                rx="7.5"
                ry="10"
                transform="rotate(42 60 26)"
                fill="#C99B55"
                fillOpacity="0.35"
                stroke="#AA7A32"
                strokeWidth="0.9"
              />
              <ellipse
                cx="60"
                cy="26"
                rx="4.2"
                ry="5.8"
                transform="rotate(42 60 26)"
                fill="#1B4D7A"
                fillOpacity="0.78"
              />
              <circle cx="61" cy="25" r="1.4" fill="#FFF8ED" opacity="0.9" />
            </g>
          </Box>
        </Box>
      ))}
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          top: "26%",
          left: { xs: -38, sm: -22 },
          transform: "rotate(-68deg)",
          opacity: 0.22,
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        <KrishnaBansuriSvg />
      </Box>
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          bottom: "24%",
          right: { xs: -38, sm: -22 },
          transform: "rotate(112deg)",
          opacity: 0.22,
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        <KrishnaBansuriSvg />
      </Box>
      <Box sx={{ position: "relative", zIndex: 1 }}>{children}</Box>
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
    action: "TEMPLATE",
    text: params.title,
    dates: `${params.startUTC}/${params.endUTC}`,
    location: params.location,
    details: params.details,
  });
  return `https://calendar.google.com/calendar/render?${query.toString()}`;
}

function resolveVenueMapsUrl(
  venue?: {
    googleMapsUrl?: string;
    coordinates?: { lat: number; lng: number };
  },
  fallbackUrl = "",
): string {
  if (venue?.googleMapsUrl) return venue.googleMapsUrl;
  if (venue?.coordinates) {
    return `https://www.google.com/maps?q=${venue.coordinates.lat},${venue.coordinates.lng}`;
  }
  return fallbackUrl;
}

interface SideInviteConfig {
  pageTitle: string;
  route: string;
  monogram: string;
  hostsLine: string;
  inviteLine: string;
  firstPersonName: string;
  secondPersonName: string;
  parentagePrefix: string;
  parentageNames: string;
  portraitUrl: string;
  pdfPath: string;
  pdfFileName: string;
  videoPath?: string;
  videoFileName?: string;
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
    pageTitle:
      "Groom's Wedding Invitation | Rahul Ranjan Nayak & Ankita Behera",
    route: ROUTES.inviteGroom,
    monogram: "R & A",
    hostsLine: "Sri Rabi Narayan Nayak & Srimati Rashmi Rekha Nayak",
    inviteLine: "cordially invite you to celebrate the wedding of our Son",
    firstPersonName: "Rahul (Lucky)",
    secondPersonName: "Ankita (Pooja)",
    parentagePrefix: "Daughter of",
    parentageNames: "Sri Gautam Behera & Srimati Anupama Behera",
    portraitUrl:
      "/images/rahul-ranjan-nayak-lucky-ankita-behera-pooja-engagement.webp",
    pdfPath: "/pdf/Rahul-Ranjan-Nayak-Ankita-Behera-Wedding-Invitation.pdf",
    pdfFileName: "Rahul-Ranjan-Nayak-Ankita-Behera-Wedding-Invitation.pdf",
    videoPath:
      "/vid/groom/Rahul-Ranjan-Nayak-Ankita-Behera-Wedding-Invite-Groom.mp4",
    videoFileName: "Rahul-Ranjan-Nayak-Ankita-Behera-Wedding-Invite-Groom.mp4",
    familyLines: [
      "Biraja Prasad Nath & Sulagna Dash",
      "Rohan Ranjan Nayak & Rohit Nath",
      "Babaji Nayak & Manjulata Nayak",
      "Cousins: Manoj, Manas, Monorama, Biswa & Dharma",
      "Paw Family: Jackleen, Cuty, Beauty & Sweety 🐾",
    ],
    whatsappIntro:
      "Sri Rabi Narayan Nayak & Srimati Rashmi Rekha Nayak cordially invite you to celebrate the wedding of Rahul Ranjan Nayak (Lucky) & Ankita Behera (Pooja) on 29 January 2027.",
    haldi: {
      imageUrl: "/images/events/groom-haldi.webp",
      venueName: "Parbati Palace",
      venueAddress: "Plot No. 606, Bomikhal, Bhubaneswar, Odisha – 751010",
      attire: "Attire: Festive Yellow & Marigold",
      mapsUrl: resolveVenueMapsUrl(VENUES["groom-haldi-venue"]),
      calendarTitle: "Rahul & Ankita — Groom's Haldi & Mehendi",
      calendarDetails:
        "Turmeric blessings, folk music, and family celebrations.",
    },
  },
  bride: {
    pageTitle:
      "Bride's Wedding Invitation | Ankita Behera & Rahul Ranjan Nayak",
    route: ROUTES.inviteBride,
    monogram: "A & R",
    hostsLine: "Sri Gautam Behera & Srimati Anupama Behera",
    inviteLine: "cordially invite you to celebrate the wedding of our Daughter",
    firstPersonName: "Ankita (Pooja)",
    secondPersonName: "Rahul (Lucky)",
    parentagePrefix: "Son of",
    parentageNames: "Sri Rabi Narayan Nayak & Srimati Rashmi Rekha Nayak",
    portraitUrl:
      "/images/rahul-ranjan-nayak-lucky-ankita-behera-pooja-engagement.webp",
    pdfPath:
      "/pdf/Rahul-Ranjan-Nayak_Ankita-Behera_Bride_Side_Alternate_Photo.pdf",
    pdfFileName:
      "Rahul-Ranjan-Nayak_Ankita-Behera_Bride_Side_Alternate_Photo.pdf",
    familyLines: [
      "Sri Govardhan Behera & Srimati Parbati",
      "Sri Ankit Behera",
      "Sri Susant Kumar & Srimati Rashmita",
      "Sri Narottam Behera & Srimati Eliza Patnaik",
      "Sri Amar Kumar, Sri Biswanath & Srimati Sorojini",
      "Cousins: Anshuman, Ayushman, Krishna, Itishree, Charchika & Bijay",
    ],
    whatsappIntro:
      "Sri Gautam Behera & Srimati Anupama Behera cordially invite you to celebrate the wedding of Ankita Behera (Pooja) & Rahul Ranjan Nayak (Lucky) on 29 January 2027.",
    haldi: {
      imageUrl: "/images/events/bride-haldi-mehendi.webp",
      venueName: "Binjharpur, Mohanty Sahi",
      venueAddress: "Near Binjharpur Police Station, Jajpur, Odisha – 755004",
      attire: "Attire: Henna Green & Festive Pastels",
      mapsUrl: resolveVenueMapsUrl(VENUES["bride-haldi-venue"]),
      calendarTitle: "Rahul & Ankita — Bride's Haldi & Mehendi",
      calendarDetails:
        "Henna, folk songs, and traditional blessings at Binjharpur.",
    },
  },
};

export const SideInvitationPage: React.FC<{ side: FamilySide }> = ({
  side,
}) => {
  const [copied, setCopied] = useState(false);
  const [locationDialogOpen, setLocationDialogOpen] = useState(false);
  const [websiteShareOpen, setWebsiteShareOpen] = useState(false);
  const [instagramDialogOpen, setInstagramDialogOpen] = useState(false);
  const [pdfBusyAction, setPdfBusyAction] = useState<
    "download" | "whatsapp" | "instagram" | "facebook" | "sms" | "native" | null
  >(null);
  const [videoBusyAction, setVideoBusyAction] = useState<string | null>(null);
  const cachedPdfFileRef = useRef<File | null>(null);
  const cachedVideoFileRef = useRef<File | null>(null);
  const countdown = useCountdown(WEDDING_META.weddingDateISO);
  const config = SIDE_INVITE_CONFIG[side];

  useRouteSeo(side === "groom" ? ROUTE_SEO.inviteGroom : ROUTE_SEO.inviteBride);

  useEffect(() => {
    document.documentElement.style.setProperty("--page-background", "#141D17");
    return () => {
      document.documentElement.style.setProperty(
        "--page-background",
        "#F8F5EF",
      );
    };
  }, []);

  const resolvedVideoUrl = config.videoPath
    ? resolveVideoUrl(config.videoPath)
    : "";

  useEffect(() => {
    if (!resolvedVideoUrl) return;

    const scriptId = "invite-video-jsonld";
    let scriptEl = document.getElementById(
      scriptId,
    ) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement("script");
      scriptEl.id = scriptId;
      scriptEl.type = "application/ld+json";
      document.head.appendChild(scriptEl);
    }

    const posterUrl = resolveAssetUrl(config.portraitUrl);
    const pageUrl = `${SITE_ORIGIN}${config.route}`;

    scriptEl.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "VideoObject",
      "@id": `${pageUrl}#video`,
      name: `${config.pageTitle} — Video Invitation`,
      description: `Official ${side === "groom" ? "Groom Side" : "Bride Side"} wedding invitation video of Rahul Ranjan Nayak (Lucky) and Ankita Behera (Pooja) — 29 January 2027 in Odisha, India.`,
      thumbnailUrl: [
        posterUrl,
        "https://raw.githubusercontent.com/rahulnk04/rahul-ankita-assets/main/images/rahul-ranjan-nayak-ankita-behera-wedding-og-preview.jpg",
      ],
      uploadDate: "2026-12-28T00:00:00+05:30",
      duration: "PT1M26S",
      contentUrl: resolvedVideoUrl,
      embedUrl: pageUrl,
    });

    const ogVideoUpdates: Array<[string, string]> = [
      ["og:video", resolvedVideoUrl],
      ["og:video:secure_url", resolvedVideoUrl],
      ["og:video:type", "video/mp4"],
    ];
    const previousValues = new Map<string, string | null>();
    ogVideoUpdates.forEach(([prop, val]) => {
      const meta = document.querySelector(`meta[property="${prop}"]`);
      if (meta) {
        previousValues.set(prop, meta.getAttribute("content"));
        meta.setAttribute("content", val);
      }
    });

    return () => {
      const existing = document.getElementById(scriptId);
      if (existing) existing.remove();
      previousValues.forEach((prev, prop) => {
        const meta = document.querySelector(`meta[property="${prop}"]`);
        if (meta && prev !== null) {
          meta.setAttribute("content", prev);
        }
      });
    };
  }, [
    resolvedVideoUrl,
    config.pageTitle,
    side,
    config.portraitUrl,
    config.route,
  ]);

  const publicSiteUrl = `${SITE_ORIGIN}/`;

  const websiteUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}${config.route}`
      : `${SITE_ORIGIN}${config.route}`;

  const pdfUrl = resolvePdfUrl(config.pdfPath);
  const shareFullText = `ॐ नमो भगवते वासुदेवाय\nଓଁ ନମୋ ଭଗବତେ ବାସୁଦେବାୟ\nOm Namo Bhagavate Vasudevaya\n\n${config.whatsappIntro}\n\nView Invitation: ${websiteUrl}\nWedding Story Website: ${publicSiteUrl}`;
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareFullText)}`;
  const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(websiteUrl)}&quote=${encodeURIComponent(shareFullText)}`;
  const smsUrl = `sms:?&body=${encodeURIComponent(shareFullText)}`;

  const getShareablePdfFile = async (): Promise<File | null> => {
    if (cachedPdfFileRef.current) return cachedPdfFileRef.current;
    const response = await fetch(pdfUrl);
    if (!response.ok) return null;
    const blob = await response.blob();
    const file = new File([blob], config.pdfFileName, {
      type: "application/pdf",
    });
    cachedPdfFileRef.current = file;
    return file;
  };

  const handleDownloadPdf = async () => {
    if (typeof window === "undefined") return;
    setPdfBusyAction("download");
    try {
      const response = await fetch(pdfUrl);
      if (response.ok) {
        const blob = await response.blob();
        const objectUrl = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = objectUrl;
        link.download = config.pdfFileName;
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
        return;
      }
    } catch {
      // Fallback to opening PDF directly
    } finally {
      setPdfBusyAction(null);
    }
    window.open(pdfUrl, "_blank", "noopener,noreferrer");
  };

  const handleCopyLink = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(websiteUrl);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      }
    } catch {
      // Ignore clipboard errors
    }
  };

  const videoUrl = config.videoPath ? resolveVideoUrl(config.videoPath) : null;
  const videoShareText = `ॐ नमो भगवते वासुदेवाय\nଓଁ ନମୋ ଭଗବତେ ବାସୁଦେବାୟ\nOm Namo Bhagavate Vasudevaya\n\n${config.whatsappIntro}\n\nWedding Story Website: ${publicSiteUrl}`;

  const getPlayableVideoFile = async (): Promise<File | null> => {
    if (!videoUrl || !config.videoFileName) return null;
    if (cachedVideoFileRef.current) return cachedVideoFileRef.current;
    const response = await fetch(videoUrl);
    if (!response.ok) return null;
    const blob = await response.blob();
    const file = new File([blob], config.videoFileName, {
      type: blob.type || "video/mp4",
    });
    cachedVideoFileRef.current = file;
    return file;
  };

  const handleDownloadVideo = async () => {
    if (!videoUrl || !config.videoFileName) return;
    setVideoBusyAction("download");
    try {
      const file = await getPlayableVideoFile();
      if (file) {
        const blobUrl = URL.createObjectURL(file);
        const link = document.createElement("a");
        link.href = blobUrl;
        link.download = config.videoFileName;
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(blobUrl), 3000);
        return;
      }
    } catch {
      // Fallback to direct link below
    } finally {
      setVideoBusyAction(null);
    }
    window.open(videoUrl, "_blank", "noopener,noreferrer");
  };

  const handleSharePlayableVideo = async (
    platform: "whatsapp" | "instagram" | "facebook" | "message" | "native",
  ) => {
    if (!videoUrl) return;
    setVideoBusyAction(platform);
    try {
      if (
        typeof navigator !== "undefined" &&
        typeof navigator.share === "function" &&
        typeof navigator.canShare === "function"
      ) {
        const file = await getPlayableVideoFile();
        if (file && navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: config.pageTitle,
            text: videoShareText,
          });
          return;
        }
      }
    } catch {
      // User cancelled or file-share unsupported; fall back to platform share link
    } finally {
      setVideoBusyAction(null);
    }

    if (platform === "whatsapp") {
      window.open(
        `https://wa.me/?text=${encodeURIComponent(videoShareText)}`,
        "_blank",
        "noopener,noreferrer",
      );
    } else if (platform === "facebook") {
      window.open(
        `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(publicSiteUrl)}&quote=${encodeURIComponent(videoShareText)}`,
        "_blank",
        "noopener,noreferrer",
      );
    } else if (platform === "message") {
      window.location.href = `sms:?&body=${encodeURIComponent(videoShareText)}`;
    } else {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        void navigator.clipboard.writeText(videoShareText);
      }
      window.open(
        "https://www.instagram.com/direct/inbox/",
        "_blank",
        "noopener,noreferrer",
      );
    }
  };

  const handleSharePdf = async (
    channel: "whatsapp" | "instagram" | "facebook" | "sms" | "native",
  ) => {
    if (
      typeof navigator !== "undefined" &&
      typeof navigator.share === "function"
    ) {
      setPdfBusyAction(channel);
      try {
        const file = await getShareablePdfFile();
        if (
          file &&
          typeof navigator.canShare === "function" &&
          navigator.canShare({ files: [file] })
        ) {
          await navigator.share({
            title: config.pageTitle,
            text: shareFullText,
            files: [file],
          });
          return;
        }
        await navigator.share({
          title: config.pageTitle,
          text: shareFullText,
          url: pdfUrl,
        });
        return;
      } catch {
        // User cancelled or share sheet unavailable
        return;
      } finally {
        setPdfBusyAction(null);
      }
    }

    if (typeof window === "undefined") return;
    if (channel === "whatsapp" || channel === "native")
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    else if (channel === "facebook")
      window.open(facebookUrl, "_blank", "noopener,noreferrer");
    else if (channel === "sms") window.location.href = smsUrl;
    else {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText)
        void navigator.clipboard.writeText(shareFullText);

      window.open(
        "https://www.instagram.com/direct/inbox/",
        "_blank",
        "noopener,noreferrer",
      );
    }
  };

  const shareVenueOptions: ShareVenueOption[] = [
    {
      id: "haldi",
      title:
        side === "bride"
          ? "Bride's Haldi & Mehendi"
          : "Groom's Haldi & Mehendi",
      dateTime: "Thursday • 28 January 2027 • 10:00 AM – 10:00 PM",
      venueName: config.haldi.venueName,
      address: config.haldi.venueAddress,
      mapsUrl: config.haldi.mapsUrl,
    },
    {
      id: "wedding",
      title: "The Wedding",
      dateTime: "Friday • 29 January 2027 • 7:00 PM onwards",
      venueName: VENUES["prakash-mandap"].name,
      address: "Baruneswar Road, Murbil, Jajpur, Odisha – 755027",
      mapsUrl: resolveVenueMapsUrl(VENUES["prakash-mandap"]),
    },
    {
      id: "reception",
      title: "Wedding Reception",
      dateTime: "Sunday • 31 January 2027 • 7:00 PM onwards",
      venueName: VENUES["sindoor-convention"].name,
      address:
        "Plot No. 1122/225, Cuttack–Puri Bypass Road, Near SR Valley, Bhubaneswar, Odisha – 751002",
      mapsUrl: resolveVenueMapsUrl(VENUES["sindoor-convention"]),
    },
  ];

  const qrItems = [
    {
      label: "Wedding website",
      icon: <Globe size={13} />,
      url: publicSiteUrl,
    },
    {
      label: "Haldi & Mehendi",
      icon: <Sun size={13} />,
      url: config.haldi.mapsUrl || websiteUrl,
    },
    {
      label: "Wedding venue",
      icon: <Crown size={13} />,
      url: resolveVenueMapsUrl(VENUES["prakash-mandap"], websiteUrl),
    },
    {
      label: "Reception venue",
      icon: <Wine size={13} />,
      url: resolveVenueMapsUrl(VENUES["sindoor-convention"], websiteUrl),
    },
  ];

  const haldiCalUrl = buildGoogleCalendarUrl({
    title: config.haldi.calendarTitle,
    startUTC: "20270128T043000Z",
    endUTC: "20270128T163000Z",
    location: `${config.haldi.venueName}, ${config.haldi.venueAddress}`,
    details: config.haldi.calendarDetails,
  });

  const weddingCalUrl = buildGoogleCalendarUrl({
    title: "Rahul & Ankita — Wedding Ceremony",
    startUTC: "20270129T133000Z",
    endUTC: "20270129T183000Z",
    location:
      "Prakash Mandap and Conference Hall, Baruneswar Road, Murbil, Jajpur, Odisha – 755027",
    details: "Sacred wedding ceremony of Rahul Ranjan Nayak & Ankita Behera.",
  });

  const receptionCalUrl = buildGoogleCalendarUrl({
    title: "Rahul & Ankita — Wedding Reception",
    startUTC: "20270131T133000Z",
    endUTC: "20270131T173000Z",
    location:
      "Sindoor Convention & Residency, Plot No. 1122/225, Cuttack–Puri Bypass Road, Bhubaneswar, Odisha – 751002",
    details: "Grand evening wedding reception.",
  });

  const weddingEvent = {
    title: "WEDDING",
    icon: <Crown size={15} color="#8E6222" />,
    heroDate: "29 JANUARY 2027",
    dateLine: "Friday · 29 January 2027",
    timeLine: "7:00 PM onwards",
    featuredDateTime: "Friday · 7:00 PM onwards",
    venueName: "Prakash Mandap and Conference Hall",
    venueAddress: "Baruneswar Road, Murbil, Jajpur, Odisha – 755027",
    attire: "Attire: Traditional Ethnic & Silk",
    imageUrl: "/images/events/wedding-ceremony.webp",
    imageAlt: "Wedding Ceremony",
    mapsUrl: resolveVenueMapsUrl(VENUES["prakash-mandap"]),
    calUrl: weddingCalUrl,
  };

  const receptionEvent = {
    title: "RECEPTION",
    icon: <Wine size={15} color="#8E6222" />,
    heroDate: "31 JANUARY 2027",
    dateLine: "Sunday · 31 January 2027",
    timeLine: "7:00 PM onwards",
    featuredDateTime: "Sunday · 7:00 PM onwards",
    venueName: "Sindoor Convention & Residency",
    venueAddress:
      "Plot No. 1122/225, Cuttack–Puri Bypass Road, Near SR Valley, Bhubaneswar, Odisha – 751002",
    attire: "Attire: Evening Ethnic & Festive Gala",
    imageUrl: "/images/events/reception.webp",
    imageAlt: "Wedding Reception",
    mapsUrl: resolveVenueMapsUrl(VENUES["sindoor-convention"]),
    calUrl: receptionCalUrl,
  };

  const renderSecondaryEvent = (ev: typeof weddingEvent) => (
    <Grid container spacing={3} sx={{ alignItems: "center", width: "100%" }}>
      <Grid size={{ xs: 12, sm: 5 }}>
        <Box
          sx={{
            p: 0.75,
            borderRadius: "12px",
            bgcolor: "#FFFDF9",
            border: "1px solid rgba(170, 122, 50, 0.35)",
            boxShadow: "0 10px 26px rgba(41, 37, 31, 0.08)",
          }}
        >
          <Box
            component="img"
            src={resolveAssetUrl(ev.imageUrl)}
            alt={ev.imageAlt}
            sx={{
              width: "100%",
              borderRadius: "8px",
              display: "block",
              aspectRatio: "16 / 10",
              objectFit: "cover",
            }}
          />
        </Box>
      </Grid>
      <Grid size={{ xs: 12, sm: 7 }}>
        <Stack
          spacing={0.9}
          sx={{
            pl: { sm: 2 },
            borderLeft: { sm: "1px solid rgba(170, 122, 50, 0.35)" },
          }}
        >
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <LeafPair />
            {ev.icon}
            <Typography
              sx={{
                fontFamily: '"Cormorant Garamond", Georgia, serif',
                fontWeight: 600,
                fontSize: "1.18rem",
                letterSpacing: "0.2em",
                color: "primary.dark",
              }}
            >
              {ev.title}
            </Typography>
            <LeafPair flip />
          </Stack>
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <Calendar size={15} color="#8E6222" />
            <Typography
              sx={{
                fontFamily: '"Cormorant Garamond", Georgia, serif',
                fontSize: "1.08rem",
                fontWeight: 600,
              }}
            >
              {ev.dateLine}
            </Typography>
          </Stack>
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <Clock size={15} color="#8E6222" />
            <Typography
              sx={{
                fontFamily: '"Cormorant Garamond", Georgia, serif',
                fontSize: "1.05rem",
              }}
            >
              {ev.timeLine}
            </Typography>
          </Stack>
          <Stack direction="row" spacing={1} sx={{ alignItems: "flex-start" }}>
            <MapPin
              size={15}
              color="#8E6222"
              style={{ marginTop: 4, flexShrink: 0 }}
            />
            <Box>
              <Typography
                sx={{
                  fontFamily: '"Cormorant Garamond", Georgia, serif',
                  fontWeight: 700,
                  fontSize: "1.1rem",
                }}
              >
                {ev.venueName}
              </Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                  fontFamily: '"Cormorant Garamond", Georgia, serif',
                  fontSize: "0.98rem",
                }}
              >
                {ev.venueAddress}
              </Typography>
            </Box>
          </Stack>
          <Chip
            icon={<Sparkles size={12} />}
            label={ev.attire}
            size="small"
            sx={{
              alignSelf: "flex-start",
              bgcolor: "champagne.light",
              color: "primary.dark",
              border: "1px solid rgba(170, 122, 50, 0.3)",
              fontSize: "0.72rem",
            }}
          />
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={1}
            useFlexGap
            sx={{
              pt: 0.5,
              width: { xs: "100%", sm: "auto" },
              flexWrap: "wrap",
              "@media print": { display: "none" },
            }}
          >
            <Button
              component="a"
              href={ev.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              size="small"
              variant="outlined"
              color="primary"
              startIcon={<Navigation size={12} />}
              sx={{ width: { xs: "100%", sm: "auto" } }}
            >
              Get Directions
            </Button>
            <Button
              component="a"
              href={ev.calUrl}
              target="_blank"
              rel="noopener noreferrer"
              size="small"
              variant="text"
              color="primary"
              startIcon={<CalendarPlus size={12} />}
              sx={{ width: { xs: "100%", sm: "auto" } }}
            >
              Add to Calendar
            </Button>
          </Stack>
        </Stack>
      </Grid>
    </Grid>
  );

  const renderFeaturedEvent = (ev: typeof weddingEvent) => (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        borderRadius: "14px",
        p: { xs: 2.5, sm: 3.5 },
        bgcolor: "rgba(255, 253, 249, 0.72)",
        border: "1px solid rgba(170, 122, 50, 0.5)",
        boxShadow:
          "inset 0 0 0 5px rgba(252, 248, 239, 0.8), inset 0 0 0 6px rgba(170, 122, 50, 0.22)",
        textAlign: "center",
        overflow: "hidden",
      }}
    >
      <FeaturedArchCanopySvg />
      <FeaturedMandalaWatermarkSvg />
      <FeaturedSideGarlandSvg side="left" />
      <FeaturedSideGarlandSvg side="right" />
      <FeaturedCornerSvg corner="tl" />
      <FeaturedCornerSvg corner="tr" />
      <FeaturedCornerSvg corner="bl" />
      <FeaturedCornerSvg corner="br" />
      <Stack
        spacing={1.15}
        sx={{ position: "relative", zIndex: 1, alignItems: "center" }}
      >
        <ChandelierSwagSvg />
        <Stack direction="row" spacing={1.25} sx={{ alignItems: "center" }}>
          <LeafPair />
          {ev.icon}
          <Typography
            sx={{
              fontFamily: '"Cormorant Garamond", Georgia, serif',
              fontWeight: 600,
              fontSize: { xs: "1.1rem", md: "1.25rem" },
              letterSpacing: "0.26em",
              color: "primary.dark",
            }}
          >
            {ev.title}
          </Typography>
          <LeafPair flip />
        </Stack>

        <Typography
          sx={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontWeight: 600,
            fontSize: { xs: "1.85rem", sm: "2.4rem" },
            letterSpacing: "0.08em",
            color: "primary.dark",
            lineHeight: 1.1,
          }}
        >
          {ev.heroDate}
        </Typography>

        <DiyaDividerSvg />

        <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
          <Clock size={15} color="#8E6222" />
          <Typography
            sx={{
              fontFamily: '"Cormorant Garamond", Georgia, serif',
              fontStyle: "italic",
              fontSize: { xs: "1.15rem", md: "1.25rem" },
            }}
          >
            {ev.featuredDateTime}
          </Typography>
        </Stack>

        <Stack
          direction="row"
          spacing={0.65}
          sx={{ alignItems: "center", pt: 0.5 }}
        >
          <MapPin size={16} color="#8E6222" />
          <Typography
            sx={{
              fontFamily: '"Cormorant Garamond", Georgia, serif',
              fontWeight: 700,
              fontSize: { xs: "1.18rem", md: "1.3rem" },
            }}
          >
            {ev.venueName}
          </Typography>
        </Stack>
        <Typography
          sx={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontSize: "1rem",
            color: "text.secondary",
            maxWidth: 460,
          }}
        >
          {ev.venueAddress}
        </Typography>

        <Chip
          icon={<Sparkles size={12} />}
          label={ev.attire}
          size="small"
          sx={{
            mt: 0.5,
            bgcolor: "champagne.light",
            color: "primary.dark",
            border: "1px solid rgba(170, 122, 50, 0.3)",
            fontSize: "0.72rem",
          }}
        />

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1}
          useFlexGap
          sx={{
            pt: 0.75,
            width: { xs: "100%", sm: "auto" },
            flexWrap: "wrap",
            justifyContent: "center",
            "@media print": { display: "none" },
          }}
        >
          <Button
            component="a"
            href={ev.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            size="small"
            variant="contained"
            color="primary"
            startIcon={<Navigation size={12} />}
            sx={{ width: { xs: "100%", sm: "auto" } }}
          >
            Get Directions
          </Button>
          <Button
            component="a"
            href={ev.calUrl}
            target="_blank"
            rel="noopener noreferrer"
            size="small"
            variant="outlined"
            color="primary"
            startIcon={<CalendarPlus size={12} />}
            sx={{ width: { xs: "100%", sm: "auto" } }}
          >
            Add to Calendar
          </Button>
        </Stack>

        <FeaturedKalashFooterSvg />
      </Stack>
    </Box>
  );

  const countdownUnits = [
    { label: "Days", value: countdown.days },
    { label: "Hours", value: countdown.hours },
    { label: "Min", value: countdown.minutes },
    { label: "Sec", value: countdown.seconds },
  ];

  return (
    <Box
      sx={{
        position: "relative",
        minHeight: "100dvh",
        bgcolor: "#141D17",
        "@media print": {
          py: 0,
          bgcolor: "#FFFFFF",
        },
      }}
    >
      {/* Full-Height In-Flow Backdrop (scrolls edge-to-edge behind iPhone Dynamic Island & Safari bar just like main page) */}
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
          overflow: "hidden",
          "@media print": { display: "none" },
        }}
      >
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url("${resolveAssetUrl(
              "/images/rahul-ankita-our-dream-world-invitation-backdrop.webp",
            )}")`,
            backgroundRepeat: "repeat-y",
            backgroundSize: "100% auto",
            backgroundPosition: "top center",
            opacity: 0.42,
          }}
        />
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 50% 25%, rgba(31, 42, 34, 0.35) 0%, rgba(20, 29, 23, 0.78) 100%)",
          }}
        />
      </Box>

      <Container
        maxWidth="md"
        sx={{
          position: "relative",
          zIndex: 1,
          pt: { xs: "calc(20px + env(safe-area-inset-top))", md: 7 },
          pb: { xs: "calc(104px + env(safe-area-inset-bottom))", md: 13 },
          "@media print": { py: 0 },
        }}
      >
        {/* Top Action Bar (hidden when printing) */}
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1.5}
          sx={{
            mb: 4,
            alignItems: "center",
            justifyContent: "space-between",
            "@media print": { display: "none" },
          }}
        >
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={1}
            sx={{ width: { xs: "100%", sm: "auto" }, alignItems: "center" }}
          >
            <Button
              component={RouterLink}
              to={ROUTES.home}
              variant="text"
              startIcon={<ArrowLeft size={16} />}
              sx={{
                width: { xs: "100%", sm: "auto" },
                color: "#FFF8ED",
                "&:hover": { bgcolor: "rgba(255, 248, 237, 0.1)" },
              }}
            >
              Back to Story
            </Button>

            <Box
              role="group"
              aria-label="Switch invitation side"
              sx={{
                display: "inline-flex",
                p: 0.4,
                borderRadius: "999px",
                bgcolor: "rgba(20, 29, 23, 0.65)",
                border: "1px solid rgba(232, 217, 188, 0.35)",
                backdropFilter: "blur(10px)",
              }}
            >
              <Button
                component={RouterLink}
                to={ROUTES.inviteGroom}
                size="small"
                sx={{
                  px: 1.75,
                  py: 0.4,
                  minHeight: 28,
                  borderRadius: "999px",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  letterSpacing: "0.04em",
                  color: side === "groom" ? "#162019" : "#FFF8ED",
                  bgcolor: side === "groom" ? "#E8D9BC" : "transparent",
                  "&:hover": {
                    bgcolor:
                      side === "groom" ? "#F5E3BC" : "rgba(255, 248, 237, 0.1)",
                  },
                }}
              >
                Groom&apos;s Side
              </Button>
              <Button
                component={RouterLink}
                to={ROUTES.inviteBride}
                size="small"
                sx={{
                  px: 1.75,
                  py: 0.4,
                  minHeight: 28,
                  borderRadius: "999px",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  letterSpacing: "0.04em",
                  color: side === "bride" ? "#162019" : "#FFF8ED",
                  bgcolor: side === "bride" ? "#E8D9BC" : "transparent",
                  "&:hover": {
                    bgcolor:
                      side === "bride" ? "#F5E3BC" : "rgba(255, 248, 237, 0.1)",
                  },
                }}
              >
                Bride&apos;s Side
              </Button>
            </Box>
          </Stack>

          <Stack
            direction="row"
            spacing={0.85}
            sx={{
              width: { xs: "100%", sm: "auto" },
              justifyContent: { xs: "center", sm: "flex-end" },
              alignItems: "center",
            }}
          >
            <Tooltip title={copied ? "Link Copied" : "Copy Invite Link"} arrow>
              <IconButton
                size="small"
                aria-label="Copy Invite Link"
                onClick={() => void handleCopyLink()}
                sx={{
                  width: 36,
                  height: 36,
                  color: copied ? "#F5E3BC" : "#FFF8ED",
                  border: "1px solid rgba(232, 217, 188, 0.5)",
                  bgcolor: "rgba(31, 42, 34, 0.45)",
                  "&:hover": {
                    borderColor: "#E8D9BC",
                    bgcolor: "rgba(31, 42, 34, 0.75)",
                  },
                }}
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
              </IconButton>
            </Tooltip>

            <Tooltip title="Share PDF on WhatsApp" arrow>
              <span>
                <IconButton
                  size="small"
                  aria-label="Share PDF on WhatsApp"
                  disabled={pdfBusyAction !== null}
                  onClick={() => void handleSharePdf("whatsapp")}
                  sx={{
                    width: 36,
                    height: 36,
                    color: "#FFF8ED",
                    border: "1px solid rgba(232, 217, 188, 0.5)",
                    bgcolor: "rgba(31, 42, 34, 0.45)",
                    "&:hover": {
                      borderColor: "#E8D9BC",
                      bgcolor: "rgba(31, 42, 34, 0.75)",
                    },
                  }}
                >
                  {pdfBusyAction === "whatsapp" ? (
                    <CircularProgress size={16} color="inherit" />
                  ) : (
                    <Box
                      component="svg"
                      viewBox="0 0 24 24"
                      sx={{ width: 17, height: 17 }}
                      fill="currentColor"
                    >
                      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.12c-.25.7-1.45 1.34-2 1.42-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.29-5.07-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.85 2.07.92 2.22.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.17-.32.39-.45.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.66 2.06 1.14 1.02 2.1 1.33 2.4 1.48.3.15.47.12.65-.08.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.34.07.12.07.7-.18 1.4z" />
                    </Box>
                  )}
                </IconButton>
              </span>
            </Tooltip>

            <Tooltip title="Share Venue Locations" arrow>
              <IconButton
                size="small"
                aria-label="Share Venue Locations"
                onClick={() => setLocationDialogOpen(true)}
                sx={{
                  width: 36,
                  height: 36,
                  color: "#FFF8ED",
                  border: "1px solid rgba(232, 217, 188, 0.5)",
                  bgcolor: "rgba(31, 42, 34, 0.45)",
                  "&:hover": {
                    borderColor: "#E8D9BC",
                    bgcolor: "rgba(31, 42, 34, 0.75)",
                  },
                }}
              >
                <MapPin size={16} />
              </IconButton>
            </Tooltip>

            <Tooltip title="Print Invitation" arrow>
              <IconButton
                size="small"
                aria-label="Print Invitation"
                onClick={() => window.print()}
                sx={{
                  width: 36,
                  height: 36,
                  color: "#FFF8ED",
                  border: "1px solid rgba(232, 217, 188, 0.5)",
                  bgcolor: "rgba(31, 42, 34, 0.45)",
                  "&:hover": {
                    borderColor: "#E8D9BC",
                    bgcolor: "rgba(31, 42, 34, 0.75)",
                  },
                }}
              >
                <Printer size={16} />
              </IconButton>
            </Tooltip>

            <Tooltip title="Download Invitation PDF" arrow>
              <span>
                <IconButton
                  size="small"
                  aria-label="Download Invitation PDF"
                  disabled={pdfBusyAction === "download"}
                  onClick={() => void handleDownloadPdf()}
                  sx={{
                    width: 36,
                    height: 36,
                    color: "#FFFDF9",
                    bgcolor: "primary.main",
                    "&:hover": {
                      bgcolor: "primary.dark",
                    },
                  }}
                >
                  {pdfBusyAction === "download" ? (
                    <CircularProgress size={16} color="inherit" />
                  ) : (
                    <Download size={16} />
                  )}
                </IconButton>
              </span>
            </Tooltip>
          </Stack>
        </Stack>

        <Stack spacing={5}>
          {/* PAGE 1 — WEDDING INVITATION CARD */}
          <StationerySheet>
            <Stack
              spacing={2.5}
              sx={{ alignItems: "center", textAlign: "center" }}
            >
              <Stack spacing={0.5} sx={{ alignItems: "center" }}>
                <LaurelMonogram monogram={config.monogram} />
                <GaneshaCrest />
              </Stack>

              <Stack
                direction="row"
                spacing={2}
                sx={{
                  alignItems: "center",
                  width: "100%",
                  justifyContent: "center",
                }}
              >
                <Box
                  sx={{
                    width: 48,
                    height: "1px",
                    bgcolor: "primary.main",
                    opacity: 0.45,
                  }}
                />
                <Typography
                  sx={{
                    fontFamily: '"Cormorant Garamond", Georgia, serif',
                    fontStyle: "italic",
                    fontSize: { xs: "1rem", md: "1.12rem" },
                    color: "primary.dark",
                  }}
                >
                  omm namah ganesya namah
                </Typography>
                <Box
                  sx={{
                    width: 48,
                    height: "1px",
                    bgcolor: "primary.main",
                    opacity: 0.45,
                  }}
                />
              </Stack>

              <BotanicalDivider tone="gold" />

              <Typography
                component="h1"
                sx={{
                  fontFamily: '"Cormorant Garamond", Georgia, serif',
                  fontWeight: 600,
                  fontSize: { xs: "1.55rem", sm: "2.1rem", md: "2.4rem" },
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "primary.dark",
                }}
              >
                Wedding Invitation
              </Typography>

              <Stack spacing={0.6} sx={{ pt: 0.5 }}>
                <Typography
                  sx={{
                    fontFamily: '"Cormorant Garamond", Georgia, serif',
                    fontWeight: 700,
                    fontSize: { xs: "1.22rem", sm: "1.38rem", md: "1.48rem" },
                    letterSpacing: "0.02em",
                    color: "primary.dark",
                    lineHeight: 1.25,
                  }}
                >
                  {config.hostsLine}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: '"Cormorant Garamond", Georgia, serif',
                    fontStyle: "italic",
                    fontSize: { xs: "1.08rem", md: "1.2rem" },
                    color: "text.secondary",
                  }}
                >
                  {config.inviteLine}
                </Typography>
              </Stack>

              {/* Couple Names in Calligraphic Cursive (Alex Brush — prominent focal point) */}
              <Stack spacing={0.5} sx={{ py: 1 }}>
                <Typography
                  sx={{
                    fontFamily: '"Alex Brush", cursive',
                    fontSize: { xs: "2.75rem", sm: "3.85rem", md: "4.45rem" },
                    color: "primary.dark",
                    lineHeight: 1.12,
                  }}
                >
                  {config.firstPersonName}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: '"Cormorant Garamond", Georgia, serif',
                    fontStyle: "italic",
                    fontSize: { xs: "1.85rem", sm: "2.25rem" },
                    color: "primary.main",
                    lineHeight: 1,
                  }}
                >
                  &amp;
                </Typography>
                <Typography
                  sx={{
                    fontFamily: '"Alex Brush", cursive',
                    fontSize: { xs: "2.75rem", sm: "3.85rem", md: "4.45rem" },
                    color: "primary.dark",
                    lineHeight: 1.12,
                  }}
                >
                  {config.secondPersonName}
                </Typography>
                <Stack spacing={0.25} sx={{ pt: 1, alignItems: "center" }}>
                  <Stack
                    direction="row"
                    spacing={1}
                    sx={{ alignItems: "center" }}
                  >
                    <LeafPair />
                    <Typography
                      sx={{
                        fontFamily: '"Cormorant Garamond", Georgia, serif',
                        fontStyle: "italic",
                        fontWeight: 500,
                        fontSize: { xs: "1.08rem", sm: "1.18rem" },
                        color: "primary.main",
                      }}
                    >
                      {config.parentagePrefix}
                    </Typography>
                    <LeafPair flip />
                  </Stack>
                  <Typography
                    sx={{
                      fontFamily: '"Cormorant Garamond", Georgia, serif',
                      fontWeight: 700,
                      fontSize: { xs: "1.16rem", sm: "1.32rem", md: "1.4rem" },
                      letterSpacing: "0.015em",
                      color: "text.primary",
                      lineHeight: 1.3,
                    }}
                  >
                    {config.parentageNames}
                  </Typography>
                </Stack>
              </Stack>

              {/* Arched Couple Portrait */}
              <Box
                sx={{
                  width: "100%",
                  maxWidth: 440,
                  p: 1,
                  borderRadius: "220px 220px 12px 12px",
                  bgcolor: "#FFFDF9",
                  border: "1px solid rgba(170, 122, 50, 0.55)",
                  boxShadow: "0 18px 42px rgba(41, 37, 31, 0.12)",
                  overflow: "hidden",
                }}
              >
                <Box
                  component="img"
                  src={resolveAssetUrl(config.portraitUrl)}
                  alt={formatCoupleImageAlt(
                    "Rahul Ranjan Nayak and Ankita Behera",
                  )}
                  sx={{
                    width: "100%",
                    aspectRatio: "1 / 1",
                    borderRadius: "210px 210px 8px 8px",
                    objectFit: "cover",
                    objectPosition: "50% 32%",
                    display: "block",
                  }}
                />
              </Box>

              {/* Wedding Date + Live Countdown */}
              <Stack
                spacing={1.25}
                sx={{
                  alignItems: "center",
                  width: "100%",
                  maxWidth: 480,
                  pt: 1,
                }}
              >
                <BotanicalDivider tone="gold" />
                <Typography
                  sx={{
                    fontFamily: '"Cormorant Garamond", Georgia, serif',
                    fontWeight: 600,
                    fontSize: { xs: "1.75rem", sm: "2.2rem" },
                    letterSpacing: "0.12em",
                    color: "primary.dark",
                    lineHeight: 1.1,
                  }}
                >
                  29 JANUARY 2027
                </Typography>
                {!countdown.hasPassed ? (
                  <Box
                    sx={{
                      width: "100%",
                      maxWidth: 440,
                      display: "grid",
                      gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
                      gap: { xs: 1, sm: 2 },
                      px: { xs: 1.5, sm: 3 },
                      py: { xs: 1.5, sm: 2 },
                      borderRadius: "12px",
                      bgcolor: "rgba(255, 253, 249, 0.78)",
                      border: "1px solid rgba(170, 122, 50, 0.35)",
                      "@media print": { display: "none" },
                    }}
                  >
                    {countdownUnits.map((u, idx) => (
                      <Box
                        key={u.label}
                        sx={{
                          textAlign: "center",
                          borderRight:
                            idx < countdownUnits.length - 1
                              ? "1px solid rgba(170, 122, 50, 0.22)"
                              : "none",
                        }}
                      >
                        <Typography
                          sx={{
                            fontFamily: '"Cormorant Garamond", Georgia, serif',
                            fontWeight: 700,
                            fontSize: { xs: "1.9rem", sm: "2.45rem" },
                            lineHeight: 1,
                            color: "primary.dark",
                            fontVariantNumeric: "tabular-nums",
                          }}
                        >
                          {String(u.value).padStart(2, "0")}
                        </Typography>
                        <Typography
                          variant="caption"
                          sx={{
                            display: "block",
                            mt: 0.4,
                            fontSize: { xs: "0.62rem", sm: "0.7rem" },
                            fontWeight: 600,
                            letterSpacing: "0.16em",
                            textTransform: "uppercase",
                            color: "text.secondary",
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
                  position: "relative",
                  overflow: "hidden",
                  width: "100%",
                  p: { xs: 2.5, sm: 3.75 },
                  borderRadius: "14px",
                  background:
                    "linear-gradient(180deg, rgba(255, 253, 249, 0.94) 0%, rgba(243, 235, 217, 0.68) 100%)",
                  border: "1px solid rgba(170, 122, 50, 0.5)",
                  boxShadow:
                    "0 14px 34px rgba(41, 37, 31, 0.08), inset 0 0 0 5px rgba(255, 253, 249, 0.82), inset 0 0 0 6px rgba(170, 122, 50, 0.24)",
                }}
              >
                <FeaturedArchCanopySvg />
                <FeaturedMandalaWatermarkSvg />
                <FeaturedSideGarlandSvg side="left" />
                <FeaturedSideGarlandSvg side="right" />
                <FeaturedCornerSvg corner="tl" />
                <FeaturedCornerSvg corner="tr" />
                <FeaturedCornerSvg corner="bl" />
                <FeaturedCornerSvg corner="br" />
                <Stack
                  spacing={1.5}
                  sx={{
                    position: "relative",
                    zIndex: 1,
                    alignItems: "center",
                  }}
                >
                  <Stack
                    direction="row"
                    spacing={1.5}
                    sx={{ alignItems: "center", pt: 0.75 }}
                  >
                    <LeafPair />
                    <Typography
                      sx={{
                        fontFamily: '"Great Vibes", cursive',
                        fontSize: { xs: "1.95rem", sm: "2.35rem" },
                        color: "primary.dark",
                        lineHeight: 1.1,
                      }}
                    >
                      From the Family of
                    </Typography>
                    <LeafPair flip />
                  </Stack>

                  <DiyaDividerSvg />

                  <Stack
                    spacing={0.85}
                    sx={{
                      width: "100%",
                      alignItems: "center",
                      pt: 0.25,
                    }}
                  >
                    {config.familyLines.map((line) => {
                      const colonIdx = line.indexOf(":");
                      const hasPrefix = colonIdx !== -1;
                      const prefix = hasPrefix
                        ? line.slice(0, colonIdx + 1)
                        : "";
                      const rest = hasPrefix ? line.slice(colonIdx + 1) : line;

                      return (
                        <Typography
                          key={line}
                          sx={{
                            fontFamily:
                              '"Dancing Script", "Cormorant Garamond", cursive',
                            fontSize: { xs: "1.22rem", sm: "1.38rem" },
                            fontWeight: 600,
                            color: "#3F2418",
                            lineHeight: 1.42,
                            letterSpacing: "0.015em",
                          }}
                        >
                          {hasPrefix ? (
                            <>
                              <Box
                                component="span"
                                sx={{
                                  fontStyle: "normal",
                                  fontWeight: 700,
                                  fontSize: { xs: "1.06rem", sm: "1.18rem" },
                                  letterSpacing: "0.04em",
                                  color: "primary.dark",
                                  mr: 0.75,
                                }}
                              >
                                {prefix}
                              </Box>
                              {rest}
                            </>
                          ) : (
                            line
                          )}
                        </Typography>
                      );
                    })}
                  </Stack>
                </Stack>
              </Box>

              <Stack
                direction="row"
                spacing={2}
                sx={{ alignItems: "center", pt: 1 }}
              >
                <Box
                  sx={{
                    width: 42,
                    height: "1px",
                    bgcolor: "primary.main",
                    opacity: 0.45,
                  }}
                />
                <Typography
                  sx={{
                    fontFamily: '"Cormorant Garamond", Georgia, serif',
                    fontStyle: "italic",
                    fontSize: { xs: "1.05rem", md: "1.15rem" },
                    color: "primary.dark",
                  }}
                >
                  Your presence and blessings are our greatest joy.
                </Typography>
                <Box
                  sx={{
                    width: 42,
                    height: "1px",
                    bgcolor: "primary.main",
                    opacity: 0.45,
                  }}
                />
              </Stack>
            </Stack>
          </StationerySheet>

          {/* VIDEO INVITATION CARD (Playable & Shareable MP4) */}
          {videoUrl ? (
            <Box sx={{ "@media print": { display: "none" } }}>
              <StationerySheet delay={0.08}>
                <Stack
                  spacing={2.5}
                  sx={{ alignItems: "center", textAlign: "center" }}
                >
                  <Stack
                    direction="row"
                    spacing={1}
                    sx={{ alignItems: "center" }}
                  >
                    <LeafPair />
                    <Film size={17} color="#8E6222" />
                    <Typography
                      sx={{
                        fontFamily: '"Cormorant Garamond", Georgia, serif',
                        fontWeight: 600,
                        fontSize: { xs: "1.05rem", sm: "1.2rem" },
                        letterSpacing: "0.22em",
                        textTransform: "uppercase",
                        color: "primary.dark",
                      }}
                    >
                      Video Invitation
                    </Typography>
                    <LeafPair flip />
                  </Stack>

                  <Typography
                    sx={{
                      fontFamily: '"Great Vibes", cursive',
                      fontSize: { xs: "2rem", sm: "2.5rem" },
                      color: "primary.dark",
                      lineHeight: 1.15,
                    }}
                  >
                    Watch &amp; Share Our Invite Film
                  </Typography>

                  <LuxuryVideoPlayer
                    src={videoUrl}
                    poster={resolveAssetUrl(config.portraitUrl)}
                  />

                  {/* Download & Share Video Actions */}
                  <Stack
                    spacing={1.75}
                    sx={{ width: "100%", maxWidth: 500, pt: 0.5 }}
                  >
                    <Stack
                      direction={{ xs: "column", sm: "row" }}
                      spacing={1.25}
                      sx={{ justifyContent: "center" }}
                    >
                      <Button
                        variant="contained"
                        disabled={videoBusyAction !== null}
                        startIcon={
                          videoBusyAction === "download" ? (
                            <CircularProgress size={15} color="inherit" />
                          ) : (
                            <Download size={16} />
                          )
                        }
                        onClick={() => void handleDownloadVideo()}
                        sx={{
                          width: { xs: "100%", sm: "auto" },
                          px: 3,
                          py: 1.1,
                          borderRadius: "999px",
                          background:
                            "linear-gradient(135deg, #B9873B 0%, #8E6222 100%)",
                          color: "#FFFDF9",
                          fontWeight: 600,
                          letterSpacing: "0.08em",
                          boxShadow: "0 10px 24px rgba(142, 98, 34, 0.28)",
                          transition:
                            "transform 180ms ease, box-shadow 180ms ease",
                          "&:hover": {
                            background:
                              "linear-gradient(135deg, #C79546 0%, #9E6E28 100%)",
                            transform: "translateY(-1px)",
                            boxShadow: "0 14px 28px rgba(142, 98, 34, 0.34)",
                          },
                        }}
                      >
                        {videoBusyAction === "download"
                          ? "Downloading Video…"
                          : "Download Video"}
                      </Button>

                      <Button
                        variant="outlined"
                        disabled={videoBusyAction !== null}
                        startIcon={
                          videoBusyAction === "native" ? (
                            <CircularProgress size={15} color="inherit" />
                          ) : (
                            <Share2 size={16} />
                          )
                        }
                        onClick={() => void handleSharePlayableVideo("native")}
                        sx={{
                          width: { xs: "100%", sm: "auto" },
                          px: 3,
                          py: 1.1,
                          borderRadius: "999px",
                          background:
                            "linear-gradient(180deg, #FFFDF9 0%, #F4ECDC 100%)",
                          color: "#6E4B19",
                          borderColor: "rgba(170, 122, 50, 0.55)",
                          fontWeight: 600,
                          letterSpacing: "0.08em",
                          boxShadow: "0 6px 16px rgba(41, 37, 31, 0.06)",
                          transition:
                            "transform 180ms ease, border-color 180ms ease, box-shadow 180ms ease",
                          "&:hover": {
                            borderColor: "#AA7A32",
                            background:
                              "linear-gradient(180deg, #FFFFFF 0%, #F7F0E2 100%)",
                            transform: "translateY(-1px)",
                            boxShadow: "0 10px 20px rgba(142, 98, 34, 0.14)",
                          },
                        }}
                      >
                        {videoBusyAction === "native"
                          ? "Preparing Video…"
                          : "Share Playable Video"}
                      </Button>
                    </Stack>

                    <Box
                      sx={{
                        display: "grid",
                        gridTemplateColumns: {
                          xs: "repeat(2, 1fr)",
                          sm: "repeat(4, auto)",
                        },
                        gap: 1,
                        justifyContent: "center",
                      }}
                    >
                      {[
                        {
                          key: "whatsapp" as const,
                          label: "WhatsApp",
                          color: "#1F7A4C",
                          borderColor: "rgba(31, 122, 76, 0.32)",
                          badgeBg: "rgba(31, 122, 76, 0.11)",
                          hoverBg: "rgba(31, 122, 76, 0.06)",
                          icon: (
                            <Box
                              component="svg"
                              viewBox="0 0 24 24"
                              sx={{ width: 14, height: 14 }}
                              fill="currentColor"
                            >
                              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.12c-.25.7-1.45 1.34-2 1.42-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.29-5.07-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.85 2.07.92 2.22.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.17-.32.39-.45.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.66 2.06 1.14 1.02 2.1 1.33 2.4 1.48.3.15.47.12.65-.08.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.34.07.12.07.7-.18 1.4z" />
                            </Box>
                          ),
                        },
                        {
                          key: "instagram" as const,
                          label: "Instagram",
                          color: "#B1356B",
                          borderColor: "rgba(177, 53, 107, 0.32)",
                          badgeBg: "rgba(177, 53, 107, 0.11)",
                          hoverBg: "rgba(177, 53, 107, 0.06)",
                          icon: (
                            <Box
                              component="svg"
                              viewBox="0 0 24 24"
                              sx={{ width: 14, height: 14 }}
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.1"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <rect
                                width="20"
                                height="20"
                                x="2"
                                y="2"
                                rx="5"
                                ry="5"
                              />
                              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                            </Box>
                          ),
                        },
                        {
                          key: "facebook" as const,
                          label: "Facebook",
                          color: "#1877F2",
                          borderColor: "rgba(24, 119, 242, 0.32)",
                          badgeBg: "rgba(24, 119, 242, 0.11)",
                          hoverBg: "rgba(24, 119, 242, 0.06)",
                          icon: (
                            <Box
                              component="svg"
                              viewBox="0 0 24 24"
                              sx={{ width: 14, height: 14 }}
                              fill="currentColor"
                            >
                              <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                            </Box>
                          ),
                        },
                        {
                          key: "message" as const,
                          label: "Message",
                          color: "#8E6222",
                          borderColor: "rgba(170, 122, 50, 0.38)",
                          badgeBg: "rgba(170, 122, 50, 0.12)",
                          hoverBg: "rgba(170, 122, 50, 0.08)",
                          icon: <MessageSquare size={13} strokeWidth={2.2} />,
                        },
                      ].map((item) => (
                        <Button
                          key={item.key}
                          size="small"
                          variant="outlined"
                          disabled={videoBusyAction !== null}
                          onClick={() =>
                            void handleSharePlayableVideo(item.key)
                          }
                          sx={{
                            px: 1.75,
                            py: 0.75,
                            borderRadius: "999px",
                            bgcolor: "rgba(255, 253, 249, 0.92)",
                            color: item.color,
                            borderColor: item.borderColor,
                            fontWeight: 600,
                            fontSize: "0.75rem",
                            letterSpacing: "0.06em",
                            gap: 0.85,
                            boxShadow: "0 4px 12px rgba(41, 37, 31, 0.05)",
                            transition:
                              "transform 160ms ease, background-color 160ms ease, border-color 160ms ease",
                            "&:hover": {
                              bgcolor: item.hoverBg,
                              borderColor: item.color,
                              transform: "translateY(-1px)",
                            },
                          }}
                        >
                          <Box
                            component="span"
                            sx={{
                              width: 24,
                              height: 24,
                              borderRadius: "50%",
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              bgcolor: item.badgeBg,
                              color: item.color,
                              flexShrink: 0,
                            }}
                          >
                            {videoBusyAction === item.key ? (
                              <CircularProgress size={12} color="inherit" />
                            ) : (
                              item.icon
                            )}
                          </Box>
                          {item.label}
                        </Button>
                      ))}
                    </Box>
                  </Stack>
                </Stack>
              </StationerySheet>
            </Box>
          ) : null}

          {/* PAGE 2 — THE WEDDING CELEBRATIONS & VENUE NAVIGATION */}
          <StationerySheet delay={0.12}>
            <Stack spacing={4} sx={{ alignItems: "center" }}>
              <Stack
                spacing={0.75}
                sx={{ alignItems: "center", textAlign: "center" }}
              >
                <JagannathCrest />
                <Typography
                  sx={{
                    fontFamily: '"Cormorant Garamond", Georgia, serif',
                    fontStyle: "italic",
                    fontSize: { xs: "0.98rem", md: "1.08rem" },
                    color: "primary.dark",
                  }}
                >
                  omm shree shree prajapataye Namah
                </Typography>
                <Typography
                  sx={{
                    fontFamily: '"Cormorant Garamond", Georgia, serif',
                    fontStyle: "italic",
                    fontSize: { xs: "0.96rem", md: "1.04rem" },
                    color: "text.secondary",
                  }}
                >
                  With the blessings of Lord Sri Jagarnath
                </Typography>
                <Typography
                  component="h2"
                  sx={{
                    fontFamily: '"Great Vibes", cursive',
                    fontSize: { xs: "2.35rem", sm: "3rem" },
                    color: "primary.dark",
                    lineHeight: 1.15,
                    pt: 0.5,
                  }}
                >
                  The Wedding Celebrations
                </Typography>
                <BotanicalDivider tone="gold" />
              </Stack>

              {/* Haldi & Mehendi */}
              <Grid
                container
                spacing={3}
                sx={{ alignItems: "center", width: "100%" }}
              >
                <Grid size={{ xs: 12, sm: 5 }}>
                  <Box
                    sx={{
                      p: 0.75,
                      borderRadius: "12px",
                      bgcolor: "#FFFDF9",
                      border: "1px solid rgba(170, 122, 50, 0.35)",
                      boxShadow: "0 10px 26px rgba(41, 37, 31, 0.08)",
                    }}
                  >
                    <Box
                      component="img"
                      src={resolveAssetUrl(config.haldi.imageUrl)}
                      alt="Haldi & Mehendi"
                      sx={{
                        width: "100%",
                        borderRadius: "8px",
                        display: "block",
                        aspectRatio: "16 / 10",
                        objectFit: "cover",
                      }}
                    />
                  </Box>
                </Grid>
                <Grid size={{ xs: 12, sm: 7 }}>
                  <Stack
                    spacing={0.9}
                    sx={{
                      pl: { sm: 2 },
                      borderLeft: { sm: "1px solid rgba(170, 122, 50, 0.35)" },
                    }}
                  >
                    <Stack
                      direction="row"
                      spacing={1}
                      sx={{ alignItems: "center", flexWrap: "wrap" }}
                    >
                      <LeafPair />
                      <Sun size={15} color="#8E6222" />
                      <Typography
                        sx={{
                          fontFamily: '"Cormorant Garamond", Georgia, serif',
                          fontWeight: 600,
                          fontSize: "1.18rem",
                          letterSpacing: "0.2em",
                          color: "primary.dark",
                        }}
                      >
                        HALDI &amp; MEHENDI
                      </Typography>
                      <LeafPair flip />
                    </Stack>
                    <Stack
                      direction="row"
                      spacing={1}
                      sx={{ alignItems: "center" }}
                    >
                      <Calendar size={15} color="#8E6222" />
                      <Typography
                        sx={{
                          fontFamily: '"Cormorant Garamond", Georgia, serif',
                          fontSize: "1.08rem",
                          fontWeight: 600,
                        }}
                      >
                        Thursday · 28 January 2027
                      </Typography>
                    </Stack>
                    <Stack
                      direction="row"
                      spacing={1}
                      sx={{ alignItems: "center" }}
                    >
                      <Clock size={15} color="#8E6222" />
                      <Typography
                        sx={{
                          fontFamily: '"Cormorant Garamond", Georgia, serif',
                          fontSize: "1.05rem",
                        }}
                      >
                        10:00 AM – 10:00 PM
                      </Typography>
                    </Stack>
                    <Stack
                      direction="row"
                      spacing={1}
                      sx={{ alignItems: "flex-start" }}
                    >
                      <MapPin
                        size={15}
                        color="#8E6222"
                        style={{ marginTop: 4, flexShrink: 0 }}
                      />
                      <Box>
                        <Typography
                          sx={{
                            fontFamily: '"Cormorant Garamond", Georgia, serif',
                            fontWeight: 700,
                            fontSize: "1.1rem",
                          }}
                        >
                          {config.haldi.venueName}
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{
                            fontFamily: '"Cormorant Garamond", Georgia, serif',
                            fontSize: "0.98rem",
                          }}
                        >
                          {config.haldi.venueAddress}
                        </Typography>
                      </Box>
                    </Stack>
                    <Chip
                      icon={<Sparkles size={12} />}
                      label={config.haldi.attire}
                      size="small"
                      sx={{
                        alignSelf: "flex-start",
                        bgcolor: "champagne.light",
                        color: "primary.dark",
                        border: "1px solid rgba(170, 122, 50, 0.3)",
                        fontSize: "0.72rem",
                      }}
                    />
                    <Stack
                      direction={{ xs: "column", sm: "row" }}
                      spacing={1}
                      useFlexGap
                      sx={{
                        pt: 0.5,
                        width: { xs: "100%", sm: "auto" },
                        flexWrap: "wrap",
                        "@media print": { display: "none" },
                      }}
                    >
                      <Button
                        component="a"
                        href={config.haldi.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        size="small"
                        variant="outlined"
                        color="primary"
                        startIcon={<Navigation size={12} />}
                        sx={{ width: { xs: "100%", sm: "auto" } }}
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
                        sx={{ width: { xs: "100%", sm: "auto" } }}
                      >
                        Add to Calendar
                      </Button>
                    </Stack>
                  </Stack>
                </Grid>
              </Grid>

              <BotanicalDivider tone="gold" />

              {/* Wedding (29 Jan 2027) — highlighted on Bride side */}
              {side === "bride"
                ? renderFeaturedEvent(weddingEvent)
                : renderSecondaryEvent(weddingEvent)}

              {side === "bride" ? <BotanicalDivider tone="gold" /> : null}

              {/* Reception (31 Jan 2027) — highlighted on Groom side */}
              {side === "bride"
                ? renderSecondaryEvent(receptionEvent)
                : renderFeaturedEvent(receptionEvent)}

              {/* Venue Navigation QR Strip */}
              <Stack spacing={2} sx={{ width: "100%", alignItems: "center" }}>
                <Stack
                  direction="row"
                  spacing={1.25}
                  sx={{ alignItems: "center" }}
                >
                  <LeafPair />
                  <Compass size={16} color="#8E6222" />
                  <Typography
                    sx={{
                      fontFamily: '"Cormorant Garamond", Georgia, serif',
                      fontStyle: "italic",
                      fontWeight: 600,
                      fontSize: "1.35rem",
                      color: "primary.dark",
                    }}
                  >
                    Venue navigation
                  </Typography>
                  <LeafPair flip />
                </Stack>

                <Box
                  sx={{
                    width: "100%",
                    p: { xs: 2, sm: 2.5 },
                    borderRadius: "12px",
                    bgcolor: "rgba(255, 253, 249, 0.85)",
                    border: "1px solid rgba(170, 122, 50, 0.45)",
                    display: "grid",
                    gridTemplateColumns: {
                      xs: "repeat(2, 1fr)",
                      sm: "repeat(4, 1fr)",
                    },
                    gap: 2.5,
                    justifyItems: "center",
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
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        textDecoration: "none",
                        color: "text.primary",
                        transition: "transform 200ms ease",
                        "&:hover": {
                          transform: "translateY(-3px)",
                          color: "primary.dark",
                        },
                      }}
                    >
                      <Box
                        sx={{
                          p: 0.75,
                          borderRadius: "6px",
                          bgcolor: "#FFFFFF",
                          border: "1px solid rgba(170, 122, 50, 0.35)",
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
                      <Stack
                        direction="row"
                        spacing={0.5}
                        sx={{ alignItems: "center", color: "primary.dark" }}
                      >
                        {item.icon}
                        <Typography
                          variant="caption"
                          sx={{
                            fontFamily: '"Cormorant Garamond", Georgia, serif',
                            fontWeight: 600,
                            fontSize: "0.9rem",
                            textAlign: "center",
                          }}
                        >
                          {item.label}
                        </Typography>
                      </Stack>
                    </Box>
                  ))}
                </Box>

                <Stack
                  direction="row"
                  spacing={2}
                  sx={{ alignItems: "center", pt: 0.5 }}
                >
                  <Box
                    sx={{
                      width: 42,
                      height: "1px",
                      bgcolor: "primary.main",
                      opacity: 0.45,
                    }}
                  />
                  <Typography
                    sx={{
                      fontFamily: '"Cormorant Garamond", Georgia, serif',
                      fontStyle: "italic",
                      fontSize: { xs: "1.08rem", md: "1.18rem" },
                      color: "primary.dark",
                    }}
                  >
                    We look forward to celebrating with you!
                  </Typography>
                  <Box
                    sx={{
                      width: 42,
                      height: "1px",
                      bgcolor: "primary.main",
                      opacity: 0.45,
                    }}
                  />
                </Stack>
              </Stack>
            </Stack>
          </StationerySheet>
        </Stack>
      </Container>

      <Box sx={{ "@media print": { display: "none" } }}>
        <QuickLinksFab />

        <Stack
          spacing={1.25}
          sx={{
            position: "fixed",
            bottom: {
              xs: "calc(86px + env(safe-area-inset-bottom))",
              md: 24,
            },
            right: { xs: 16, md: 24 },
            zIndex: 1100,
            alignItems: "center",
          }}
        >
          <Tooltip title="Follow Us on Instagram" arrow placement="left">
            <IconButton
              aria-label="Follow Us on Instagram"
              onClick={() => setInstagramDialogOpen(true)}
              sx={{
                width: 44,
                height: 44,
                bgcolor: "rgba(248, 245, 239, 0.92)",
                backdropFilter: "blur(14px)",
                WebkitBackdropFilter: "blur(14px)",
                color: "primary.dark",
                border: "1px solid rgba(170, 122, 50, 0.45)",
                boxShadow: "0 10px 26px rgba(31, 42, 34, 0.16)",
                transition: "transform 180ms ease, background-color 180ms ease",
                "&:hover": {
                  bgcolor: "#FFFDF9",
                  transform: "translateY(-1px)",
                },
              }}
            >
              <InstagramIcon size={18} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Share Personal Invite" arrow placement="left">
            <IconButton
              aria-label="Share Personal Invite"
              onClick={() => setWebsiteShareOpen(true)}
              sx={{
                width: 44,
                height: 44,
                bgcolor: "rgba(248, 245, 239, 0.92)",
                backdropFilter: "blur(14px)",
                WebkitBackdropFilter: "blur(14px)",
                color: "primary.dark",
                border: "1px solid rgba(170, 122, 50, 0.45)",
                boxShadow: "0 10px 26px rgba(31, 42, 34, 0.16)",
                transition: "transform 180ms ease, background-color 180ms ease",
                "&:hover": {
                  bgcolor: "#FFFDF9",
                  transform: "translateY(-1px)",
                },
              }}
            >
              <Send size={18} style={{ transform: "translate(-1px, 1px)" }} />
            </IconButton>
          </Tooltip>
          <MusicControl floating />
        </Stack>

        {/* Floating Frosted-Glass Action Pill Bar */}
        <Box
          component="nav"
          aria-label="Invitation Quick Actions"
          sx={{
            position: "fixed",
            bottom: "calc(14px + env(safe-area-inset-bottom))",
            left: "50%",
            transform: "translateX(-50%)",
            width: "calc(100% - 20px)",
            maxWidth: 540,
            zIndex: 1200,
            display: "flex",
            borderRadius: "999px",
            bgcolor: "rgba(31, 42, 34, 0.58)",
            backdropFilter: "blur(20px) saturate(180%)",
            WebkitBackdropFilter: "blur(20px) saturate(180%)",
            border: "1px solid rgba(255, 248, 237, 0.28)",
            boxShadow: "0 12px 32px rgba(10, 14, 11, 0.28)",
            py: 0.65,
            px: 1,
            overflow: "visible",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {[
            {
              label: side === "groom" ? "Groom" : "Bride",
              icon: <Crown size={18} />,
              component: RouterLink as React.ElementType,
              to: side === "groom" ? ROUTES.inviteBride : ROUTES.inviteGroom,
            },
            {
              label: copied ? "Copied" : "Copy",
              icon: copied ? <Check size={18} /> : <Copy size={18} />,
              onClick: () => void handleCopyLink(),
            },
            {
              label: pdfBusyAction === "download" ? "Saving" : "Download",
              disabled: pdfBusyAction !== null,
              icon:
                pdfBusyAction === "download" ? (
                  <CircularProgress size={16} color="inherit" />
                ) : (
                  <Download size={18} />
                ),
              onClick: () => void handleDownloadPdf(),
            },
            {
              label: "Home",
              hideLabel: true,
              icon: (
                <Box
                  sx={{
                    width: { xs: 56, sm: 62 },
                    height: { xs: 56, sm: 62 },
                    my: "-14px",
                    borderRadius: "50%",
                    overflow: "hidden",
                    border: "2.5px solid #AA7A32",
                    boxShadow:
                      "0 0 0 3px rgba(31, 42, 34, 0.8), 0 8px 22px rgba(0, 0, 0, 0.35)",
                    flexShrink: 0,
                    transition: "transform 200ms ease",
                    "&:hover": {
                      transform: "scale(1.06)",
                    },
                  }}
                >
                  <Box
                    component="img"
                    src={resolveAssetUrl(
                      "/images/rahul-ankita-our-dream-world-invitation-backdrop.webp",
                    )}
                    alt="Rahul & Ankita"
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "center center",
                      transform: "scale(6.2)",
                      transformOrigin: "56% 48%",
                      display: "block",
                    }}
                  />
                </Box>
              ),
              component: RouterLink as React.ElementType,
              to: ROUTES.home,
            },
            {
              label: "Location",
              icon: <MapPin size={18} />,
              onClick: () => setLocationDialogOpen(true),
            },
            {
              label: pdfBusyAction === "whatsapp" ? "Sharing" : "WhatsApp",
              disabled: pdfBusyAction !== null,
              icon:
                pdfBusyAction === "whatsapp" ? (
                  <CircularProgress size={16} color="inherit" />
                ) : (
                  <Box
                    component="svg"
                    viewBox="0 0 24 24"
                    sx={{ width: 18, height: 18 }}
                    fill="currentColor"
                  >
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.12c-.25.7-1.45 1.34-2 1.42-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.29-5.07-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.85 2.07.92 2.22.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.17-.32.39-.45.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.66 2.06 1.14 1.02 2.1 1.33 2.4 1.48.3.15.47.12.65-.08.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.34.07.12.07.7-.18 1.4z" />
                  </Box>
                ),
              onClick: () => void handleSharePdf("whatsapp"),
            },
            {
              label: pdfBusyAction === "native" ? "Sharing" : "Share",
              disabled: pdfBusyAction !== null,
              icon:
                pdfBusyAction === "native" ? (
                  <CircularProgress size={16} color="inherit" />
                ) : (
                  <Send
                    size={18}
                    style={{ transform: "translate(-1px, 1px)" }}
                  />
                ),
              onClick: () => void handleSharePdf("native"),
            },
          ].map((action) => (
            <Button
              key={action.label}
              variant="text"
              aria-label={action.label}
              disabled={"disabled" in action ? Boolean(action.disabled) : false}
              {...(action.component
                ? { component: action.component, to: action.to }
                : {})}
              onClick={action.onClick}
              sx={{
                minWidth: 0,
                flex: action.hideLabel ? "0 0 auto" : 1,
                py: action.hideLabel ? 0 : 0.85,
                px: action.hideLabel ? 0 : 0.25,
                mx: action.hideLabel ? { xs: 0.5, sm: 0.75 } : 0,
                borderRadius: "999px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 0.25,
                color: action.label === "Copied" ? "#F5E3BC" : "#FFF8ED",
                "&:hover": {
                  bgcolor: action.hideLabel
                    ? "transparent"
                    : "rgba(255, 248, 237, 0.14)",
                  color: "#F5E3BC",
                },
              }}
            >
              {action.icon}
              {!action.hideLabel ? (
                <Typography
                  variant="caption"
                  sx={{
                    fontSize: "0.56rem",
                    fontWeight: 600,
                    letterSpacing: "0.02em",
                    lineHeight: 1.1,
                    textTransform: "none",
                  }}
                >
                  {action.label}
                </Typography>
              ) : null}
            </Button>
          ))}
        </Box>
      </Box>
      <ShareLocationDialog
        open={locationDialogOpen}
        onClose={() => setLocationDialogOpen(false)}
        coupleHeading={side === "bride" ? "Ankita & Rahul" : "Rahul & Ankita"}
        weddingStoryUrl={publicSiteUrl}
        venues={shareVenueOptions}
      />
      <FollowInstagramDialog
        open={instagramDialogOpen}
        onClose={() => setInstagramDialogOpen(false)}
      />
      <ShareWebsiteDialog
        open={websiteShareOpen}
        onClose={() => setWebsiteShareOpen(false)}
        lockedSide={side}
        inviteUrl={websiteUrl}
      />
    </Box>
  );
};
