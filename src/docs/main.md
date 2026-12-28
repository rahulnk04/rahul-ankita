# RAHUL & ANKITA – WEDDING WEBSITE

## Product Requirements, Design Direction & Technical Blueprint

**Project:** Rahul & Ankita Wedding Website  
**Website Type:** Cinematic Interactive Wedding Invitation & Family Experience  
**Architecture:** Static React Website (SPA)  
**Hosting:** Netlify  
**Primary Theme:** Elegant White & Gold  
**Primary Accent:** `rgba(170, 122, 50, 1)`  
**Experience:** 3D, Cinematic, Animated, Responsive and Interactive

---

# 1. PROJECT VISION

Build a premium, visually extraordinary wedding website for Rahul and Ankita that brings both families, their stories, photographs, videos, celebrations and wedding locations together in one digital experience.

This should feel like opening a beautifully designed wedding invitation that gradually transforms into an interactive celebration.

The website should feature:

- A cinematic 3D opening invitation.
- Dedicated invitation journeys for the groom's and bride's families.
- High-quality couple and pre-wedding photographs.
- Individual family introductions with photographs.
- An interactive family directory.
- Wedding events and an animated event timeline.
- Photo galleries, reels and wedding films.
- Music and cinematic sound transitions.
- Interactive venue cards with navigation.
- A live wedding countdown.
- Easy sharing through WhatsApp and other native sharing options.
- A premium experience across mobile, tablet and desktop.

**Core objective:** A guest should be able to open one link, experience the invitation, understand the families and celebrations, explore photographs and videos, and navigate directly to the event venues.

---

# 2. VISUAL IDENTITY & DESIGN SYSTEM

## 2.1 Design Direction

The visual direction should be:

**Luxury • Minimal • Cinematic • Romantic • Elegant • Modern Indian Wedding**

Avoid:

- Cheap-looking wedding templates.
- Excessive decorative borders.
- Overuse of bright yellow or orange.
- Cartoon-like animations.
- Too many cards on every section.
- Unnecessary gradients and glass effects.
- Overcrowded typography.

The website should predominantly use white, warm ivory, champagne and subtle gold.

## 2.2 Colour Palette

| Purpose              | Colour                  |
| -------------------- | ----------------------- |
| Primary background   | `#FFFFFF`               |
| Secondary background | `#FFFCF6`               |
| Warm ivory           | `#F8F4EC`               |
| Primary gold         | `rgba(170, 122, 50, 1)` |
| Gold in HEX          | `#AA7A32`               |
| Champagne gold       | `#D8BE8C`               |
| Light gold           | `#EDE1C8`               |
| Primary text         | `#352F27`               |
| Secondary text       | `#777064`               |
| Subtle borders       | `rgba(170,122,50,0.20)` |

Gold should be an accent rather than the background of every section.

## 2.3 Typography

Recommended typography pairing:

- **Headings:** Cormorant Garamond – elegant, editorial and romantic.
- **Body:** Manrope – modern and readable.
- **Decorative labels:** Cormorant Garamond Italic.

Use oversized editorial headings, elegant date typography and generous whitespace.

Example:

RAHUL

&

ANKITA

29 JANUARY 2027

## 2.4 Design Details

- Fine gold dividers.
- Subtle champagne background textures.
- Soft natural shadows.
- Elegant image frames.
- Delicate floral illustrations.
- Gold metallic 3D elements.
- Layered image compositions.
- Smooth transitions between sections.
- Beautifully styled event dates and location labels.

---

# 3. COMPLETE WEBSITE STRUCTURE

The website should have one shared experience with two separate invitation entry routes.

## 3.1 Main Website Routes

| Route                  | Purpose                                    |
| ---------------------- | ------------------------------------------ |
| `/`                    | Main cinematic landing page                |
| `/invite`              | Choose your invitation journey             |
| `/invite/groom`        | Groom's family invitation                  |
| `/invite/bride`        | Bride's family invitation                  |
| `/couple`              | Rahul and Ankita introduction              |
| `/our-story`           | Couple's journey and relationship timeline |
| `/families`            | Both families introduction                 |
| `/family/groom`        | Groom's family directory                   |
| `/family/bride`        | Bride's family directory                   |
| `/events`              | Complete wedding events                    |
| `/venues`              | All event locations and maps               |
| `/gallery`             | Complete photograph collection             |
| `/gallery/pre-wedding` | Pre-wedding photographs                    |
| `/gallery/engagement`  | Engagement photographs                     |
| `/gallery/family`      | Family photographs                         |
| `/films`               | Wedding films, reels and videos            |
| `/rsvp`                | Guest response, if enabled                 |
| `/thank-you`           | Thank-you page                             |
| `/faq`                 | Frequently asked questions                 |

