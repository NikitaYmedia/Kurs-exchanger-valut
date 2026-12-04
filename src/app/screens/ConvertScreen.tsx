import { useState } from 'react'
import { pairChange, useRates } from '../../shared/context/ratesContext'
import { formatNumber, getRate } from '../../shared/data/rates'
import type { PairKey } from '../types'
import '../styles/convert.css'

interface Props {
  pair: PairKey
  amount: string
  favourites: PairKey[]
  theme: 'light' | 'dark'
  onAmount: (value: string) => void
  onSwap: () => void
  onPick: (kind: 'from' | 'to') => void
  onToggleTheme: () => void
  onOpenFavourites: () => void
  onOpenChart: (pair: PairKey) => void
}

const quickAmounts = ['10', '50', '100', '500', '1000']

function timeAgo(ts: number) {
  const minutes = Math.round((Date.now() - ts) / 60000)
  if (minutes < 1) return 'just now'
  if (minutes < 60) return `${minutes} min ago`
  const hours = Math.round(minutes / 60)
  if (hours < 24) return `${hours} h ago`
  return new Date(ts).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

function ConvertScreen(props: Props) {
  const { pair, amount, favourites, theme } = props
  const ratesState = useRates()
  const { rates, sources, status, updatedAt } = ratesState
  const [showSources, setShowSources] = useState(false)
  const [swapped, setSwapped] = useState(false)

  const rate = getRate(rates, pair.base, pair.quote)
  const result = (Number(amount.replace(',', '.')) || 0) * rate
  const working = sources.filter((s) => s.ok)

  const handleAmount = (value: string) => {
    if (/^\d*[.,]?\d*$/.test(value) && value.length <= 12) props.onAmount(value)
  }

  let subtitle = 'Loading rates…'
  if (status === 'live') subtitle = `One fair rate from ${working.length} sources`
  if (status === 'demo') subtitle = 'Offline · demo rates'

  return (
    <div className="convert">
      <header className="convert__top">
        <div className="convert__bar">
          <span className="convert__brand">
            <span className="icon icon--logo" aria-hidden="true" />
            Kurs
          </span>
          <button
            type="button"
            className="round-button round-button--light"
            onClick={props.onToggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
          >
            <span key={theme} className={`icon icon--${theme === 'light' ? 'sun' : 'moon'}`} aria-hidden="true" />
          </button>
        </div>
        <h1 className="convert__title">Convert</h1>
        <p className="convert__subtitle">{subtitle}</p>
      </header>

      <section className="convert__card" aria-label="Converter">
        <label className="convert__label" htmlFor="amount">
          You send
        </label>
        <div className="convert__row">
          <input
            id="amount"
            className="convert__input"
            type="text"
            inputMode="decimal"
            autoComplete="off"
            value={amount}
            onChange={(e) => handleAmount(e.target.value)}
            onFocus={(e) => e.target.select()}
          />
          <button type="button" className="currency-button" onClick={() => props.onPick('from')}>
            <span className={`flag flag--${pair.base.toLowerCase()}`} aria-hidden="true" />
            {pair.base}
            <span className="icon icon--chevron" aria-hidden="true" />
          </button>
        </div>

        <div className="convert__swap-wrap">
          <button
            type="button"
            className={swapped ? 'convert__swap convert__swap--turned' : 'convert__swap'}
            aria-label="Swap currencies"
            onClick={() => {
              setSwapped(!swapped)
              props.onSwap()
            }}
          >
            <span className="icon icon--swap" aria-hidden="true" />
          </button>
        </div>

        <span className="convert__label">You get</span>
        <div className="convert__row convert__row--result">
          <output className="convert__result" aria-live="polite">
            <span key={result.toFixed(6)} className="convert__value">
              {formatNumber(result)}
            </span>
          </output>
          <button type="button" className="currency-button" onClick={() => props.onPick('to')}>
            <span className={`flag flag--${pair.quote.toLowerCase()}`} aria-hidden="true" />
            {pair.quote}
            <span className="icon icon--chevron" aria-hidden="true" />
          </button>
        </div>

        <div className="convert__rate">
          <span>
            1 {pair.base} = <strong>{formatNumber(rate, 6)} {pair.quote}</strong>
          </span>
          {status === 'live' && (
            <button
              type="button"
              className="convert__sources-toggle"
              aria-expanded={showSources}
              onClick={() => setShowSources(!showSources)}
            >
              {working.length} sources
              <span className={showSources ? 'icon icon--chevron convert__chev--open' : 'icon icon--chevron'} aria-hidden="true" />
            </button>
          )}
        </div>

        {showSources && status === 'live' && (
          <ul className="convert__sources">
            {sources.map((s) => {
              const b = s.rates[pair.base]
              const q = s.rates[pair.quote]
              const value = s.ok && b && q ? q / b : null
              const diff = value ? (value / rate - 1) * 100 : null
              return (
                <li key={s.id} className="convert__source">
                  <span>{s.name}</span>
                  <span className="convert__source-value">{value ? formatNumber(value, 6) : s.ok ? 'no data' : 'offline'}</span>
                  <span className={diff === null ? 'convert__source-diff' : diff >= 0 ? 'convert__source-diff convert__source-diff--up' : 'convert__source-diff convert__source-diff--down'}>
                    {diff === null ? '' : `${diff >= 0 ? '+' : '−'}${Math.abs(diff).toFixed(2)}%`}
                  </span>
                </li>
              )
            })}
            <li className="convert__source convert__source--total">
              <span>Kurs average</span>
              <span className="convert__source-value">{formatNumber(rate, 6)}</span>
              <span className="convert__source-diff" />
            </li>
          </ul>
        )}
      </section>

      <div className="convert__quick" role="group" aria-label="Quick amounts">
        {quickAmounts.map((q) => (
          <button
            key={q}
            type="button"
            className={q === amount ? 'chip chip--active' : 'chip'}
            onClick={() => props.onAmount(q)}
          >
            {q}
          </button>
        ))}
      </div>

      <section className="convert__favs" aria-labelledby="favs-title">
        <div className="convert__favs-head">
          <h2 className="convert__favs-title" id="favs-title">
            Favourites
          </h2>
          <button type="button" className="text-button" onClick={props.onOpenFavourites}>
            See all
          </button>
        </div>
        {favourites.length === 0 ? (
          <button type="button" className="convert__fav convert__fav--empty" onClick={props.onOpenFavourites}>
            Add your first pair
          </button>
        ) : (
          favourites.slice(0, 2).map((f) => {
            const change = pairChange(ratesState, { ...f, demoChange: 0 })
            return (
              <button key={f.base + f.quote} type="button" className="convert__fav" onClick={() => props.onOpenChart(f)}>
                <span className="convert__fav-pair">
                  {f.base} / {f.quote}
                </span>
                <span className="convert__fav-value">{formatNumber(getRate(rates, f.base, f.quote), 4)}</span>
                <span className={change === null ? 'change' : change >= 0 ? 'change change--up' : 'change change--down'}>
                  {change === null ? '—' : `${change >= 0 ? '+' : '−'}${Math.abs(change).toFixed(2)}%`}
                </span>
              </button>
            )
          })
        )}
      </section>

      <p className="convert__updated">
        {updatedAt ? `Updated ${timeAgo(updatedAt)}` : ''}
        {updatedAt ? ' · ' : ''}
        <a href="https://www.exchangerate-api.com" target="_blank" rel="noreferrer">
          Rates By Exchange Rate API
        </a>{' '}
        and others
      </p>
    </div>
  )
}

export default ConvertScreen
