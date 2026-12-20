import React from 'react';
import { CssBaseline, ThemeProvider } from '@mui/material';
import { MotionProvider } from '../../experience/animation/MotionProvider';
import { AudioProvider } from '../../experience/audio/AudioProvider';
import weddingTheme from '../../theme';

export interface AppProvidersProps {
  children: React.ReactNode;
}

/**
 * Root application providers for theme, motion, and persistent audio state.
 * ScrollProvider is mounted inside BrowserRouter so it can observe route changes.
 */
export const AppProviders: React.FC<AppProvidersProps> = ({ children }) => {
  return (
    <ThemeProvider theme={weddingTheme}>
      <CssBaseline />
      <MotionProvider>
        <AudioProvider>{children}</AudioProvider>
      </MotionProvider>
    </ThemeProvider>
  );
};
