import { useState } from 'react'
import { useTranslation } from 'react-i18next'

const DOCS = [
  { label: 'University of Hail — Graduation Document', file: '/assets/graduation-doc.pdf' },
  { label: 'Recommendation Letter', file: '/assets/recommendation-letter.pdf' },
  { label: 'Ibrahim Suleiman Al Oudah — Recommendation', file: '/assets/recommendation-ibrahim.pdf' },
]

export default function Education() {
  const { t } = useTranslation()
  const highlights = t('education.highlights', { returnObjects: true })
  const courses = t('education.courses', { returnObjects: true })
  const [pdfOpen, setPdfOpen] = useState(null)

  return (
    <main className="page">
      <div className="container">
        <p className="pg-label">education</p>
        <h1 className="pg-title">{t('education.pageTitle')}</h1>
        <div className="sec-line" />

        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '48px', alignItems: 'start' }} className="grid-2">

          {/* Left */}
          <div>
            <div className="card" style={{ padding: '36px', marginBottom: '24px' }}>
              <div style={{ display: 'flex', gap: '18px', alignItems: 'flex-start' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '10px', background: 'var(--accent-dim)', border: '1px solid var(--accent-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <GradIcon />
                </div>
                <div>
                  <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text)', marginBottom: '4px' }}>
                    {t('education.degree')}
                  </h2>
                  <p style={{ fontSize: '14px', fontWeight: 600, color: 'var(--accent)', marginBottom: '2px' }}>
                    {t('education.university')}
                  </p>
                  <p style={{ fontSize: '13px', color: 'var(--text-3)', marginBottom: '18px' }}>
                    {t('education.college')}
                  </p>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <span style={{ padding: '4px 12px', background: 'rgba(34,197,94,0.07)', border: '1px solid rgba(34,197,94,0.18)', borderRadius: '6px', fontSize: '12px', fontWeight: 600, color: '#22c55e' }}>
                      ✓ {t('education.graduated')}
                    </span>
                    <span style={{ padding: '4px 12px', background: 'rgba(234,179,8,0.07)', border: '1px solid rgba(234,179,8,0.18)', borderRadius: '6px', fontSize: '12px', fontWeight: 600, color: '#eab308' }}>
                      {t('education.honors')}
                    </span>
                    <span className="badge">{t('education.period')}</span>
                  </div>
                </div>
              </div>

              <div className="divider" />
              <p style={{ fontSize: '14px', color: 'var(--text-2)', lineHeight: 1.78 }}>
                {t('education.description')}
              </p>
            </div>

            {/* Highlights */}
            <div className="card" style={{ padding: '24px 28px' }}>
              <h3 style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text)', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '14px' }}>Highlights</h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {highlights.map((h, i) => (
                  <li key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                    <span style={{ color: 'var(--accent)', flexShrink: 0, fontSize: '14px' }}>✓</span>
                    <span style={{ fontSize: '14px', color: 'var(--text-2)', lineHeight: 1.6 }}>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

            {/* Documents */}
            <div className="card" style={{ padding: '24px' }}>
              <h3 style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text)', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '16px' }}>
                {t('education.docLabel')}
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {DOCS.map((doc, i) => (
                  <div key={i} style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                    <button
                      onClick={() => setPdfOpen(doc)}
                      style={{ flex: 1, background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: '7px', padding: '10px 12px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', textAlign: 'left' }}
                    >
                      <DocIcon />
                      <span style={{ fontSize: '13px', color: 'var(--text-2)', flex: 1 }}>{doc.label}</span>
                      <EyeIcon />
                    </button>
                    <a href={doc.file} download style={{ padding: '10px 10px', background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: '7px', display: 'flex', color: 'var(--text-3)' }}>
                      <DlIcon />
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Relevant courses */}
            <div className="card" style={{ padding: '24px' }}>
              <h3 style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text)', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '14px' }}>
                {t('education.relevantCourses')}
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {courses.map((c, i) => (
                  <div key={i} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--accent)', opacity: 0.5, flexShrink: 0 }} />
                    <span style={{ fontSize: '13px', color: 'var(--text-2)' }}>{c}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* PDF lightbox */}
      {pdfOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.94)', display: 'flex', flexDirection: 'column', zIndex: 9999 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 20px', background: 'var(--surface)', borderBottom: '1px solid var(--border)', flexShrink: 0 }}>
            <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text)' }}>{pdfOpen.label}</span>
            <div style={{ display: 'flex', gap: '8px' }}>
              <a href={pdfOpen.file} download className="btn btn-ghost btn-sm"><DlIcon /> Download</a>
              <button onClick={() => setPdfOpen(null)} className="btn btn-ghost btn-sm">✕ Close</button>
            </div>
          </div>
          <iframe src={pdfOpen.file} title={pdfOpen.label} width="100%" height="100%" style={{ border: 'none', flex: 1 }} />
        </div>
      )}
    </main>
  )
}

const GradIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.8"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
const DocIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>
const EyeIcon = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
const DlIcon = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
