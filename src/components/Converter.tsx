import { useMemo, useState } from 'react'
import CurrencySelect from './CurrencySelect'
import { convert, currencies, formatNumber, getRate, type CurrencyCode } from '../data/rates'
import '../styles/converter.css'

type Tab = 'convert' | 'rates'

const updatedAt = new Date().toLocaleString('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
})

function Converter() {
  const [tab, setTab] = useState<Tab>('convert')
  const [from, setFrom] = useState<CurrencyCode>('USD')
  const [to, setTo] = useState<CurrencyCode>('EUR')
  const [amount, setAmount] = useState('100')
  const [swapped, setSwapped] = useState(false)

  const numericAmount = Number(amount.replace(',', '.')) || 0
  const result = useMemo(() => convert(numericAmount, from, to), [numericAmount, from, to])

  const handleSwap = () => {
    setFrom(to)
    setTo(from)
    setSwapped(!swapped)
  }

  const handleAmount = (value: string) => {
    if (/^\d*[.,]?\d*$/.test(value)) setAmount(value)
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
                  <span className="converter__rate-value">{formatNumber(getRate(from, c.code))}</span>
                </li>
              ))}
          </ul>
        </div>
      )}

      <p className="converter__updated">
        <span className="converter__dot" aria-hidden="true" />
        Updated: {updatedAt}
      </p>
    </div>
  )
}

export default Converter
