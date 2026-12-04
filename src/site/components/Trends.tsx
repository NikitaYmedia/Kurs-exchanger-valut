import { useState } from 'react'
import CurrencySelect from './CurrencySelect'
import Platforms from './Platforms'
import RateChart from './RateChart'
import { pairChange, useRates } from '../../shared/context/ratesContext'
import { formatNumber, getRate, popularPairs, type CurrencyCode } from '../../shared/data/rates'
import '../styles/trends.css'
import '../styles/platforms.css'

function Trends() {
  const ratesState = useRates()
  const [from, setFrom] = useState<CurrencyCode>('USD')
  const [to, setTo] = useState<CurrencyCode>('EUR')
  const [swapped, setSwapped] = useState(false)

  const handleSwap = () => {
    setFrom(to)
    setTo(from)
    setSwapped(!swapped)
  }

  return (
    <section className="trends" id="rates" aria-labelledby="compare-title">
      <div className="container">
        <div className="compare" data-reveal="up">
          <div className="compare__head">
            <div>
              <p className="eyebrow">Compare converters</p>
              <h2 className="section-title" id="compare-title">
                Rates on Different Platforms
              </h2>
              <p className="compare__text">
                See the exact rate of every platform for your pair. Click a card to open its converter.
              </p>
            </div>
            <div className="compare__pair">
              <CurrencySelect value={from} onChange={setFrom} label="Base currency" />
              <button
                type="button"
                className={swapped ? 'compare__swap compare__swap--turned' : 'compare__swap'}
                onClick={handleSwap}
                aria-label="Swap currencies"
              >
                <span className="icon icon--swap" aria-hidden="true" />
              </button>
              <CurrencySelect value={to} onChange={setTo} label="Quote currency" />
            </div>
          </div>

          <Platforms from={from} to={to} />
        </div>

        <div className="trends__inner">
          <article className="card trends__chart-card" data-reveal="up">
            <div className="trends__info">
              <p className="eyebrow">Currency trends</p>
              <h2 className="trends__title">Track Exchange Rate Changes</h2>
              <p className="trends__text">
                Real daily history for the pair you picked above. Move over the chart to see the rate on any day.
              </p>
              <a href="#home" className="btn btn--outline btn--small">
                Convert Now
                <span className="icon icon--arrow" aria-hidden="true" />
              </a>
            </div>
            <RateChart base={from} quote={to} />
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
      </div>
    </section>
  )
}

export default Trends
