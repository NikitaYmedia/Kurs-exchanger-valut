// Currencies and fallback rates.
// Live rates come from several sources (see src/api) and are averaged.
// The demo rates below are used only while loading or if every source is down.

export type CurrencyCode =
  | 'USD' | 'EUR' | 'GBP' | 'JPY' | 'CHF' | 'DKK' | 'SEK'
  | 'NOK' | 'PLN' | 'UAH' | 'CAD' | 'AUD' | 'CNY'

export interface Currency {
  code: CurrencyCode
  name: string
}

export const currencies: Currency[] = [
  { code: 'USD', name: 'US Dollar' },
  { code: 'EUR', name: 'Euro' },
  { code: 'GBP', name: 'British Pound' },
  { code: 'JPY', name: 'Japanese Yen' },
  { code: 'CHF', name: 'Swiss Franc' },
  { code: 'DKK', name: 'Danish Krone' },
  { code: 'SEK', name: 'Swedish Krona' },
  { code: 'NOK', name: 'Norwegian Krone' },
  { code: 'PLN', name: 'Polish Zloty' },
  { code: 'UAH', name: 'Ukrainian Hryvnia' },
  { code: 'CAD', name: 'Canadian Dollar' },
  { code: 'AUD', name: 'Australian Dollar' },
  { code: 'CNY', name: 'Chinese Yuan' },
]

// How many units of each currency you get for 1 USD (fallback values, Dec 2026).
export type RatesPerUsd = Record<CurrencyCode, number>

export const demoRatesPerUsd: RatesPerUsd = {
  USD: 1,
  EUR: 0.925,
  GBP: 0.7714,
  JPY: 160.89,
  CHF: 0.853,
  DKK: 6.9128,
  SEK: 10.364,
  NOK: 9.8688,
  PLN: 4.1054,
  UAH: 45.279,
  CAD: 1.4273,
  AUD: 1.5109,
  CNY: 6.6606,
}

export function getRate(rates: RatesPerUsd, from: CurrencyCode, to: CurrencyCode): number {
  return rates[to] / rates[from]
}

export function formatNumber(value: number, maxDigits = 4): string {
  if (!Number.isFinite(value)) return '0'
  const digits = value >= 100 ? 2 : maxDigits
  return value.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: digits,
  })
}

export interface Pair {
  base: CurrencyCode
  quote: CurrencyCode
  demoChange: number // shown only in demo mode (when no source is available)
}

export const popularPairs: Pair[] = [
  { base: 'USD', quote: 'EUR', demoChange: 0.12 },
  { base: 'EUR', quote: 'USD', demoChange: 0.1 },
  { base: 'GBP', quote: 'USD', demoChange: 0.08 },
  { base: 'USD', quote: 'JPY', demoChange: -0.15 },
]

export const tickerPairs: Pair[] = [
  ...popularPairs,
  { base: 'EUR', quote: 'DKK', demoChange: 0.02 },
  { base: 'USD', quote: 'CHF', demoChange: -0.06 },
  { base: 'EUR', quote: 'GBP', demoChange: 0.04 },
  { base: 'USD', quote: 'SEK', demoChange: 0.11 },
  { base: 'EUR', quote: 'PLN', demoChange: -0.03 },
  { base: 'USD', quote: 'UAH', demoChange: 0.05 },
]

export type ChartRange = '1D' | '1W' | '1M' | '1Y'

export const chartRanges: ChartRange[] = ['1D', '1W', '1M', '1Y']

// Text for the tooltip on the chart (the line itself is drawn in CSS).
export const chartTooltips: Record<ChartRange, { label: string; value: string }> = {
  '1D': { label: '14:30', value: '0.9247' },
  '1W': { label: 'Dec 2', value: '0.9239' },
  '1M': { label: 'Nov 27', value: '0.9247' },
  '1Y': { label: 'Oct 2026', value: '0.9218' },
}