All routes should be directly accessible, shareable and mobile-friendly.

---

# 4. FIRST IMPRESSION – CINEMATIC OPENING EXPERIENCE

This is one of the most important parts of the website.

## 4.1 Opening Screen

When someone visits the website, show a full-screen invitation experience.

**Visual concept:**

- A warm white background.
- A beautifully detailed 3D golden invitation envelope.
- A delicate golden seal.
- Floating floral elements.
- Subtle light particles.
- A cinematic camera movement.
- Rahul & Ankita's initials or wedding emblem.

Main text:

"Together with the blessings of our families"

"Rahul & Ankita"

"Invite You to Celebrate Their Wedding"

Button:

**OPEN INVITATION**

## 4.2 Opening Animation Sequence

1. Screen appears with a soft golden light.
2. A 3D envelope gradually comes into view.
3. Golden particles float around it.
4. The invitation seal becomes visible.
5. User clicks Open Invitation.
6. Envelope opens with a cinematic 3D animation.
7. The invitation card unfolds.
8. Rahul and Ankita's photographs reveal themselves.
9. Background music starts after the user's interaction.
10. Transition into the main homepage.

Include:

- Skip Intro.
- Music On/Off.
- Reduced-motion support.
- Smooth transition into the homepage.

The animation should look premium and cinematic, not like a basic CSS opening effect.

---

# 5. HOMEPAGE – THE MAIN WEDDING EXPERIENCE

The homepage should tell the complete wedding story through visually rich sections.

## Section 1 – Couple Hero

**Visual direction:** Full-screen editorial wedding hero.

Features:

- Large Rahul and Ankita portrait.
- Animated couple names.
- Wedding date.
- Subtle 3D gold ornament or mandap.
- Floating decorative elements.
- Background image parallax.
- Wedding countdown.

Main content:

RAHUL & ANKITA

Two Families. One Beautiful Celebration.

29 January 2027

Buttons:

- Explore Our Wedding
- View Invitation

## Section 2 – Wedding Countdown

A beautiful live countdown:

- Days
- Hours
- Minutes
- Seconds

Target date: 29 January 2027.

The countdown should use Indian Standard Time and automatically stop displaying a negative countdown once the wedding date has passed.

## Section 3 – Meet the Couple

Two visually connected editorial layouts.

**Rahul**

- Portrait photograph.
- Name.
- Short personal introduction.
- Family introduction link.

**Ankita**

- Portrait photograph.
- Name.
- Short personal introduction.
- Family introduction link.

The two photographs should connect through an animated transition.

## Section 4 – Our Story

An animated storytelling timeline.

Possible milestones:

- Our Beginning.
- Special Moments.
- Pre-Wedding Journey.
- Engagement.
- Wedding Celebration.

Use photographs, short descriptions and videos.

The actual relationship story and dates should be supplied by the couple before publishing.

## Section 5 – Celebrations

Show the major wedding events as an animated timeline with event photographs.

- Engagement.
- Haldi & Mehendi.
- Wedding.
- Reception.

Clicking an event should open its detailed event page or section.

## Section 6 – Pre-Wedding Gallery Preview

A cinematic photographic collage.

- Large featured photograph.
- Smaller floating image cards.
- Smooth image transitions.
- Image hover effects on desktop.
- Swipe-friendly gallery on mobile.

Button: Explore All Photographs.

## Section 7 – Meet Our Families

Two beautifully designed family introduction sections.

**Rahul's Family**

Button: Explore Groom's Family.

**Ankita's Family**

Button: Explore Bride's Family.

Each opens its respective family directory.

## Section 8 – Wedding Film Preview

Feature the main pre-wedding or wedding film.

Use:

- Large video poster.
- Cinematic play button.
- Full-screen video viewer.
- Smooth transitions.

## Section 9 – Venue Preview

Display the wedding and reception venues with location cards.

Each card should have:

- Venue photograph.
- Venue name.
- Event date and time.
- Address.
- Open Map button.
- Get Directions button.

## Section 10 – Final Invitation

A beautiful closing message:

"Your Presence Will Make Our Celebration Even More Special."

With love,

Rahul & Ankita

29 January 2027

Button: Explore Your Invitation.

---

# 6. TWO FAMILY INVITATION JOURNEYS

This is the most important functional feature.

Both families will use the same website, but they will have two separate invitation URLs.

The site must not be built as two separate websites. It should use one shared design system and one shared source of wedding information.

## 6.1 Groom's Family Invitation

**Route:**

`/invite/groom`

Suggested invitation message:

"With the blessings of our elders and the love of our family, Rahul's family warmly invites you to celebrate the wedding of Rahul & Ankita."

The page should have a groom-focused experience.

