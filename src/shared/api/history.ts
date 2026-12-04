// Daily history of a currency pair from Frankfurter (European Central Bank).
// ECB publishes one rate per working day, so there is no intraday data.

import type { CurrencyCode } from '../data/rates'

export type HistoryRange = '1W' | '1M' | '6M' | '1Y'

export const historyRanges: HistoryRange[] = ['1W', '1M', '6M', '1Y']

const rangeDays: Record<HistoryRange, number> = { '1W': 7, '1M': 31, '6M': 183, '1Y': 365 }

// Currencies the ECB does not publish (no history for them)
const noHistory: CurrencyCode[] = ['UAH']

export interface HistoryPoint {
  date: string
  value: number
}

const cache = new Map<string, HistoryPoint[]>()

export function hasHistory(base: CurrencyCode, quote: CurrencyCode) {
  return !noHistory.includes(base) && !noHistory.includes(quote)
}

function isoDate(d: Date) {
  return d.toISOString().slice(0, 10)
}

export async function fetchHistory(
  base: CurrencyCode,
  quote: CurrencyCode,
  range: HistoryRange,
  signal: AbortSignal,
): Promise<HistoryPoint[]> {
  const key = `${base}-${quote}-${range}`
  const cached = cache.get(key)
  if (cached) return cached

  const end = new Date()
  const start = new Date(end.getTime() - rangeDays[range] * 24 * 60 * 60 * 1000)
  const url = `https://api.frankfurter.dev/v1/${isoDate(start)}..${isoDate(end)}?base=${base}&symbols=${quote}`

  let points: HistoryPoint[]
  if (base === quote) {
    points = [
      { date: isoDate(start), value: 1 },
      { date: isoDate(end), value: 1 },
    ]
  } else {
    const res = await fetch(url, { signal })
    if (!res.ok) throw new Error(`${res.status}`)
    const data = (await res.json()) as { rates: Record<string, Partial<Record<CurrencyCode, number>>> }
    points = Object.entries(data.rates)
      .map(([date, r]) => ({ date, value: r[quote] ?? NaN }))
      .filter((p) => Number.isFinite(p.value))
      .sort((a, b) => a.date.localeCompare(b.date))
  }

  if (points.length < 2) throw new Error('Not enough data')
  cache.set(key, points)
  return points
}
