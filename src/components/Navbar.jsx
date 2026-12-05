import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useSettings } from '../context/SettingsContext.jsx'
import { img } from '../img.js'

export default function Navbar() {
  const { theme, lang, toggleTheme, toggleLang, t } = useSettings()
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { to: '/', label: t('Hem', 'Home') },
    { to: '/about', label: t('Om mig', 'About Me') },
    { to: '/projects', label: t('Projekt', 'Projects') },
    { to: '/contact', label: t('Kontakt', 'Contact') },
  ]

  return (
    <nav className="navbar">
      <div className="menu-toggle" id="mobile-menu" onClick={() => setMenuOpen(!menuOpen)}>
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </div>
      <ul className={`nav-links${menuOpen ? ' active' : ''}`}>
        {links.map((link) => (
          <li key={link.to}>
            <NavLink className="nav-link" to={link.to} end onClick={() => setMenuOpen(false)}>
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
      <section className="toggle-icons">
        <div className="themmode-toggle">
          <img
            src={img(theme === 'light' ? 'System/darkmode.png' : 'System/lightmode.png')}
            alt={theme === 'light' ? t('Mörkt läge', 'Dark mode') : t('Ljust läge', 'Light mode')}
            onClick={toggleTheme}
          />
        </div>
        <div className="language-toggle">
          <button id="language-btn" onClick={toggleLang}>
            {lang === 'sv' ? '🇬🇧' : '🇸🇪'}
          </button>
        </div>
      </section>
    </nav>
  )
}
