import { useEffect, useState } from 'react'
import Logo from './Logo'
import { navLinks } from '../data/nav'
import '../styles/header.css'


type Theme = 'light' | 'dark'

function getInitialTheme(): Theme {
  try {
    const saved = localStorage.getItem('kurs-theme')
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    /* storage not available */
  }
  return 'light'
}

function Header() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('kurs-theme', theme)
    } catch {
      /* storage not available */
    }
  }, [theme])

  const handleNavClick = (href: string) => {
    setActive(href)
    setMenuOpen(false)
  }

  return (
    <header className="header">
      <div className="container header__inner">
        <a href="#home" className="header__logo" onClick={() => handleNavClick('#home')}>
          <Logo />
        </a>

        <nav className={menuOpen ? 'header__nav header__nav--open' : 'header__nav'} aria-label="Main">
          <ul className="header__list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={active === link.href ? 'header__link header__link--active' : 'header__link'}
                  onClick={() => handleNavClick(link.href)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header__actions">
          <button
            type="button"
            className="header__theme"
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
          >
            <span key={theme} className={theme === 'light' ? 'icon icon--sun' : 'icon icon--moon'} aria-hidden="true" />
          </button>
          <button
            type="button"
            className={menuOpen ? 'header__burger header__burger--open' : 'header__burger'}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
