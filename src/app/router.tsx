import React, { Suspense, lazy } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { LEGACY_ROUTE_REDIRECTS, ROUTES } from "../content";
import { ScrollProvider } from "../experience/scroll/ScrollProvider";
import { InvitationLayout } from "../layouts/InvitationLayout";
import { MainLayout } from "../layouts/MainLayout";

const HomePage = lazy(() => import("../features/home/HomePage"));
const InviteSelectorPage = lazy(() =>
  import("../pages/RoutePages").then((m) => ({
    default: m.InviteSelectorPage,
  })),
);
const GroomInvitePage = lazy(() =>
  import("../pages/RoutePages").then((m) => ({ default: m.GroomInvitePage })),
);
const BrideInvitePage = lazy(() =>
  import("../pages/RoutePages").then((m) => ({ default: m.BrideInvitePage })),
);
const NotFoundPage = lazy(() =>
  import("../pages/RoutePages").then((m) => ({ default: m.NotFoundPage })),
);

export const AppRouter: React.FC = () => {
  return (
    <BrowserRouter>
      <ScrollProvider>
        <Suspense fallback={null}>
          <Routes>
            <Route element={<MainLayout />}>
              <Route path={ROUTES.home} element={<HomePage />} />
            </Route>

            {/* Legacy multi-page routes redirect to their unified single-page sections */}
            {Object.entries(LEGACY_ROUTE_REDIRECTS).map(
              ([legacyPath, targetHash]) => (
                <Route
                  key={legacyPath}
                  path={legacyPath}
                  element={<Navigate to={targetHash} replace />}
                />
              ),
            )}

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
