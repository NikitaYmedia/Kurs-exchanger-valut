# Kurs — Currency Converter

A currency converter landing page built with **React + TypeScript + Vite + Tailwind CSS**.

## Features

- Currency converter (13 currencies) with swap button and a "Rates" tab
- Popular rates table and a trend chart with 1D / 1W / 1M / 1Y periods
- Light and dark theme (saved in the browser)
- Responsive layout with a mobile menu
- FAQ section

> Rates are demo data for now (`src/data/rates.ts`). A real API will be connected later.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:5173

Other commands:

```bash
npm run build    # production build into dist/
npm run preview  # preview the production build
npm run lint     # oxlint
```

## Project structure

```
src/
  components/   # React components: markup, text and state only
  data/         # currencies, demo rates, navigation
  styles/       # all styles: one CSS file per section
    index.css        # Tailwind import, theme variables, shared styles
    icons.css        # icons drawn as CSS masks
    flags.css        # round flag icons
    chart-lines.css  # chart lines for each period
```

All visual styling lives in CSS files. Components contain no inline styles and no Tailwind utility classes.
