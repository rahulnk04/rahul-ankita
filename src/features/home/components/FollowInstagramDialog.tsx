import React from "react";
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import { ExternalLink, X } from "lucide-react";

export const InstagramIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 18,
  color = "currentColor",
}) => (
  <Box
    component="svg"
    viewBox="0 0 24 24"
    sx={{ width: size, height: size, flexShrink: 0, color }}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </Box>
);

export interface FollowInstagramDialogProps {
  open: boolean;
  onClose: () => void;
}

const INSTAGRAM_PROFILES = [
  {
    name: "Rahul Ranjan Nayak",
    handle: "@rahulnk04",
    role: "Groom",
    url: "https://www.instagram.com/rahulnk04/",
  },
  {
    name: "Ankita Behera",
    handle: "@scarlett.ankita",
    role: "Bride",
    url: "https://www.instagram.com/scarlett.ankita/",
  },
];

export const FollowInstagramDialog: React.FC<FollowInstagramDialogProps> = ({
  open,
  onClose,
}) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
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
          <InstagramIcon size={19} color="#8E6222" />
          <Typography
            sx={{
              fontFamily: '"Cormorant Garamond", Georgia, serif',
              fontSize: "1.35rem",
              fontWeight: 600,
              color: "#2C1D11",
            }}
          >
            Follow Us on Instagram
          </Typography>
        </Stack>
        <IconButton
          size="small"
          onClick={onClose}
          aria-label="Close Instagram dialog"
        >
          <X size={18} />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ pt: 2.25, pb: 2.5 }}>
        <Typography
          sx={{
            fontSize: "0.92rem",
            color: "#5C4432",
            mb: 2,
            lineHeight: 1.55,
          }}
        >
          Join our wedding journey and celebrations — follow Rahul &amp; Ankita
          on Instagram for moments, stories, and updates.
        </Typography>

        <Stack spacing={1.5}>
          {INSTAGRAM_PROFILES.map((profile) => (
            <Box
              key={profile.handle}
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 1.5,
                p: 1.5,
                borderRadius: "12px",
                bgcolor: "#FFFDF9",
                border: "1px solid rgba(170, 122, 50, 0.28)",
              }}
            >
              <Box sx={{ minWidth: 0 }}>
                <Typography
                  sx={{
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "#8E6222",
                  }}
                >
                  {profile.role}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: '"Cormorant Garamond", Georgia, serif',
                    fontSize: "1.12rem",
                    fontWeight: 600,
                    color: "#2C1D11",
                    lineHeight: 1.25,
                  }}
                >
                  {profile.name}
                </Typography>
                <Typography sx={{ fontSize: "0.84rem", color: "#6F5B4B" }}>
                  {profile.handle}
                </Typography>
              </Box>

              <Button
                component="a"
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                variant="contained"
                size="small"
                endIcon={<ExternalLink size={14} />}
                sx={{
                  flexShrink: 0,
                  borderRadius: "999px",
                  px: 2,
                  textTransform: "none",
                  fontWeight: 600,
                  bgcolor: "#8E6222",
                  color: "#FFFDF9",
                  "&:hover": { bgcolor: "#744F1A" },
                }}
              >
                Follow
              </Button>
            </Box>
          ))}
        </Stack>
      </DialogContent>
    </Dialog>
  );
};
