import { useEffect } from "react";
import type { RouteSeoMeta } from "../content/seo";

/**
 * Synchronizes document head metadata (title, canonical, description, robots,
 * Open Graph, and Twitter Card tags) for the active route on client navigation.
 */
export function useRouteSeo(
  meta: RouteSeoMeta,
  robotsContent = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
): void {
  useEffect(() => {
    if (typeof document === "undefined") return;

    const previousTitle = document.title;
    document.title = meta.title;

    const canonicalEl = document.querySelector('link[rel="canonical"]');
    const previousCanonical = canonicalEl?.getAttribute("href") ?? null;
    if (canonicalEl) canonicalEl.setAttribute("href", meta.canonical);

    const attrUpdates: Array<[string, string, string]> = [
      ["name", "description", meta.description],
      ["name", "robots", robotsContent],
      ["property", "og:title", meta.title],
      ["property", "og:description", meta.description],
      ["property", "og:url", meta.canonical],
      ["property", "og:image", meta.ogImage],
      ["property", "og:image:secure_url", meta.ogImage],
      ["property", "og:image:alt", meta.ogImageAlt],
      ["name", "twitter:title", meta.title],
      ["name", "twitter:description", meta.description],
      ["name", "twitter:image", meta.ogImage],
      ["name", "twitter:image:alt", meta.ogImageAlt],
    ];

    const previousMeta = new Map<Element, string | null>();
    attrUpdates.forEach(([attr, key, value]) => {
      const el = document.querySelector(`meta[${attr}="${key}"]`);
      if (el) {
        previousMeta.set(el, el.getAttribute("content"));
        el.setAttribute("content", value);
      }
    });

    return () => {
      document.title = previousTitle;
      if (canonicalEl && previousCanonical !== null)
        canonicalEl.setAttribute("href", previousCanonical);
      previousMeta.forEach((prev, el) => {
        if (prev !== null) el.setAttribute("content", prev);
      });
    };
  }, [
    meta.title,
    meta.description,
    meta.canonical,
    meta.ogImage,
    meta.ogImageAlt,
    robotsContent,
  ]);
}
