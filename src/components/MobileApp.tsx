import { useRates } from '../context/ratesContext'
import { formatNumber, getRate } from '../data/rates'
import '../styles/mobile-app.css'

const plans = [
  { icon: 'phone', title: 'Install from the browser', text: 'Add Kurs to your home screen — no app store needed.' },
  { icon: 'wifi', title: 'Works offline', text: 'The last loaded rates stay available without internet.' },
  { icon: 'star', title: 'Favourite pairs', text: 'Keep the currencies you use most on one screen.' },
  { icon: 'bell', title: 'Rate alerts', text: 'Get notified when a rate reaches your target.' },
]

const miniPairs = [
  { base: 'EUR', quote: 'USD' },
  { base: 'GBP', quote: 'USD' },
  { base: 'USD', quote: 'DKK' },
] as const

function MobileApp() {
  const { rates } = useRates()

  return (
    <section className="app" id="app" aria-labelledby="app-title">
      <div className="container">
        <div className="app__box">
          <div className="app__phone" data-reveal="left" aria-hidden="true">
            <div className="app__screen">
              <div className="app__statusbar">
                <span>9:41</span>
                <span className="app__statusbar-icons" />
              </div>
              <p className="app__screen-logo">Kurs</p>
              <div className="app__screen-card">
                <span className="app__screen-pair">USD → EUR</span>
                <span className="app__screen-rate">{formatNumber(getRate(rates, 'USD', 'EUR'), 4)}</span>
                <span className="app__screen-bar" />
              </div>
              <ul className="app__screen-list">
                {miniPairs.map((p) => (
                  <li key={p.base + p.quote}>
                    <span>
                      {p.base}/{p.quote}
                    </span>
                    <span>{formatNumber(getRate(rates, p.base, p.quote), 4)}</span>
                  </li>
                ))}
              </ul>
              <div className="app__screen-nav">
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>

          <div className="app__content" data-reveal="right">
            <span className="badge-soon badge-soon--light">In development</span>
            <h2 className="app__title" id="app-title">
              Kurs in Your Pocket
            </h2>
            <p className="app__text">
              We are building a web app for your phone. Open the site, tap “Add to Home Screen” and use Kurs
              like a normal app.
            </p>
            <ul className="app__plans">
              {plans.map((plan) => (
                <li key={plan.title} className="app__plan">
                  <span className="app__plan-icon">
                    <span className={`icon icon--${plan.icon}`} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="app__plan-title">{plan.title}</h3>
                    <p className="app__plan-text">{plan.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <button type="button" className="btn btn--light app__button" disabled>
              Add to Home Screen
              <span className="app__button-soon">Coming soon</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default MobileApp
