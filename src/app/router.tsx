import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ROUTES } from '../content';
import { ScrollProvider } from '../experience/scroll/ScrollProvider';
import { InvitationLayout } from '../layouts/InvitationLayout';
import { MainLayout } from '../layouts/MainLayout';

const HomePage = lazy(() => import('../features/home/HomePage'));
const InviteSelectorPage = lazy(() =>
  import('../pages/RoutePages').then((m) => ({ default: m.InviteSelectorPage }))
);
const GroomInvitePage = lazy(() =>
  import('../pages/RoutePages').then((m) => ({ default: m.GroomInvitePage }))
);
const BrideInvitePage = lazy(() =>
  import('../pages/RoutePages').then((m) => ({ default: m.BrideInvitePage }))
);
const CouplePage = lazy(() =>
  import('../pages/RoutePages').then((m) => ({ default: m.CouplePage }))
);
const OurStoryPage = lazy(() =>
  import('../pages/RoutePages').then((m) => ({ default: m.OurStoryPage }))
);
const FamiliesPage = lazy(() =>
  import('../pages/RoutePages').then((m) => ({ default: m.FamiliesPage }))
);
const GroomFamilyPage = lazy(() =>
  import('../pages/RoutePages').then((m) => ({ default: m.GroomFamilyPage }))
);
const BrideFamilyPage = lazy(() =>
  import('../pages/RoutePages').then((m) => ({ default: m.BrideFamilyPage }))
);
const EventsPage = lazy(() =>
  import('../pages/RoutePages').then((m) => ({ default: m.EventsPage }))
);
const VenuesPage = lazy(() =>
  import('../pages/RoutePages').then((m) => ({ default: m.VenuesPage }))
);
const GalleryPage = lazy(() =>
  import('../pages/RoutePages').then((m) => ({ default: m.GalleryPage }))
);
const FilmsPage = lazy(() =>
  import('../pages/RoutePages').then((m) => ({ default: m.FilmsPage }))
);
const RsvpPage = lazy(() =>
  import('../pages/RoutePages').then((m) => ({ default: m.RsvpPage }))
);
const FaqPage = lazy(() =>
  import('../pages/RoutePages').then((m) => ({ default: m.FaqPage }))
);
const ThankYouPage = lazy(() =>
  import('../pages/RoutePages').then((m) => ({ default: m.ThankYouPage }))
);
const NotFoundPage = lazy(() =>
  import('../pages/RoutePages').then((m) => ({ default: m.NotFoundPage }))
);

export const AppRouter: React.FC = () => {
  return (
    <BrowserRouter>
      <ScrollProvider>
        <Suspense fallback={null}>
          <Routes>
            <Route element={<MainLayout />}>
              <Route path={ROUTES.home} element={<HomePage />} />
              <Route path={ROUTES.couple} element={<CouplePage />} />
              <Route path={ROUTES.ourStory} element={<OurStoryPage />} />
              <Route path={ROUTES.families} element={<FamiliesPage />} />
              <Route path={ROUTES.familyGroom} element={<GroomFamilyPage />} />
              <Route path={ROUTES.familyBride} element={<BrideFamilyPage />} />
              <Route path={ROUTES.events} element={<EventsPage />} />
              <Route path={ROUTES.venues} element={<VenuesPage />} />
              <Route path={ROUTES.gallery} element={<GalleryPage />} />
              <Route path={ROUTES.films} element={<FilmsPage />} />
              <Route path={ROUTES.rsvp} element={<RsvpPage />} />
              <Route path={ROUTES.faq} element={<FaqPage />} />
              <Route path={ROUTES.thankYou} element={<ThankYouPage />} />
            </Route>

            <Route element={<InvitationLayout />}>
              <Route path={ROUTES.invite} element={<InviteSelectorPage />} />
            </Route>

            <Route element={<InvitationLayout side="groom" />}>
              <Route path={ROUTES.inviteGroom} element={<GroomInvitePage />} />
            </Route>

            <Route element={<InvitationLayout side="bride" />}>
              <Route path={ROUTES.inviteBride} element={<BrideInvitePage />} />
            </Route>

            <Route element={<MainLayout />}>
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </Suspense>
      </ScrollProvider>
    </BrowserRouter>
  );
};
