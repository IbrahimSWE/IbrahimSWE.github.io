import { useTranslation } from 'react-i18next'

export default function Experience() {
  const { t } = useTranslation()
  const items = t('experience.items', { returnObjects: true })

  return (
    <main className="page">
      <div className="container">
        <p className="pg-label">experience</p>
        <h1 className="pg-title">{t('experience.pageTitle')}</h1>
        <p className="pg-subtitle">{t('experience.pageSubtitle')}</p>

        {items.map((item, i) => (
          <div key={i} style={{ display: 'flex', gap: '32px', flexDirection: 'column' }}>

            {/* Header card */}
            <div className="card" style={{ padding: '32px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px', marginBottom: '20px' }}>
                <div>
                  <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text)', marginBottom: '6px' }}>{item.role}</h2>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                    <span style={{ fontSize: '15px', fontWeight: 600, color: 'var(--accent)' }}>{item.company}</span>
                    <span style={{ color: 'var(--border-h)' }}>·</span>
                    <span style={{ fontSize: '13px', color: 'var(--text-3)' }}>{item.location}</span>
                  </div>
                </div>
                <div style={{ textAlign: 'end' }}>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-2)', marginBottom: '2px' }}>{item.period}</div>
                  <div className="badge badge-accent" style={{ fontSize: '12px' }}>{item.duration} · {item.type}</div>
                </div>
              </div>

              {/* Overview */}
              <p style={{ fontSize: '15px', color: 'var(--text-2)', lineHeight: 1.8 }}>{item.overview}</p>
            </div>

            {/* Details grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }} className="grid-2">

              {/* Responsibilities */}
              <div className="card" style={{ padding: '28px 32px' }}>
                <h3 style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '20px' }}>
                  Responsibilities
                </h3>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {item.responsibilities.map((r, j) => (
                    <li key={j} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                      <span style={{ color: 'var(--accent)', flexShrink: 0, marginTop: '3px', fontSize: '12px' }}>–</span>
                      <span style={{ fontSize: '14px', color: 'var(--text-2)', lineHeight: 1.7 }}>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right side */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

                {/* Technologies */}
                <div className="card" style={{ padding: '24px' }}>
                  <h3 style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '14px' }}>
                    {t('experience.techUsed')}
                  </h3>
                  <div className="tag-row">
                    {item.tech.map(tech => <span key={tech} className="badge">{tech}</span>)}
                  </div>
                </div>

                {/* What I learned */}
                <div className="card" style={{ padding: '24px', background: 'rgba(59,130,246,0.03)', borderColor: 'rgba(59,130,246,0.12)' }}>
                  <h3 style={{ fontSize: '13px', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '12px' }}>
                    What I Learned
                  </h3>
                  <p style={{ fontSize: '14px', color: 'var(--text-2)', lineHeight: 1.78 }}>{item.learned}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}
