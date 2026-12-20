import React, { Component, Suspense } from 'react';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference';

interface ErrorBoundaryState {
  hasError: boolean;
}

class ThreeErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export interface SceneBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  loadingFallback?: React.ReactNode;
}

/**
 * Progressive-enhancement boundary for lazy-loaded Three.js / React Three Fiber scenes.
 * Falls back gracefully when WebGL is unavailable, reduced motion is preferred, or a scene fails to load.
 */
export const SceneBoundary: React.FC<SceneBoundaryProps> = ({
  children,
  fallback = null,
  loadingFallback = null,
}) => {
  const { hasWebGL } = useDeviceCapabilities();
  const prefersReducedMotion = useReducedMotionPreference();

  if (!hasWebGL || prefersReducedMotion) {
    return <>{fallback}</>;
  }

  return (
    <ThreeErrorBoundary fallback={fallback}>
      <Suspense fallback={loadingFallback}>{children}</Suspense>
    </ThreeErrorBoundary>
  );
};
