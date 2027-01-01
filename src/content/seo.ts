export const SITE_ORIGIN = "https://rahul-ankita.jivico.in";

export interface RouteSeoMeta {
  title: string;
  description: string;
  canonical: string;
  ogImage: string;
  ogImageAlt: string;
}

export const ROUTE_SEO: Record<
  "home" | "invite" | "inviteGroom" | "inviteBride",
  RouteSeoMeta
> = {
  home: {
    title: "Rahul & Ankita Wedding | 29 Jan 2027 · Odisha",
    description:
      "Celebrate the wedding of Rahul Ranjan Nayak (Lucky) and Ankita Behera (Pooja) on 29 January 2027 in Bhubaneswar and Jajpur, Odisha, India.",
    canonical: `${SITE_ORIGIN}/`,
    ogImage:
      "https://raw.githubusercontent.com/rahulnk04/rahul-ankita-assets/main/images/rahul-ranjan-nayak-ankita-behera-wedding-og-preview.jpg",
    ogImageAlt:
      "Rahul Ranjan Nayak and Ankita Behera wedding invitation portrait",
  },
  invite: {
    title: "Wedding Invitations | Rahul & Ankita · 29 Jan 2027",
    description:
      "View the Groom's side and Bride's side wedding invitations, ceremony timings, and venue directions for Rahul & Ankita's wedding in Odisha.",
    canonical: `${SITE_ORIGIN}/invite`,
    ogImage:
      "https://raw.githubusercontent.com/rahulnk04/rahul-ankita-assets/main/images/rahul-ankita-our-dream-world-invitation-backdrop.webp",
    ogImageAlt: "Rahul and Ankita wedding invitation backdrop",
  },
  inviteGroom: {
    title: "Groom's Wedding Invitation | Rahul & Ankita",
    description:
      "Formal Groom's side wedding invitation from Sri Rabi Narayan Nayak & Srimati Rashmi Rekha Nayak for Rahul (Lucky) & Ankita (Pooja), with video invite & venues.",
    canonical: `${SITE_ORIGIN}/invite/groom`,
    ogImage:
      "https://raw.githubusercontent.com/rahulnk04/rahul-ankita-assets/main/images/couple/rahul-ranjan-nayak-lucky-ankita-behera-groom-forest-portrait.webp",
    ogImageAlt:
      "Rahul Ranjan Nayak (Lucky), groom of Ankita Behera (Pooja), smiling in a navy suit forest portrait",
  },
  inviteBride: {
    title: "Bride's Wedding Invitation | Ankita & Rahul",
    description:
      "Formal Bride's side wedding invitation from Sri Gautam Behera & Srimati Anupama Behera for Ankita (Pooja) & Rahul (Lucky), with ceremony schedule & venues.",
    canonical: `${SITE_ORIGIN}/invite/bride`,
    ogImage:
      "https://raw.githubusercontent.com/rahulnk04/rahul-ankita-assets/main/images/couple/ankita-behera-pooja-rahul-ranjan-nayak-bride-forest-portrait.webp",
    ogImageAlt:
      "Ankita Behera (Pooja), bride of Rahul Ranjan Nayak (Lucky), smiling in a sunlit forest portrait",
  },
};

export function formatCoupleImageAlt(description?: string): string {
  return description
    ? description
    : "Rahul Ranjan Nayak and Ankita Behera wedding photograph";
}
