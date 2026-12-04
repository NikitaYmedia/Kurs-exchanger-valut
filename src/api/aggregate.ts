import { currencies, type CurrencyCode } from '../data/rates'
import { rateSources, type RatesMap } from './sources'

// If a source differs from the median by more than this, we treat it as an error and skip it.
const MAX_DEVIATION = 0.03 // 3 %
const TIMEOUT_MS = 8000

export interface SourceResult {
  id: string
  name: string
  url: string
  ok: boolean
  rates: RatesMap
  error?: string
}

export interface AggregatedRates {
  rates: Record<CurrencyCode, number> // our average rate per 1 USD
  sourceCount: Partial<Record<CurrencyCode, number>> // how many sources were used for each currency
  sources: SourceResult[]
  // Day change for every currency against USD: today / yesterday.
  // Taken from one source with history (ECB), so both days are compared the same way.
  dayRatio: RatesMap
  updatedAt: number
}

function median(values: number[]): number {
  const sorted = [...values].sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2
}

// Average of all sources for one currency, without outliers.
export function averageRate(values: number[]): { value: number; used: number } | null {
  if (values.length === 0) return null
  const m = median(values)
  const good = values.filter((v) => Math.abs(v - m) / m <= MAX_DEVIATION)
  const used = good.length > 0 ? good : [m]
  const value = used.reduce((sum, v) => sum + v, 0) / used.length
  return { value, used: used.length }
}

function combine(maps: RatesMap[]): { rates: RatesMap; count: Partial<Record<CurrencyCode, number>> } {
  const rates: RatesMap = {}
  const count: Partial<Record<CurrencyCode, number>> = {}
  for (const { code } of currencies) {
    const values = maps.map((m) => m[code]).filter((v): v is number => typeof v === 'number')
    const avg = averageRate(values)
    if (avg) {
      rates[code] = avg.value
      count[code] = avg.used
    }
  }
  rates.USD = 1
  return { rates, count }
}

function withTimeout(signal: AbortSignal): AbortSignal {
  return AbortSignal.any([signal, AbortSignal.timeout(TIMEOUT_MS)])
}

function errorText(reason: unknown): string {
  return reason instanceof Error ? reason.message : 'Request failed'
}

function yesterday(): string {
  const d = new Date(Date.now() - 24 * 60 * 60 * 1000)
  return d.toISOString().slice(0, 10)
}

// Loads all sources in parallel. Throws only if every source failed.
export async function loadAggregatedRates(
  fallback: Record<CurrencyCode, number>,
  signal: AbortSignal,
): Promise<AggregatedRates> {
  const latest = await Promise.allSettled(rateSources.map((s) => s.fetchLatest(withTimeout(signal))))

  const sources: SourceResult[] = rateSources.map((s, i) => {
    const r = latest[i]
    return r.status === 'fulfilled'
      ? { id: s.id, name: s.name, url: s.url, ok: true, rates: r.value }
      : { id: s.id, name: s.name, url: s.url, ok: false, rates: {}, error: errorText(r.reason) }
  })

  const working = sources.filter((s) => s.ok)
  if (working.length === 0) throw new Error('All rate sources are unavailable')

  const { rates, count } = combine(working.map((s) => s.rates))

  // Day change — first source that has history and answered today
  const dayRatio: RatesMap = {}
  const historical = sources.find((s) => s.ok && rateSources.find((r) => r.id === s.id)?.fetchByDate)
  if (historical) {
    try {
      const fetchByDate = rateSources.find((r) => r.id === historical.id)!.fetchByDate!
      const past = await fetchByDate(yesterday(), withTimeout(signal))
      for (const { code } of currencies) {
        const now = historical.rates[code]
        const before = past[code]
        if (now && before) dayRatio[code] = now / before
      }
    } catch {
      /* no day change — that is fine */
    }
  }

  return {
    rates: { ...fallback, ...rates } as Record<CurrencyCode, number>,
    sourceCount: count,
    sources,
    dayRatio,
    updatedAt: Date.now(),
  }
}
