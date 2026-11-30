# Edit and publish the MON website from a Mac

This folder contains the current Mind Over Numb website source code, including the latest private typography refinements and the `-0.03em` title spacing.

## What you need

1. Install the current LTS version of Node.js from <https://nodejs.org/en/download>.
2. Install Visual Studio Code from <https://code.visualstudio.com/docs/setup/mac>.
3. Create a free Cloudflare account at <https://dash.cloudflare.com/sign-up> if you want to publish this copy independently.

## Open the project

1. Unzip `mind-over-numb-latest-source.zip`.
2. Move the unzipped `mind-over-numb-source` folder somewhere easy to find, such as Documents.
3. Open Visual Studio Code.
4. Choose **File > Open Folder** and select `mind-over-numb-source`.
5. In VS Code, choose **Terminal > New Terminal**.

The terminal should show that it is inside the `mind-over-numb-source` folder.

## Run it on your Mac

Run these commands one at a time:

```bash
npm install
npm run dev
```

When the terminal displays a local address, normally `http://localhost:5173`, hold Command and click it. Keep the terminal running while you edit.

Press `Control + C` in the terminal when you want to stop the local website.

## Where to make edits

| What you want to edit | File |
|---|---|
| Homepage | `app/page.tsx` |
| Colours, fonts, borders and spacing | `app/styles/` |
| Site-wide font link and browser information | `app/layout.tsx` |
| Our Story / About | `app/about/page.tsx` |
| Programs | `app/programs/page.tsx` |
| Events | `app/events/page.tsx` |
| Contact and support | `app/contact/page.tsx` |
| Shop | `app/shop/page.tsx` |
| Events (dates, sign-up links) | `app/content/events.ts` |
| Founder's note text | `app/content/founder.ts` |
| Journal entries | `app/content/journal.ts` |
| Calm / Active colours | `app/styles/tokens.css` |
| Journal page | `app/journal/page.tsx` |

Save a file with `Command + S`. The browser normally refreshes automatically.

## Current typography

- Main titles: IvyPresto Headline
- Buttons, labels and bold statements: Acumin Pro Condensed, with Acumin Pro as the fallback
- Body and interface text: Source Sans 3
- See `docs/DESIGN-SYSTEM.md` for the full system

The Adobe Fonts kit is loaded in `app/layout.tsx` using:

```html
https://use.typekit.net/frd4tgm.css
```

Keep the Adobe Fonts web project named MON active. If you create a new Adobe kit later, replace only that URL.

## Current core colours

The main colour variables are near the top of `app/styles/base.css`.

| Colour | Code |
|---|---|
| Rich Black | `#0A0A0A` |
| Unbleached Raw | `#F5F2EE` |
| MON Fuchsia | `#FF2AA1` |
| Burgundy | `#6B183E` |
| Chartreuse | `#B9C748` |

Do not use `#0ADA0A` for black. That code is green.

## Publish it to Cloudflare

This is an app, not a basic static HTML folder, so do not upload the source through ordinary FTP.

First stop the local server with `Control + C`. Then run:

```bash
npx vite build
npx wrangler login
npx wrangler deploy
```

The login command opens Cloudflare in your browser. Approve access, return to the terminal, and run the deploy command. Cloudflare will print the public website address when deployment finishes.

For later edits, use this shorter routine:

```bash
npx vite build
npx wrangler deploy
```

## Connect your own domain

After the first deployment:

1. Open the Cloudflare dashboard.
2. Open **Workers & Pages**.
3. Select the newly deployed MON Worker.
4. Open **Settings > Domains & Routes**.
5. Choose **Add > Custom Domain**.
6. Enter your domain and follow Cloudflare's instructions.

## Before making the contact page public

The final MON email address, public phone number, WhatsApp invite, team names and roles have not been chosen yet. Replace the placeholders before promoting the page. Use a separate public MON phone number instead of a private personal number.

## Keep a safe copy before large edits

Duplicate the whole project folder in Finder before a major redesign. Rename the copy with the date, for example `MON-backup-2026-08-28`.

If a deployment command shows an error, copy the complete terminal error and use it when asking for help. The exact message makes the problem much easier to fix.
