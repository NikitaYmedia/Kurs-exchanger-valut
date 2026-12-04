import { pairChange, useRates } from '../../shared/context/ratesContext'
import { formatNumber, getRate, tickerPairs } from '../../shared/data/rates'
import '../styles/ticker.css'

function TickerList({ hidden = false }: { hidden?: boolean }) {
  const state = useRates()

  return (
    <ul className="ticker__list" aria-hidden={hidden || undefined}>
      {tickerPairs.map((pair) => {
        const change = pairChange(state, pair)
        const up = (change ?? 0) >= 0
        return (
          <li key={`${pair.base}-${pair.quote}`} className="ticker__item">
            <span className="ticker__pair">
              {pair.base}/{pair.quote}
            </span>
            <span className="ticker__value">{formatNumber(getRate(state.rates, pair.base, pair.quote))}</span>
            {change === null ? (
              <span className="ticker__change">—</span>
            ) : (
              <span className={up ? 'ticker__change ticker__change--up' : 'ticker__change ticker__change--down'}>
                {up ? '+' : '−'}
                {Math.abs(change).toFixed(2)}%
              </span>
            )}
          </li>
        )
      })}
    </ul>
  )
}

function RatesTicker() {
  return (
    <div className="ticker" aria-label="Exchange rates">
      <div className="ticker__track">
        <TickerList />
        <TickerList hidden />
      </div>
    </div>
  )
}

export default RatesTicker
