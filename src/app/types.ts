import type { CurrencyCode } from '../shared/data/rates'

export type Tab = 'convert' | 'favourites' | 'chart'

export interface PairKey {
  base: CurrencyCode
  quote: CurrencyCode
}

// What the currency picker is choosing right now
export type PickerTarget =
  | { kind: 'from' }
  | { kind: 'to' }
  | { kind: 'pair'; purpose: 'favourite' | 'chart'; base?: CurrencyCode }
