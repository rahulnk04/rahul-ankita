import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
} from "react";
import { useLocation } from "react-router-dom";
import { useReducedMotionPreference } from "../../hooks/useReducedMotionPreference";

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
 * Centralized scrolling lifecycle manager.
 * Lenis initialization and RAF loop are temporarily disabled for Safari compatibility testing;
 * native window.scrollTo handles top, target, and hash navigation.
 */
export const ScrollProvider: React.FC<ScrollProviderProps> = ({ children }) => {
  const { pathname, hash } = useLocation();
  const prefersReducedMotion = useReducedMotionPreference();

  const scrollToTop = useCallback(
    (immediate = true) => {
      if (typeof window !== "undefined") {
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: immediate || prefersReducedMotion ? "auto" : "smooth",
        });
      }
    },
    [prefersReducedMotion],
  );

  const scrollToTarget = useCallback(
    (target: string | HTMLElement, offset = 0) => {
      if (typeof window === "undefined") {
        return;
      }
      const element =
        typeof target === "string"
          ? document.querySelector<HTMLElement>(target)
          : target;
      if (element) {
        const top =
          element.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({
          top,
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
      }
    },
    [prefersReducedMotion],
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
      isSmoothScrollActive: false,
      scrollToTop,
      scrollToTarget,
    }),
    [scrollToTop, scrollToTarget],
  );

  return (
    <ScrollContext.Provider value={value}>{children}</ScrollContext.Provider>
  );
};

export function useScrollController(): ScrollContextValue {
  const context = useContext(ScrollContext);
  if (!context) {
    throw new Error("useScrollController must be used within a ScrollProvider");
  }
  return context;
}
