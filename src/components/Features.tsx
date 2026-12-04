import '../styles/features.css'

const features = [
  { icon: 'bolt', title: 'Real-Time Rates', text: 'Get the latest exchange rates instantly.' },
  { icon: 'shield', title: 'Trusted Sources', text: 'Data from top financial providers.' },
  { icon: 'chart', title: 'Accurate Results', text: 'Advanced calculation algorithms.' },
  { icon: 'globe', title: '100+ Currencies', text: 'Convert between all major currencies.' },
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
              <p className="features__text">{f.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Features
