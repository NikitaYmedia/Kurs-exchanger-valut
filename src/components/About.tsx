import '../styles/about.css'

const points = ['Multiple reliable sources', 'Smart average calculation', 'Real-time updates', 'Transparent data']

function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div className="container about__inner">
        <div className="about__image" data-reveal="left" role="img" aria-label="City skyline with business towers by the water" />

        <div className="about__content" data-reveal="up">
          <p className="eyebrow">About Kurs</p>
          <h2 className="about__title" id="about-title">Where Do Currency Rates Come From?</h2>
          <p className="about__text">
            Currency rates are determined by the global foreign exchange market, where currencies are
            traded 24/7 based on supply and demand.
          </p>
          <a href="#faq" className="btn btn--primary btn--small">
            Learn More
            <span className="icon icon--arrow" aria-hidden="true" />
          </a>
        </div>

        <ul className="about__points" data-reveal="right">
          {points.map((p) => (
            <li key={p} className="about__point">
              <span className="about__check" aria-hidden="true">
                <span className="icon icon--check" />
              </span>
              {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default About
