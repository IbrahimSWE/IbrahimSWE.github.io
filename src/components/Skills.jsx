import { useState } from 'react'
import { useTranslation } from 'react-i18next'

const skillsData = {
  languages: [
    { name: 'Python', icon: 'devicon-python-plain colored' },
    { name: 'PHP', icon: 'devicon-php-plain colored' },
    { name: 'JavaScript', icon: 'devicon-javascript-plain colored' },
    { name: 'Java', icon: 'devicon-java-plain colored' },
    { name: 'HTML5', icon: 'devicon-html5-plain colored' },
    { name: 'CSS3', icon: 'devicon-css3-plain colored' },
    { name: 'MySQL', icon: 'devicon-mysql-plain colored' },
  ],
  frameworks: [
    { name: 'Laravel', icon: 'devicon-laravel-plain colored' },
    { name: 'React', icon: 'devicon-react-original colored' },
    { name: 'Bootstrap', icon: 'devicon-bootstrap-plain colored' },
  ],
  design: [
    { name: 'UI/UX Design', icon: 'devicon-figma-plain colored' },
    { name: 'Responsive Design', icon: 'devicon-css3-plain colored' },
  ],
  engineering: [
    { name: 'Git', icon: 'devicon-git-plain colored' },
    { name: 'GitHub', icon: 'devicon-github-original' },
    { name: 'OOP', icon: null },
    { name: 'Agile', icon: null },
    { name: 'SDLC', icon: null },
    { name: 'Software Architecture', icon: null },
    { name: 'Software Testing', icon: null },
    { name: 'Project Management', icon: null },
  ],
  soft: [
    { name: 'Team Leadership', icon: null },
    { name: 'Attention to Detail', icon: null },
    { name: 'Problem Solving', icon: null },
    { name: 'Self-Development', icon: null },
  ],
}

export default function Skills() {
  const { t } = useTranslation()
  const [active, setActive] = useState('languages')

  const tabs = [
    { key: 'languages', label: t('skills.languages') },
    { key: 'frameworks', label: t('skills.frameworks') },
    { key: 'design', label: t('skills.design') },
    { key: 'engineering', label: t('skills.engineering') },
    { key: 'soft', label: t('skills.soft') },
  ]

  return (
    <section id="skills">
      <div className="container">
        <p className="sec-label">02 / skills</p>
        <h2 className="sec-title">{t('skills.title')} <span>{t('skills.titleAccent')}</span></h2>
        <div className="sec-line" />

        {/* Tabs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '36px' }}>
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActive(tab.key)}
              style={{
                padding: '7px 16px',
                borderRadius: '6px',
                border: `1px solid ${active === tab.key ? 'var(--accent-border)' : 'var(--border)'}`,
                background: active === tab.key ? 'var(--accent-dim)' : 'transparent',
                color: active === tab.key ? 'var(--accent)' : 'var(--text-2)',
                fontFamily: 'var(--font)',
                fontSize: '13px',
                fontWeight: active === tab.key ? 600 : 400,
                cursor: 'pointer',
                transition: 'all 0.15s ease',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))',
          gap: '10px',
        }}>
          {skillsData[active].map(skill => (
            <div
              key={skill.name}
              className="card"
              style={{ padding: '20px 14px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', cursor: 'default' }}
            >
              {skill.icon
                ? <i className={skill.icon} style={{ fontSize: '28px' }} />
                : (
                  <div style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '6px',
                    background: 'var(--accent-dim)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <span style={{ fontSize: '13px', color: 'var(--accent)', fontWeight: 700 }}>
                      {skill.name.charAt(0)}
                    </span>
                  </div>
                )
              }
              <span style={{ fontSize: '12px', color: 'var(--text-2)', fontWeight: 500, textAlign: 'center', lineHeight: 1.3 }}>
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
