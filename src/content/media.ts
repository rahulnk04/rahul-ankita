import type {
  AudioTrack,
  FilmItem,
  GalleryItem,
  SocialMediaItem,
} from "./types";

export const INVITATION_REEL_URL = "https://www.instagram.com/p/Dg7PJm2tgeT/";

/**
 * EXPERIMENTAL PROOF OF CONCEPT ONLY (Phase 4.2):
 * Temporary, expiring CDN URLs extracted from user-supplied Indown.io HTML.
 * Do not treat as permanent production media assets.
 */
export const EXPERIMENTAL_INVITATION_REEL_POC = {
  isExperimental: true,
  isExpiring: true,
  originalUrl: INVITATION_REEL_URL,
  posterUrl:
    "https://d4.indown.io/fetch?url=https%3A%2F%2Fscontent-lax3-1.cdninstagram.com%2Fv%2Ft51.82787-15%2F952518906_18586823332079629_7026989581699603557_n.jpg%3Fstp%3Ddst-jpg_e15_tt6%26_nc_cat%3D103%26_nc_map%3Durlgen_bucketless%26ig_cache_key%3DNDA1MTg5ODkyMDY0MjkzODc3MTE4NTg2ODIzMzI2MDc5NjI5.3-ccb7-5%26ccb%3D7-5%26_nc_sid%3D58cdad%26efg%3DeyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLnhwaWRyLjcyMC5zZHIudmlkZW9fdXNlcl9zZWxlY3RlZF90aHVtYm5haWwuQzMuIUFiQ1F0N2tIWG9XIn0%253D%26_nc_ohc%3Da2w4g6ZdBwUQ7kNvwF1VGvz%26_nc_oc%3DAdoN8ara-IYkBTdfCEkbc0owB1m1rSNFdgf9tjw9NjOcw-jzFUKiD_9DQ8ww6Iyb9u8%26_nc_zt%3D23%26_nc_ht%3Dscontent-lax3-1.cdninstagram.com%26_nc_gid%3DgW9og3KpM2Vmk7ZeiTYl0A%26_nc_ss%3D7bb02%26_nc_ct%3DFQQlBhUKLDwVCBUOJQQAAAA%26oh%3D00_AQVyijojtt68l82eIM37Cuh0iIH7NhDJM2OIYd37jAtNDg%26oe%3D6B2DB644&is_download=0&expires=1797773874&link=https%3A%2F%2Fwww.instagram.com%2Fp%2FDg7PJm2tgeT%2F&signature=a4ef1fa5406a0b632170ce7deb615f43a348ae86b122d29d09a00b91e078b282",
  videoUrl:
    "https://scontent-lax3-2.cdninstagram.com/o1/v/t2/f2/m86/AQP0Gcl3hF0ZQEBwec_MWv5PN5LCi7tsRJ52_DgGz9i4EIzpKAw58q56jRYHMcbUfR83UBOuZNzDiaH_RN7efhS07PFAaQ4Ryl_sjUA.mp4?_nc_cat=106&_nc_sid=5e9851&_nc_ht=scontent-lax3-2.cdninstagram.com&_nc_ohc=5bdufmC6pu8Q7kNvwHolNL8&efg=eyJ2ZW5jb2RlX3RhZyI6Inhwdl9wcm9ncmVzc2l2ZS5JTlNUQUdSQU0uQ0xJUFMuQzMuNzIwLmRhc2hfYmFzZWxpbmVfMV92MSIsInhwdl9hc3NldF9pZCI6MTQ4MDcxNjI3NzU1MzEyMiwiYXNzZXRfYWdlX2RheXMiOjYsInZpX3VzZWNhc2VfaWQiOjEwMDk5LCJkdXJhdGlvbl9zIjoyOSwidXJsZ2VuX3NvdXJjZSI6Ind3dyJ9&ccb=17-1&vs=74487accce65d3f1&_nc_vs=HBksFQIYUmlnX3hwdl9yZWVsc19wZXJtYW5lbnRfc3JfcHJvZC8wRkQwRjcxNEFFNUY0NUJFOUVFMTExRUY1MjBENTA4OV92aWRlb19kYXNoaW5pdC5tcDQVAALIARIAFQIYUWlnX3hwdl9wbGFjZW1lbnRfcGVybWFuZW50X3YyL0Q4MDIzNUM4M0JBOTRBNkY5MUY5NEQxQ0NGMDM0MTY1X2F1ZGlvX2Rhc2hpbml0Lm1wNBUCAsgBEgAoABgAGwOIB3VzZV9vaWwBMRJwcm9ncmVzc2l2ZV9yZWNpcGUBMRJjb3B5X3NhbXBsZV9ncm91cHMBMRUAACbE3-T7g62hBRUCKAJDMywXQD1cKPXCj1wYEmRhc2hfYmFzZWxpbmVfMV92MREAdf4HZeadAQA&_nc_gid=gW9og3KpM2Vmk7ZeiTYl0A&_nc_map=urlgen_bucketless&_nc_zt=28&_nc_ct=FQQlBhUKAA&_nc_enc=U8vToQbRRlZUpIKy2QTDiR2o38gLaBhzSrfgY5ANQ8KBiUifUoEeTlr3HCD8GjYYq7ugRSKyXnkG0-JJU9cBqRDAq7y0oPSREANapbEdiOrS56pngduJHENLtxE&oh=00_AQXSpVtCdCyp3Mzsznmi_FomKUH16HSOfVC8RQK6MSCY6w&oe=6B29C6CF",
} as const;