### Page sections

1. Groom's family invitation cover.
2. Rahul's portrait and introduction.
3. Groom's parents and family introduction.
4. Groom's family directory.
5. Groom's Haldi & Mehendi celebration.
6. Shared wedding invitation.
7. Shared reception invitation.
8. Couple photographs.
9. Family photographs.
10. Event locations and navigation.
11. RSVP or WhatsApp response.

### Groom-specific event

**Groom's Haldi & Mehendi**

- Date: 28 January 2027
- Time: 10:00 AM – 10:00 PM
- Venue: Groom's Residence
- Address: Plot No. 606, Parbati Palace, Bomikhal, Bhubaneswar, Odisha – 751010

Include an Open Map and Get Directions action.

## 6.2 Bride's Family Invitation

**Route:**

`/invite/bride`

Suggested invitation message:

"With the blessings of our elders and the love of our family, Ankita's family warmly invites you to celebrate the wedding of Ankita & Rahul."

This page should have a bride-focused experience.

### Page sections

1. Bride's family invitation cover.
2. Ankita's portrait and introduction.
3. Bride's parents and family introduction.
4. Bride's family directory.
5. Bride's Haldi & Mehendi celebration.
6. Shared wedding invitation.
7. Shared reception invitation.
8. Couple photographs.
9. Family photographs.
10. Event locations and navigation.
11. RSVP or WhatsApp response.

### Bride-specific event

**Bride's Haldi & Mehendi**

- Date: 28 January 2027
- Time: 10:00 AM – 10:00 PM
- Venue: Binjharpur, Mohanty Sahi
- Address: Near Binjharpur Police Station, Jajpur, Odisha – 755004

Include an Open Map and Get Directions action.

## 6.3 Shared Wedding Events

Both invitation routes must display the same shared wedding information.

| Event                   | Date             | Time          | Venue              |
| ----------------------- | ---------------- | ------------- | ------------------ |
| Engagement              | 10 December 2026 | 11:00 AM      | Prakash Mandap     |
| Groom's Haldi & Mehendi | 28 January 2027  | 10 AM – 10 PM | Parbati Palace     |
| Bride's Haldi & Mehendi | 28 January 2027  | 10 AM – 10 PM | Mohanty Sahi       |
| Wedding                 | 29 January 2027  | 7 PM onwards  | Prakash Mandap     |
| Reception               | 31 January 2027  | 7 PM onwards  | Sindoor Convention |

The engagement should be marked as completed, rather than presented as an upcoming event.

## 6.4 How Both Families Will Use the Same Website

The system should work like this:

**Groom's family**

- Receive and share the Groom Invitation URL.
- Share the same URL with their relatives and friends.
- Guests see Rahul's family introduction first.
- Guests explore the groom's Haldi location.
- Guests can access the shared wedding and reception details.

**Bride's family**

- Receive and share the Bride Invitation URL.
- Share the same URL with their relatives and friends.
- Guests see Ankita's family introduction first.
- Guests explore the bride's Haldi location.
- Guests can access the shared wedding and reception details.

Both routes should have a visible way to explore the other family's introduction.

A guest entering through one route must always be able to access the complete wedding information.

**Important:** These separate URLs are audience-specific invitations, not private or password-secured areas. Anyone with the link can open them. Do not treat route separation as access control for private family information.

---

# 7. FAMILY DIRECTORY – NAMES, PHOTOGRAPHS & RELATIONSHIPS

The family directory should be one of the most memorable sections.

Do not simply show names in a plain table.

Build a beautiful visual family directory with:

- Individual member photographs.
- Names and honorifics.
- Relationship labels.
- Family group sections.
- Animated profile cards.
- Full-size photograph viewer.
- Family-specific navigation.

## 7.1 Groom's Family Directory

### Core Family

- Sri Rabi Narayan – Father.
- Srimati Rashmi Rekha – Mother.
- Sri Biraja Prasad – Uncle.
- Srimati Sulagna – Aunt.
- Sri Rohan – Brother.
- Sri Rohit – Brother.

### Paternal Extended Family

- Sri Babaji Charan – Father's elder brother.
- Srimati Manjulata – Wife.

### Grandparents

- Late Sri Bharat Chandra – Maternal Grandfather.
- Late Srimati Parbati – Maternal Grandmother.
- Late Sri Sankar – Paternal Grandfather.
- Late Srimati Priyambada – Paternal Grandmother.

### Mother's Extended Parental Family

- Sri Prafula Kumar.
- Srimati Basanti.

### Direct Cousins – Groom's Side

