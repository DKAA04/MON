# Mind Over Numb (MON)

Website for **Mind Over Numb**, a youth-led creative wellbeing community in Brussels and Luxembourg. Create, connect, move and grow.

The site has two experiences of the same content:

- **Calm** (default): quiet, editorial and reflective. Unbleached Raw, Rich Black, burgundy, serif headlines.
- **Active**: bold and expressive. Rich Black, MON fuchsia, chartreuse, condensed capitals.

Visitors switch with the Calm / Active control in the header. The choice is remembered on their device.

| Calm | Active |
|---|---|
| ![Homepage, Calm](docs/screenshots/home-calm-1440.jpg) | ![Homepage, Active](docs/screenshots/home-active-1440.jpg) |

## Pages

| Route | Page |
|---|---|
| `/` | Homepage |
| `/about` | Who we are and the founder's note (`#founder`) |
| `/events` | What's on: upcoming, in planning, past |
| `/events/<slug>` | Event details, registration and calendar export |
| `/programs` | What we do: the four pillars |
| `/journal` | The MON Journal (archive) |
| `/artblossom` | ArtBlossom: every edition, by year |
| `/artblossom/<edition>` | One edition: details, photo gallery, link to the full album |
| `/contact` | Join us: ways to take part and the contact form |
| `/shop` | Shop (in development) |

## Run it locally

Requires Node.js 22.13 or newer.

```bash
npm install
npx vite build      # production build
npx vite preview    # serve the build, including images
```

For live editing on macOS or Linux, use `npm run dev`. The npm scripts use bash, so on Windows use the `npx` commands above.

Tests (after a build):

```bash
node --test tests/rendered-html.test.mjs
```

## Editing content

Most content changes happen in `app/content/`, with no layout code involved:

| What | File |
|---|---|
| Events, dates and sign-up links | `app/content/events.ts` |
| Recurring activities (e.g. Bake Sale) and their dates | `app/content/series.ts` |
| Founder's note text | `app/content/founder.ts` |
| Journal entries | `app/content/journal.ts` |
| ArtBlossom editions and photos | `app/content/artblossom.ts` |
| The four pillars | `app/content/pillars.ts` |
| Email, WhatsApp, social links, campuses | `app/content/site.ts` |
| Colours, fonts and both experiences | `app/styles/tokens.css` |

Add only confirmed information. Events move from upcoming to past automatically after their end time.

## Documentation

- [Design system](docs/DESIGN-SYSTEM.md): tokens, Calm/Active rules, components, contrast rules
- [Changelog](docs/CHANGELOG.md): what changed, test results and open content items
- [Editing and hosting guide](MAC-EDITING-AND-HOSTING-GUIDE.md): step-by-step for editing and deploying to Cloudflare
- [Screenshots](docs/screenshots/): every main page in both experiences

## Stack

[vinext](https://github.com/cloudflare/vinext) (Next.js App Router on Vite), React 19, deployed as a Cloudflare Worker. Fonts come from Adobe Fonts (IvyPresto Headline, Acumin Pro Condensed, Source Sans 3).
