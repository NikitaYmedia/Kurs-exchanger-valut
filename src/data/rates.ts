// Demo data. Rates are fake for now — later they will come from an API.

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

// How many units of each currency you get for 1 USD.
export const ratesPerUsd: Record<CurrencyCode, number> = {
  USD: 1,
  EUR: 0.9247,
  GBP: 0.7925,
  JPY: 149.32,
  CHF: 0.8812,
  DKK: 6.8975,
  SEK: 10.4521,
  NOK: 10.7436,
  PLN: 3.9814,
  UAH: 41.2873,
  CAD: 1.3698,
  AUD: 1.5327,
  CNY: 7.2415,
}

export function getRate(from: CurrencyCode, to: CurrencyCode): number {
  return ratesPerUsd[to] / ratesPerUsd[from]
}

export function convert(amount: number, from: CurrencyCode, to: CurrencyCode): number {
  return amount * getRate(from, to)
}

export function formatNumber(value: number, maxDigits = 4): string {
  if (!Number.isFinite(value)) return '0'
  const digits = value >= 100 ? 2 : maxDigits
  return value.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: digits,
  })
}

export interface PopularRate {
  base: CurrencyCode
  quote: CurrencyCode
  value: number
  change: number // percent per day
}

export const popularRates: PopularRate[] = [
  { base: 'USD', quote: 'EUR', value: 0.9247, change: 0.12 },
  { base: 'EUR', quote: 'USD', value: 1.0812, change: 0.1 },
  { base: 'GBP', quote: 'USD', value: 1.2619, change: 0.08 },
  { base: 'USD', quote: 'JPY', value: 149.32, change: -0.15 },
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
