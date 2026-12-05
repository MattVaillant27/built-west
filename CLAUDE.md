# Built West — builtwest.ca

Website for **Built West, a BC tech podcast**: long-form video interviews with the people building BC tech, recorded remotely (in person when possible). Don't describe the show as "recorded in person". The site launches as **coming soon**; episodes follow later.

## Source of truth

- **Logos:** use the supplied files in `logos/Logos and Icons/` as-is. They are canonical. Where they differ from the PDF (e.g. the orange i-dot, letter spacing), **the files win**. More logo variants (cream/reversed) will be added by Matt.
- **Brand guidelines PDF** (`Built West Brand Guidelines 09-26-2026.pdf`): use it for **voice, tone, audience, palette and type direction**. Do not enforce its specific rules (orange quotas, logo-usage rules, etc.); the PDF will be revised to match the logo files.

## Voice

- Editorial and confident: closer to a publication than a startup.
- Premium, never corporate. No hype, no buzzwords, no exclamation marks.
- Proudly West Coast without leaning on postcard mountains. People are the visual, not scenery.
- Short, declarative sentences. Example headline register: "Long-form conversations with the people building BC tech."
- Audience: seasoned founders and execs who want the person behind the title; investors who want to hear from operators; first-time founders who want to be in the room with both.

## Design tokens

