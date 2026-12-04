import Logo from './Logo'
import { navLinks } from '../data/nav'
import '../styles/footer.css'

const year = new Date().getFullYear()

const socials = [
  { icon: 'telegram', label: 'Telegram', href: 'https://t.me/' },
  { icon: 'twitter', label: 'Twitter', href: 'https://x.com/' },
  { icon: 'youtube', label: 'YouTube', href: 'https://youtube.com/' },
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
                <a href={s.href} className="footer__social" target="_blank" rel="noreferrer" aria-label={s.label}>
                  <span className={`icon icon--${s.icon}`} aria-hidden="true" />
                </a>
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
