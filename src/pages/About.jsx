import { useTranslation } from 'react-i18next'

export default function About() {
  const { t } = useTranslation()
  const services = t('about.services', { returnObjects: true })
  const softSkills = t('about.softSkillsList', { returnObjects: true })
  const langs = t('skills.languages', { returnObjects: true })
  const frameworks = t('skills.frameworks', { returnObjects: true })
  const tools = t('skills.tools', { returnObjects: true })

  return (
    <main className="page">
      <div className="container">
        <p className="pg-label">about</p>
        <h1 className="pg-title">{t('about.pageTitle')}</h1>
        <div className="sec-line" />

        <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: '64px', alignItems: 'start' }} className="grid-2">

          {/* LEFT */}
          <div>
            {/* Avatar */}
            <div style={{ width: '88px', height: '88px', borderRadius: '50%', overflow: 'hidden', border: '2px solid var(--border)', marginBottom: '24px', flexShrink: 0, position: 'relative' }}>
              <img
                src="/assets/images/profile.jpg"
                alt="Ibrahim Aloudah"
                onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex' }}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
              <div style={{ display: 'none', width: '100%', height: '100%', position: 'absolute', inset: 0, background: 'var(--card)', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '20px', color: 'var(--accent)' }}>IA</div>
            </div>

            <p style={{ fontSize: '18px', fontWeight: 600, color: 'var(--text)', marginBottom: '20px', lineHeight: 1.4 }}>
              {t('about.headline')}
            </p>

            {[t('about.bio1'), t('about.bio2'), t('about.bio3')].map((p, i) => (
              <p key={i} style={{ fontSize: '15px', color: 'var(--text-2)', lineHeight: 1.85, marginBottom: '16px' }}>{p}</p>
            ))}

            <div className="divider" />

            {/* Info table */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px 32px' }}>
              {Object.entries(t('about.info', { returnObjects: true })).map(([k, v]) => (
                <div key={k}>
                  <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-3)', letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: '3px' }}>{k}</div>
                  <div style={{ fontSize: '14px', color: 'var(--text-2)' }}>{v}</div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* What I Do */}
            <div>
              <h2 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text)', marginBottom: '14px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                {t('about.whatIDo')}
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {services.map((s, i) => (
                  <div key={i} className="card" style={{ padding: '20px' }}>
                    <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text)', marginBottom: '6px' }}>{s.title}</div>
                    <div style={{ fontSize: '13px', color: 'var(--text-2)', lineHeight: 1.7 }}>{s.description}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Soft skills */}
            <div>
              <h2 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text)', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                {t('about.softSkills')}
              </h2>
              <div className="tag-row">
                {softSkills.map(s => <span key={s} className="badge">{s}</span>)}
              </div>
            </div>
          </div>
        </div>

        {/* Skills section */}
        <div className="divider" style={{ marginTop: '56px' }} />
        <h2 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text)', marginBottom: '24px' }}>Technical Skills</h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          {[
            { label: 'Languages', items: langs },
            { label: 'Frameworks & Libraries', items: frameworks },
            { label: 'Tools', items: tools },
          ].map(group => (
            <div key={group.label}>
              <p style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '12px' }}>{group.label}</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))', gap: '8px' }}>
                {group.items.map(sk => (
                  <div key={sk.name} className="skill-chip">
                    {sk.icon ? <i className={sk.icon} style={{ fontSize: '24px' }} /> : (
                      <div style={{ width: '24px', height: '24px', borderRadius: '5px', background: 'var(--accent-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 700, color: 'var(--accent)' }}>
                        {sk.name.charAt(0)}
                      </div>
                    )}
                    {sk.name}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
