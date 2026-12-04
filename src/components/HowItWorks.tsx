import '../styles/how-it-works.css'

const steps = [
  { icon: 'database', title: 'Collect Data', text: 'We gather rates from several trusted exchanges.' },
  { icon: 'calculator', title: 'Calculate Average', text: 'Our algorithm finds the most reliable rate.' },
  { icon: 'check', title: 'Get Result', text: 'View the accurate and up-to-date rate.' },
]

function HowItWorks() {
  return (
    <section className="how" aria-labelledby="how-title">
      <div className="container how__inner">
        <div className="how__intro" data-reveal="left">
          <p className="eyebrow">How it works</p>
          <h2 className="section-title" id="how-title">Simple. Fast. Reliable.</h2>
          <p className="how__text">
            Our converter gets rates from multiple sources, calculates the best average rate and
            shows you the result in seconds.
          </p>
          <a href="#about" className="btn btn--primary btn--small">
            Learn More
            <span className="icon icon--arrow" aria-hidden="true" />
          </a>
        </div>

        <ol className="how__steps">
          {steps.map((step, i) => (
            <li key={step.title} className="how__step" data-reveal="up">
              <span className="how__number">{i + 1}</span>
              <span className="how__icon">
                <span className={`icon icon--${step.icon}`} aria-hidden="true" />
              </span>
              <h3 className="how__title">{step.title}</h3>
              <p className="how__step-text">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default HowItWorks
