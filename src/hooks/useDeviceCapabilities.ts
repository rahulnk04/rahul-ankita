import { useEffect, useState } from 'react';

export interface DeviceCapabilities {
  hasWebGL: boolean;
  isCoarsePointer: boolean;
}

function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }

  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

/**
 * Evaluates client rendering capabilities for progressive 3D/motion enhancement.
 */
export function useDeviceCapabilities(): DeviceCapabilities {
  const [capabilities, setCapabilities] = useState<DeviceCapabilities>(() => ({
    hasWebGL: detectWebGLSupport(),
    isCoarsePointer:
      typeof window !== 'undefined' && window.matchMedia
        ? window.matchMedia('(pointer: coarse)').matches
        : false,
  }));

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) {
      return undefined;
    }

    const pointerQuery = window.matchMedia('(pointer: coarse)');
    const handlePointerChange = (event: MediaQueryListEvent) => {
      setCapabilities((prev) => ({ ...prev, isCoarsePointer: event.matches }));
    };

    pointerQuery.addEventListener('change', handlePointerChange);
    return () => {
      pointerQuery.removeEventListener('change', handlePointerChange);
    };
  }, []);

  return capabilities;
}
