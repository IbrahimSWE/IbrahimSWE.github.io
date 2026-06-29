import { useState, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function Navbar({ lang, onToggleLang, theme, onToggleTheme }) {
  const { t } = useTranslation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  const links = [
    { to: '/', label: t('nav.home') },
    { to: '/about', label: t('nav.about') },
    { to: '/projects', label: t('nav.projects') },
    { to: '/experience', label: t('nav.experience') },
    { to: '/education', label: t('nav.education') },
    { to: '/certificates', label: t('nav.certificates') },
    { to: '/contact', label: t('nav.contact') },
  ]

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => { setOpen(false) }, [location])

  const navStyle = {
    position: 'fixed',
    top: 0,
    insetInline: 0,
    zIndex: 1000,
    height: 'var(--nav-h)',
    background: scrolled ? 'rgba(10,12,16,0.96)' : 'rgba(10,12,16,0.6)',
    backdropFilter: 'blur(16px)',
    borderBottom: '1px solid var(--border)',
    transition: 'background 0.25s',
  }

  const activeStyle = { color: 'var(--text)', fontWeight: 600 }
  const inactiveStyle = { color: 'var(--text-2)', fontWeight: 400 }
  const linkBase = {
    fontSize: '13px',
    fontFamily: 'var(--font)',
    textDecoration: 'none',
    padding: '5px 10px',
    borderRadius: '6px',
    transition: 'color 0.15s',
  }

  return (
    <header style={navStyle}>
      <div className="container" style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

        {/* Logo */}
        <NavLink to="/" style={{ textDecoration: 'none' }}>
          <span style={{ fontWeight: 700, fontSize: '16px', color: 'var(--text)' }}>
            Ibrahim<span style={{ color: 'var(--accent)' }}>.</span>
          </span>
        </NavLink>

        {/* Desktop nav */}
        <nav className="hide-tablet" style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
          {links.map(l => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              style={({ isActive }) => ({ ...linkBase, ...(isActive ? activeStyle : inactiveStyle) })}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        {/* Right */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {/* Theme toggle */}
          <button
            onClick={onToggleTheme}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            style={{
              background: 'transparent',
              border: '1px solid var(--border)',
              borderRadius: '6px',
              padding: '5px 8px',
              color: 'var(--text-2)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'border-color 0.15s, color 0.15s',
            }}
          >
            {theme === 'dark'
              ? <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
              : <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>
            }
          </button>

          {/* Language toggle */}
          <button
            onClick={onToggleLang}
            style={{
              background: 'transparent',
              border: '1px solid var(--border)',
              borderRadius: '6px',
              padding: '5px 12px',
              color: 'var(--text-2)',
              fontFamily: 'var(--font)',
              fontSize: '13px',
              fontWeight: 500,
              cursor: 'pointer',
            }}
          >
            {lang === 'en' ? 'عربي' : 'EN'}
          </button>

          {/* Hamburger — visible only tablet/mobile */}
          <button
            onClick={() => setOpen(!open)}
            style={{
              display: 'none',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--text-2)',
              padding: '4px',
            }}
            className="ham-btn"
          >
            {open
              ? <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              : <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
            }
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)', padding: '8px 24px 16px' }}>
          {links.map(l => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              style={({ isActive }) => ({
                display: 'block',
                padding: '13px 0',
                borderBottom: '1px solid var(--border)',
                textDecoration: 'none',
                fontSize: '15px',
                fontFamily: 'var(--font)',
                color: isActive ? 'var(--accent)' : 'var(--text-2)',
                fontWeight: isActive ? 600 : 400,
              })}
            >
              {l.label}
            </NavLink>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .ham-btn { display: flex !important; }
        }
      `}</style>
    </header>
  )
}
