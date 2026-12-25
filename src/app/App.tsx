import React from 'react';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { AppProviders } from './providers/AppProviders';
import { AppRouter } from './router';

export const App: React.FC = () => {
  return (
    <AppProviders>
      <AppRouter />
      <Analytics />
      <SpeedInsights />
    </AppProviders>
  );
};

export default App;
