import { useState } from 'react'
import CurrencySelect from './CurrencySelect'
import SourcesPanel from './SourcesPanel'
import { useRates } from '../../shared/context/ratesContext'
import { currencies, formatNumber, getRate, type CurrencyCode } from '../../shared/data/rates'
import '../styles/converter.css'

type Tab = 'convert' | 'rates'

function formatTime(ts: number) {
  return new Date(ts).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })
}

function Converter() {
  const { rates, status, updatedAt, sources, refresh } = useRates()
  const [tab, setTab] = useState<Tab>('convert')
  const [from, setFrom] = useState<CurrencyCode>('USD')
  const [to, setTo] = useState<CurrencyCode>('EUR')
  const [amount, setAmount] = useState('100')
  const [swapped, setSwapped] = useState(false)
  const [showSources, setShowSources] = useState(false)

  const numericAmount = Number(amount.replace(',', '.')) || 0
  const rate = getRate(rates, from, to)
  const result = numericAmount * rate
  const workingSources = sources.filter((s) => s.ok).length

  const handleSwap = () => {
    setFrom(to)
    setTo(from)
    setSwapped(!swapped)
  }

  const handleAmount = (value: string) => {
    if (/^\d*[.,]?\d*$/.test(value)) setAmount(value)
  }

  let statusText = 'Loading rates from sources…'
  if (status === 'live' && updatedAt) {
    statusText = `Average of ${workingSources} sources · Updated: ${formatTime(updatedAt)}`
  } else if (status === 'demo') {
    statusText = 'Sources are unavailable · showing demo rates'
  }

  return (
    <div className="converter">
      <div className="converter__tabs" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'convert'}
          className={tab === 'convert' ? 'converter__tab converter__tab--active' : 'converter__tab'}
          onClick={() => setTab('convert')}
        >
          Convert
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'rates'}
          className={tab === 'rates' ? 'converter__tab converter__tab--active' : 'converter__tab'}
          onClick={() => setTab('rates')}
        >
          Rates
        </button>
      </div>

      {tab === 'convert' ? (
        <>
          <div className="converter__body">
            <div className="converter__side">
              <span className="converter__label">From</span>
              <CurrencySelect value={from} onChange={setFrom} label="From currency" />
              <input
                className="converter__input"
                type="text"
                inputMode="decimal"
                value={amount}
                onChange={(e) => handleAmount(e.target.value)}
                aria-label="Amount"
              />
            </div>

            <button
              type="button"
              className={swapped ? 'converter__swap converter__swap--turned' : 'converter__swap'}
              onClick={handleSwap}
              aria-label="Swap currencies"
            >
              <span className="icon icon--swap" aria-hidden="true" />
            </button>

            <div className="converter__side">
              <span className="converter__label">To</span>
              <CurrencySelect value={to} onChange={setTo} label="To currency" />
              <output className="converter__result" aria-live="polite">
                <span key={result.toFixed(6)} className="converter__value">
                  {formatNumber(result)}
                </span>
              </output>
            </div>
          </div>

          <div className="converter__our-rate">
            <p className="converter__rate-line">
              Our rate: <strong>1 {from} = {formatNumber(rate, 6)} {to}</strong>
            </p>
            {status === 'live' && (
              <button
                type="button"
                className={showSources ? 'converter__toggle converter__toggle--open' : 'converter__toggle'}
                onClick={() => setShowSources(!showSources)}
                aria-expanded={showSources}
              >
                {showSources ? 'Hide sources' : 'How we got it'}
                <span className="icon icon--chevron" aria-hidden="true" />
              </button>
            )}
          </div>

          {status === 'live' && showSources && <SourcesPanel from={from} to={to} />}
        </>
      ) : (
        <div className="converter__body converter__body--rates">
          <div className="converter__rates-head">
            <span className="converter__label">Base currency</span>
            <CurrencySelect value={from} onChange={setFrom} label="Base currency" />
          </div>
          <ul className="converter__rates">
            {currencies
              .filter((c) => c.code !== from)
              .map((c) => (
                <li key={c.code} className="converter__rate">
                  <span className={`flag flag--${c.code.toLowerCase()}`} aria-hidden="true" />
                  <span className="converter__rate-code">{c.code}</span>
                  <span className="converter__rate-value">{formatNumber(getRate(rates, from, c.code))}</span>
                </li>
              ))}
          </ul>
        </div>
      )}

      <p className={`converter__updated converter__updated--${status}`}>
        <span className="converter__dot" aria-hidden="true" />
        {statusText}
        {status === 'demo' && (
          <button type="button" className="converter__retry" onClick={refresh}>
            Retry
          </button>
        )}
      </p>
      <p className="converter__credit">
        <a href="https://www.exchangerate-api.com" target="_blank" rel="noreferrer">
          Rates By Exchange Rate API
        </a>{' '}
        and other sources · <a href="#credits">Credits</a>
      </p>
    </div>
  )
}

export default Converter