| Cousin           | Spouse            |
| ---------------- | ----------------- |
| Sri Manoj        | Srimati Anisha    |
| Srimati Monoroma | Sri Chitta Ranjan |
| Sri Manas        | Srimati Sasmita   |
| Sri Biswaranjan  | Srimati Mama      |
| Sri Dharmaranjan | Srimati Sabita    |

### Other Cousins – Sisters & Brothers

- Srimati Sephalika.
- Srimati Kuni.
- Srimati Akhaji.
- Srimati Meera.
- Srimati Adyasa.
- Srimati Mamana.
- Sri Arab.

### Other Extended Family Members

- Sri Krushna Charan.
- Sri Govardhan.
- Sri Jajati Keshari.
- Srimati Anita.
- Sri Bijay.

### Pet Family

- Jackleen.
- Cuty.
- Sweety.
- Beauty.

Jackleen is the mother of Cuty, Sweety and Beauty.

## 7.2 Bride's Family Directory

### Core Family

- Sri Gautham – Father.
- Srimati Anupama – Mother.
- Sri Ankit – Brother.

### Grandparents

- Sri Govardhan – Paternal Grandfather.
- Late Srimati Laxmi – Paternal Grandmother.
- Late Sri Anadi – Maternal Grandfather.
- Srimati Parbati – Maternal Grandmother.

### Uncles & Aunts

- Sri Susant Kumar.
- Srimati Rashmita.
- Sri Amar Kumar.
- Sri Biswanath.
- Srimati Sorojini.

### Cousins

- Sri Anshuman.
- Sri Ayushman.
- Sri Krishna.
- Srimati Itishree.
- Srimati Charchika.
- Sri Bijay.

## 7.3 Family Photograph Presentation

Each family member should have:

| Field              | Purpose                       |
| ------------------ | ----------------------------- |
| Name               | Display name                  |
| Photograph         | Portrait or family photograph |
| Relationship       | Father, mother, cousin, etc.  |
| Family Group       | Groom or bride                |
| Spouse             | Where applicable              |
| Short Introduction | Optional personal note        |

If individual portraits are unavailable, use an elegant group photograph or a neutral portrait placeholder.

Do not generate artificial photographs of real family members.

---

# 8. PHOTOGRAPH GALLERY

Create an immersive photographic experience.

## 8.1 Gallery Categories

- Pre-Wedding.
- Couple Portraits.
- Engagement.
- Groom's Family.
- Bride's Family.
- Friends.
- Wedding.
- Reception.
- Behind the Scenes.

Categories should only become visible when photographs are available.

## 8.2 Gallery Features

- Editorial masonry layout.
- Full-screen photo viewer.
- Smooth image transitions.
- Swipe navigation on mobile.
- Next and previous controls.
- Image captions.
- Image category filters.
- Lazy loading.
- High-quality image rendering.
- Optional slideshow mode.

Use large photographs instead of displaying too many small thumbnails.

## 8.3 Featured Photograph Experience

Some photographs should be presented as large full-screen editorial moments.

For example:

- Couple portrait.
- Favourite pre-wedding photograph.
- Engagement photograph.
- Family group photograph.

---

# 9. VIDEOS, REELS & WEDDING FILMS

Create a separate cinematic video section.

## Content categories

- Pre-Wedding Film.
- Couple Reels.
- Engagement Video.
- Family Moments.
- Wedding Film.
- Behind the Scenes.

## Features

- Large cinematic video posters.
- Play button with animated interaction.
- Full-screen video player.
- Mobile-friendly playback.
- Video descriptions.
- Video categories.
- Lazy-loaded video sources.
- Reel-style vertical viewer.

Use vertical 9:16 playback for reels and landscape 16:9 playback for regular films.

Do not automatically download or play every video as soon as the website opens.

---

# 10. MUSIC & SOUND EXPERIENCE

Music should be part of the wedding atmosphere.

## Features

- Background wedding music.
- Elegant music toggle.
- Mute/unmute button.
- Persistent music player across route navigation.
- Smooth volume transitions.
- Optional separate sound for the opening animation.
- Music continues while exploring other pages, unless the visitor pauses it.

### Important Browser Behaviour

Do not force audio to autoplay on the initial page load. Most browsers restrict autoplay of audible media.

The user should explicitly enable music through the Open Invitation interaction or music button.

Use music that the couple has permission to publish.

---

# 11. EVENT TIMELINE & CELEBRATION DETAILS

Create a dedicated event page with an animated vertical or horizontal timeline.

## 11.1 Engagement

**Completed**

- Date: 10 December 2026.
- Time: 11:00 AM.
- Venue: Prakash Mandap and Conference Hall.
- Address: Q95P+HWM, Baruneswar Road, Murbil, Odisha – 755027.
- Coordinates: 20.76075963463963, 86.38698903160424.

Display engagement photographs when available.

## 11.2 Groom's Haldi & Mehendi

