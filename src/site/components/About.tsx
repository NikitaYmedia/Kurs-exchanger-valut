import type { SourceResult } from '../../shared/api/aggregate'
import { useRates } from '../../shared/context/ratesContext'
import { currencies, formatNumber, getRate } from '../../shared/data/rates'
import '../styles/about.css'

const points = [
  'Several independent sources',
  'Errors filtered out (more than 3% off)',
  'Updated every 30 minutes',
  'Every source visible in the converter',
]

function About() {
  const { sources, rates, status } = useRates()
  const ourRate = getRate(rates, 'USD', 'EUR')
  const working = sources.filter((s) => s.ok).length

  // Before the first load we still show the source names
  const rows: Pick<SourceResult, 'id' | 'name' | 'ok' | 'rates'>[] =
    sources.length > 0
      ? sources
      : [
          { id: 'frankfurter', name: 'Frankfurter (ECB)', ok: false, rates: {} },
          { id: 'er-api', name: 'ExchangeRate-API', ok: false, rates: {} },
          { id: 'currency-api', name: 'Currency API', ok: false, rates: {} },
          { id: 'coinbase', name: 'Coinbase', ok: false, rates: {} },
        ]

  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div className="container about__inner">
        <div className="about__content" data-reveal="left">
          <p className="eyebrow">About Kurs</p>
          <h2 className="about__title" id="about-title">
            One Fair Rate Instead of Many Different Ones
          </h2>
          <p className="about__text">
            Every bank and converter shows a slightly different rate. Kurs collects rates from several
            independent sources at the same time, removes the ones that look wrong and calculates the
            average. That average is the Kurs rate — honest and easy to check.
          </p>
          <ul className="about__points">
            {points.map((p) => (
              <li key={p} className="about__point">
                <span className="about__check" aria-hidden="true">
                  <span className="icon icon--check" />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <a href="#home" className="btn btn--primary btn--small">
            Try the Converter
            <span className="icon icon--arrow" aria-hidden="true" />
          </a>
        </div>

        <div className="about__scheme card" data-reveal="right">
          <p className="about__scheme-title">How the Kurs rate is made · USD → EUR</p>

          <div className="about__flow">
            <ul className="about__sources">
              {rows.map((s) => {
                const base = s.rates.USD
                const quote = s.rates.EUR
                const value = s.ok && base && quote ? quote / base : null
                return (
                  <li key={s.id} className={s.ok ? 'about__source about__source--ok' : 'about__source'}>
                    <span className="about__source-dot" aria-hidden="true" />
                    <span className="about__source-name">{s.name}</span>
                    <span className="about__source-value">
                      {value !== null ? formatNumber(value, 5) : status === 'loading' ? '…' : '—'}
                    </span>
                  </li>
                )
              })}
            </ul>

            <div className="about__arrows" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>

            <div className="about__result">
              <span className="about__result-label">Kurs rate</span>
              <span key={ourRate.toFixed(6)} className="about__result-value">
                {formatNumber(ourRate, 5)}
              </span>
              <span className="about__result-note">
                {status === 'live' ? `average of ${working} sources` : 'demo rate'}
              </span>
            </div>
          </div>

          <dl className="about__stats">
            <div className="about__stat">
              <dt>Sources</dt>
              <dd>{sources.length || 4}</dd>
            </div>
            <div className="about__stat">
              <dt>Currencies</dt>
              <dd>{currencies.length}</dd>
            </div>
            <div className="about__stat">
              <dt>Error filter</dt>
              <dd>3%</dd>
            </div>
            <div className="about__stat">
              <dt>Refresh</dt>
              <dd>30 min</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}

export default About
