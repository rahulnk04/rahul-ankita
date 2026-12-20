# PROJECT_CONTEXT.md — Rahul & Ankita Wedding Website

> **Status:** Initialized (Pre-Implementation Context)  
> **Repository:** `rahul-ankita`  
> **Wedding Date:** 29 January 2027 (IST)  
> **Primary Location:** Odisha, India  

---

## 1. Project Overview & Vision

We are building a bespoke, cinematic, interactive wedding website for **Rahul (Lucky)** and **Ankita (Pooja)** celebrating their wedding on **29 January 2027** in **Odisha, India**.

Rather than a generic wedding template, the experience combines a **luxury digital wedding invitation** with an **editorial couple story, interactive family directory, event & venue guide, and media gallery**.

### Experience Pillars
- **Editorial & Refined:** Modern Indian wedding aesthetic in white, warm ivory, champagne, and subtle gold accents.
- **Dual Invitation Journeys:** Dedicated entry experiences for both the Groom's side (`/invite/groom`) and Bride's side (`/invite/bride`), converging into one shared wedding experience.
- **Purposeful 3D & Motion:** Interactive 3D opening invitation (envelope, gold seal, reveal) and smooth scroll/page transitions using Three.js, React Three Fiber, Drei, and Motion for React—with mobile and `prefers-reduced-motion` fallbacks.
- **Single-Link Utility:** Guests can experience the invitation, learn about both families, view photos/films, and launch Google Maps navigation to venues from any device.

---

## 2. Product Goals & Scope

### In Scope (Phased)
1. **Cinematic Landing & Opening Experience:** 3D invitation envelope reveal, skip-intro control, optional background audio toggle, and main hero with live IST wedding countdown.
2. **Dual Family Invitation Flows:** Tailored invitation routes for Groom's side and Bride's side with route-specific sharing (e.g., WhatsApp/Web Share API) and family-specific Haldi & Mehendi details.
3. **Couple & Story:** Couple introduction (`/couple`) and relationship timeline (`/our-story`).
4. **Family Directories:** Structured directories for both Groom's and Bride's families (`/families`, `/family/groom`, `/family/bride`), including core family, grandparents, extended family, cousins/spouses, and pets.
5. **Events & Venues:** Complete schedule (Engagement, Haldi & Mehendi, Wedding, Reception), interactive venue cards, and Google Maps navigation (`/events`, `/venues`).
6. **Media Experience & Social Memory Wall:** Categorized photo galleries (`/gallery`, `/gallery/pre-wedding`, `/gallery/engagement`, `/gallery/family`) with lightbox viewer, wedding films/reels (`/films`), and a curated **Instagram Integration & Social Memory Wall** (planned — combining website-hosted photos, selected public Instagram photo posts/carousels, and playable Instagram Reels with attribution, plus a lightweight curated homepage preview).
7. **Supporting Pages:** Optional RSVP (`/rsvp`), FAQ (`/faq`), Thank You (`/thank-you`), and 404 fallback.

### Out of Scope
- Custom backend server, database, or REST/GraphQL API.
- User authentication, private accounts, or password-protected family portals.
- Admin dashboard or CMS (content is managed via centralized TypeScript data files).

---

## 3. Wedding & Family Content Reference