- Date: 28 January 2027.
- Time: 10:00 AM – 10:00 PM.
- Venue: Groom's Residence.
- Address: Plot No. 606, Parbati Palace, Bomikhal, Bhubaneswar, Odisha – 751010.
- Coordinates: 20.283049544134887, 85.85524278650679.

## 11.3 Bride's Haldi & Mehendi

- Date: 28 January 2027.
- Time: 10:00 AM – 10:00 PM.
- Venue: Binjharpur, Mohanty Sahi.
- Address: Near Binjharpur Police Station, Jajpur, Odisha – 755004.
- Coordinates: 20.721835643887825, 86.40496034539862.

## 11.4 Wedding

- Date: 29 January 2027.
- Time: 7:00 PM onwards.
- Venue: Prakash Mandap and Conference Hall.
- Address: Q95P+HWM, Baruneswar Road, Murbil, Odisha – 755027.
- Coordinates: 20.76075963463963, 86.38698903160424.

## 11.5 Reception

- Date: 31 January 2027.
- Time: 7:00 PM onwards.
- Venue: Sindoor Convention & Residency.
- Address: NH316, Plot No. 1122/225, Cuttack–Puri Bypass Road, Near SR Valley, Bhubaneswar, Odisha – 751002.
- Coordinates: 20.256683969569668, 85.86692868446923.
- Google Location: https://share.google/TAg0csUUlpahqOAFt
- Facebook: https://www.facebook.com/sindoorconvention/

---

# 12. INTERACTIVE MAPS & LOCATION NAVIGATION

This functionality is essential.

Every event venue should have two clear actions:

1. **Open in Google Maps**
2. **Get Directions**

When clicked:

- On mobile, the link should open Google Maps or the browser's map handling.
- On desktop, it should open Google Maps in a browser.
- The coordinates should be passed directly into the map URL.
- The visitor should be able to select their own starting location.

Use Google Maps URLs instead of requiring a Google Maps API key for basic navigation.

Recommended directions URL format:

`https://www.google.com/maps/dir/?api=1&destination=LATITUDE,LONGITUDE`

Use the actual coordinates stored in the event data.

### Venue cards

Each location card should display:

- Venue name.
- Event name.
- Full address.
- Event date and time.
- Location icon.
- Open Map.
- Get Directions.

Include a subtle animated location marker and route illustration.

### Suggested map presentation

- Groom's Haldi – Parbati Palace, Bhubaneswar.
- Bride's Haldi – Mohanty Sahi, Binjharpur.
- Wedding – Prakash Mandap, Murbil.
- Reception – Sindoor Convention, Bhubaneswar.

Residential locations should only be exposed publicly after the relevant family approves their publication. Family invitation URLs are not private access controls.

---

# 13. INTERACTIVE FEATURES

## Essential Features

| Feature            | Behaviour                                  |
| ------------------ | ------------------------------------------ |
| Invitation Opening | Interactive animated envelope              |
| Music Player       | Background audio controls                  |
| Countdown          | Live wedding countdown                     |
| Family Navigation  | Separate groom and bride journeys          |
| Family Directory   | Photographs, names and relationships       |
| Photo Gallery      | Interactive gallery and full-screen viewer |
| Video Viewer       | Reels and wedding films                    |
| Event Timeline     | Animated wedding schedule                  |
| Maps               | Open map and directions                    |
| Share Invitation   | Native share or copy link                  |
| Responsive Menu    | Mobile and desktop navigation              |
| Back to Top        | Smooth scroll interaction                  |
| Image Transitions  | Animated gallery interactions              |
| Scroll Progress    | Elegant page progress indicator            |

## Optional Features

- RSVP form.
- Add-to-calendar buttons.
- Downloadable invitation card.
- Printable wedding schedule.
- Digital guest information guide.
- English/Odia language selection.
- Guest-specific QR codes.
- A dedicated thank-you experience.

---

# 14. RSVP & GUEST INTERACTION

RSVP is optional for the initial release but can make the site more useful.

Possible fields:

- Guest name.
- Family side: Groom / Bride.
- Number of guests.
- Attending / Not attending.
- Selected event.
- Message.

Possible implementation:

**Option A – WhatsApp RSVP**

Open WhatsApp with a prefilled message. This is the simplest static approach.

**Option B – Netlify Forms**

Collect submissions through Netlify's form functionality without developing a separate application backend. The form needs to be included in a way Netlify can detect during the site build.

The response collection should be optional and should not expose guest information publicly.

---

# 15. NAVIGATION & USER EXPERIENCE

## Desktop Navigation

Suggested header:

- Home
- Our Story
- Families
- Celebrations
- Gallery
- Films
- Venues
- Invitation

Right side:

