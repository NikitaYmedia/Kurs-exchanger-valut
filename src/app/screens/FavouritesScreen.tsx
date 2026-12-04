import { useState } from 'react'
import Sparkline from '../components/Sparkline'
import { pairChange, useRates } from '../../shared/context/ratesContext'
import { currencies, formatNumber, getRate } from '../../shared/data/rates'
import type { PairKey } from '../types'
import '../styles/favourites.css'

interface Props {
  favourites: PairKey[]
  onChange: (list: PairKey[]) => void
  onAdd: () => void
  onOpenChart: (pair: PairKey) => void
}

const nameOf = (code: string) => currencies.find((c) => c.code === code)?.name ?? code

function FavouritesScreen({ favourites, onChange, onAdd, onOpenChart }: Props) {
  const ratesState = useRates()
  const [editing, setEditing] = useState(false)
  const [main, ...rest] = favourites

  const changeText = (p: PairKey) => {
    const c = pairChange(ratesState, { ...p, demoChange: 0 })
    return { value: c, text: c === null ? '—' : `${c >= 0 ? '+' : '−'}${Math.abs(c).toFixed(2)}%` }
  }

  const remove = (index: number) => onChange(favourites.filter((_, i) => i !== index))
  const makeMain = (index: number) => onChange([favourites[index], ...favourites.filter((_, i) => i !== index)])

  return (
    <div className="favs">
      <header className="screen-head">
        <div>
          <p className="screen-head__kicker">Your pairs · today</p>
          <h1 className="screen-head__title">Favourites</h1>
        </div>
        {favourites.length > 0 && (
          <button type="button" className="outline-button" onClick={() => setEditing(!editing)}>
            {editing ? 'Done' : 'Edit'}
          </button>
        )}
      </header>

      {main && (
        <button type="button" className="favs__main" onClick={() => !editing && onOpenChart(main)} disabled={editing}>
          <span className="favs__main-label">Main pair</span>
          <span className="favs__main-row">
            <span className="favs__main-pair">
              {main.base} → {main.quote}
            </span>
            <span className="favs__main-change">{changeText(main).text}</span>
          </span>
          <span className="favs__main-rate">{formatNumber(getRate(ratesState.rates, main.base, main.quote), 4)}</span>
          <Sparkline pair={main} range="1M" variant="card" />
        </button>
      )}

      <ul className="favs__list">
        {rest.map((p, i) => {
          const index = i + 1
          const change = changeText(p)
          return (
            <li key={p.base + p.quote} className="favs__item">
              <button type="button" className="favs__row" onClick={() => onOpenChart(p)} disabled={editing}>
                <span className={`flag flag--${p.base.toLowerCase()}`} aria-hidden="true" />
                <span className="favs__names">
                  <strong>
                    {p.base} / {p.quote}
                  </strong>
                  <span>
                    {nameOf(p.base)} → {nameOf(p.quote)}
                  </span>
                </span>
                {!editing && <Sparkline pair={p} />}
                <span className="favs__numbers">
                  <strong>{formatNumber(getRate(ratesState.rates, p.base, p.quote), 4)}</strong>
                  <span className={change.value === null ? 'change' : change.value >= 0 ? 'change change--up' : 'change change--down'}>
                    {change.text}
                  </span>
                </span>
              </button>
              {editing && (
                <span className="favs__actions">
                  <button type="button" className="icon-button" aria-label={`Make ${p.base}/${p.quote} the main pair`} onClick={() => makeMain(index)}>
                    <span className="icon icon--up" aria-hidden="true" />
                  </button>
                  <button type="button" className="icon-button icon-button--danger" aria-label={`Remove ${p.base}/${p.quote}`} onClick={() => remove(index)}>
                    <span className="icon icon--trash" aria-hidden="true" />
                  </button>
                </span>
              )}
            </li>
          )
        })}
        {editing && main && (
          <li className="favs__item">
            <span className="favs__edit-note">
              Main pair: {main.base} / {main.quote}
            </span>
            <button type="button" className="icon-button icon-button--danger" aria-label={`Remove ${main.base}/${main.quote}`} onClick={() => remove(0)}>
              <span className="icon icon--trash" aria-hidden="true" />
            </button>
          </li>
        )}
      </ul>

      <button type="button" className="favs__add" onClick={onAdd}>
        <span className="icon icon--plus" aria-hidden="true" />
        Add pair
      </button>

      <p className="favs__note">Saved on this phone. Day change: ECB today vs yesterday.</p>
    </div>
  )
}

export default FavouritesScreen
