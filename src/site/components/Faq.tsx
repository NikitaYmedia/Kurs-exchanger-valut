import '../styles/faq.css'

const questions = [
  {
    q: 'How often are the rates updated?',
    a: 'The site checks all sources every 30 minutes. The sources themselves update their rates once or several times a day.',
  },
  {
    q: 'Where does the data come from?',
    a: 'We combine rates from several trusted financial sources and calculate an average.',
  },
  {
    q: 'Is the converter free?',
    a: 'Yes. You can convert between all supported currencies for free, without registration.',
  },
  {
    q: 'Is there a mobile app?',
    a: 'Yes — tap “Open the app” in the App section on your phone and add Kurs to your home screen. It works like a normal app, even offline with the last loaded rates. Rate alerts are coming soon.',
  },
  {
    q: 'Can I use these rates for real transactions?',
    a: 'Rates are for information only. Your bank or exchange office may use a slightly different rate.',
  },
]

function Faq() {
  return (
    <section className="faq" id="faq" aria-labelledby="faq-title">
      <div className="container faq__inner">
        <div className="faq__intro" data-reveal="left">
          <p className="eyebrow">FAQ</p>
          <h2 className="section-title" id="faq-title">Questions &amp; Answers</h2>
        </div>
        <div className="faq__list">
          {questions.map((item) => (
            <details key={item.q} className="faq__item" data-reveal="up">
              <summary className="faq__question">{item.q}</summary>
              <p className="faq__answer">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Faq
