import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { loadAggregatedRates, type AggregatedRates } from '../api/aggregate'
import { RatesContext, type RatesState } from './ratesContext'
import { demoRatesPerUsd } from '../data/rates'

const CACHE_KEY = 'kurs-rates-v2'
const CACHE_TTL = 30 * 60 * 1000 // 30 minutes
const REFRESH_EVERY = 30 * 60 * 1000

// Returns the last saved rates even if they are old:
// without internet (for example in the installed app) old rates are better than none.
function readCache(): AggregatedRates | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    return raw ? (JSON.parse(raw) as AggregatedRates) : null
  } catch {
    return null
  }
}

function isFresh(data: AggregatedRates | null) {
  return data !== null && Date.now() - data.updatedAt < CACHE_TTL
}

function writeCache(data: AggregatedRates) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(data))
  } catch {
    /* storage not available */
  }
}

const cached = readCache()

function RatesProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AggregatedRates | null>(cached)
  const [status, setStatus] = useState<RatesState['status']>(cached ? 'live' : 'loading')
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    if (reloadKey === 0 && isFresh(cached)) return
    const controller = new AbortController()
    loadAggregatedRates(demoRatesPerUsd, controller.signal)
      .then((result) => {
        setData(result)
        setStatus('live')
        writeCache(result)
      })
      .catch(() => {
        if (!controller.signal.aborted) setStatus((prev) => (prev === 'live' ? 'live' : 'demo'))
      })
    return () => controller.abort()
  }, [reloadKey])

  useEffect(() => {
    const id = window.setInterval(() => setReloadKey((k) => k + 1), REFRESH_EVERY)
    return () => window.clearInterval(id)
  }, [])

  const refresh = useCallback(() => {
    setStatus((prev) => (prev === 'live' ? 'live' : 'loading'))
    setReloadKey((k) => k + 1)
  }, [])

  const value: RatesState = {
    status,
    rates: data?.rates ?? demoRatesPerUsd,
    dayRatio: data?.dayRatio ?? {},
    sources: data?.sources ?? [],
    sourceCount: data?.sourceCount ?? {},
    updatedAt: data?.updatedAt ?? null,
    refresh,
  }

  return <RatesContext.Provider value={value}>{children}</RatesContext.Provider>
}

export default RatesProvider
