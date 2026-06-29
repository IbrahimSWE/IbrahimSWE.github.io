import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'

export default function Hero({ lang }) {
  const { t } = useTranslation()
  const [titleIndex, setTitleIndex] = useState(0)
  const [show, setShow] = useState(true)
  const titles = [t('hero.title1'), t('hero.title2'), t('hero.title3')]

  useEffect(() => {
    const iv = setInterval(() => {
      setShow(false)
      setTimeout(() => { setTitleIndex(i => (i + 1) % 3); setShow(true) }, 350)
    }, 2800)
    return () => clearInterval(iv)
  }, [])

  return (
    <section id="home" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      padding: '80px 0 60px',
    }}>
      <div className="container" style={{ width: '100%' }}>
        <div style={{ maxWidth: '680px' }}>

          {/* Status */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '5px 14px',
            background: 'rgba(59,130,246,0.08)',
            border: '1px solid rgba(59,130,246,0.2)',
            borderRadius: '6px',
            marginBottom: '36px',
            animation: 'fadeUp 0.5s ease 0.1s both',
          }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22c55e' }} />
            <span style={{ fontSize: '13px', fontWeight: 500, color: '#94a3b8' }}>
              {t('hero.available')}
            </span>
          </div>

          {/* Name */}
          <h1 style={{
            fontSize: 'clamp(2.4rem, 6vw, 4.5rem)',
            fontWeight: 800,
            color: 'var(--text)',
            letterSpacing: '-1.5px',
            lineHeight: 1.08,
            marginBottom: '20px',
            animation: 'fadeUp 0.5s ease 0.2s both',
          }}>
            {t('hero.name')}
          </h1>

          {/* Animated title */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            marginBottom: '28px',
            height: '36px',
            animation: 'fadeUp 0.5s ease 0.3s both',
          }}>
            <span style={{
              fontSize: 'clamp(1rem, 2.5vw, 1.3rem)',
              fontWeight: 500,
              color: 'var(--accent)',
              opacity: show ? 1 : 0,
              transform: show ? 'none' : 'translateY(4px)',
              transition: 'opacity 0.3s ease, transform 0.3s ease',
            }}>
              {titles[titleIndex]}
            </span>
            <span style={{
              fontSize: '1.2rem',
              color: 'var(--accent)',
              animation: 'blink 1s step-end infinite',
              opacity: 0.7,
            }}>|</span>
          </div>

          {/* Bio */}
          <p style={{
            fontSize: '16px',
            color: 'var(--text-2)',
            lineHeight: 1.75,
            maxWidth: '520px',
            marginBottom: '40px',
            animation: 'fadeUp 0.5s ease 0.4s both',
          }}>
            {t('hero.bio')}
          </p>

          {/* Buttons */}
          <div style={{
            display: 'flex',
            gap: '12px',
            flexWrap: 'wrap',
            animation: 'fadeUp 0.5s ease 0.5s both',
          }}>
            <a href="https://github.com/IbrahimSWE" target="_blank" rel="noreferrer" className="btn btn-primary">
              <GitHubIcon />
              {t('hero.github')}
            </a>
            <a href="https://linkedin.com/in/ibrahim-aloudah" target="_blank" rel="noreferrer" className="btn btn-secondary">
              <LinkedInIcon />
              {t('hero.linkedin')}
            </a>
            <a href="/assets/cv.pdf" download className="btn btn-secondary">
              <DownloadIcon />
              {t('hero.downloadCV')}
            </a>
          </div>

          {/* Contact row */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '20px',
            marginTop: '48px',
            paddingTop: '32px',
            borderTop: '1px solid var(--border)',
            animation: 'fadeUp 0.5s ease 0.6s both',
            flexWrap: 'wrap',
          }}>
            <a href="mailto:ibr.aloudah@gmail.com" style={{ display: 'flex', alignItems: 'center', gap: '7px', fontSize: '13px', color: 'var(--text-3)', textDecoration: 'none' }}>
              <MailIcon size={14} />
              ibr.aloudah@gmail.com
            </a>
            <span style={{ color: 'var(--border-hover)', fontSize: '12px' }}>|</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '7px', fontSize: '13px', color: 'var(--text-3)' }}>
              <LocationIcon size={14} />
              Hail, Saudi Arabia
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

const GitHubIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
)

const LinkedInIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
)

const DownloadIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/>
  </svg>
)

const MailIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 7l10 7 10-7"/>
  </svg>
)

const LocationIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/>
  </svg>
)