All canonical wedding data is currently documented in [src/docs/family.md](file:///Users/rahulranjannayak/Desktop/rahul/projects/rahul-ankita/src/docs/family.md) and [src/docs/main.md](file:///Users/rahulranjannayak/Desktop/rahul/projects/rahul-ankita/src/docs/main.md). Missing details must remain explicitly marked as **Pending**—never invented.

### 3.1 Couple
| Role | Name | Nickname | Profession |
| :--- | :--- | :--- | :--- |
| **Groom** | Sri Rahul | Lucky | Software Engineer — OPTUM \| TCS, Bhubaneswar |
| **Bride** | Srimati Ankita | Pooja | Teacher — Greenland Public School, Mangalpur, Jajpur |

### 3.2 Events & Venues

| Event | Date | Timing | Status | Venue & Address | Coordinates |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Engagement** | 10 December 2026 | 11:00 AM | Completed | Prakash Mandap and Conference Hall<br>Q95P+HWM, Baruneswar Road, Murbil, Odisha – 755027 | `20.76075963463963, 86.38698903160424` |
| **Groom's Haldi & Mehendi** | 28 January 2027 | 10:00 AM – 10:00 PM | Upcoming | Groom's Residence *(see Privacy §12)*<br>Plot No. 606, Parbati Palace, Bomikhal, Bhubaneswar, Odisha – 751010 | `20.283049544134887, 85.85524278650679` |
| **Bride's Haldi & Mehendi** | 28 January 2027 | 10:00 AM – 10:00 PM | Upcoming | Binjharpur, Mohanty Sahi<br>Near Binjharpur Police Station, Jajpur, Odisha – 755004 | `20.721835643887825, 86.40496034539862` |
| **Wedding** | 29 January 2027 | 7:00 PM onwards | Upcoming | Prakash Mandap and Conference Hall<br>Q95P+HWM, Baruneswar Road, Murbil, Odisha – 755027 | `20.76075963463963, 86.38698903160424` |
| **Reception** | 31 January 2027 | 7:00 PM onwards | Upcoming | Sindoor Convention & Residency<br>NH316, Plot No. 1122/225, Cuttack–Puri Bypass Road, Near SR Valley, Bhubaneswar, Odisha – 751002 | `20.256683969569668, 85.86692868446923` |

### 3.3 Residential Locations (Flagged for Privacy Approval)
- **Groom's Residence:** Plot No. 606, Parbati Palace, Bomikhal, Bhubaneswar, Odisha – 751010 (`20.283049544134887, 85.85524278650679`)
- **Bride's Residence:** Madhupur, Kanikapada, Jajpur, Odisha – 755011 (`20.7981, 86.4985`, Dasarathpur / Mangalpur region)

### 3.4 Family Directory Summary

#### Groom's Side
- **Core Family:** Father: Sri Rabi Narayan; Mother: Srimati Rashmi Rekha; Uncle: Sri Biraja Prasad; Aunt: Srimati Sulagna; Brothers: Sri Rohan, Sri Rohit.
- **Pet Family:** Jackleen (mother); Cuty, Sweety, Beauty (daughters of Jackleen, sisters).
- **Paternal Extended Family:** Father's elder brother: Sri Babaji Charan; Wife: Srimati Manjulata.
- **Grandparents:** Maternal Grandfather: Late Sri Bharat Chandra; Maternal Grandmother: Late Srimati Parbati; Paternal Grandfather: Late Sri Sankar; Paternal Grandmother: Late Srimati Priyambada.
- **Mother's Extended Parental Family:** Sri Prafula Kumar, Srimati Basanti.
- **Direct Cousins & Spouses:**
  - Sri Manoj — Srimati Anisha
  - Srimati Monoroma — Sri Chitta Ranjan
  - Sri Manas — Srimati Sasmita
  - Sri Biswaranjan — Srimati Mama
  - Sri Dharmaranjan — Srimati Sabita
- **Other Cousins:** Srimati Sephalika, Srimati Kuni, Srimati Akhaji, Srimati Meera, Srimati Adyasa, Srimati Mamana, Sri Arab.
- **Other Extended Family:** Sri Krushna Charan, Sri Govardhan, Sri Jajati Keshari, Srimati Anita, Sri Bijay.

#### Bride's Side
- **Core Family:** Father: Sri Gautham; Mother: Srimati Anupama; Brother: Sri Ankit.
- **Grandparents:** Paternal Grandfather: Sri Govardhan; Paternal Grandmother: Late Srimati Laxmi; Maternal Grandfather: Late Sri Anadi; Maternal Grandmother: Srimati Parbati.
- **Uncles & Aunts:** Sri Susant Kumar, Srimati Shika, Sri Amar Kumar, Sri Biswanath, Srimati Sorojini.
- **Cousins:** Sri Anshuman, Sri Ayushman, Sri Krishna, Srimati Itishree, Srimati Charchika, Sri Bijay.

#### Explicitly Pending Family & Content Items
- Additional bride-side relatives (paternal, maternal, uncles/aunts, cousins & spouses, extended family).
- Additional groom-side relatives, cousin-spouse details, and relationship clarifications.
- All individual/family photographs and consent confirmations.
- Couple story timeline milestones, FAQ entries, audio tracks, and video/reel assets.

---

## 4. Information Architecture & Proposed Routes

Routes are organized into **Core Experience**, **Invitation Journeys**, **Story & Family**, **Celebrations & Logistics**, **Media**, and **Guest Utilities**:

| Category | Route | Purpose |
| :--- | :--- | :--- |
| **Landing** | `/` | Cinematic opening invitation + main wedding homepage |
| **Invitation Journeys** | `/invite` | Invitation selector (Groom's side vs. Bride's side) |
| | `/invite/groom` | Groom's family invitation & Haldi/Mehendi + shared events |
| | `/invite/bride` | Bride's family invitation & Haldi/Mehendi + shared events |
| **Couple & Story** | `/couple` | Groom & Bride editorial introductions |
| | `/our-story` | Relationship journey & timeline |
| **Families** | `/families` | Overview & entry to both family directories |
| | `/family/groom` | Groom's complete family directory |
| | `/family/bride` | Bride's complete family directory |
| **Events & Venues** | `/events` | Full event timeline & ceremony details |
| | `/venues` | Venue cards, addresses, and Google Maps navigation |
| **Media** | `/gallery` | Complete photo collection (with sub-views `/gallery/pre-wedding`, `/gallery/engagement`, `/gallery/family`) |
| | `/films` | Wedding films, reels, and video highlights |
| **Utilities** | `/rsvp` | Optional guest RSVP (pending mechanism decision) |
| | `/faq` | Guest FAQs (travel, dress code, timing) |
| | `/thank-you` | Post-RSVP / celebration thank-you page |
| **Fallback** | `*` | Clean 404 Not Found page with navigation back to `/` |

*Note: Implementation will be phased; not all routes need to be built in Phase 1.*

---

## 5. Design System Direction

### 5.1 Visual Identity
**Luxury • Minimal • Cinematic • Romantic • Modern Indian Wedding**  
Gold is used strictly as a refined accent (dividers, key typography highlights, seals, subtle borders), never as a heavy full-bleed background. Avoid generic template cards, excessive gradients, or glassmorphism clutter.

### 5.2 Canonical Colour Palette (Phase 2 — Confirmed)
| Token | Hex / Value | Intended Use |
| :--- | :--- | :--- |
| Primary Gold | `#AA7A32` | Primary actions, highlights, accents (`palette.primary.main`) |
| Warm Ivory | `#F8F5EF` | Main warm page background (`palette.background.default`) |
| White | `#FFFFFF` | Cards and clean elevated surfaces (`palette.background.paper`) |
| Champagne | `#E8D9BC` | Subtle decorative accents & selection highlight (`palette.champagne.main`) |
| Dark Warm | `#29251F` | Main text and dark elements (`palette.text.primary`, `palette.secondary.main`) |
| Muted Warm | `#81796E` | Secondary text (`palette.text.secondary`) |
| Subtle Border | `rgba(170, 122, 50, 0.20)` | Dividers & card/input borders (`palette.divider`) |

### 5.3 Typography (Phase 2 — Confirmed)
- **Display / Editorial Headings:** `Cormorant Garamond` (weights 400–700, regular & italic).
- **Body & UI:** `Manrope` (weights 400–700).
- **Decorative Accents (occasional):** `Great Vibes` (weight 400; exposed as `Typography` `variant="decorative"`).
- **Odia Content (optional, if introduced later):** `Noto Sans Oriya`.
- **Loading Strategy:** Google Fonts CDN via `<link rel="preconnect">` and stylesheet link in [public/index.html](file:///Users/rahulranjannayak/Desktop/rahul/projects/rahul-ankita/public/index.html) (no local font files or duplicate CSS imports).
- **Styling Approach:** Prefer MUI `theme.palette`, `theme.typography`, and `ThemeProvider` / `CssBaseline` defaults over ad-hoc CSS. No Tailwind CSS.

### 5.4 Theme Architecture & Global Foundation (Phase 2 — Implemented)
- `src/theme/palette.ts` — Canonical `brandTokens`, semantic MUI `palette`, and `champagne` palette module augmentation.
- `src/theme/typography.ts` — `fontFamilies`, responsive editorial scale (`clamp()` + `responsiveFontSizes`), and `decorative` variant module augmentation.
- `src/theme/components.ts` — Theme-level `MuiCssBaseline`, `MuiButton` (using MUI v9 `variants` API), `MuiPaper`, `MuiCard`, `MuiDivider`, `MuiTextField`, `MuiOutlinedInput`, `MuiInputLabel`, `MuiChip`, and `MuiLink` overrides.
- `src/theme/index.ts` — Builds and exports `weddingTheme` via `createTheme` + `responsiveFontSizes`.
- **Provider Integration:** [src/index.tsx](file:///Users/rahulranjannayak/Desktop/rahul/projects/rahul-ankita/src/index.tsx) wraps `<App />` with `<ThemeProvider theme={weddingTheme}>` and `<CssBaseline />`.
- **Global CSS:** [src/index.css](file:///Users/rahulranjannayak/Desktop/rahul/projects/rahul-ankita/src/index.css) is intentionally minimal (`html, body, #root { min-height: 100%; width: 100%; }`), delegating body background, text color, font smoothing, `box-sizing`, selection, and media defaults to `MuiCssBaseline` (and omitting `scroll-behavior: smooth` to avoid future Lenis conflicts).
- **MUI v9.6.0 Compatibility Note:** `@mui/material@9.6.0` `MuiButton.styleOverrides` uses `contained` / `outlined` / `text` and `MuiButton.variants` rather than legacy `containedPrimary` keys.
- **Phase 2 Verification:** `npx tsc --noEmit` (exit `0`, 0 errors) and `npm run build` (exit `0`, `Compiled successfully.`).

---

## 6. Technical Stack & Compatibility Considerations

### 6.1 Current Repository Inspection
- **Build Tool:** Create React App (`react-scripts@5.0.1`), entry at [src/index.tsx](file:///Users/rahulranjannayak/Desktop/rahul/projects/rahul-ankita/src/index.tsx), output directory `build/`.
- **TypeScript:** `typescript@^4.9.5` with `strict: true`, `target: "es5"`, `moduleResolution: "node"`, `skipLibCheck: true` in [tsconfig.json](file:///Users/rahulranjannayak/Desktop/rahul/projects/rahul-ankita/tsconfig.json).
- **Installed Runtime Dependencies (`package.json`):**
  - `react@^19.3.1`, `react-dom@^19.3.1` (`@types/react@^19.3.4`, `@types/react-dom@^19.3.0`)
  - `@mui/material@^9.6.0`, `@emotion/react@^11.14.0`, `@emotion/styled@^11.14.1`
  - `react-router-dom@^7.18.8`
  - `three@^0.187.0` (`@types/three@^0.187.0`), `@react-three/fiber@^9.8.2`, `@react-three/drei@^10.7.9`
  - `motion@^15.0.3` (Motion for React — import from `motion/react`)
  - `lucide-react@^1.94.0`, `date-fns@^4.4.0`
- **Testing Dependencies:** `@testing-library/react@^16.3.3`, `@testing-library/dom@^10.4.2`, `@testing-library/jest-dom@^6.9.1`, `@testing-library/user-event@^13.5.0`.

### 6.2 Phase 1 & 1.1 Compatibility & Build Verification Findings
1. **Build Tooling Decision (Confirmed):** Stay on **Create React App (`react-scripts@5.0.1`)** with `build/` output. Do not migrate to Vite.
2. **TypeScript Compatibility Fix (Phase 1.1 — Completed):**
   - **Previous Issue:** `typescript@4.9.5` could not parse `@types/three@0.187.0` (`const` type parameters, `TS1139`), causing `npx tsc --noEmit` and `npm run build` to fail.
   - **Resolution:** Upgraded `typescript` to exact `5.5.4` (`devDependencies` via `--legacy-peer-deps` to bypass `react-scripts@5.0.1`'s outdated `^3.2.1 || ^4` peer range).
   - **Verification Results:**
     - `npx tsc --version`: `Version 5.5.4`
     - `npm ls --depth=0`: Exit code `0`, all dependencies aligned.
     - `npx tsc --noEmit`: Exit code `0`, zero errors.
     - `npm run build`: Exit code `0`, `Compiled successfully.` (only non-blocking Node 24 `DEP0176` `fs.F_OK` deprecation warning from CRA).
3. **Other Observations:**
   - `@testing-library/user-event@13.5.0` is an older major compared to `@testing-library/react@16.3.3` and `@testing-library/dom@10.4.2` (not blocking builds, but relevant when writing tests later).

---

## 7. Architecture Principles & Phase 3 Foundation

### Folder Structure (`src/`)
- `src/app/` — Root application wiring: `App.tsx`, `router.tsx` (`BrowserRouter` + `React.lazy` routes), and `providers/AppProviders.tsx`.
- `src/layouts/` — Shared layout shells: `MainLayout.tsx` and `InvitationLayout.tsx` (supports `side?: 'groom' | 'bride'` visual/content differentiation).
- `src/pages/` — Route-level views (currently lazy-loaded `RoutePlaceholder` & `RoutePages.tsx` verifying all 16 routes + `*` 404).
- `src/experience/` — Non-UI experience engines:
  - `animation/MotionProvider.tsx` (`<MotionConfig reducedMotion="user">` from `motion/react`)
  - `audio/AudioProvider.tsx` (single `HTMLAudioElement` across route changes, no pre-interaction autoplay)
  - `scroll/ScrollProvider.tsx` (route scroll-reset + Lenis integration boundary)
  - `three/SceneBoundary.tsx` (ErrorBoundary + `Suspense` + WebGL/reduced-motion fallback for lazy 3D scenes)
- `src/content/` — Centralized, typed single source of truth (`types.ts`, `wedding.ts`, `couple.ts`, `venues.ts`, `events.ts`, `families.ts`, `invitations.ts`, `media.ts`, `navigation.ts`).
- `src/hooks/` — `useReducedMotionPreference.ts` and `useDeviceCapabilities.ts`.
- `src/theme/` — Phase 2 MUI v9 design system.

### Core Rules
- **Single Source of Truth:** Zero hardcoded dates, names, venues, or coordinates inside UI components.
- **MUI-First Styling:** Use MUI theme tokens, `ThemeProvider`, `CssBaseline`, and `sx`/Emotion rather than Tailwind or scattered CSS stylesheets.
- **Strict TypeScript:** Keep `strict: true` with explicit domain interfaces.
- **Phase 3 Verification:** `npx tsc --noEmit` (exit `0`, 0 errors) and `npm run build` (exit `0`, `Compiled successfully.` with lazy route chunking).

---

## 8. Content & Data Management Approach

All wedding content is centralized in typed modules under `src/content/` (re-exported via `src/content/index.ts`):
- `src/content/types.ts` & `weddingMetaTypes.ts` — Domain interfaces.
- `src/content/wedding.ts` — Core metadata, wedding date (`2027-01-29T19:00:00+05:30` IST), tagline.
- `src/content/couple.ts` — Rahul & Ankita profiles and story milestones (with explicit `isPending` items).
- `src/content/events.ts` — Engagement, Groom's/Bride's Haldi & Mehendi, Wedding, Reception (referencing `venueId`).
- `src/content/venues.ts` — Venue names, public addresses, coordinates, Google Maps URLs, and `isResidential` / `isPublicAddressApproved` privacy flags (residential addresses withheld by default).
- `src/content/families.ts` — Groom & Bride family directories and explicit `pendingItems`.
- `src/content/invitations.ts` — Distinct Groom & Bride invitation journey configurations (`INVITATION_JOURNEYS`).
- `src/content/media.ts` — Pending placeholders for gallery, films, and audio tracks (future curated Instagram post/Reel URLs will also be managed centrally without component changes).
- `src/content/navigation.ts` — Canonical `ROUTES` constants and `NAVIGATION_ITEMS`.

### Planned Feature Module: `src/features/social-gallery/` (Not Yet Implemented)
When the gallery & social memory wall phase is built, Instagram integration will be encapsulated in `src/features/social-gallery/` (social gallery composition, Instagram post/Reel embeds, shared embed lifecycle/loading states, lazy loading, and centralized social content config) using official Instagram embeds:
- **Strategy 1 — Curated Instagram Content (Confirmed Initial Direction):** Manually curated public Instagram post/Reel URLs in TypeScript config, compatible with static CRA hosting on Netlify (no backend/DB).
- **Strategy 2 — Automatic Instagram Feed (Future Enhancement):** Investigate Meta's official Instagram APIs, account/permission requirements, and whether a Netlify Function is needed—never exposing tokens/secrets in frontend code or using unofficial scraping.

---

## 9. Motion & 3D Strategy

- **3D Engine:** `three` + `@react-three/fiber` (v9, matching React 19) + `@react-three/drei` (`Environment`, `Lightformer`, `ContactShadows`).
- **UI/Scroll Motion:** `motion/react` (`motion@^15.0.3`) + `lenis` smooth scrolling (`ScrollProvider`).
- **Phase 4.1 Implemented 3D & Instagram Reveal (`src/features/invitation-opening/` & `src/features/social-gallery/`):**
  - Procedural 3D luxury stationery (`EnvelopeScene.tsx`): canvas-generated cotton-paper `bumpMap`, back panel, left/right side folds, bottom pocket flap, metallic gold inner liner (`metalness: 0.78`), hinged `ExtrudeGeometry` top flap, scalloped `meshPhysicalMaterial` gold wax seal with clearcoat, emerging white/gold card, damped hover/camera dolly choreography, and mobile-scaled particles (`16` on coarse pointers, `32` on desktop) with full geometry/texture disposal on unmount.
  - 5-stage choreography: `sealed` (Arrival) → `opening` (Seal & Flap) → `card-revealed` (Card Emergence) → `reel-revealed` (Framed Instagram Reel DOM overlay for `https://www.instagram.com/p/Dg7PJm2tgeT/`) → `Enter the Celebration` (Homepage).
  - **Instagram Embed Architecture & Limitations (`InstagramEmbed.tsx`):** Uses a singleton loader for `https://www.instagram.com/embed.js` (never loaded on initial homepage load; mounted only at Stage D or via `IntersectionObserver` in `SocialMemoryPreviewSection`), preserves Instagram attribution and original link, never autoplays sound, and renders a graceful fallback card with `Watch on Instagram` if `embed.js` is blocked, offline, or the post is restricted/embedding-disabled. Internal Instagram player chrome cannot be restyled beyond the outer frame.
  - Fallbacks: `EnvelopeFallback.tsx` renders for non-WebGL devices or `prefers-reduced-motion: reduce`; `Skip Intro` button and `Escape` key exit immediately.
- **Phase 4.1 Verification:** `npx tsc --noEmit` (exit `0`, 0 errors) and `npm run build` (exit `0`, `Compiled successfully.`, Three.js isolated to lazy chunk `612.ed19fc5f.chunk.js`). Live browser visual inspection was blocked by Chrome remote debugging not being enabled (`DevToolsActivePort` missing).

### Missing Assets Documented (Intentional Placeholders Used)
- Couple hero portrait, Groom & Bride individual portraits, and Engagement/Story photos.
- Pre-wedding, Engagement, and Family gallery albums + Wedding film video/poster.
- Additional curated Instagram post & Reel URLs for the Social Memory Wall (`INVITATION_REEL_URL` = `https://www.instagram.com/p/Dg7PJm2tgeT/` is now integrated).
- Background wedding soundtrack audio file(s) (`AUDIO_TRACKS[0]` currently `isPending: true`).

---

## 10. Performance & Accessibility Requirements

- **Images:** Prefer WebP/AVIF, separate thumbnails from full-res lightbox assets, and lazy-load below-the-fold media.
- **Videos:** Use poster images and on-demand loading; never autoplay multiple videos simultaneously.
- **Audio:** Never autoplay unmuted audio before user interaction; provide a clear Music On/Off toggle.
- **Instagram Embeds (Planned):** Lazy-load embeds only when approaching the viewport (never all on initial load), initialize the official Instagram embed script once, avoid autoplay with sound, provide graceful unavailable/restricted/deleted fallbacks, and ensure the rest of the site remains usable if Instagram is unreachable.
- **Accessibility:** Semantic HTML landmarks, keyboard navigation (including modals/lightboxes and navigation drawers), sufficient text contrast (`#29251F` / `#352F27` on white/ivory), descriptive `alt` text, and `prefers-reduced-motion` support.

---

## 11. Deployment Strategy

- **Platform:** Netlify (static SPA hosting, Git-based continuous deployment from `main`).
- **Build Configuration (CRA):** Build command `npm run build`, publish directory `build`.
- **SPA Routing:** Add `public/_redirects` (not yet created) with `/*    /index.html   200` so direct links to nested React Router routes (`/invite/groom`, `/invite/bride`, `/events`, etc.) resolve cleanly.

---

## 12. Privacy & Content Approval Considerations

Because this is a **public, static website** with no authentication:
1. **No Private Routes:** `/invite/groom` and `/invite/bride` are shareable public URLs, not access-controlled portals.
2. **Residential Addresses & Coordinates:** Groom's residence (also listed as the Groom's Haldi & Mehendi venue) and Bride's residence have exact street addresses and GPS coordinates. **Explicit family approval is required** before publishing exact residential addresses/pins publicly.
3. **Family Photos & Contact Info:** Obtain family consent before publishing individual photos; never publish personal phone numbers, emails, or private guest lists in public data files.
4. **RSVP Privacy:** If `/rsvp` is enabled, submissions must go to a private backend/form service (e.g., Netlify Forms) rather than public JSON.

---

## 13. Development Phases & Working Rules

### Working Rules
1. Inspect existing code before proposing changes.
2. Propose approach and implement **only one approved phase at a time**.
3. Verify build/type-check/tests after changes and report modified files.
4. Never invent missing family/event/story data or silently expand scope.

### Planned Phases
- **Phase 1:** Tooling decision (CRA vs. Vite) + Foundation, Design System (MUI theme, typography), Layout & Routing.
- **Phase 2:** Cinematic Opening Experience (3D envelope, audio toggle, hero, IST countdown, couple preview).
- **Phase 3:** Dual Family Invitation Journeys (`/invite`, `/invite/groom`, `/invite/bride`, sharing).
- **Phase 4 & 4.1 (Implemented):** Hybrid Cinematic Opening (layered cotton-paper procedural 3D envelope with gold inner foil, scalloped wax seal, `Environment` + `ContactShadows`, camera choreography, and `EnvelopeFallback`) transitioning into a framed official Instagram Reel embed (`https://www.instagram.com/p/Dg7PJm2tgeT/` via `src/features/social-gallery/InstagramEmbed.tsx`) and `Enter the Celebration` → Editorial Homepage (`HeroSection`, Dark Warm `CountdownSection`, `CoupleSection`, `StoryPreviewSection`, `CelebrationsPreviewSection`, `FamiliesPreviewSection`, `MediaPreviewSection`, asymmetric `SocialMemoryPreviewSection` with `IntersectionObserver` lazy embed loading, `ClosingInvitationSection`), Lenis smooth scrolling (`ScrollProvider`), and `AudioProvider` event sync + `MusicControl`.
- **Phase 5 (Next):** Dual Family Invitation Journeys (`/invite`, `/invite/groom`, `/invite/bride`, sharing).
- **Phase 5:** Events Timeline & Interactive Venues/Maps (`/events`, `/venues`).
- **Phase 6:** Photo Galleries, Wedding Films & Social Memory Wall (`/gallery`, `/films`, curated Instagram posts/Reels integration, and homepage social preview).
- **Phase 7:** Advanced 3D, Scroll Storytelling & Polish.
- **Phase 8:** Performance, Accessibility, QA & Netlify Deployment.
- **Future Enhancements (Post-Launch):** Automatic Instagram feed research/integration via official Meta APIs (if pursued).

---

## 14. Decisions: Confirmed vs. Pending

### Confirmed
- **Build Tool:** Create React App (`react-scripts@5.0.1`, publish dir `build`); no Vite migration.
- **TypeScript:** `5.5.4` (verified with `npx tsc --noEmit` and `npm run build`).
- Couple details (Rahul/Lucky & Ankita/Pooja), wedding date (29 January 2027), and Odisha locations.
- Static SPA architecture hosted on Netlify with centralized `src/data/*.ts` files (no backend/DB/auth).
- Core stack: React 19, TypeScript 5.5.4, MUI + Emotion, React Router v7, Three.js + R3F v9 + Drei, Motion for React, Lucide React, `date-fns`. No Tailwind CSS.
- Typography: `Cormorant Garamond` (headings), `Manrope` (body), `Great Vibes` (occasional decorative), `Noto Sans Oriya` (optional for Odia content), loaded via Google Fonts CDN in `public/index.html`.
- Primary palette: `#AA7A32` (gold), `#F8F5EF` (warm ivory), `#FFFFFF` (white), `#E8D9BC` (champagne), `#29251F` (dark warm), `#81796E` (muted warm).
- **Curated Instagram Integration (Strategy 1):** Confirmed for the Social Memory Wall ("Every Moment, A Memory" / gallery) and a lightweight homepage preview using official Instagram embeds and centralized TypeScript config (not yet implemented).

### Future Enhancements / Pending Decisions
1. **Automatic Instagram Feed (Strategy 2 — Future Enhancement):** Optional investigation of official Meta Instagram APIs and Netlify Functions (no unofficial scraping, no frontend secrets).
2. **Privacy Sign-Off:** Approve whether exact residential addresses/coordinates (especially Groom's residence for Haldi & Mehendi, and Bride's residence) may be published publicly, or should use area-level labels/on-request sharing.
3. **RSVP Scope:** Enable `/rsvp` (e.g., via Netlify Forms) or omit/defer it?
4. **Video Hosting:** Confirm hosting strategy for large wedding videos/reels (e.g., optimized MP4s vs. external media CDN).
5. **Pending Content:** Remaining family members/spouses, couple story milestones, FAQ items, curated Instagram post/Reel URLs, and photography/video/audio assets.
