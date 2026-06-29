import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function Home() {
  const { t } = useTranslation()
  const [idx, setIdx] = useState(0)
  const [show, setShow] = useState(true)
  const titles = [t('home.title1'), t('home.title2'), t('home.title3')]
  const stats = t('home.stats', { returnObjects: true })

  useEffect(() => {
    const iv = setInterval(() => {
      setShow(false)
      setTimeout(() => { setIdx(i => (i + 1) % 3); setShow(true) }, 320)
    }, 2800)
    return () => clearInterval(iv)
  }, [])

  return (
    <main style={{ minHeight: 'calc(100vh - var(--nav-h))', display: 'flex', alignItems: 'center', padding: '80px 0 60px' }}>
      <div className="container" style={{ width: '100%' }}>
        <div style={{ maxWidth: '700px' }}>

          {/* Badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            padding: '5px 14px',
            background: 'rgba(34,197,94,0.07)',
            border: '1px solid rgba(34,197,94,0.18)',
            borderRadius: '6px',
            marginBottom: '36px',
            animation: 'fadeUp 0.45s ease 0.05s both',
          }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22c55e', flexShrink: 0 }} />
            <span style={{ fontSize: '13px', fontWeight: 500, color: '#22c55e' }}>{t('home.available')}</span>
          </div>

          {/* Greeting */}
          <p style={{ fontSize: '15px', color: 'var(--text-3)', marginBottom: '8px', animation: 'fadeUp 0.45s ease 0.1s both' }}>
            {t('home.greeting')}
          </p>

          {/* Name */}
          <h1 style={{
            fontSize: 'clamp(2.6rem, 7vw, 5rem)',
            fontWeight: 800,
            color: 'var(--text)',
            letterSpacing: '-1.5px',
            lineHeight: 1.05,
            marginBottom: '16px',
            animation: 'fadeUp 0.45s ease 0.15s both',
          }}>
            {t('home.name')}
          </h1>

          {/* Rotating title */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '3px', height: '34px', marginBottom: '24px', animation: 'fadeUp 0.45s ease 0.2s both' }}>
            <span style={{
              fontSize: 'clamp(1rem, 2.5vw, 1.25rem)',
              fontWeight: 500,
              color: 'var(--accent)',
              transition: 'opacity 0.3s, transform 0.3s',
              opacity: show ? 1 : 0,
              transform: show ? 'none' : 'translateY(5px)',
            }}>
              {titles[idx]}
            </span>
            <span style={{ color: 'var(--accent)', opacity: 0.6, fontSize: '1.2rem', animation: 'blink 1s step-end infinite' }}>|</span>
          </div>

          {/* Bio */}
          <p style={{ fontSize: '16px', color: 'var(--text-2)', lineHeight: 1.78, maxWidth: '540px', marginBottom: '40px', animation: 'fadeUp 0.45s ease 0.25s both' }}>
            {t('home.bio')}
          </p>

          {/* Buttons */}
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '52px', animation: 'fadeUp 0.45s ease 0.3s both' }}>
            <a href="https://github.com/IbrahimSWE" target="_blank" rel="noreferrer" className="btn btn-primary">
              <GHIcon /> {t('home.github')}
            </a>
            <Link to="/projects" className="btn btn-ghost">{t('home.viewWork')} →</Link>
            <a href="/assets/cv.pdf" download className="btn btn-ghost">
              <DlIcon /> {t('home.downloadCV')}
            </a>
          </div>

          {/* Meta row */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap',
            paddingTop: '28px', borderTop: '1px solid var(--border)',
            animation: 'fadeUp 0.45s ease 0.35s both',
          }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--text-3)' }}>
              <MailIcon /> ibr.aloudah@gmail.com
            </span>
            <span style={{ color: 'var(--border)', fontSize: '12px' }}>|</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--text-3)' }}>
              <LocIcon /> Hail, Saudi Arabia
            </span>
          </div>
        </div>

        {/* Stats */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, auto)',
          gap: '0',
          marginTop: '72px',
          maxWidth: '480px',
          animation: 'fadeUp 0.45s ease 0.4s both',
        }}
          className="stats-grid"
        >
          {stats.map((s, i) => (
            <div key={i} style={{
              padding: '24px 32px',
              borderTop: '1px solid var(--border)',
              borderLeft: i > 0 ? '1px solid var(--border)' : 'none',
            }}>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--accent)', letterSpacing: '-1px', lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: '12px', color: 'var(--text-3)', marginTop: '4px', fontWeight: 500 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 600px) {
          .stats-grid { grid-template-columns: 1fr 1fr !important; max-width: 100% !important; }
        }
        [dir="rtl"] .stats-grid > div { border-left: none !important; border-right: 1px solid var(--border); }
        [dir="rtl"] .stats-grid > div:first-child { border-right: none !important; }
      `}</style>
    </main>
  )
}

const GHIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
const DlIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
const MailIcon = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 7l10 7 10-7"/></svg>
const LocIcon = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/></svg>
