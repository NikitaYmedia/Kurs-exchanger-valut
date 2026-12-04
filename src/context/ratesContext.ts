import { createContext, useContext } from 'react'
import type { SourceResult } from '../api/aggregate'
import { demoRatesPerUsd, type CurrencyCode, type Pair, type RatesPerUsd } from '../data/rates'

export type RatesStatus = 'loading' | 'live' | 'demo'

export interface RatesState {
  status: RatesStatus
  rates: RatesPerUsd
  dayRatio: Partial<RatesPerUsd>
  sources: SourceResult[]
  sourceCount: Partial<Record<CurrencyCode, number>>
  updatedAt: number | null
  refresh: () => void
}

export const RatesContext = createContext<RatesState>({
  status: 'loading',
  rates: demoRatesPerUsd,
  dayRatio: {},
  sources: [],
  sourceCount: {},
  updatedAt: null,
  refresh: () => {},
})

export function useRates() {
  return useContext(RatesContext)
}

// % change of a pair compared with the previous day.
// null = no history for this pair (shown as a dash).
export function pairChange(state: RatesState, pair: Pair): number | null {
  if (state.status !== 'live') return pair.demoChange
  const base = state.dayRatio[pair.base]
  const quote = state.dayRatio[pair.quote]
  if (!base || !quote) return null
  return (quote / base - 1) * 100
}
