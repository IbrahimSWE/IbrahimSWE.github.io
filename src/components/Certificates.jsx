import { useState } from 'react'
import { useTranslation } from 'react-i18next'

export default function Certificates() {
  const { t } = useTranslation()
  const items = t('certificates.items', { returnObjects: true })
  const [open, setOpen] = useState(null)

  return (
    <section id="certificates">
      <div className="container">
        <p className="sec-label">06 / certificates</p>
        <h2 className="sec-title">{t('certificates.title')} <span>{t('certificates.titleAccent')}</span></h2>
        <div className="sec-line" />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
          {items.map((cert, i) => (
            <div
              key={i}
              className="card"
              onClick={() => setOpen(i)}
              style={{ padding: '24px', cursor: 'pointer' }}
            >
              {/* Color bar */}
              <div style={{ height: '3px', background: cert.color, borderRadius: '2px', marginBottom: '20px', opacity: 0.7 }} />

              {/* Image placeholder */}
              <div style={{
                width: '100%',
                aspectRatio: '16/10',
                background: 'var(--bg)',
                border: '1px solid var(--border)',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '18px',
              }}>
                <CertIcon color={cert.color} />
              </div>

              <h4 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text)', marginBottom: '5px', lineHeight: 1.3 }}>
                {cert.name}
              </h4>
              <p style={{ fontSize: '12px', color: 'var(--text-3)', marginBottom: '14px' }}>
                {cert.issuer}
              </p>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{
                  fontSize: '11px',
                  fontWeight: 600,
                  color: cert.color,
                  opacity: 0.85,
                }}>
                  {cert.count}
                </span>
                <span style={{ fontSize: '12px', color: 'var(--accent)', fontWeight: 500 }}>
                  {t('certificates.viewCert')} →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {open !== null && (
        <div onClick={() => setOpen(null)} style={{
          position: 'fixed', inset: 0,
          background: 'rgba(0,0,0,0.9)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 9999, padding: '24px',
        }}>
          <div onClick={e => e.stopPropagation()} style={{ maxWidth: '680px', width: '100%', position: 'relative' }}>
            <button onClick={() => setOpen(null)} style={{
              position: 'absolute', top: '-40px', right: 0,
              background: 'none', border: 'none', color: 'var(--text-2)',
              fontSize: '22px', cursor: 'pointer',
            }}>✕</button>

            <div className="card" style={{ overflow: 'hidden' }}>
              <div style={{
                background: 'var(--bg)',
                borderBottom: '1px solid var(--border)',
                aspectRatio: '16/9',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexDirection: 'column', gap: '12px',
              }}>
                <CertIcon color={items[open].color} size={40} />
                <p style={{ fontSize: '12px', color: 'var(--text-3)', fontFamily: 'monospace' }}>
                  /public/assets/images/certificates/cert-{open + 1}.jpg
                </p>
              </div>
              <div style={{ padding: '24px 28px' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text)', marginBottom: '6px' }}>
                  {items[open].name}
                </h3>
                <p style={{ fontSize: '13px', color: 'var(--text-3)' }}>{items[open].issuer}</p>
                <div style={{ display: 'flex', gap: '10px', marginTop: '14px' }}>
                  <span style={{ fontSize: '12px', fontWeight: 600, color: items[open].color }}>{items[open].count}</span>
                  <span style={{ fontSize: '12px', color: 'var(--text-3)' }}>{items[open].year}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

function CertIcon({ color, size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" opacity="0.6">
      <circle cx="12" cy="8" r="6"/>
      <path d="M8.21 13.89L7 23l5-3 5 3-1.21-9.12"/>
    </svg>
  )
}
