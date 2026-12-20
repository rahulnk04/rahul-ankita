import React from 'react';
import { MotionConfig } from 'motion/react';

export interface MotionProviderProps {
  children: React.ReactNode;
}

/**
 * Global Motion for React configuration respecting user reduced-motion preferences.
 */
export const MotionProvider: React.FC<MotionProviderProps> = ({ children }) => {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
};
