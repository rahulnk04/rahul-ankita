import type {
  AudioTrack,
  FilmItem,
  GalleryItem,
  SocialMediaItem,
} from "./types";
import { formatCoupleImageAlt } from "./seo";

export const ASSETS_BASE_URL =
  "https://raw.githubusercontent.com/rahulnk04/rahul-ankita-assets/main";

export const VIDEO_CDN_BASE_URL =
  "https://cdn.jsdelivr.net/gh/rahulnk04/rahul-ankita-assets@794812f";

export const PDF_CDN_BASE_URL =
  "https://cdn.jsdelivr.net/gh/rahulnk04/rahul-ankita-assets@main";

export function resolveAssetUrl(path: string): string {
  if (!path) return path;
  if (/^https?:\/\//i.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${ASSETS_BASE_URL}${normalized}`;
}

export function resolveVideoUrl(path: string): string {
  if (!path) return path;
  if (/^https?:\/\//i.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${VIDEO_CDN_BASE_URL}${normalized}`;
}

export function resolvePdfUrl(path: string): string {
  if (!path) return path;
  if (/^https?:\/\//i.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${PDF_CDN_BASE_URL}${normalized}`;
}

export const INVITATION_REEL_URL = "https://www.instagram.com/p/Dg7PJm2tgeT/";

/**
 * Permanent GitHub raw media asset configuration.
 */
export const EXPERIMENTAL_INVITATION_REEL_POC = {
  isExperimental: false,
  isExpiring: false,
  originalUrl: INVITATION_REEL_URL,
  posterUrl: `${ASSETS_BASE_URL}/images/rahul-ankita-invitation-envelope-card.webp`,
  videoUrl: `${ASSETS_BASE_URL}/AQP0Gcl3hF0ZQEBwec_MWv5PN5LCi7tsRJ52_DgGz9i4EIzpKAw58q56jRYHMcbUfR83UBOuZNzDiaH_RN7efhS07PFAaQ4Ryl_sjUA.mp4`,
} as const;

export const SOCIAL_MEDIA_ITEMS: SocialMediaItem[] = [
  {
    id: "ig-post-1",
    platform: "instagram",
    kind: "carousel",
    url: "https://www.instagram.com/p/DhFuluHE8Yj/?img_index=1",
    title: "Rahul & Ankita — Pre-Wedding Carousel I",
    isPending: false,
  },
  {
    id: "ig-post-2",
    platform: "instagram",
    kind: "carousel",
    url: "https://www.instagram.com/p/DhIVsEjk70_/?img_index=1",
    title: "Rahul & Ankita — Our Dream World",
    isPending: false,
  },
  {
    id: "ig-post-3",
    platform: "instagram",
    kind: "carousel",
    url: "https://www.instagram.com/p/DhHdHYOE4fz/?img_index=1",
    title: "Rahul & Ankita — Pre-Wedding Carousel II",
    isPending: false,
  },
  {
    id: "ig-post-4",
    platform: "instagram",
    kind: "carousel",
    url: "https://www.instagram.com/p/DhBQlXrGLEP/?img_index=1",
    title: "Rahul & Ankita — Engagement Moments",
    isPending: false,
  },
  {
    id: "ig-post-5",
    platform: "instagram",
    kind: "post",
    url: "https://www.instagram.com/p/Dg-wwJgzxNdWWKHv8WXcs_av-QHPyuqJtr8hjU0/",
    title: "Rahul & Ankita — Shared Memory",
    isPending: true,
  },
  {
    id: "ig-post-6",
    platform: "instagram",
    kind: "reel",
    url: INVITATION_REEL_URL,
    title: "Rahul & Ankita — Featured Invitation Reel",
    featuredInOpening: true,
    isPending: false,
  },
];

export const HERO_MEDIA = {
  backdropUrl:
    "/images/couple/rahul-ranjan-nayak-ankita-behera-odisha-hero.webp",
  portraitUrl:
    "/images/rahul-ranjan-nayak-ankita-behera-forest-walk-portrait.webp",
  closingBackdropUrl:
    "/images/couple/rahul-ranjan-nayak-ankita-behera-wedding-reception.webp",
  celebrationsBackdropUrl:
    "/images/couple/rahul-ranjan-nayak-ankita-behera-celebrations.webp",
  storyPrimaryUrl:
    "/images/couple/rahul-ranjan-nayak-ankita-behera-pre-wedding-story.webp",
  storySecondaryUrl: "/images/couple/rahul-ankita-two-hearts-editorial.webp",
  familiesAccentUrl:
    "/images/couple/rahul-ankita-family-love-jajpur-portrait.webp",
} as const;

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "pre-wedding-1",
    category: "pre-wedding",
    title: "Sunlit Forest Path",
    thumbnailUrl:
      "/images/couple/rahul-ranjan-nayak-ankita-behera-wedding-reception.webp",
    fullUrl:
      "/images/couple/rahul-ranjan-nayak-ankita-behera-wedding-reception.webp",
    alt: formatCoupleImageAlt(
      "Rahul and Ankita holding hands on a sunlit forest path",
    ),
    isPending: false,
  },
  {
    id: "pre-wedding-2",
    category: "pre-wedding",
    title: "By the Waterfall",
    thumbnailUrl:
      "/images/couple/rahul-ankita-engagement-milestone-portrait.webp",
    fullUrl: "/images/couple/rahul-ankita-engagement-milestone-portrait.webp",
    alt: formatCoupleImageAlt("Rahul and Ankita together beside a waterfall"),
    isPending: false,
  },
  {
    id: "pre-wedding-3",
    category: "pre-wedding",
    title: "Paper Planes & Promises",
    thumbnailUrl:
      "/images/couple/ankita-pooja-rahul-lucky-haldi-celebration.webp",
    fullUrl: "/images/couple/ankita-pooja-rahul-lucky-haldi-celebration.webp",
    alt: formatCoupleImageAlt(
      "Rahul and Ankita with paper airplanes on a tree-lined road",
    ),
    isPending: false,
  },
  {
    id: "pre-wedding-4",
    category: "pre-wedding",
    title: "Magical Souls",
    thumbnailUrl:
      "/images/couple/rahul-lucky-ankita-pooja-bhubaneswar-celebration.webp",
    fullUrl:
      "/images/couple/rahul-lucky-ankita-pooja-bhubaneswar-celebration.webp",
    alt: formatCoupleImageAlt("Rahul and Ankita waterfall editorial spread"),
    isPending: false,
  },
  {
    id: "pre-wedding-5",
    category: "pre-wedding",
    title: "Timeless Moments",
    thumbnailUrl: "/images/couple/rahul-ankita-odisha-waterfall-romance.webp",
    fullUrl: "/images/couple/rahul-ankita-odisha-waterfall-romance.webp",
    alt: formatCoupleImageAlt(
      "Rahul and Ankita monochrome and color waterfall diptych",
    ),
    isPending: false,
  },
  {
    id: "pre-wedding-6",
    category: "pre-wedding",
    title: "Always Choose You",
    thumbnailUrl:
      "/images/couple/rahul-ranjan-nayak-ankita-behera-celebrations.webp",
    fullUrl:
      "/images/couple/rahul-ranjan-nayak-ankita-behera-celebrations.webp",
    alt: formatCoupleImageAlt("Rahul and Ankita looking toward the waterfall"),
    isPending: false,
  },
  {
    id: "engagement-pending",
    category: "engagement",
    title: "Engagement Collection (10 December 2026)",
    alt: formatCoupleImageAlt("Engagement photographs pending upload"),
    isPending: true,
  },
  {
    id: "family-pending",
    category: "family",
    title: "Family Portraits",
    alt: "Family photographs pending consent and upload",
    isPending: true,
  },
];

export const FILM_ITEMS: FilmItem[] = [
  {
    id: "wedding-film-pending",
    category: "film",
    title: "Wedding Film & Highlights",
    isPending: true,
  },
];

export const AUDIO_TRACKS: AudioTrack[] = [
  {
    id: "wedding-background-theme",
    title: "Wedding Celebration Theme",
    youtubeVideoId: "ZQPhPyAb324",
    startAtSeconds: 63,
    endAtSeconds: 113,
    loopFromSeconds: 63,
    isPending: false,
  },
];
