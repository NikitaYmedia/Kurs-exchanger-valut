import Logo from './Logo'
import { navLinks } from '../data/nav'
import { dataCredits, mediaCredits, type Credit } from '../data/credits'
import '../styles/footer.css'

const year = new Date().getFullYear()

const socials = [
  { icon: 'telegram', label: 'Telegram' },
  { icon: 'twitter', label: 'Twitter' },
  { icon: 'youtube', label: 'YouTube' },
]

function CreditList({ title, items }: { title: string; items: Credit[] }) {
  return (
    <div className="credits__group">
      <h3 className="credits__title">{title}</h3>
      <ul className="credits__list">
        {items.map((c) => (
          <li key={c.label}>
            <a href={c.href} target="_blank" rel="noreferrer" className="credits__link">
              {c.label}
            </a>
            <span className="credits__note">{c.note}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Footer() {
  return (
    <footer className="footer" id="contacts">
      <div className="container">
        <div className="footer__top">
          <a href="#home" className="footer__logo">
            <Logo />
          </a>
          <nav aria-label="Footer">
            <ul className="footer__nav">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="footer__link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="footer__socials">
            {socials.map((s) => (
              <li key={s.label}>
                <span className="footer__social footer__social--soon" tabIndex={0}>
                  <span className={`icon icon--${s.icon}`} aria-hidden="true" />
                  <span className="footer__soon">{s.label} · coming soon</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <section className="credits" id="credits" aria-label="Data and credits">
          <CreditList title="Exchange rate data" items={dataCredits} />
          <CreditList title="Images & fonts" items={mediaCredits} />
          <div className="credits__group">
            <h3 className="credits__title">Good to know</h3>
            <p className="credits__text">
              Rates are for information only and may differ from the rate your bank gives you. Kurs is a free
              project and is not affiliated with XE, Wise, Google, Coinbase or the other services mentioned.
              Their names belong to their owners.
            </p>
            <p className="credits__text">
              Kurs does not collect personal data and uses no tracking cookies. Only your theme choice and the
              last loaded rates are saved in your browser.
            </p>
          </div>
        </section>

        <div className="footer__bottom">
          <p>© {year} Kurs. All rights reserved.</p>
          <p>One fair rate from several sources.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
