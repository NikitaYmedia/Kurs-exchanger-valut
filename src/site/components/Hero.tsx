import Converter from './Converter'
import '../styles/hero.css'

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero__symbols" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="hero__globe" aria-hidden="true">
        <span className="hero__orbit" />
      </div>
      <div className="container hero__inner">
        <div className="hero__content">
          <h1 className="hero__title">
            Currency <span className="hero__title-accent">Converter</span>
          </h1>
          <p className="hero__text">
            One fair exchange rate, calculated from several sources and updated every 30 minutes.
          </p>
          <a href="#rates" className="btn btn--light">
            View Rates
            <span className="icon icon--arrow" aria-hidden="true" />
          </a>
        </div>
        <Converter />
      </div>
      <div className="hero__wave" aria-hidden="true" />
    </section>
  )
}

export default Hero
