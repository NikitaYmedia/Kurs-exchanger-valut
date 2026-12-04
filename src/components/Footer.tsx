import Logo from './Logo'
import { navLinks } from '../data/nav'
import '../styles/footer.css'

const year = new Date().getFullYear()

const socials = [
  { icon: 'telegram', label: 'Telegram' },
  { icon: 'twitter', label: 'Twitter' },
  { icon: 'youtube', label: 'YouTube' },
]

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
        <div className="footer__bottom">
          <p>© {year} Kurs. All rights reserved.</p>
          <p>Fast. Accurate. Always up to date.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
