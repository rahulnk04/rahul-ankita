export type FamilySide = "groom" | "bride";

export type EventStatus = "completed" | "upcoming";

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Venue {
  id: string;
  name: string;
  areaLabel: string;
  /**
   * Full address is only exposed publicly when isPublicAddressApproved is true.
   * Residential addresses remain withheld until explicit family approval.
   */
  publicAddress?: string;
  coordinates?: Coordinates;
  googleMapsUrl?: string;
  facebookUrl?: string;
  isResidential: boolean;
  isPublicAddressApproved: boolean;
  privacyNote?: string;
}

export interface WeddingEvent {
  id: string;
  title: string;
  side: FamilySide | "shared";
  dateISO: string;
  displayDate: string;
  displayTime: string;
  status: EventStatus;
  venueId: string;
  notes?: string;
}

export interface PersonProfile {
  id: string;
  name: string;
  nickname: string;
  side: FamilySide;
  roleTitle: string;
  profession: string;
  bio?: string;
  photoUrl?: string;
  photoAlt?: string;
}

export interface CoupleStoryMilestone {
  id: string;
  title: string;
  dateLabel: string;
  description: string;
  isPending?: boolean;
}

export interface FamilyMember {
  id: string;
  name: string;
  ext?: string;
  relationship: string;
  status?: "late" | "living";
  photoUrl?: string;
}

export interface CousinCouple {
  id: string;
  cousin: string;
  spouse: string;
  photoUrl?: string;
  spousePhotoUrl?: string;
}

export interface PetMember {
  id: string;
  name: string;
  relationship: string;
  notes?: string;
  photoUrl?: string;
}

export interface FamilyDirectory {
  side: FamilySide;
  title: string;
  coreFamily: FamilyMember[];
  grandparents: FamilyMember[];
  paternalExtended?: FamilyMember[];
  maternalExtended?: FamilyMember[];
  unclesAndAunts?: FamilyMember[];
  directCousinsWithSpouses?: CousinCouple[];
  otherCousins: string[];
  otherCousinPhotos?: Record<string, string>;
  cousinsChildren?: FamilyMember[];
  otherExtendedFamily?: string[];
  otherExtendedFamilyPhotos?: Record<string, string>;
  pets?: PetMember[];
  pendingItems: string[];
}

export interface InvitationJourney {
  side: FamilySide;
  route: `/invite/${FamilySide}`;
  eyebrow: string;
  headline: string;
  subheadline: string;
  hostLine: string;
  featuredEventId: string;
  sharedEventIds: string[];
  accentTone: "ivory-gold" | "champagne-gold";
}

export interface GalleryItem {
  id: string;
  category: "pre-wedding" | "engagement" | "family";
  title: string;
  thumbnailUrl?: string;
  fullUrl?: string;
  alt: string;
  isPending: boolean;
}

export interface FilmItem {
  id: string;
  category: "film" | "reel" | "highlight";
  title: string;
  posterUrl?: string;
  videoUrl?: string;
  isPending: boolean;
}

export interface AudioTrack {
  id: string;
  title: string;
  artist?: string;
  src?: string;
  youtubeVideoId?: string;
  startAtSeconds?: number;
  endAtSeconds?: number;
  loopFromSeconds?: number;
  isPending: boolean;
}

export interface SocialMediaItem {
  id: string;
  platform: "instagram";
  kind: "reel" | "post" | "carousel";
  url: string;
  title: string;
  featuredInOpening?: boolean;
  isPending?: boolean;
}

export interface NavigationItem {
  label: string;
  path: string;
  group: "primary" | "invitation" | "family" | "utility";
}
