import { useState } from 'react'
import { useTranslation } from 'react-i18next'

export default function Education() {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)

  return (
    <section id="education" style={{ background: 'var(--surface)' }}>
      <div className="container">
        <p className="sec-label">05 / education</p>
        <h2 className="sec-title">{t('education.title')} <span>{t('education.titleAccent')}</span></h2>
        <div className="sec-line" />

        <div className="card" style={{ padding: '36px', maxWidth: '640px' }}>
          <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
            {/* Icon */}
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '10px',
              background: 'var(--accent-dim)',
              border: '1px solid var(--accent-border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}>
              <GradIcon />
            </div>

            <div style={{ flex: 1 }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text)', marginBottom: '4px' }}>
                {t('education.degree')}
              </h3>
              <p style={{ fontSize: '14px', fontWeight: 600, color: 'var(--accent)', marginBottom: '2px' }}>
                {t('education.university')}
              </p>
              <p style={{ fontSize: '13px', color: 'var(--text-3)', marginBottom: '20px' }}>
                {t('education.college')}
              </p>

              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '24px' }}>
                <span style={{
                  display: 'inline-flex', alignItems: 'center', gap: '5px',
                  padding: '5px 12px',
                  background: 'rgba(34,197,94,0.07)',
                  border: '1px solid rgba(34,197,94,0.2)',
                  borderRadius: '6px',
                  fontSize: '12px', fontWeight: 600, color: '#22c55e',
                }}>
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                  {t('education.graduated')}
                </span>
                <span style={{
                  display: 'inline-flex', alignItems: 'center', gap: '5px',
                  padding: '5px 12px',
                  background: 'rgba(234,179,8,0.07)',
                  border: '1px solid rgba(234,179,8,0.2)',
                  borderRadius: '6px',
                  fontSize: '12px', fontWeight: 600, color: '#eab308',
                }}>
                  {t('education.honors')}
                </span>
              </div>

              <button onClick={() => setOpen(true)} className="btn btn-secondary" style={{ fontSize: '13px' }}>
                <DocIcon />
                {t('education.viewDoc')}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {open && (
        <div onClick={() => setOpen(false)} style={{
          position: 'fixed', inset: 0,
          background: 'rgba(0,0,0,0.88)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 9999, padding: '24px',
        }}>
          <div onClick={e => e.stopPropagation()} style={{ maxWidth: '720px', width: '100%', position: 'relative' }}>
            <button onClick={() => setOpen(false)} style={{
              position: 'absolute', top: '-40px', right: 0,
              background: 'none', border: 'none', color: 'var(--text-2)',
              fontSize: '22px', cursor: 'pointer',
            }}>✕</button>
            <div className="card" style={{ padding: '48px', textAlign: 'center' }}>
              <DocIcon size={36} />
              <p style={{ marginTop: '16px', fontSize: '14px', color: 'var(--text-2)' }}>
                Graduation document will appear here.
              </p>
              <p style={{ marginTop: '6px', fontSize: '12px', color: 'var(--text-3)', fontFamily: 'monospace' }}>
                Place file at: /public/assets/images/graduation-doc.jpg
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

const GradIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.8">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
  </svg>
)

const DocIcon = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>
  </svg>
)
