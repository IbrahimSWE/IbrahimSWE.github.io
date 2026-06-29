import { useTranslation } from 'react-i18next'

export default function About() {
  const { t } = useTranslation()

  const stats = [
    { value: t('about.projects'), label: t('about.projectsLabel') },
    { value: t('about.certifications'), label: t('about.certificationsLabel') },
    { value: t('about.teamMonths'), label: t('about.teamMonthsLabel') },
  ]

  const info = [
    { label: 'Location', value: t('about.location'), icon: <LocationIcon /> },
    { label: 'Status', value: t('about.available'), icon: <CheckIcon /> },
    { label: 'Languages', value: t('about.languages'), icon: <GlobeIcon /> },
  ]

  return (
    <section id="about" style={{ background: 'var(--surface)' }}>
      <div className="container">
        <p className="sec-label">01 / about</p>
        <h2 className="sec-title">{t('about.title')} <span>{t('about.me')}</span></h2>
        <div className="sec-line" />

        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '72px', alignItems: 'start' }}>

          {/* Left */}
          <div>
            {/* Avatar placeholder */}
            <div style={{
              width: '88px',
              height: '88px',
              borderRadius: '50%',
              background: 'var(--card)',
              border: '1px solid var(--border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '28px',
              fontWeight: 700,
              fontSize: '24px',
              color: 'var(--accent)',
              letterSpacing: '-0.5px',
            }}>
              IA
            </div>

            <p style={{ fontSize: '15px', color: 'var(--text-2)', lineHeight: 1.85, marginBottom: '32px' }}>
              {t('about.description')}
            </p>

            {/* Info list */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {info.map(item => (
                <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ color: 'var(--text-3)', flexShrink: 0 }}>{item.icon}</span>
                  <span style={{ fontSize: '14px', color: 'var(--text-2)' }}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Stats */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {stats.map((s, i) => (
              <div key={i} className="card" style={{
                padding: '28px 24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
              }}>
                <span style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--accent)', letterSpacing: '-1px', lineHeight: 1 }}>
                  {s.value}
                </span>
                <span style={{ fontSize: '13px', color: 'var(--text-3)', fontWeight: 500 }}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 720px) {
          #about .container > div[style*="grid"] {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
        }
      `}</style>
    </section>
  )
}

const LocationIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/>
  </svg>
)

const CheckIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/><path d="M9 12l2 2 4-4"/>
  </svg>
)

const GlobeIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
  </svg>
)
