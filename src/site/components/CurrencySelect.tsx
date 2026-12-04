import { useEffect, useRef, useState } from 'react'
import { currencies, type CurrencyCode } from '../../shared/data/rates'

interface Props {
  value: CurrencyCode
  onChange: (code: CurrencyCode) => void
  label: string
}

function CurrencySelect({ value, onChange, label }: Props) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const close = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', close)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div className={open ? 'select select--open' : 'select'} ref={rootRef}>
      <button
        type="button"
        className="select__button"
        onClick={() => setOpen(!open)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${label}: ${value}`}
      >
        <span className={`flag flag--${value.toLowerCase()}`} aria-hidden="true" />
        <span className="select__code">{value}</span>
        <span className="icon icon--chevron select__chevron" aria-hidden="true" />
      </button>

      {open && (
        <ul className="select__list" role="listbox" aria-label={label}>
          {currencies.map((c) => (
            <li key={c.code} role="option" aria-selected={c.code === value}>
              <button
                type="button"
                className={c.code === value ? 'select__option select__option--active' : 'select__option'}
                onClick={() => {
                  onChange(c.code)
                  setOpen(false)
                }}
              >
                <span className={`flag flag--${c.code.toLowerCase()}`} aria-hidden="true" />
                <span className="select__code">{c.code}</span>
                <span className="select__name">{c.name}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default CurrencySelect