| Token | Hex | Use |
|---|---|---|
| `--navy` | `#0B1F2D` | Primary ink, dark grounds |
| `--cream` | `#F6F2E9` | Primary light ground |
| `--forest` | `#1F3D32` | Secondary dark ground |
| `--coastal` | `#4F6D7F` | Captions, meta text (OK for body on cream) |
| `--sage` | `#7A9488` | Dividers, tints — decorative only, not text |
| `--orange` | `#C3541B` | Accent, used sparingly; large text/UI only on cream or navy |
| `--white` | `#FFFFFF` | **All text on navy and forest** (matches the logo files' white lettering); `--white-70` for secondary text. Cream is a background colour only |

Layouts are mostly cream and navy, forest for depth, orange as a single highlight.

**Type**
- Display: **Tiempos Headline** (Semibold/Bold) for headlines, episode titles, pull quotes. Needs a Klim *web* licence. Until then use **Source Serif 4** (display optical size, weights 600/700) — the closest free match to Tiempos Headline. Set it through a single `--font-display` CSS variable so Tiempos can be swapped in one place later (add Tiempos as another family in `astro.config.mjs` `fonts`).
- Body/UI: **Montserrat** (400–700) for body, nav, labels, guest names. Small labels and eyebrows: uppercase, wide letter-spacing (~0.2em).
- Signature pattern: eyebrow label ("EPISODE 01") → serif title → short orange rule → "Guest name · Role, Company".

## Logo usage on the site

- Header: `built-west-horizontal.svg` (wordmark + descriptor) or `built-west-wordmark.svg` on small screens. The site copy `src/assets/brand/logo-horizontal.svg` has its viewBox trimmed to the artwork (`26 24 691 170`) so it fills the 80px header logo height; the artwork itself is unchanged.
- Hero / coming-soon: `built-west-stacked.svg`.
- **Corrected W–e spacing in "West" (Nov 2026):** all corrected SVG variants are in `logos/Logos and Icons/kerning-updated/` (plus the stacked primary in `New logos/`). They supersede the older files in `built-west-all-colour-logos/` and `built-west-logo-variations/`. Site copies: header `src/assets/brand/logo-horizontal.svg` and `logo-wordmark.svg` (from the `-cream` variants with the background rectangle removed), footer `logo-stacked-white.svg`.
- Favicon / touch icons / social avatars: monogram and app icons (`svgs/built-west-app-*.svg`, PNGs at 2048px).
- Open Graph / social share: `social banner image.png` (2055×765) — crop/export a 1200×630 version.
- Colour variants live in `logos/Logos and Icons/built-west-all-colour-logos/` — `{stacked,horizontal,wordmark}-{cream,navy,green,landscape}` in SVG + PNG. Each includes a **full-bleed background rectangle** in its colour, so use the variant that matches the section it sits on: `-cream` on cream, `-navy` on navy, `-green` on forest. `-landscape` (photo background) is for social/OG use only. Dark variants use white `#FFFFFF` lettering (as supplied).
- The transparent, navy-ink files in `built-west-logo-variations/` are for anywhere a background rectangle would show (e.g. over a tinted card).

## Stack

- **Astro** static site, deployed on **Netlify** (connected later). Domain: **builtwest.ca**.
- Episodes: recorded/hosted on **Riverside**. Episodes are an Astro content collection so pages work with zero episodes; later, populate from the Riverside RSS feed if one is available, otherwise add entries by hand.
- Forms: **Netlify Forms** (email signup, pitch-a-guest, contact).
- `@astrojs/netlify` adapter: public pages are prerendered static; only `/crm` renders on demand.
- No client-side framework unless needed. Plain CSS with custom properties. Mobile first.

## Project structure and commands

- `npm run dev` (http://localhost:4321) · `npm run build` → `dist/` · `npx astro check` for types. Astro v7.
- `src/site.ts` — site settings: email, host, nav, social and listen links (empty = hidden), `rss` (Riverside hosting feed), `trailer` (data for `/trailer/`, cover art in `src/assets/cover.png`), and the `launched` flag (flip to `true` after episode one; the home hero and teaser switch to the latest episode).
- `src/styles/global.css` — design tokens and shared classes (`.eyebrow`, `.statement`, `.btn`, `.tex`, `.card`, `.field`…). Page-specific styles live in each `.astro` file.
- `src/layouts/Base.astro` — head/SEO, header, footer, and the Netlify Forms AJAX handler for any `form[data-ajax]`.
- `src/components/` — Header, Footer, SignupForm, PitchBand, Portrait, EpisodeRow, EpisodeCard.
- `src/content/episodes/*.md` — one file per episode; schema in `src/content.config.ts`. Copy `_sample-episode.md` (files starting `_` are ignored). `draft: true` hides an episode. `shareImage` (Matt's templated episode share image, stored next to the episode) becomes that page's Open Graph/X image: `src/pages/episodes/[slug]/share.jpg.ts` fits it uncropped into 1200×630 (square art is padded with its own corner colour). Without it the page uses `og-share.jpg`.
- Forms (Netlify): `notify` (email), `pitch`, `contact`, `sponsor` (on `/sponsors`). They only submit on Netlify; locally they show the error state.
- Email list: **Kit** (form ID `10067197`; subscribers are added as confirmed, no confirmation email, so the success message must not promise one). `netlify/functions/submission-created.mjs` passes verified `notify` submissions to Kit through API v4 (create subscriber, then add to the form), using the `KIT_API_KEY` Netlify env var (secret, Production only; never commit it). The browser never calls Kit. Kit's public form endpoint silently dropped server-side sign-ups, so don't go back to it. Netlify keeps a copy. The consent line under every sign-up box (CASL) lives in `SignupForm.astro`.
- Co-working directory ("BC Co-Working" in the header nav, after About): `/coworking/` (all of BC, with an FAQ) plus generated SEO pages per region (`/coworking/okanagan/`) and per town in a region with more than one town (`/coworking/kelowna/`), from `src/pages/coworking/[place].astro`. Shared layout: `src/components/CoworkingDirectory.astro`; helpers (sorting, places, slugs): `src/lib/coworking.ts`; region order, main city and wording (`in`, `where`) in `REGIONS` (`src/content.config.ts`). Data: one file per space in `src/content/spaces/*.md` (body = the "feel" paragraph); photo at `src/assets/spaces/<slug>.jpg` (none = navy "Photo to come" tile; credit via `photoCredit`). Region and town filters are links to those pages; Day passes is an in-page toggle (`?daypass=1`); old `?region=&area=` links forward. Titles and descriptions use "coworking" (no hyphen: what people search); the menu keeps "BC Co-Working". Operator photos are used with Matt's OK; take one down if a space asks. Copy: no prices (link `rates`), no em dashes, no drinking framing. The `space` form (suggest a space) stays in Netlify Forms.
- `design/` — wireframes and source assets (not deployed). `public/` — favicons, OG image, `topo.svg` texture.

## Tracking & consent

- IDs in `src/site.ts` → `SITE.tracking` (`ga4`, `metaPixel`, `metaDomainVerification`); empty = off.
- `src/components/Tracking.astro` (in `Base.astro` head): Google Consent Mode v2, everything **denied** until the visitor accepts; GA4 loads with the ID; **Meta Pixel script loads only after Accept**. `window.bwTrack(event, params)` sends to GA4 and maps to Meta (`sign_up`/`generate_lead` → Lead, `contact_submit` → Contact).
- `src/components/ConsentBanner.astro`: Accept/Decline, stored in `localStorage` key `bw-consent`; any `[data-open-consent]` element reopens it (footer "Cookie settings", Privacy page).
- Events: form successes (`sign_up`, `generate_lead`, `contact_submit`) fire from the form handler in `Base.astro`; links with `data-track="listen|social"` + `data-platform` fire `listen_click` / `social_click`.
- Social bio short links (302 redirects in `netlify.toml`): `/x`, `/ig`, `/yt`, `/in` → home page with UTM tags. `/apple` and `/spotify` → the show pages. Use these in bios instead of raw UTM URLs.
- Rules: nothing that sets cookies loads before consent; never add tracking to `src/layouts/Crm.astro` (`/crm`). Update `src/pages/privacy.astro` when adding any new tag or service.

## CRM (`/crm`, private, single user)

- Guests + Sponsors pipelines, Partners list, notes, follow-ups, Google Calendar feed. Data in **Netlify Blobs** store `crm` (`records/<id>` JSON; `meta/login`; `backups/<date>`).
- Stages and form fields: `src/crm/config.ts`. Storage helpers: `src/crm/store.ts`. Auth: `src/crm/auth.ts` (scrypt password + TOTP, HMAC-signed cookie `bw_crm` on path `/crm`, CSRF tokens, 5-failure / 15-min lockout). Guard: `src/middleware.ts`.
- Pages in `src/pages/crm/` (every file sets `prerender = false`; every POST goes through `readPost()` for CSRF). Layout: `src/layouts/Crm.astro`.
- Env vars (Netlify, secret): `CRM_PASSWORD_HASH`, `CRM_TOTP_SECRET`, `CRM_SESSION_SECRET`, `CRM_CALENDAR_TOKEN` — generated by `node scripts/crm-setup.mjs`. Never commit them; code reads `process.env` only.
- `netlify/functions/submission-created.mjs` turns verified `pitch` form submissions into Guest records (stage Idea, source Pitch form) and `sponsor` enquiries into Sponsor records (stage Prospect). `netlify/functions/crm-backup.mjs` snapshots daily, keeps 30.
- **Adding contacts from chat** (Matt's preferred way): when Matt says "add these people" (names, LinkedIn URLs, context):
  1. Research each on the open web (LinkedIn pages can't be read; use the name/slug to search company sites, press, VIATEC, Crunchbase). Business info only — never hunt for personal phone numbers or private emails.
  2. Check for duplicates: `GET /crm/api/records?q=<surname>`.
  3. Show Matt a short summary per person (role, company, region, lane, profile, suggested angle, links, stage, follow-up) and **wait for his OK**.
  4. `POST /crm/api/records` with `{ "records": [{ kind, name, stage, fields: {role, company, region, lane, profile, website, angle, source: "Research", confidence}, note, followUp }] }`. Existing names get the note appended and empty fields filled (nothing is overwritten).
  - Always call the API on `https://builtwest.ca` (builtwest.netlify.app 301-redirects there, which breaks POSTs).
  - Auth: `Authorization: Bearer $CRM_API_TOKEN`; token + base URL live in `~/.config/builtwest/crm.env` (outside the repo, chmod 600). Netlify env var `CRM_API_TOKEN` must match.
  - Notes: include source links and "confidence: from research, verify". Dates in notes are absolute.
- Local testing needs the env vars exported in the shell running `astro dev`; Blobs are emulated in `.netlify/` (gitignored).

## SEO

- Default meta description: `SITE.seoDescription` (`src/site.ts`); pages pass their own `description` to `Base`.
- Structured data (`Base.astro`): one `@graph` with Organization, WebSite, PodcastSeries and Person (host). Episode pages add `PodcastEpisode`.
- Fonts: self-hosted via Astro's font API (`fonts` in `astro.config.mjs`, files in `src/assets/fonts/`, `<Font>` in both layouts). It generates metric-matched fallbacks, so fonts are NOT preloaded and nothing shifts on load. CSS uses `--font-display` → `--font-serif` and `--font-sans` → `--font-montserrat`.
- Performance: the home hero is preloaded with `getImage()` using the same widths/quality as its `<Picture>` (keep them in sync to avoid a double download).
- builtwest.netlify.app 301-redirects to builtwest.ca (`netlify.toml`).

## Conventions

- Accessibility: WCAG AA contrast, semantic HTML, visible focus states, alt text on every guest photo.
- Performance: static HTML, optimized images via `astro:assets`, self-hosted fonts with `font-display: swap`.
- Copy lives in content files, not hard-coded in components, where practical.
