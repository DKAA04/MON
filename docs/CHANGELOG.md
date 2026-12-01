# ArtBlossom editions and photographs, 1 December 2026

- `/artblossom` is now the series page: latest edition with photographs, every edition grouped by year, and a "next edition" note.
- New edition pages at `/artblossom/<slug>` (first: `/artblossom/edition-01`): details, 12 selected photographs with a full-screen viewer, a link to the full album of 50 on Google Drive, and Instagram reach figures from the platform's insights.
- Photos come from the shared "ArtBlossom First Edition Pictures" Drive folder, converted to WebP (1600 and 800 px) without camera metadata.
- The journal cover and the ArtBlossom event now use a real photograph and link to the edition page.
- Regulars: recurring activities live in `app/content/series.ts`; each date becomes its own event page. First regular: the MON Bake Sale (Hermes 1, 12:00–16:00), dates 26 November and 1 December 2026, shown under a new Regulars section on What's on. Events on the day are labelled "Today"; events without a sign-up link say "No sign-up needed".
- Past event added: MON Pub Crawl, Friday 20 November 2026 from 21:00, starting at Scott's Pub (poster at `public/images/events/pub-crawl.jpg`). Past events without a recap now say "Event details" instead of "See the recap".
- MON Instagram (@mon.brussels) linked from the footer, homepage closing, Join us (replacing "Official pages coming soon"), What's on and events in planning; added to event structured data.
- Recruitment: the Team Interests & Involvement Form is linked from the homepage, Join us, the footer, Who we are and What we do.
- Vercel: builds with `next build`; date-dependent event pages refresh hourly.
- Tests: 19/19. axe (WCAG 2.2 AA): 0 violations on the ArtBlossom, edition, journal and event pages at 1440, 768 and 390 px in both experiences, including the open photo viewer.

# Calm / Active redesign, 30 November 2026

- **Calm and Active experiences** across every page. A switch in the header and mobile menu changes the experience; the choice is remembered, applied before first paint, and the page does not reload (form input and reading position are kept). Calm is the default.
- **Design tokens** rebuilt as brand palette plus semantic tokens per mode and band. Chartreuse (#B9C748) added to the palette.
- **Homepage** reordered: hero (Calm editorial split / Active CREATE. CONNECT. MOVE. GROW.), what's on, why MON exists (founder headline), what MON is, the four pillars, journal, support, four ways to take part, closing.
- **Who We Are** rebuilt as a long-form page after the founder's-note reference: opener, sticky "On this page" index, fuchsia rule, reading column; founder note section at `/about#founder`.
- **Events**: data-driven upcoming / in planning / past lists; new `/events/<slug>` detail pages with registration, .ics and Google Calendar export, and schema.org Event data.
- **Journal**: new `/journal` archive; ArtBlossom is Issue 001.
- **Join us**: `/contact` now opens with four distinct pathways (attend, volunteer, collaborate, partner) above the existing email form.
- Sticky header; logo shown as transparent derivatives (`public/brand/*-ink.png`, `*-raw.png`); originals untouched.
- `/launch-checklist` is now `noindex`.
- Removed `components/editorial/Friendsgiving.tsx` (replaced by the generic event components).

## Check results (local production build, `vite preview`, Microsoft Edge)
Type check passes. Lint: 0 errors, 7 `<img>` warnings. Tests: 16/16.
No horizontal overflow or console errors on 12 routes at 320, 375, 390, 430, 768, 1024, 1440 and 1920px in both experiences.
axe-core (WCAG 2.0/2.1/2.2 A and AA): 0 violations on 8 routes at 1440 and 390px in both experiences.
Homepage LCP about 0.45–0.55s, CLS 0.001–0.032, about 550–660KB transferred (local, unthrottled).
Not done: screen-reader testing, Safari/Firefox/real devices, a live deployment.

## Open items
- **Founder's note**: the full text was not found anywhere in the project, backups or zips. Only the headline (from the design reference) is published. Add the paragraphs and confirm the founder's name in `app/content/founder.ts`.
- **Team**: no approved names, roles or portraits, so there is no team section yet.
- **Photography**: only the art-prints banner and the Friendsgiving poster are available. No ArtBlossom or community photographs yet.
- MON Instagram handle unconfirmed (poster says @mon.brussels; set `site.instagram` once approved).
- Safeguarding, conduct and privacy policies are not published.

# Art-direction refinement, 29 November 2026

- Centralised colour, type, space, grid and motion tokens (`app/styles/tokens.css`).
- Quieter masthead, full-screen contents-style mobile menu, new closing footer spread.
- Cream 45/55 homepage cover; "Get your spark back" moved from the cover seal to the footer.
- Staggered 5/3/4 event layouts; even four-column event formats; tighter ArtBlossom wall.
- Black/cream primary buttons; less fuchsia; links, buttons and navigation are at least 44px tall.
- Content, routes, form and checklist logic unchanged.
- Checked: 8 routes at 320-1920px, axe (WCAG 2.x A/AA) at 1440 and 390px, menu and keyboard basics, reduced motion, no-JavaScript heading visibility, post-event layout. Chromium (Edge) only.

# Editorial redesign, 29 November 2026

- Redesigned all pages: split-screen homepage, magazine events layout, manifesto About page, four distinct program features, restyled contact, shop and checklist.
- Added `/artblossom` exhibition archive, with a photo layout ready for approved images.
- Added MON Friendsgiving (2 December 2026) to the homepage and Events page.
- New header and mobile menu (skip link, Escape to close, background inert), new footer.
- Replaced three overlapping stylesheets with one system.
- Fixed body font loading (the old setup emitted local `file://` paths when built on Windows).
- Fixed 3 type errors and 5 lint errors; tests increased from 1 to 8.
- Updated next to 16.4.6; react, react-dom and react-server-dom-webpack to 19.2.9 (clears both critical advisories).
- Added smaller sizes of the portrait image.
- Replaced the portrait with the art prints banner photo (`mon-banner*.webp`; original in `assets/source/`).

## Check results (local production build)
Type check passes. Lint: 0 errors, image-element warnings only. Tests: 8/8. Build and artifact validation pass.
Browser: 8 routes at 1440, 1024, 768 and 390px with no horizontal overflow or console errors; no automated accessibility violations (axe, at 1440 and 390px). 16 interaction checks passed before the Friendsgiving addition.
Measured before Friendsgiving: homepage layout shift 0.028, about 770KB transferred at 1440px.
Not done: manual screen-reader testing, Safari/Firefox/real-device testing, a live deployment.

## Open items
- No Content Security Policy or other security headers exist in this code. Check the host, or add them before launch.
- `npm audit` still reports vulnerabilities (15 high at last count), including `vinext`, whose fix is a major upgrade.
- No ArtBlossom photographs yet.
- The site says the MON Instagram is "coming soon", but the Friendsgiving poster lists @mon.brussels.
- Language links translate the old `chatgpt.site` address; update if the domain is mindovernumb.org.
- `/launch-checklist` ("Founder workspace") is publicly reachable.
- Confirm the published WhatsApp number is meant to be public, and that the banner photo and the artwork shown in it are cleared for use.
- Contact form opens the visitor's email app; it does not send by itself.
