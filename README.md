# Kurs — Currency Converter

A currency converter landing page built with **React + TypeScript + Vite + Tailwind CSS**.

## Features

- Currency converter (13 currencies) with swap button and a "Rates" tab
- "Compare converters": rate of every platform for the chosen pair, click opens its converter
- Real rate history chart (1W / 1M / 6M / 1Y, ECB daily rates via Frankfurter)
- Popular rates table and a live rates ticker
- Light and dark theme (saved in the browser)
- Responsive layout with a mobile menu
- About section with a live scheme: sources → Kurs rate
- "Kurs in Your Pocket" — phone web app block (in development)
- FAQ section

Features that are not ready yet are marked with a "Coming soon" / "In development" badge (`.badge-soon`).

## How "our rate" is calculated

The site loads rates from several free sources at the same time (no API keys needed):

| Source | What it is |
| --- | --- |
| [Frankfurter](https://frankfurter.dev) | European Central Bank reference rates |
| [ExchangeRate-API](https://www.exchangerate-api.com) | Open access endpoint |
| [Currency API](https://github.com/fawazahmed0/exchange-api) | fawazahmed0, two mirrors |
| [Coinbase](https://www.coinbase.com) | Public exchange rates endpoint |

For every currency it takes the median of all sources, drops values that differ from it by
more than 3% and calculates the average of the rest — this is **our rate**.
The converter can show every source next to our average ("How we got it").

- Rates are cached in the browser for 30 minutes and refreshed every 30 minutes.
- If one source is down, the average is calculated from the others.
- If every source is down, the site shows fallback rates from `src/data/rates.ts`.
- Day change (%) is ECB today vs ECB yesterday, so both days are compared the same way.

Code: `src/api/sources.ts` (sources), `src/api/aggregate.ts` (averaging), `src/api/history.ts` (chart history),
`src/data/platforms.ts` (platform cards and links),
`src/components/RatesProvider.tsx` (loading, cache, refresh).

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:5173 (website) and http://localhost:5173/app/?preview (phone app)

Other commands:

```bash
npm run build    # production build into dist/
npm run preview  # preview the production build
npm run lint     # oxlint
```

## Kurs phone app (`/app/`)

The project has two pages: the website (`/`) and an installable phone app (`/app/`).

- Opened in a normal browser tab, `/app/` shows **only install instructions**
  (iPhone: Share → Add to Home Screen; Android/Chrome: an "Install" button; computer: "open on your phone").
  The app code is not loaded there.
- Opened from the home screen icon, it starts as an app: **Convert**, **Favourites**, **Chart**
  (Alerts — coming soon).
- Works offline with the last loaded rates (service worker + saved rates).
- For development: `/app/?preview` opens the app in a normal tab.

## Visit statistics

Vercel Web Analytics (`@vercel/analytics`), enabled in the Vercel project → Analytics.
No cookies, no personal data. In the dashboard:

- `/` — the website
- `/app/install` — install instructions seen in a normal browser tab
- `/app/open` — the installed app opened from the home screen
- `/app/?preview` is not counted

## Project structure

```
index.html            # website page
app/index.html        # phone app page
public/app/           # app manifest, service worker, icons
src/
  shared/             # used by both: rate sources, averaging, history, rates context, flags, chart helper
  site/               # website: components, styles, data (nav, platforms, credits)
  app/                # phone app: install screen, screens, components, styles
```

All visual styling lives in CSS files. Components contain no inline styles and no Tailwind utility classes.
The only exception is the chart: `RateChart.tsx` passes the data coordinates to CSS custom properties
(`--area`, `--line`, `--point-x`, `--point-y`), and `trends.css` draws everything from them.

## Credits & licences

Everything the site uses is free. The full list is shown on the site in the footer ("Data & credits", `src/data/credits.ts`).

| What | Licence / terms | Attribution |
| --- | --- | --- |
| ExchangeRate-API (open access) | Free, commercial use allowed, no redistribution of the data | **Required**: link "Rates By Exchange Rate API" on pages with rates (in the converter and footer) |
| Frankfurter | Free, open source (MIT) | Not required, appreciated |
| Currency API by fawazahmed0 | CC0 (public domain) | Not required |
| Coinbase exchange rates API | Public endpoint, Coinbase API terms apply | Credited in the footer |
| Flags (flagcdn.com / Flagpedia) | Public domain | Not required, backlink appreciated |
| Globe photo (NASA, Apollo 17) | Public domain | Credited in the footer |
| Vercel Web Analytics | Free on Hobby, no cookies | Mentioned in the footer |
| Inter, Plus Jakarta Sans (Fontsource) | SIL Open Font License | Not required on the site |

Fonts are bundled with the site (Fontsource), so visitors' browsers do not send requests to Google Fonts.
