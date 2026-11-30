# MON design system

## Two experiences, one site
Every page exists once. `html[data-mode="calm" | "active"]` switches the presentation.
- **Calm** (default for first-time visitors): Unbleached Raw, Rich Black, burgundy accents, muted chartreuse details, fuchsia only as rules and sparks. IvyPresto headlines, small fades.
- **Active**: Rich Black, fuchsia brand moments, chartreuse calls to action and indicators. Acumin Pro Condensed capitals for headlines with IvyPresto italics as counterpoint, masked reveals, a marquee.
- The choice is stored in `localStorage` (`mon-mode`) and applied before first paint by `app/components/mode/mode.ts`. Switching (`ModeSwitch.tsx`) never reloads, so form input, the URL and the reading position are kept.
- Long-form reading (`.longform`) keeps the serif in both experiences.
- Mode-specific markup: add `data-show="calm"` or `data-show="active"`. Use it sparingly (the homepage hero is the only place). Never hide information this way.

## Tokens (`app/styles/tokens.css`)
1. **Brand palette**, the only raw colours: `--rich-black #0A0A0A`, `--raw #F5F2EE`, `--fuchsia #FF2AA1`, `--burgundy #6B183E`, `--chartreuse #B9C748`, `--chartreuse-muted #A5AB53`, `--chartreuse-bright #D2F36A` (reserved).
2. **Semantic tokens**: what components use. `--bg --surface --fg --fg-muted --rule --rule-strong --accent --mark --green --cta-bg --cta-fg --cta-hover-* --focus`, plus headline tokens `--h-font --h-weight --h-case --h-scale` and motion tokens `--rise --reveal-time --hover-lift`. They are redefined per mode and per band:
   - `.on-dark`: black band in Calm, lifted charcoal in Active.
   - `.band-fuchsia`, `.band-burgundy`, `.band-chartreuse`, `.band-sand`: the same in both experiences.

**Contrast rules.** `--accent` is always safe for text. `--mark` (fuchsia) and `--green` are for rules, sparks and large display type only: fuchsia on cream is 3:1 and muted chartreuse on cream is 2.2:1. Chartreuse buttons always carry black text.

## Type
Adobe Fonts kit `frd4tgm`: IvyPresto Headline (400/700 with italics), Acumin Pro Condensed (400/700), Source Sans 3 for body text. Source Sans 3 stands in for regular-width Acumin Pro, which the kit does not include. Add Acumin Pro to the kit and change `--font-body` to switch.

## Grid
`.grid` is 4 columns, 8 from 768px and 12 from 1024px. `.wrap` sets the page margin. Content stops growing at 1600px.

## Pillars
`data-pillar="create|connect|move|grow"` sets `--pillar`. Pillars are always named in text; colour is never the only signal.

## Components
- `editorial/`: `Spark`, `Moon`, `Logo` (transparent ink/raw derivatives of the official PNGs; the originals are untouched), `Folio`, `PageOpener`, `ArrowLink`, `ExternalLink`, `Portrait`, `CroppedWordmark`, `RevealController`.
- `events/EventParts.tsx`: `EventRow`, `EventVisual`, `DateBlock`, `PillarTag`, `RegisterButton`, `CalendarLinks` (.ics download and Google Calendar).
- `artblossom/Gallery.tsx`: photo hang plus a full-screen viewer (native `<dialog>`; arrow keys, Escape, focus return).
- `longform/TableOfContents.tsx`: sticky section index with active-section marking.

## Content (`app/content/`)
- `events.ts`: confirmed events only. Upcoming, in planning and past are derived from the dates. Each event gets `/events/<slug>` automatically.
- `founder.ts`: the founder's note. Paste the original paragraphs and confirm the name, and the site renders them.
- `artblossom.ts`: ArtBlossom editions. Each edition gets `/artblossom/<slug>` and appears on `/artblossom`, grouped by year. Photos go in `public/images/artblossom/<slug>/` as `<name>-1600.webp` and `<name>-800.webp`; the gallery hangs them in landscape/portrait pairs, so order them L P P L.
- `journal.ts`: archive entries. `pillars.ts`: the four pillars. `site.ts`: contact details and campuses (a campus selector appears only once there is more than one active campus).

## Motion (`app/styles/motion.css`)
CSS only, except the scroll reveal. Everything stops under `prefers-reduced-motion`. Content is visible without JavaScript.

## Rules
Square or 2px corners, thin rules, no gradients or soft shadows (the only shadow is the offset fuchsia block in Active). Interactive targets are at least 44px.
