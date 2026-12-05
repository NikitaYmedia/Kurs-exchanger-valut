// Everything the site uses from other people. All of it is free.
// ExchangeRate-API requires the exact link text "Rates By Exchange Rate API".

export interface Credit {
  label: string
  href: string
  note: string
}

export const dataCredits: Credit[] = [
  {
    label: 'Rates By Exchange Rate API',
    href: 'https://www.exchangerate-api.com',
    note: 'Open access exchange rates',
  },
  {
    label: 'Frankfurter',
    href: 'https://frankfurter.dev',
    note: 'European Central Bank reference rates and history',
  },
  {
    label: 'Currency API by fawazahmed0',
    href: 'https://github.com/fawazahmed0/exchange-api',
    note: 'Open data, CC0',
  },
  {
    label: 'Coinbase',
    href: 'https://docs.cdp.coinbase.com/coinbase-app/track-apis/exchange-rates',
    note: 'Public exchange rates API',
  },
]

export const mediaCredits: Credit[] = [
  {
    label: 'Flagpedia / flagcdn.com',
    href: 'https://flagpedia.net',
    note: 'Country flags, public domain',
  },
  {
    label: 'NASA · Apollo 17 “Blue Marble”',
    href: 'https://commons.wikimedia.org/wiki/File:The_Earth_seen_from_Apollo_17.jpg',
    note: 'Globe photo, public domain',
  },
  {
    label: 'Vercel Web Analytics',
    href: 'https://vercel.com/docs/analytics/privacy-policy',
    note: 'Anonymous visit counts, no cookies',
  },
  {
    label: 'Inter & Plus Jakarta Sans',
    href: 'https://fontsource.org',
    note: 'Fonts, SIL Open Font License',
  },
]
