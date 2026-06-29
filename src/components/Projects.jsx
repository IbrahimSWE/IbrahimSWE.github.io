import { useTranslation } from 'react-i18next'

export default function Projects() {
  const { t } = useTranslation()
  const projects = t('projects.items', { returnObjects: true })

  return (
    <section id="projects" style={{ background: 'var(--surface)' }}>
      <div className="container">
        <p className="sec-label">03 / projects</p>
        <h2 className="sec-title">{t('projects.title')} <span>{t('projects.titleAccent')}</span></h2>
        <div className="sec-line" />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} t={t} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project, index, t }) {
  return (
    <div className="card" style={{ padding: '32px 36px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '32px', alignItems: 'start' }}>

        <div>
          {/* Top row */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
            <span style={{
              fontFamily: 'monospace',
              fontSize: '11px',
              fontWeight: 600,
              color: 'var(--text-3)',
              letterSpacing: '1px',
            }}>
              {String(index + 1).padStart(2, '0')}
            </span>
            <span style={{
              padding: '3px 9px',
              background: 'rgba(59,130,246,0.07)',
              border: '1px solid rgba(59,130,246,0.15)',
              borderRadius: '5px',
              fontSize: '11px',
              fontWeight: 600,
              color: 'var(--accent)',
            }}>
              {project.role}
            </span>
            <span style={{ fontSize: '12px', color: 'var(--text-3)' }}>{project.year}</span>
          </div>

          {/* Name */}
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text)', marginBottom: '4px', letterSpacing: '-0.3px' }}>
            {project.name}
          </h3>
          <p style={{ fontSize: '13px', color: 'var(--text-3)', marginBottom: '14px', fontWeight: 500 }}>
            {project.subtitle}
          </p>

          {/* Description */}
          <p style={{ fontSize: '14px', color: 'var(--text-2)', lineHeight: 1.75, marginBottom: '20px' }}>
            {project.description}
          </p>

          {/* Tech */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {project.tech.map(tech => (
              <span key={tech} className="badge">{tech}</span>
            ))}
          </div>
        </div>

        {/* Links */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', paddingTop: '28px' }}>
          {project.live && (
            <a href={project.live} target="_blank" rel="noreferrer" className="btn btn-primary" style={{ fontSize: '13px', whiteSpace: 'nowrap' }}>
              <ExternalIcon />
              {t('projects.liveDemo')}
            </a>
          )}
          <a href={project.github} target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ fontSize: '13px', whiteSpace: 'nowrap' }}>
            <GitHubIcon />
            {t('projects.viewCode')}
          </a>
        </div>
      </div>
    </div>
  )
}

const ExternalIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/>
  </svg>
)

const GitHubIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
)
