import type { CurrencyCode } from '../../shared/data/rates'

// Converter platforms shown in "Compare converters".
// sourceId links a platform to one of our rate sources (src/api/sources.ts),
// so we can show its exact rate. Platforms without sourceId open on their site.

export interface Platform {
  id: string
  name: string
  description: string
  sourceId?: string
  link: (from: CurrencyCode, to: CurrencyCode) => string
}

export const platforms: Platform[] = [
  {
    id: 'frankfurter',
    name: 'Frankfurter',
    description: 'European Central Bank',
    sourceId: 'frankfurter',
    link: (from, to) => `https://frankfurter.dev/?from=${from}&to=${to}`,
  },
  {
    id: 'er-api',
    name: 'ExchangeRate-API',
    description: 'Rates by Exchange Rate API',
    sourceId: 'er-api',
    link: () => 'https://www.exchangerate-api.com',
  },
  {
    id: 'currency-api',
    name: 'Currency API',
    description: 'Open data by fawazahmed0',
    sourceId: 'currency-api',
    link: () => 'https://github.com/fawazahmed0/exchange-api',
  },
  {
    id: 'coinbase',
    name: 'Coinbase',
    description: 'Exchange rates',
    sourceId: 'coinbase',
    link: () => 'https://www.coinbase.com',
  },
  {
    id: 'xe',
    name: 'XE',
    description: 'Currency converter',
    link: (from, to) => `https://www.xe.com/currencyconverter/convert/?Amount=1&From=${from}&To=${to}`,
  },
  {
    id: 'wise',
    name: 'Wise',
    description: 'Mid-market rate',
    link: (from, to) => `https://wise.com/gb/currency-converter/${from.toLowerCase()}-to-${to.toLowerCase()}-rate`,
  },
  {
    id: 'google',
    name: 'Google Finance',
    description: 'Market quote',
    link: (from, to) => `https://www.google.com/finance/quote/${from}-${to}`,
  },
]
