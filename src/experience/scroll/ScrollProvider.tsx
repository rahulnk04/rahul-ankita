import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import Lenis from 'lenis';
import { useLocation } from 'react-router-dom';
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference';

export interface ScrollContextValue {
  isSmoothScrollActive: boolean;
  scrollToTop: (immediate?: boolean) => void;
  scrollToTarget: (target: string | HTMLElement, offset?: number) => void;
}

const ScrollContext = createContext<ScrollContextValue | undefined>(undefined);

export interface ScrollProviderProps {
  children: React.ReactNode;
}

/**
 * Centralized smooth-scrolling lifecycle manager powered by Lenis.
 * Automatically disables smooth interpolation when prefers-reduced-motion is enabled
 * and resets scroll position cleanly on route changes.
 */
export const ScrollProvider: React.FC<ScrollProviderProps> = ({ children }) => {
  const { pathname, hash } = useLocation();
  const prefersReducedMotion = useReducedMotionPreference();
  const lenisRef = useRef<Lenis | null>(null);
  const [isSmoothScrollActive, setIsSmoothScrollActive] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      setIsSmoothScrollActive(false);
      return undefined;
    }

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      touchMultiplier: 1.2,
    });
    lenisRef.current = lenis;
    setIsSmoothScrollActive(true);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
      setIsSmoothScrollActive(false);
    };
  }, [prefersReducedMotion]);

  const scrollToTop = useCallback(
    (immediate = true) => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: immediate || prefersReducedMotion });
        return;
      }
      if (typeof window !== 'undefined') {
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: immediate || prefersReducedMotion ? 'auto' : 'smooth',
        });
      }
    },
    [prefersReducedMotion]
  );

  const scrollToTarget = useCallback(
    (target: string | HTMLElement, offset = 0) => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, {
          offset,
          immediate: prefersReducedMotion,
        });
        return;
      }
      if (typeof window === 'undefined') {
        return;
      }
      const element =
        typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
      if (element) {
        const top = element.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({
          top,
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
        });
      }
    },
    [prefersReducedMotion]
  );

  useEffect(() => {
    if (hash) {
      const timer = window.setTimeout(() => {
        scrollToTarget(hash, -72);
      }, 120);
      return () => window.clearTimeout(timer);
    }
    scrollToTop(true);
    return undefined;
  }, [pathname, hash, scrollToTop, scrollToTarget]);

  const value = useMemo<ScrollContextValue>(
    () => ({
      isSmoothScrollActive,
      scrollToTop,
      scrollToTarget,
    }),
    [isSmoothScrollActive, scrollToTop, scrollToTarget]
  );

  return <ScrollContext.Provider value={value}>{children}</ScrollContext.Provider>;
};

export function useScrollController(): ScrollContextValue {
  const context = useContext(ScrollContext);
  if (!context) {
    throw new Error('useScrollController must be used within a ScrollProvider');
  }
  return context;
}
