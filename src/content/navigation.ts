import type { NavigationItem } from './types';

export const SECTION_IDS = {
  top: 'top',
  couple: 'couple',
  ourStory: 'our-story',
  celebrations: 'celebrations',
  venues: 'venues',
  families: 'families',
  gallery: 'gallery',
  instagramGallery: 'instagram-gallery',
  memories: 'memories',
  invitation: 'invitation',
} as const;

export const ROUTES = {
  home: '/',
  invite: '/invite',
  inviteGroom: '/invite/groom',
  inviteBride: '/invite/bride',
} as const;

export const LEGACY_ROUTE_REDIRECTS: Record<string, string> = {
  '/couple': `/#${SECTION_IDS.couple}`,
  '/our-story': `/#${SECTION_IDS.ourStory}`,
  '/families': `/#${SECTION_IDS.families}`,
  '/family/groom': `/#${SECTION_IDS.families}`,
  '/family/bride': `/#${SECTION_IDS.families}`,
  '/events': `/#${SECTION_IDS.ourStory}`,
  '/venues': `/#${SECTION_IDS.venues}`,
  '/gallery': `/#${SECTION_IDS.gallery}`,
  '/films': `/#${SECTION_IDS.gallery}`,
  '/rsvp': `/#${SECTION_IDS.invitation}`,
  '/faq': `/#${SECTION_IDS.ourStory}`,
  '/thank-you': `/#${SECTION_IDS.invitation}`,
};

export const NAVIGATION_ITEMS: NavigationItem[] = [
  { label: 'Couple', path: `#${SECTION_IDS.couple}`, group: 'primary' },
  { label: 'Our Story', path: `#${SECTION_IDS.ourStory}`, group: 'primary' },
  { label: 'Celebrations', path: `#${SECTION_IDS.ourStory}`, group: 'primary' },
  { label: 'Venues', path: `#${SECTION_IDS.venues}`, group: 'primary' },
  { label: 'Families', path: `#${SECTION_IDS.families}`, group: 'primary' },
  { label: 'Gallery', path: `#${SECTION_IDS.gallery}`, group: 'primary' },
  { label: 'Memories', path: `#${SECTION_IDS.memories}`, group: 'primary' },
  { label: "Groom's Invite", path: ROUTES.inviteGroom, group: 'invitation' },
  { label: "Bride's Invite", path: ROUTES.inviteBride, group: 'invitation' },
];
