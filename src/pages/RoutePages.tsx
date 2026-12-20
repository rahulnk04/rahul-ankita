import React from 'react';
import { INVITATION_JOURNEYS, WEDDING_META } from '../content';
import { RoutePlaceholder } from './RoutePlaceholder';

export const HomePage: React.FC = () => (
  <RoutePlaceholder
    title={WEDDING_META.coupleDisplayName}
    subtitle={WEDDING_META.tagline}
  />
);

export const InviteSelectorPage: React.FC = () => (
  <RoutePlaceholder
    title="Choose Your Invitation"
    subtitle="Select the Groom's or Bride's family invitation journey."
  />
);

export const GroomInvitePage: React.FC = () => (
  <RoutePlaceholder
    title={INVITATION_JOURNEYS.groom.eyebrow}
    subtitle={INVITATION_JOURNEYS.groom.subheadline}
  />
);

export const BrideInvitePage: React.FC = () => (
  <RoutePlaceholder
    title={INVITATION_JOURNEYS.bride.eyebrow}
    subtitle={INVITATION_JOURNEYS.bride.subheadline}
  />
);

export const CouplePage: React.FC = () => (
  <RoutePlaceholder title="Meet the Couple" />
);

export const OurStoryPage: React.FC = () => (
  <RoutePlaceholder title="Our Story" />
);

export const FamiliesPage: React.FC = () => (
  <RoutePlaceholder title="Our Families" />
);

export const GroomFamilyPage: React.FC = () => (
  <RoutePlaceholder title="Groom's Family Directory" />
);

export const BrideFamilyPage: React.FC = () => (
  <RoutePlaceholder title="Bride's Family Directory" />
);

export const EventsPage: React.FC = () => (
  <RoutePlaceholder title="Wedding Events" />
);

export const VenuesPage: React.FC = () => (
  <RoutePlaceholder title="Venues & Directions" />
);

export const GalleryPage: React.FC = () => (
  <RoutePlaceholder title="Photo Gallery" />
);

export const FilmsPage: React.FC = () => (
  <RoutePlaceholder title="Wedding Films & Reels" />
);

export const RsvpPage: React.FC = () => (
  <RoutePlaceholder title="RSVP" />
);

export const FaqPage: React.FC = () => (
  <RoutePlaceholder title="Frequently Asked Questions" />
);

export const ThankYouPage: React.FC = () => (
  <RoutePlaceholder title="Thank You" />
);

export const NotFoundPage: React.FC = () => (
  <RoutePlaceholder
    title="Page Not Found"
    subtitle="The requested page could not be found."
  />
);
