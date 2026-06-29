import { useState } from 'react'
import { useTranslation } from 'react-i18next'

export default function Projects() {
  const { t } = useTranslation()
  const projects = t('projects.items', { returnObjects: true })
  const [active, setActive] = useState(null)

  return (
    <main className="page">
      <div className="container">
        <p className="pg-label">projects</p>
        <h1 className="pg-title">{t('projects.pageTitle')}</h1>
        <p className="pg-subtitle">{t('projects.pageSubtitle')}</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {projects.map((p, i) => (
            <ProjectCard
              key={p.id}
              project={p}
              index={i}
              t={t}
              expanded={active === p.id}
              onToggle={() => setActive(active === p.id ? null : p.id)}
            />
          ))}
        </div>
      </div>
    </main>
  )
}

function ProjectCard({ project, index, t, expanded, onToggle }) {
  return (
    <div className="card card-accent" style={{ overflow: 'hidden' }}>
      {/* Header — always visible */}
      <div style={{ padding: '28px 32px', cursor: 'pointer' }} onClick={onToggle}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px', flexWrap: 'wrap' }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px', flexWrap: 'wrap' }}>
              <span style={{ fontFamily: 'monospace', fontSize: '11px', fontWeight: 700, color: 'var(--text-3)' }}>
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="badge badge-accent">{project.role}</span>
              <span style={{ fontSize: '12px', color: 'var(--text-3)' }}>{project.year}</span>
              {project.live && (
                <a href={project.live} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: '#22c55e', textDecoration: 'none' }}>
                  <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#22c55e', flexShrink: 0 }} />
                  Live
                </a>
              )}
            </div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text)', marginBottom: '4px', letterSpacing: '-0.3px' }}>
              {project.name}
            </h2>
            <p style={{ fontSize: '13px', color: 'var(--text-3)', marginBottom: '12px' }}>{project.subtitle}</p>
            <p style={{ fontSize: '14px', color: 'var(--text-2)', lineHeight: 1.7 }}>{project.summary}</p>
          </div>

          {/* Expand toggle */}
          <div style={{
            width: '32px', height: '32px', borderRadius: '8px',
            border: '1px solid var(--border)', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            color: 'var(--text-3)', flexShrink: 0,
            transform: expanded ? 'rotate(45deg)' : 'none',
            transition: 'transform 0.2s',
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          </div>
        </div>

        {/* Tech tags always shown */}
        <div className="tag-row" style={{ marginTop: '16px' }}>
          {project.tech.map(t => <span key={t} className="badge">{t}</span>)}
        </div>
      </div>

      {/* Expanded detail */}
      {expanded && (
        <div style={{ borderTop: '1px solid var(--border)', padding: '32px', background: 'rgba(0,0,0,0.15)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }} className="grid-2">

            {/* Left col */}
            <div>
              <Section title="The Problem">
                <p style={{ fontSize: '14px', color: 'var(--text-2)', lineHeight: 1.75 }}>{project.problem}</p>
              </Section>
              <Section title="The Solution">
                <p style={{ fontSize: '14px', color: 'var(--text-2)', lineHeight: 1.75 }}>{project.solution}</p>
              </Section>
              <Section title={t('projects.myRole')}>
                <p style={{ fontSize: '14px', color: 'var(--text-2)', lineHeight: 1.75 }}>{project.myContribution}</p>
              </Section>
              {project.supervisor && (
                <p style={{ fontSize: '13px', color: 'var(--text-3)', fontStyle: 'italic', marginTop: '12px' }}>
                  {project.supervisor}
                </p>
              )}
            </div>

            {/* Right col */}
            <div>
              <Section title={t('projects.highlights')}>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px', listStyle: 'none' }}>
                  {project.highlights.map((h, i) => (
                    <li key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                      <span style={{ color: 'var(--accent)', flexShrink: 0, marginTop: '2px', fontSize: '14px' }}>✓</span>
                      <span style={{ fontSize: '14px', color: 'var(--text-2)', lineHeight: 1.6 }}>{h}</span>
                    </li>
                  ))}
                </ul>
              </Section>

            </div>
          </div>

          {/* Links */}
          <div style={{ display: 'flex', gap: '10px', marginTop: '28px', paddingTop: '24px', borderTop: '1px solid var(--border)', flexWrap: 'wrap' }}>
            {project.live && (
              <a href={project.live} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">
                <ExtIcon /> {t('projects.liveDemo')}
              </a>
            )}
            <a href={project.github} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">
              <GHIcon /> {t('projects.viewCode')}
            </a>
          </div>
        </div>
      )}
    </div>
  )
}

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: '24px' }}>
      <h3 style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text)', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '10px' }}>{title}</h3>
      {children}
    </div>
  )
}

const ExtIcon = () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/></svg>
const GHIcon = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
