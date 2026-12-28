import React, { useEffect, useRef, useState } from "react";
import {
  Box,
  Button,
  CircularProgress,
  Stack,
  Typography,
} from "@mui/material";
import { ExternalLink } from "lucide-react";

declare global {
  interface Window {
    instgrm?: {
      Embeds?: {
        process: () => void;
      };
    };
  }
}

const INSTAGRAM_EMBED_SCRIPT_URL = "https://www.instagram.com/embed.js";
let embedScriptPromise: Promise<void> | null = null;

function loadInstagramEmbedScript(): Promise<void> {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return Promise.reject(new Error("No DOM environment"));
  }
  if (window.instgrm?.Embeds) {
    return Promise.resolve();
  }
  if (embedScriptPromise) {
    return embedScriptPromise;
  }

  embedScriptPromise = new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${INSTAGRAM_EMBED_SCRIPT_URL}"]`,
    );
    if (existing) {
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener(
        "error",
        () => reject(new Error("Instagram script failed")),
        {
          once: true,
        },
      );
      return;
    }

    const script = document.createElement("script");
    script.src = INSTAGRAM_EMBED_SCRIPT_URL;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => {
      embedScriptPromise = null;
      reject(new Error("Instagram script failed to load"));
    };
    document.body.appendChild(script);
  });

  return embedScriptPromise;
}

export interface InstagramEmbedProps {
  url: string;
  title?: string;
  maxWidth?: number | string;
}

/**
 * Isolated official Instagram embed component.
 * Loads Instagram's embed.js lazily on mount (singleton), preserves attribution,
 * never autoplays sound, and falls back gracefully if embedding is blocked or unavailable.
 */
export const InstagramEmbed: React.FC<InstagramEmbedProps> = ({
  url,
  title = "Instagram Reel",
  maxWidth = 340,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "fallback">(
    "loading",
  );

  useEffect(() => {
    let active = true;
    let observer: MutationObserver | null = null;

    const checkForIframe = () => {
      if (!active) return false;
      const hasIframe = Boolean(containerRef.current?.querySelector("iframe"));
      if (hasIframe) {
        setStatus("ready");
        observer?.disconnect();
      }
      return hasIframe;
    };

    if (containerRef.current && typeof MutationObserver !== "undefined") {
      observer = new MutationObserver(() => {
        checkForIframe();
      });
      observer.observe(containerRef.current, {
        childList: true,
        subtree: true,
      });
    }

    const timeoutId = window.setTimeout(() => {
      if (active && !checkForIframe()) {
        setStatus("fallback");
      }
    }, 6500);

    loadInstagramEmbedScript()
      .then(() => {
        if (!active) return;
        window.instgrm?.Embeds?.process();
        checkForIframe();
      })
      .catch(() => {
        if (active) {
          setStatus("fallback");
        }
      });

    return () => {
      active = false;
      observer?.disconnect();
      window.clearTimeout(timeoutId);
    };
  }, [url]);

  return (
    <Box
      ref={containerRef}
      sx={{
        position: "relative",
        width: "100%",
        maxWidth,
        mx: "auto",
        bgcolor: "background.paper",
        border: "1px solid",
        borderColor: "divider",
        p: 1,
        boxShadow: "0 18px 46px rgba(41, 37, 31, 0.10)",
      }}
    >
      {status === "loading" ? (
        <Stack
          spacing={1.5}
          sx={{
            alignItems: "center",
            justifyContent: "center",
            minHeight: 360,
            bgcolor: "background.default",
            p: 3,
            textAlign: "center",
          }}
        >
          <CircularProgress size={24} color="primary" />
          <Typography variant="caption" color="text.secondary">
            Loading {title}…
          </Typography>
        </Stack>
      ) : null}

      {status === "fallback" ? (
        <Stack
          spacing={2}
          sx={{
            alignItems: "center",
            justifyContent: "center",
            minHeight: 320,
            bgcolor: "background.default",
            border: "1px dashed",
            borderColor: "champagne.dark",
            p: 3,
            textAlign: "center",
          }}
        >
          <Typography variant="overline" color="primary.dark">
            Instagram Reel
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {title}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Preview unavailable in this browser or restricted by Instagram embed
            settings.
          </Typography>
          <Button
            component="a"
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            variant="outlined"
            color="primary"
            size="small"
            endIcon={<ExternalLink size={14} />}
          >
            Watch on Instagram
          </Button>
        </Stack>
      ) : null}

      <Box
        sx={{
          display: status === "fallback" ? "none" : "block",
          overflow: "hidden",
          "& .instagram-media": {
            margin: "0 auto !important",
            minWidth: "100% !important",
            width: "100% !important",
            border: "none !important",
            boxShadow: "none !important",
          },
        }}
      >
        <blockquote
          className="instagram-media"
          data-instgrm-permalink={url}
          data-instgrm-version="14"
        >
          <a href={url} target="_blank" rel="noopener noreferrer">
            {title}
          </a>
        </blockquote>
      </Box>

      <Stack
        direction="row"
        sx={{
          mt: 1,
          px: 1,
          py: 0.5,
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "1px solid",
          borderColor: "divider",
        }}
      >
        <Typography variant="caption" color="text.secondary">
          Instagram
        </Typography>
        <Button
          component="a"
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          variant="text"
          color="primary"
          size="small"
          endIcon={<ExternalLink size={12} />}
          sx={{ py: 0.25, px: 1, fontSize: "0.7rem" }}
        >
          Open Original
        </Button>
      </Stack>
    </Box>
  );
};