export const SOCIAL_MEDIA_ITEMS: SocialMediaItem[] = [
  {
    id: "invitation-featured-reel",
    platform: "instagram",
    kind: "reel",
    url: INVITATION_REEL_URL,
    title: "Rahul & Ankita — Featured Invitation Moment",
    featuredInOpening: true,
    isPending: false,
  },
];

export const HERO_MEDIA = {
  backdropUrl: "/images/dhivsejk70/slide-4.jpg",
  portraitUrl: "/images/couple-main-portrait.jpg",
  closingBackdropUrl: "/images/dhivsejk70/slide-1.jpg",
  celebrationsBackdropUrl: "/images/dhfuluhe8yj/slide-5.jpg",
  storyPrimaryUrl: "/images/dhfuluhe8yj/slide-1.jpg",
  storySecondaryUrl: "/images/dhivsejk70/slide-3.jpg",
  familiesAccentUrl: "/images/dhhdhyoe4fz/slide-1.jpg",
} as const;

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "pre-wedding-1",
    category: "pre-wedding",
    title: "Sunlit Forest Path",
    thumbnailUrl: "/images/dhivsejk70/slide-1.jpg",
    fullUrl: "/images/dhivsejk70/slide-1.jpg",
    alt: "Rahul and Ankita holding hands on a sunlit forest path",
    isPending: false,
  },
  {
    id: "pre-wedding-2",
    category: "pre-wedding",
    title: "By the Waterfall",
    thumbnailUrl: "/images/dhfuluhe8yj/slide-6.jpg",
    fullUrl: "/images/dhfuluhe8yj/slide-6.jpg",
    alt: "Rahul and Ankita together beside a waterfall",
    isPending: false,
  },
  {
    id: "pre-wedding-3",
    category: "pre-wedding",
    title: "Paper Planes & Promises",
    thumbnailUrl: "/images/dhhdhyoe4fz/slide-4.jpg",
    fullUrl: "/images/dhhdhyoe4fz/slide-4.jpg",
    alt: "Rahul and Ankita with paper airplanes on a tree-lined road",
    isPending: false,
  },
  {
    id: "pre-wedding-4",
    category: "pre-wedding",
    title: "Magical Souls",
    thumbnailUrl: "/images/dhfuluhe8yj/slide-2.jpg",
    fullUrl: "/images/dhfuluhe8yj/slide-2.jpg",
    alt: "Rahul and Ankita waterfall editorial spread",
    isPending: false,
  },
  {
    id: "pre-wedding-5",
    category: "pre-wedding",
    title: "Timeless Moments",
    thumbnailUrl: "/images/dhfuluhe8yj/slide-4.jpg",
    fullUrl: "/images/dhfuluhe8yj/slide-4.jpg",
    alt: "Rahul and Ankita monochrome and color waterfall diptych",
    isPending: false,
  },
  {
    id: "pre-wedding-6",
    category: "pre-wedding",
    title: "Always Choose You",
    thumbnailUrl: "/images/dhfuluhe8yj/slide-5.jpg",
    fullUrl: "/images/dhfuluhe8yj/slide-5.jpg",
    alt: "Rahul and Ankita looking toward the waterfall",
    isPending: false,
  },
  {
    id: "engagement-pending",
    category: "engagement",
    title: "Engagement Collection (10 December 2026)",
    alt: "Engagement photographs pending upload",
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
