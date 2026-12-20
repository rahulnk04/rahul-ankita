import type { NavigationItem } from './types';

export const ROUTES = {
  home: '/',
  invite: '/invite',
  inviteGroom: '/invite/groom',
  inviteBride: '/invite/bride',
  couple: '/couple',
  ourStory: '/our-story',
  families: '/families',
  familyGroom: '/family/groom',
  familyBride: '/family/bride',
  events: '/events',
  venues: '/venues',
  gallery: '/gallery',
  films: '/films',
  rsvp: '/rsvp',
  faq: '/faq',
  thankYou: '/thank-you',
} as const;

export const NAVIGATION_ITEMS: NavigationItem[] = [
  { label: 'Home', path: ROUTES.home, group: 'primary' },
  { label: 'Invitation', path: ROUTES.invite, group: 'invitation' },
  { label: "Groom's Invite", path: ROUTES.inviteGroom, group: 'invitation' },
  { label: "Bride's Invite", path: ROUTES.inviteBride, group: 'invitation' },
  { label: 'Couple', path: ROUTES.couple, group: 'primary' },
  { label: 'Our Story', path: ROUTES.ourStory, group: 'primary' },
  { label: 'Families', path: ROUTES.families, group: 'family' },
  { label: "Groom's Family", path: ROUTES.familyGroom, group: 'family' },
  { label: "Bride's Family", path: ROUTES.familyBride, group: 'family' },
  { label: 'Events', path: ROUTES.events, group: 'primary' },
  { label: 'Venues', path: ROUTES.venues, group: 'primary' },
  { label: 'Gallery', path: ROUTES.gallery, group: 'primary' },
  { label: 'Films', path: ROUTES.films, group: 'primary' },
  { label: 'RSVP', path: ROUTES.rsvp, group: 'utility' },
  { label: 'FAQ', path: ROUTES.faq, group: 'utility' },
  { label: 'Thank You', path: ROUTES.thankYou, group: 'utility' },
];
