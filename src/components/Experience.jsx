import { useTranslation } from 'react-i18next'

export default function Experience() {
  const { t } = useTranslation()
  const items = t('experience.items', { returnObjects: true })

  return (
    <section id="experience">
      <div className="container">
        <p className="sec-label">04 / experience</p>
        <h2 className="sec-title">{t('experience.title')} <span>{t('experience.titleAccent')}</span></h2>
        <div className="sec-line" />

        <div style={{ position: 'relative', paddingInlineStart: '28px' }}>
          {/* Line */}
          <div style={{
            position: 'absolute',
            insetInlineStart: 0,
            top: 0,
            bottom: 0,
            width: '1px',
            background: 'var(--border)',
          }} />

          {items.map((item, i) => (
            <div key={i} style={{ position: 'relative', marginBottom: i < items.length - 1 ? '40px' : 0 }}>
              {/* Dot */}
              <div style={{
                position: 'absolute',
                insetInlineStart: '-34px',
                top: '22px',
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                background: 'var(--accent)',
                border: '2px solid var(--surface)',
              }} />

              <div className="card" style={{ padding: '28px 32px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px', marginBottom: '12px' }}>
                  <div>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text)', marginBottom: '4px' }}>
                      {item.role}
                    </h3>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                      <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--accent)' }}>{item.company}</span>
                      <span style={{ color: 'var(--border-hover)', fontSize: '12px' }}>·</span>
                      <span style={{ fontSize: '13px', color: 'var(--text-3)' }}>{item.location}</span>
                    </div>
                  </div>
                  <span style={{
                    fontSize: '12px',
                    fontWeight: 500,
                    color: 'var(--text-3)',
                    background: 'var(--card)',
                    border: '1px solid var(--border)',
                    padding: '4px 12px',
                    borderRadius: '6px',
                    whiteSpace: 'nowrap',
                  }}>
                    {item.period}
                  </span>
                </div>

                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '16px' }}>
                  {item.points.map((point, j) => (
                    <li key={j} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                      <span style={{ color: 'var(--accent)', fontSize: '16px', flexShrink: 0, lineHeight: '1.5' }}>–</span>
                      <span style={{ fontSize: '14px', color: 'var(--text-2)', lineHeight: 1.7 }}>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