- Music control.
- Share button.

## Mobile Navigation

Use an elegant floating menu or expandable navigation panel.

Include:

- Home.
- Couple.
- Families.
- Events.
- Gallery.
- Films.
- Locations.
- Share.

Add a small floating music control.

All important actions must be easily accessible with one hand on mobile.

---

# 16. ANIMATION & 3D EXPERIENCE

The website should feel heavily animated while remaining elegant and readable.

## 16.1 Three.js / React Three Fiber

Recommended 3D experiences:

**Opening experience**

- 3D invitation envelope.
- Animated golden seal.
- Camera movement.
- Floating ornamental elements.

**Hero experience**

- 3D golden mandap or decorative architecture.
- Floating floral particles.
- Gentle camera movement.
- Depth-based parallax.

**Wedding sections**

- 3D gold ornaments.
- Subtle flower and particle effects.
- Scroll-linked transitions.
- Animated decorative dividers.

## 16.2 Motion Animation

Use Motion for React for:

- Text reveal.
- Staggered section entrances.
- Scroll-linked animation.
- Image transitions.
- Shared layout transitions.
- Hover and tap interactions.
- Smooth page transitions.
- Timeline animations.
- Spring-based motion.

## 16.3 Animation Quality Rules

- Avoid excessive animation on text.
- Avoid constant movement that distracts from photographs.
- Use Three.js only where it adds meaningful visual value.
- Support reduced-motion preferences.
- Use static fallbacks on devices with limited graphics capability.
- Do not load every 3D scene simultaneously.

The animation should feel like a premium film, not a gaming interface.

---

# 17. RECOMMENDED TECHNICAL STACK

| Technology              | Purpose                                   |
| ----------------------- | ----------------------------------------- |
| React                   | UI development                            |
| TypeScript              | Type safety                               |
| Vite                    | Build system and static production output |
| React Router            | Client-side routing                       |
| Material UI (MUI)       | Components and theme system               |
| Emotion                 | MUI styling engine                        |
| Three.js                | 3D graphics                               |
| React Three Fiber       | React integration for Three.js            |
| Drei                    | Useful Three.js/R3F helpers               |
| Motion for React        | Animations and transitions                |
| Lucide React            | Icons                                     |
| date-fns                | Date calculations                         |
| Native HTML Audio/Video | Music and media playback                  |

### Important library naming

Framer Motion is now called **Motion for React**. Use the current `motion` package and its React entry point rather than beginning a new project with older tutorials' `framer-motion` imports.

### React Three Fiber compatibility

Match the React Three Fiber major version with the React major version. The official compatibility guidance pairs Fiber 9 with React 19. Use a stable version rather than adopting an alpha release for the wedding website.

---

# 18. STATIC WEBSITE ARCHITECTURE

This project must remain a static website.

There should be:

- No NestJS backend.
- No custom API server.
- No database requirement.
- No user authentication requirement.
- No dynamic server-side rendering requirement.
- No mandatory admin dashboard.

## 18.1 Data Management

All website content should come from local structured data files.

Recommended files:

- `src/data/wedding.ts`
- `src/data/couple.ts`
- `src/data/events.ts`
- `src/data/families.ts`
- `src/data/gallery.ts`
- `src/data/videos.ts`
- `src/data/venues.ts`
- `src/data/navigation.ts`

This creates one source of truth.

For example, the wedding date should be defined once and reused by:

- Homepage countdown.
- Wedding invitation.
- Event timeline.
- Wedding event card.
- Page metadata.

Do not manually duplicate the same dates in multiple components.

## 18.2 Suggested Project Structure

