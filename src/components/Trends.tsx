import { useState } from 'react'
import { pairChange, useRates } from '../context/ratesContext'
import { chartRanges, chartTooltips, formatNumber, getRate, popularPairs, type ChartRange } from '../data/rates'
import '../styles/trends.css'

function Trends() {
  const ratesState = useRates()
  const [range, setRange] = useState<ChartRange>('1M')
  const tooltip = chartTooltips[range]

  return (
    <section className="trends" id="rates" aria-label="Exchange rates">
      <div className="container trends__inner">
        <article className="card trends__chart-card" data-reveal="up">
          <div className="trends__info">
            <p className="eyebrow">Currency trends</p>
            <h2 className="trends__title">Track Exchange Rate Changes</h2>
            <p className="trends__text">Explore historical data and see how rates change over time.</p>
            <a href="#rates" className="btn btn--outline btn--small">
              View Charts
              <span className="icon icon--arrow" aria-hidden="true" />
            </a>
          </div>

          <div className="trends__chart-area">
            <div className="trends__ranges" role="tablist" aria-label="Chart period">
              {chartRanges.map((r) => (
                <button
                  key={r}
                  type="button"
                  role="tab"
                  aria-selected={r === range}
                  className={r === range ? 'trends__range trends__range--active' : 'trends__range'}
                  onClick={() => setRange(r)}
                >
                  {r}
                </button>
              ))}
            </div>
            <div
              key={range}
              className={`chart chart--${range.toLowerCase()}`}
              role="img"
              aria-label={`USD to EUR chart for ${range}`}
            >
              <span className="chart__tooltip">
                {tooltip.label} · {tooltip.value}
              </span>
              <span className="chart__point" aria-hidden="true" />
            </div>
          </div>
        </article>

        <article className="card rates-card" data-reveal="up">
          <div className="rates-card__head">
            <h2 className="rates-card__title">Popular Rates</h2>
            <a href="#home" className="rates-card__link">
              View All Rates
              <span className="icon icon--arrow" aria-hidden="true" />
            </a>
          </div>
          <table className="rates-card__table">
            <caption className="sr-only">Popular currency pairs</caption>
            <tbody>
              {popularPairs.map((r) => {
                const change = pairChange(ratesState, r)
                const up = (change ?? 0) >= 0
                return (
                  <tr key={`${r.base}-${r.quote}`}>
                    <th scope="row" className="rates-card__pair">
                      <span className={`flag flag--${r.base.toLowerCase()}`} aria-hidden="true" />
                      {r.base} / {r.quote}
                    </th>
                    <td className="rates-card__value">{formatNumber(getRate(ratesState.rates, r.base, r.quote))}</td>
                    {change === null ? (
                      <td className="rates-card__change">—</td>
                    ) : (
                      <td className={up ? 'rates-card__change rates-card__change--up' : 'rates-card__change rates-card__change--down'}>
                        {up ? '+' : '−'}
                        {Math.abs(change).toFixed(2)}%
                      </td>
                    )}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </article>
      </div>
    </section>
  )
}

export default Trends
