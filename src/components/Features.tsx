import '../styles/features.css'

const features = [
  { icon: 'bolt', title: 'Fresh Rates', text: 'Rates from all sources are updated every 30 minutes.' },
  { icon: 'shield', title: 'Trusted Sources', text: 'Central bank and well-known rate providers.' },
  { icon: 'chart', title: 'Fair Average', text: 'Wrong values are filtered out before averaging.' },
  { icon: 'globe', title: '100+ Currencies', text: '13 main currencies now, many more on the way.', soon: true },
]

function Features() {
  return (
    <section className="features" aria-label="Features">
      <div className="container">
        <ul className="features__list">
          {features.map((f) => (
            <li key={f.title} className="features__item" data-reveal="up">
              <span className="features__icon">
                <span className={`icon icon--${f.icon}`} aria-hidden="true" />
              </span>
              <h3 className="features__title">{f.title}</h3>
              {f.soon && <span className="badge-soon">Coming soon</span>}
              <p className="features__text">{f.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Features
