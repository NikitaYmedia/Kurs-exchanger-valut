import { useRates } from '../../shared/context/ratesContext'
import { formatNumber, getRate, type CurrencyCode } from '../../shared/data/rates'

interface Props {
  from: CurrencyCode
  to: CurrencyCode
}

// Shows the rate of every source for the selected pair and how far it is from our average.
function SourcesPanel({ from, to }: Props) {
  const { sources, rates } = useRates()
  const ourRate = getRate(rates, from, to)

  return (
    <div className="sources">
      <ul className="sources__list">
        {sources.map((source) => {
          const base = source.rates[from]
          const quote = source.rates[to]
          const hasPair = source.ok && base && quote
          const value = hasPair ? quote / base : null
          const diff = value ? (value / ourRate - 1) * 100 : null

          return (
            <li key={source.id} className={hasPair ? 'sources__item' : 'sources__item sources__item--off'}>
              <a href={source.url} target="_blank" rel="noreferrer" className="sources__name">
                {source.name}
              </a>
              {value !== null && diff !== null ? (
                <>
                  <span className="sources__value">{formatNumber(value, 6)}</span>
                  <span className={Math.abs(diff) < 0.005 ? 'sources__diff' : diff > 0 ? 'sources__diff sources__diff--up' : 'sources__diff sources__diff--down'}>
                    {diff > 0 ? '+' : diff < 0 ? '−' : ''}
                    {Math.abs(diff).toFixed(2)}%
                  </span>
                </>
              ) : (
                <span className="sources__value sources__value--off">
                  {source.ok ? 'no data for this pair' : 'unavailable'}
                </span>
              )}
            </li>
          )
        })}
        <li className="sources__item sources__item--total">
          <span className="sources__name">Kurs average</span>
          <span className="sources__value">{formatNumber(ourRate, 6)}</span>
          <span className="sources__diff" />
        </li>
      </ul>
      <p className="sources__note">
        We take the rate from every source, skip values that differ from the others by more than 3%
        and calculate the average.
      </p>
    </div>
  )
}

export default SourcesPanel
