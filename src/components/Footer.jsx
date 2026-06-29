import { NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function Footer() {
  const { t } = useTranslation()
  return (
    <footer style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)', padding: '28px 0' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <NavLink to="/" style={{ textDecoration: 'none', fontWeight: 700, fontSize: '15px', color: 'var(--text)' }}>
          Ibrahim<span style={{ color: 'var(--accent)' }}>.</span>
        </NavLink>
        <span style={{ fontSize: '13px', color: 'var(--text-3)' }}>© 2026 Ibrahim Aloudah</span>
      </div>
    </footer>
  )
}
