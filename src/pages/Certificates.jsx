import { useState } from 'react'
import { useTranslation } from 'react-i18next'

const CERT_FILES = {
  'google-pm': {
    main: '/assets/certificates/google-pm-main.pdf',
    subs: [
      { name: 'Foundation of Project Management', file: '/assets/certificates/google-pm-1.pdf' },
      { name: 'Project Initiation: Starting a Successful Project', file: '/assets/certificates/google-pm-2.pdf' },
      { name: 'Project Planning: Putting It All Together', file: '/assets/certificates/google-pm-3.pdf' },
      { name: 'Project Execution: Running the Project', file: '/assets/certificates/google-pm-4.pdf' },
      { name: 'Agile Project Management', file: '/assets/certificates/google-pm-5.pdf' },
      { name: 'Capstone: Applying PM in the Real World', file: '/assets/certificates/google-pm-6.pdf' },
    ],
  },
  'google-ai': {
    main: '/assets/certificates/google-ai-main.pdf',
    subs: [
      { name: 'Google AI Essentials (Coursera)', file: '/assets/certificates/google-ai-1.pdf' },
      { name: 'AI for Brainstorming and Planning', file: '/assets/certificates/google-ai-2.pdf' },
      { name: 'AI for Content Creation', file: '/assets/certificates/google-ai-3.pdf' },
      { name: 'AI for Data Analysis', file: '/assets/certificates/google-ai-4.pdf' },
      { name: 'AI for Research and Insights', file: '/assets/certificates/google-ai-5.pdf' },
      { name: 'AI for Writing and Communicating', file: '/assets/certificates/google-ai-6.pdf' },
    ],
  },
  'python': {
    main: '/assets/certificates/python.pdf',
    subs: [],
  },
  'ibm-granite': {
    main: '/assets/certificates/ibm-granite.pdf',
    subs: [],
  },
}

export default function Certificates() {
  const { t } = useTranslation()
  const items = t('certificates.items', { returnObjects: true })
  const [active, setActive] = useState(null)
  const [pdfOpen, setPdfOpen] = useState(null) // { src, title }

  return (
    <main className="page">
      <div className="container">
        <p className="pg-label">certificates</p>
        <h1 className="pg-title">{t('certificates.pageTitle')}</h1>
        <p className="pg-subtitle">{t('certificates.pageSubtitle')}</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {items.map(cert => (
            <CertCard
              key={cert.id}
              cert={cert}
              t={t}
              files={CERT_FILES[cert.id]}
              expanded={active === cert.id}
              onToggle={() => setActive(active === cert.id ? null : cert.id)}
              onOpenPdf={setPdfOpen}
            />
          ))}
        </div>
      </div>

      {pdfOpen && (
        <PdfLightbox src={pdfOpen.src} title={pdfOpen.title} onClose={() => setPdfOpen(null)} />
      )}
    </main>
  )
}

