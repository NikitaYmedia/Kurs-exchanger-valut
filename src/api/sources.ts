// Every source returns rates as "how many units of a currency you get for 1 USD".
// All of them are free, need no API key and allow requests from the browser.

import { currencies, type CurrencyCode } from '../data/rates'

export type RatesMap = Partial<Record<CurrencyCode, number>>

export interface RateSource {
  id: string
  name: string
  url: string // public page of the source, shown on the site
  fetchLatest: (signal: AbortSignal) => Promise<RatesMap>
  // Rates for a past date (YYYY-MM-DD). Optional — not every free source has history.
  fetchByDate?: (date: string, signal: AbortSignal) => Promise<RatesMap>
}

const codes = currencies.map((c) => c.code)

async function getJson<T>(url: string, signal: AbortSignal): Promise<T> {
  const res = await fetch(url, { signal })
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`)
  return (await res.json()) as T
}

// Keeps only our currencies and only valid positive numbers.
function pick(raw: Record<string, number | string>, lowerCase = false): RatesMap {
  const result: RatesMap = {}
  for (const code of codes) {
    const value = Number(raw[lowerCase ? code.toLowerCase() : code])
    if (Number.isFinite(value) && value > 0) result[code] = value
  }
  result.USD = 1
  return result
}

// 1. Frankfurter — European Central Bank reference rates
const frankfurter: RateSource = {
  id: 'frankfurter',
  name: 'Frankfurter (ECB)',
  url: 'https://frankfurter.dev',
  async fetchLatest(signal) {
    const data = await getJson<{ rates: Record<string, number> }>(
      'https://api.frankfurter.dev/v1/latest?base=USD',
      signal,
    )
    return pick(data.rates)
  },
  async fetchByDate(date, signal) {
    const data = await getJson<{ rates: Record<string, number> }>(
      `https://api.frankfurter.dev/v1/${date}?base=USD`,
      signal,
    )
    return pick(data.rates)
  },
}

// 2. ExchangeRate-API — open access endpoint (attribution link is shown on the site)
const exchangeRateApi: RateSource = {
  id: 'er-api',
  name: 'ExchangeRate-API',
  url: 'https://www.exchangerate-api.com',
  async fetchLatest(signal) {
    const data = await getJson<{ result: string; rates: Record<string, number> }>(
      'https://open.er-api.com/v6/latest/USD',
      signal,
    )
    if (data.result !== 'success') throw new Error('ExchangeRate-API error')
    return pick(data.rates)
  },
}

// 3. Currency API by fawazahmed0 — two mirrors, as its docs recommend
async function currencyApi(version: 'latest', signal: AbortSignal): Promise<RatesMap> {
  const mirrors = [
    `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@${version}/v1/currencies/usd.min.json`,
    `https://${version}.currency-api.pages.dev/v1/currencies/usd.min.json`,
  ]
  let lastError: unknown
  for (const url of mirrors) {
    try {
      const data = await getJson<{ usd: Record<string, number> }>(url, signal)
      return pick(data.usd, true)
    } catch (error) {
      if (signal.aborted) throw error
      lastError = error
    }
  }
  throw lastError
}

const fawazCurrencyApi: RateSource = {
  id: 'currency-api',
  name: 'Currency API',
  url: 'https://github.com/fawazahmed0/exchange-api',
  fetchLatest: (signal) => currencyApi('latest', signal),
}

// 4. Coinbase — public exchange rates endpoint (rates come as strings)
const coinbase: RateSource = {
  id: 'coinbase',
  name: 'Coinbase',
  url: 'https://www.coinbase.com',
  async fetchLatest(signal) {
    const data = await getJson<{ data: { rates: Record<string, string> } }>(
      'https://api.coinbase.com/v2/exchange-rates?currency=USD',
      signal,
    )
    return pick(data.data.rates)
  },
}

export const rateSources: RateSource[] = [frankfurter, exchangeRateApi, fawazCurrencyApi, coinbase]
