import { formatNumber, popularRates, getRate, type CurrencyCode } from '../data/rates'
import '../styles/ticker.css'

const extraPairs: { base: CurrencyCode; quote: CurrencyCode; change: number }[] = [
  { base: 'EUR', quote: 'DKK', change: 0.02 },
  { base: 'USD', quote: 'CHF', change: -0.06 },
  { base: 'EUR', quote: 'GBP', change: 0.04 },
  { base: 'USD', quote: 'SEK', change: 0.11 },
  { base: 'EUR', quote: 'PLN', change: -0.03 },
  { base: 'USD', quote: 'UAH', change: 0.05 },
]

const items = [
  ...popularRates.map((r) => ({ base: r.base, quote: r.quote, value: r.value, change: r.change })),
  ...extraPairs.map((p) => ({ ...p, value: getRate(p.base, p.quote) })),
]

function TickerList({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="ticker__list" aria-hidden={hidden || undefined}>
      {items.map((item) => {
        const up = item.change >= 0
        return (
          <li key={`${item.base}-${item.quote}`} className="ticker__item">
            <span className="ticker__pair">
              {item.base}/{item.quote}
            </span>
            <span className="ticker__value">{formatNumber(item.value)}</span>
            <span className={up ? 'ticker__change ticker__change--up' : 'ticker__change ticker__change--down'}>
              {up ? '+' : '−'}
              {Math.abs(item.change).toFixed(2)}%
            </span>
          </li>
        )
      })}
    </ul>
  )
}

function RatesTicker() {
  return (
    <div className="ticker" aria-label="Live exchange rates">
      <div className="ticker__track">
        <TickerList />
        <TickerList hidden />
      </div>
    </div>
  )
}

export default RatesTicker
