import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const [open, setOpen] = useState(false)

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="logo" onClick={() => setOpen(false)}>
          <span className="logo-bracket">{'<'}</span>
          Abhinav Chaitanya Vasam
          <span className="logo-bracket">{' />'}</span>
        </NavLink>

        <nav className={`nav-links ${open ? 'is-open' : ''}`}>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
              onClick={() => setOpen(false)}
              end={link.to === '/'}
            >
              {link.label}
            </NavLink>
          ))}
          <NavLink
            to="/dashboard"
            className={({ isActive }) => `nav-link nav-link-admin ${isActive ? 'is-active' : ''}`}
            onClick={() => setOpen(false)}
          >
            Dashboard
          </NavLink>
        </nav>

        <div className="navbar-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle dark / light theme"
            title="Toggle theme"
          >
            <span className="theme-toggle-track">
              <span className="theme-toggle-thumb">{theme === 'dark' ? '🌙' : '☀️'}</span>
            </span>
          </button>

          <button
            type="button"
            className={`menu-btn ${open ? 'is-open' : ''}`}
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle navigation menu"
            aria-expanded={open}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  )
}