function CertCard({ cert, t, files, expanded, onToggle, onOpenPdf }) {
  return (
    <div className="card card-accent" style={{ overflow: 'hidden' }}>
      <div style={{ height: '3px', background: cert.color, opacity: 0.7 }} />

      {/* Header */}
      <div style={{ padding: '24px 28px', cursor: 'pointer' }} onClick={onToggle}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '6px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '12px', fontWeight: 600, color: cert.color }}>{cert.issuer}</span>
              <span style={{ fontSize: '12px', color: 'var(--text-3)' }}>{cert.year}</span>
              <span style={{ fontSize: '11px', fontWeight: 600, padding: '2px 8px', background: cert.color + '15', border: `1px solid ${cert.color}30`, borderRadius: '5px', color: cert.color }}>
                {cert.count} {cert.count > 1 ? 'certificates' : 'certificate'}
              </span>
            </div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text)' }}>{cert.name}</h3>
          </div>
          <div style={{ width: '30px', height: '30px', borderRadius: '7px', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-3)', flexShrink: 0, transform: expanded ? 'rotate(45deg)' : 'none', transition: 'transform 0.2s' }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          </div>
        </div>
      </div>

      {/* Expanded body */}
      {expanded && (
        <div style={{ borderTop: '1px solid var(--border)', padding: '28px', background: 'rgba(0,0,0,0.12)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }} className="grid-2">

            {/* Left */}
            <div>
              <p style={{ fontSize: '14px', color: 'var(--text-2)', lineHeight: 1.78, marginBottom: '24px' }}>{cert.description}</p>

              <div style={{ marginBottom: '20px' }}>
                <h4 style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text)', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '10px' }}>
                  {t('certificates.skillsGained')}
                </h4>
                <div className="tag-row">
                  {cert.skills.map(s => (
                    <span key={s} style={{ display: 'inline-block', padding: '4px 10px', background: cert.color + '10', border: `1px solid ${cert.color}25`, borderRadius: '6px', fontSize: '12px', fontWeight: 500, color: cert.color }}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <h4 style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text)', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '10px' }}>Tools</h4>
                <div className="tag-row">
                  {cert.tools.map(tool => <span key={tool} className="badge">{tool}</span>)}
                </div>
              </div>

              {cert.applied && (
                <div style={{ padding: '14px 16px', background: 'rgba(59,130,246,0.05)', border: '1px solid rgba(59,130,246,0.12)', borderRadius: '8px' }}>
                  <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '4px' }}>Applied</span>
                  <span style={{ fontSize: '13px', color: 'var(--text-2)' }}>{cert.applied}</span>
                </div>
              )}
            </div>

            {/* Right */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

              {/* What I Learned */}
              <div className="card" style={{ padding: '20px', borderColor: cert.color + '20' }}>
                <h4 style={{ fontSize: '12px', fontWeight: 700, color: cert.color, textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '10px' }}>
                  {t('certificates.whatILearned')}
                </h4>
                <p style={{ fontSize: '14px', color: 'var(--text-2)', lineHeight: 1.78 }}>{cert.learned}</p>
              </div>

              {/* Main certificate */}
              <div className="card" style={{ padding: '20px' }}>
                <h4 style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text)', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '14px' }}>
                  {t('certificates.viewCert')}
                </h4>

                {/* Main cert button */}
                <div style={{ display: 'flex', gap: '8px', marginBottom: files?.subs?.length ? '16px' : '0' }}>
                  <button
                    onClick={() => onOpenPdf({ src: files?.main, title: cert.name })}
                    className="btn btn-ghost btn-sm"
                    style={{ flex: 1, justifyContent: 'center' }}
                  >
                    <EyeIcon /> View Main Certificate
                  </button>
                  <a href={files?.main} download className="btn btn-ghost btn-sm" style={{ justifyContent: 'center' }}>
                    <DlIcon />
                  </a>
                </div>

                {/* Sub-certificates */}
                {files?.subs?.length > 0 && (
                  <div>
                    <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '10px' }}>
                      Individual Courses ({files.subs.length})
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      {files.subs.map((sub, i) => (
                        <div key={i} style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                          <button
                            onClick={() => onOpenPdf({ src: sub.file, title: sub.name })}
                            style={{ flex: 1, background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: '6px', padding: '7px 10px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', textAlign: 'left' }}
                          >
                            <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: cert.color, flexShrink: 0 }} />
                            <span style={{ fontSize: '12px', color: 'var(--text-2)', flex: 1 }}>{sub.name}</span>
                            <EyeIcon />
                          </button>
                          <a href={sub.file} download style={{ padding: '7px 8px', background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: '6px', display: 'flex', color: 'var(--text-3)' }}>
                            <DlIcon />
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function PdfLightbox({ src, title, onClose }) {
  return (
    <div
      onClick={onClose}
      style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.94)', display: 'flex', flexDirection: 'column', zIndex: 9999 }}
    >
      {/* Top bar */}
      <div
        onClick={e => e.stopPropagation()}
        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 20px', background: 'var(--surface)', borderBottom: '1px solid var(--border)', flexShrink: 0 }}
      >
        <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text)', maxWidth: '70%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{title}</span>
        <div style={{ display: 'flex', gap: '8px' }}>
          <a href={src} download className="btn btn-ghost btn-sm"><DlIcon /> Download</a>
          <button onClick={onClose} className="btn btn-ghost btn-sm">✕ Close</button>
        </div>
      </div>

      {/* PDF iframe */}
      <div onClick={e => e.stopPropagation()} style={{ flex: 1, overflow: 'hidden' }}>
        <iframe
          src={src}
          title={title}
          width="100%"
          height="100%"
          style={{ border: 'none', display: 'block' }}
        />
      </div>
    </div>
  )
}

const EyeIcon = () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
const DlIcon = () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
