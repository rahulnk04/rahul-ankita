import type { FamilySide, InvitationJourney } from './types';

export const INVITATION_JOURNEYS: Record<FamilySide, InvitationJourney> = {
  groom: {
    side: 'groom',
    route: '/invite/groom',
    eyebrow: "From the Groom's Family",
    headline: 'Rahul & Ankita',
    subheadline:
      'Together with the blessings of Sri Rabi Narayan & Srimati Rashmi Rekha and family, we warmly invite you to celebrate the wedding of Rahul (Lucky).',
    hostLine: 'Hosted by the Groom’s Family — Bhubaneswar, Odisha',
    featuredEventId: 'groom-haldi-mehendi',
    sharedEventIds: ['wedding', 'reception'],
    accentTone: 'ivory-gold',
  },
  bride: {
    side: 'bride',
    route: '/invite/bride',
    eyebrow: "From the Bride's Family",
    headline: 'Ankita & Rahul',
    subheadline:
      'Together with the blessings of Sri Gautham & Srimati Anupama and family, we warmly invite you to celebrate the wedding of Ankita (Pooja).',
    hostLine: 'Hosted by the Bride’s Family — Jajpur, Odisha',
    featuredEventId: 'bride-haldi-mehendi',
    sharedEventIds: ['wedding', 'reception'],
    accentTone: 'champagne-gold',
  },
};