```text
rahul-ankita-wedding/
│
├── public/
│   ├── images/
│   │   ├── couple/
│   │   ├── pre-wedding/
│   │   ├── engagement/
│   │   ├── groom-family/
│   │   ├── bride-family/
│   │   └── events/
│   │
│   ├── videos/
│   ├── audio/
│   ├── models/
│   ├── fonts/
│   └── _redirects
│
├── src/
│   ├── app/
│   │   ├── App.tsx
│   │   └── routes.tsx
│   │
│   ├── theme/
│   │   └── theme.ts
│   │
│   ├── data/
│   │   ├── wedding.ts
│   │   ├── couple.ts
│   │   ├── events.ts
│   │   ├── families.ts
│   │   ├── venues.ts
│   │   ├── gallery.ts
│   │   └── videos.ts
│   │
│   ├── components/
│   │   ├── layout/
│   │   ├── navigation/
│   │   ├── invitation/
│   │   ├── three/
│   │   ├── animations/
│   │   ├── family/
│   │   ├── gallery/
│   │   ├── video/
│   │   ├── events/
│   │   └── maps/
│   │
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── InvitationPage.tsx
│   │   ├── GroomInvitationPage.tsx
│   │   ├── BrideInvitationPage.tsx
│   │   ├── CouplePage.tsx
│   │   ├── StoryPage.tsx
│   │   ├── FamiliesPage.tsx
│   │   ├── GroomFamilyPage.tsx
│   │   ├── BrideFamilyPage.tsx
│   │   ├── EventsPage.tsx
│   │   ├── VenuesPage.tsx
│   │   ├── GalleryPage.tsx
│   │   ├── FilmsPage.tsx
│   │   └── NotFoundPage.tsx
│   │
│   ├── hooks/
│   ├── utils/
│   ├── styles/
│   └── main.tsx
│
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

# 19. STATIC WEBSITE CONTENT UPDATES

Since there is no backend or admin dashboard, content updates will be handled through the project files.

Examples:

**Adding a family member**

1. Add the member's details to `families.ts`.
2. Add their photograph to the appropriate public image folder.
3. Link the photograph in the family data.
4. The family directory renders the new member automatically.

**Adding a photograph**

1. Add an optimized photograph to the appropriate gallery folder.
2. Add its metadata to `gallery.ts`.
3. The gallery automatically displays it.

**Adding a video**

1. Upload the video to the selected media location.
2. Add its poster image.
3. Add the video entry to `videos.ts`.

**Changing an event**

1. Update its central event data.
2. Homepage, timeline, invitation and event cards all use that same data.

This makes the website easier to maintain without an admin panel.

---

# 20. MEDIA & PERFORMANCE STRATEGY

A website with many photographs, reels, music and 3D scenes can become very heavy.

Performance must be part of the design.

## Images

- Prefer AVIF and WebP.
- Generate responsive image sizes.
- Use lazy loading below the first screen.
- Avoid loading full-resolution images inside gallery thumbnails.
- Use a proper image viewer for full-resolution photographs.

## Videos

- Use poster images.
- Load video sources only when needed.
- Avoid autoplaying multiple videos.
- Use optimized MP4 or supported streaming embeds.
- Consider an external media CDN for large video files.

## 3D

- Load the 3D experience only when required.
- Optimize GLB/GLTF models.
- Compress textures.
- Limit particle counts on mobile.
- Use a static image fallback when WebGL is unavailable.

## Animation

- Prefer GPU-friendly transforms and opacity.
- Avoid expensive continuous animations.
- Respect reduced-motion settings.

## Performance Goal

The first screen should become usable quickly, even on mobile networks.

The website should prioritize its main invitation and event details before loading large gallery and video assets.

---

# 21. PRIVACY & CONTENT PROTECTION

Family photographs and residential locations require care.

- Obtain family approval before publishing individual photographs.
- Avoid displaying private contact numbers publicly.
- Avoid adding personal or sensitive details to family profiles.
- Only publish residential map pins after explicit family approval.
- Do not assume a family-specific invitation URL is private.
- Do not place private guest information in public JSON files.
- Keep guest responses private if RSVP is enabled.

A fully static site does not provide secure private family accounts by itself. If private access is later required, it will need a separate access-control solution.

---

# 22. NETLIFY DEPLOYMENT PLAN

The website should be deployable directly from a Git repository.

## Build Configuration

| Setting           | Value                           |
| ----------------- | ------------------------------- |
| Framework         | Vite + React                    |
| Build command     | `npm run build`                 |
| Publish directory | `dist`                          |
| Hosting           | Netlify                         |
| Deployment        | Git-based continuous deployment |

## SPA Routing

For clean React Router URLs, add the following to `public/_redirects`:

```text
/*    /index.html   200
```

This ensures direct navigation to routes such as `/invite/groom` and `/invite/bride` works after deployment.

## Deployment Steps

1. Create the React + TypeScript + Vite project.
2. Implement the website and add assets.
3. Run the production build.
4. Push the project to GitHub.
5. Connect the repository to Netlify.
6. Set the build command to `npm run build`.
7. Set the publish directory to `dist`.
8. Deploy the website.
9. Test all direct routes.
10. Connect a custom domain if required.

Netlify should automatically create preview deployments for changes and deploy production changes from the selected production branch.

---

# 23. BUILD PHASES – IMPLEMENTATION ROADMAP

Implement the website in distinct phases rather than building every section simultaneously.

## PHASE 1 – Foundation & Design System

- React + TypeScript + Vite.
- Project architecture.
- MUI theme.
- Typography and colour system.
- Responsive layout.
- Routing.
- Common header and footer.
- Animation utilities.

**Deliverable:** Complete visual and technical foundation.

## PHASE 2 – Invitation Experience

- Opening invitation.
- 3D envelope.
- Intro animation.
- Music player.
- Main hero.
- Couple introduction.
- Countdown.

**Deliverable:** Cinematic wedding landing experience.

## PHASE 3 – Separate Family Invitations

- Groom invitation route.
- Bride invitation route.
- Separate family welcome sections.
- Family-specific Haldi details.
- Shared wedding details.
- Route-specific share links.

**Deliverable:** Both families can share their own invitation URLs.

## PHASE 4 – Family Directory

- Groom family directory.
- Bride family directory.
- Member profile components.
- Family photographs.
- Direct cousin and spouse presentation.
- Extended family.
- Pet family.

**Deliverable:** Interactive family introduction experience.

## PHASE 5 – Events & Maps

- Engagement.
- Haldi and Mehendi.
- Wedding.
- Reception.
- Event timeline.
- Venue cards.
- Google Maps navigation.
- Add-to-calendar option.

**Deliverable:** Complete event and location experience.

## PHASE 6 – Media Experience

- Pre-wedding gallery.
- Engagement album.
- Family albums.
- Reels.
- Video viewer.
- Full-screen photo viewer.

**Deliverable:** Complete photo and film experience.

## PHASE 7 – Advanced Animations & 3D

- Advanced Three.js scenes.
- Scroll-based 3D interactions.
- Cinematic transitions.
- Floating gold elements.
- Image parallax.
- Advanced section reveals.
- Performance fallbacks.

**Deliverable:** Premium 3D and motion experience.

## PHASE 8 – Final Polish & Deployment

- Mobile optimization.
- Desktop optimization.
- Browser compatibility.
- Media performance.
- Accessibility.
- Map testing.
- Share-link testing.
- Netlify deployment.
- Domain setup.

**Deliverable:** Production-ready wedding website.

---

# 24. CONTENT & ASSET CHECKLIST

The following materials should be collected for the best result.

## Couple

- Rahul's portrait photographs.
- Ankita's portrait photographs.
- Best couple photographs.
- Pre-wedding photographs.
- Short couple introduction.
- Relationship story.

## Family

- Groom's parents' photographs.
- Bride's parents' photographs.
- Brother and sibling photographs.
- Grandparents' photographs where available.
- Uncles and aunts' photographs.
- Cousin photographs.
- Extended family group photographs.
- Pet photographs.

## Events

- Engagement photographs.
- Haldi photographs, once available.
- Wedding photographs, once available.
- Reception photographs, once available.

## Videos

- Pre-wedding film.
- Couple reels.
- Engagement video.
- Family clips.
- Other special videos.

## Audio

- Main background music.
- Optional opening sound effect.
- Optional alternative music track.

All photographs and videos should be approved for use before publishing.

---

# 25. FINAL ACCEPTANCE CRITERIA

The website will be considered ready when:

- The opening invitation works smoothly.
- Music can be enabled and disabled.
- All routes work on direct URL access.
- Groom and bride invitation routes display the correct family-specific information.
- Both routes share the same wedding data.
- All family members already recorded in the directory are represented.
- Family photographs display correctly.
- Gallery filters and full-screen viewing work.
- Videos play properly on mobile and desktop.
- Wedding dates and timings are correct.
- The countdown uses the correct wedding date.
- All venue map links open the correct destinations.
- Sharing works on mobile and desktop.
- The website works on mobile, tablet and desktop.
- 3D scenes have mobile and reduced-motion fallbacks.
- The website builds successfully.
- Netlify deployment works without route errors.

---

# 26. OFFICIAL TECHNICAL REFERENCES

- React Three Fiber: https://r3f.docs.pmnd.rs/getting-started/introduction
- React Three Fiber installation and compatibility: https://r3f.docs.pmnd.rs/getting-started/installation
- Motion for React: https://motion.dev/docs/react
- Material UI theming: https://mui.com/material-ui/customization/theming/
- Vite static deployment: https://vite.dev/guide/static-deploy
- Netlify SPA routing: https://docs.netlify.com/build/configure-builds/javascript-spas/
- Netlify Forms: https://docs.netlify.com/manage/forms/setup/
- Google Maps URLs: https://developers.google.com/maps/documentation/urls/get-started
- Browser audio autoplay: https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay

---

# FINAL PROJECT DIRECTION

The website should feel like a premium digital wedding invitation, a couple's storybook, a family directory, a photography gallery and an event guide combined into one experience.

The most important design principle:

**Do not make this look like a typical wedding website. Make it feel like a beautifully crafted digital wedding experience.**

The 3D opening should create the first impression. The photographs should create the emotional connection. The family sections should bring both families together. The event timeline and maps should make the website genuinely useful.

Everything should share one elegant white-and-gold visual language, with the groom and bride each having their own invitation journey inside the same website.
