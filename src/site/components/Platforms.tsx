import { useRates } from '../../shared/context/ratesContext'
import { platforms } from '../data/platforms'
import { formatNumber, getRate, type CurrencyCode } from '../../shared/data/rates'

interface Props {
  from: CurrencyCode
  to: CurrencyCode
}

// Cards with converter platforms: their exact rate for the pair (when we load it)
// and a link to the platform's own converter.
function Platforms({ from, to }: Props) {
  const { rates, sources, status } = useRates()
  const ourRate = getRate(rates, from, to)

  return (
    <ul className="platforms">
      <li className="platform platform--kurs">
        <div className="platform__head">
          <span className="platform__logo platform__logo--kurs" aria-hidden="true" />
          <div>
            <h3 className="platform__name">Kurs</h3>
            <p className="platform__desc">Average of all sources</p>
          </div>
        </div>
        <p key={`${from}${to}`} className="platform__rate">
          {formatNumber(ourRate, 6)}
        </p>
        <p className="platform__note">{status === 'live' ? 'Our rate' : 'Demo rate'}</p>
      </li>

      {platforms.map((platform) => {
        const source = platform.sourceId ? sources.find((s) => s.id === platform.sourceId) : undefined
        const base = source?.ok ? source.rates[from] : undefined
        const quote = source?.ok ? source.rates[to] : undefined
        const value = base && quote ? quote / base : null
        const diff = value ? (value / ourRate - 1) * 100 : null

        let note = 'Check rate on site'
        if (platform.sourceId && status === 'loading') note = 'Loading…'
        else if (platform.sourceId && value === null) note = 'No data · open site'

        return (
          <li key={platform.id}>
            <a
              href={platform.link(from, to)}
              target="_blank"
              rel="noreferrer"
              className="platform platform--link"
              aria-label={`Open ${platform.name} ${from} to ${to} in a new tab`}
            >
              <div className="platform__head">
                <span className={`platform__logo platform__logo--${platform.id}`} aria-hidden="true" />
                <div>
                  <h3 className="platform__name">{platform.name}</h3>
                  <p className="platform__desc">{platform.description}</p>
                </div>
                <span className="icon icon--external platform__open" aria-hidden="true" />
              </div>

              {value !== null && diff !== null ? (
                <>
                  <p key={`${from}${to}`} className="platform__rate">
                    {formatNumber(value, 6)}
                  </p>
                  <p
                    className={
                      Math.abs(diff) < 0.005
                        ? 'platform__diff'
                        : diff > 0
                          ? 'platform__diff platform__diff--up'
                          : 'platform__diff platform__diff--down'
                    }
                  >
                    {diff > 0 ? '+' : diff < 0 ? '−' : ''}
                    {Math.abs(diff).toFixed(2)}% vs Kurs
                  </p>
                </>
              ) : (
                <>
                  <p className="platform__rate platform__rate--empty">—</p>
                  <p className="platform__note">{note}</p>
                </>
              )}
            </a>
          </li>
        )
      })}
    </ul>
  )
}

export default Platforms
