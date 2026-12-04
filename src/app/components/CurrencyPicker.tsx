import { useEffect, useRef, useState } from 'react'
import { currencies, type CurrencyCode } from '../../shared/data/rates'

interface Props {
  title: string
  selected?: CurrencyCode
  exclude?: CurrencyCode
  onSelect: (code: CurrencyCode) => void
  onClose: () => void
}

const popular: CurrencyCode[] = ['EUR', 'USD', 'DKK', 'GBP', 'UAH']

// Bottom sheet with search, popular currencies and the full list
function CurrencyPicker({ title, selected, exclude, onSelect, onClose }: Props) {
  const [query, setQuery] = useState('')
  const sheetRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    sheetRef.current?.focus()
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  const q = query.trim().toLowerCase()
  const list = currencies.filter(
    (c) => c.code !== exclude && (!q || c.code.toLowerCase().includes(q) || c.name.toLowerCase().includes(q)),
  )

  return (
    <div className="picker" role="presentation">
      <button type="button" className="picker__backdrop" aria-label="Close" onClick={onClose} />
      <section className="picker__sheet" role="dialog" aria-modal="true" aria-labelledby="picker-title" ref={sheetRef} tabIndex={-1}>
        <span className="picker__handle" aria-hidden="true" />
        <div className="picker__head">
          <h2 className="picker__title" id="picker-title">
            {title}
          </h2>
          <button type="button" className="picker__close" aria-label="Close" onClick={onClose}>
            <span className="icon icon--close" aria-hidden="true" />
          </button>
        </div>

        <label className="picker__search">
          <span className="icon icon--search" aria-hidden="true" />
          <input
            type="search"
            placeholder="Search: code or name"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search currency"
          />
        </label>

        {!q && (
          <>
            <h3 className="picker__label">Popular</h3>
            <div className="picker__chips">
              {popular
                .filter((code) => code !== exclude)
                .map((code) => (
                  <button
                    key={code}
                    type="button"
                    className={code === selected ? 'picker__chip picker__chip--active' : 'picker__chip'}
                    onClick={() => onSelect(code)}
                  >
                    {code}
                  </button>
                ))}
            </div>
          </>
        )}

        <h3 className="picker__label">{q ? 'Results' : 'All currencies'}</h3>
        <ul className="picker__list">
          {list.map((c) => (
            <li key={c.code}>
              <button
                type="button"
                className={c.code === selected ? 'picker__option picker__option--active' : 'picker__option'}
                onClick={() => onSelect(c.code)}
                aria-pressed={c.code === selected}
              >
                <span className={`flag flag--${c.code.toLowerCase()}`} aria-hidden="true" />
                <span className="picker__option-text">
                  <strong>{c.code}</strong>
                  <span>{c.name}</span>
                </span>
                {c.code === selected && <span className="icon icon--check picker__check" aria-hidden="true" />}
              </button>
            </li>
          ))}
          {list.length === 0 && <li className="picker__empty">Nothing found</li>}
        </ul>
      </section>
    </div>
  )
}

export default CurrencyPicker
