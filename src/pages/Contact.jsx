import { useTranslation } from 'react-i18next'

export default function Contact() {
  const { t } = useTranslation()

  const email = t('contact.emailValue')
  const links = [
    { label: t('contact.email'), value: email, href: `https://mail.google.com/mail/?view=cm&to=${email}`, icon: <MailIcon />, ext: true },
    { label: t('contact.phone'), value: t('contact.phoneValue'), href: `tel:${t('contact.phoneValue').replace(/\s/g, '')}`, icon: <PhoneIcon /> },
    { label: 'LinkedIn', value: 'linkedin.com/in/ibrahim-aloudah', href: 'https://linkedin.com/in/ibrahim-aloudah', icon: <LIIcon />, ext: true },
    { label: 'GitHub', value: 'github.com/IbrahimSWE', href: 'https://github.com/IbrahimSWE', icon: <GHIcon />, ext: true },
  ]

  return (
    <main className="page">
      <div className="container">
        <p className="pg-label">contact</p>
        <h1 className="pg-title">{t('contact.pageTitle')}</h1>
        <div className="sec-line" />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 0.8fr', gap: '56px', alignItems: 'start' }} className="grid-2">

          <div>
            <p style={{ fontSize: '15px', color: 'var(--text-2)', lineHeight: 1.8, marginBottom: '12px' }}>
              {t('contact.intro')}
            </p>
            <p style={{ fontSize: '13px', color: 'var(--text-3)', marginBottom: '40px' }}>
              {t('contact.response')}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {links.map((l, i) => (
                <a
                  key={i}
                  href={l.href}
                  target={l.ext ? '_blank' : undefined}
                  rel="noreferrer"
                  className="card"
                  style={{
                    display: 'flex', alignItems: 'center', gap: '16px',
                    padding: '18px 22px', textDecoration: 'none',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={e => { const rtl = document.documentElement.dir === 'rtl'; e.currentTarget.style.borderColor = 'var(--border-h)'; e.currentTarget.style.transform = `translateX(${rtl ? '-4px' : '4px'})` }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'none' }}
                >
                  <div style={{
                    width: '40px', height: '40px', borderRadius: '8px',
                    background: 'var(--bg)', border: '1px solid var(--border)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'var(--text-2)', flexShrink: 0,
                  }}>
                    {l.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '2px' }}>{l.label}</p>
                    <p style={{ fontSize: '14px', color: 'var(--text)', fontWeight: 500 }}>{l.value}</p>
                  </div>
                  <ArrowIcon />
                </a>
              ))}
            </div>
          </div>

          {/* Right side info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="card" style={{ padding: '24px' }}>
              <h3 style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text)', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '14px' }}>Quick Info</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  { label: 'Location', value: 'Hail, Saudi Arabia' },
                  { label: 'Availability', value: 'Open to opportunities' },
                  { label: 'Languages', value: 'Arabic · English' },
                  { label: 'Response time', value: 'Within 24 hours' },
                ].map(item => (
                  <div key={item.label}>
                    <div style={{ fontSize: '11px', color: 'var(--text-3)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '2px' }}>{item.label}</div>
                    <div style={{ fontSize: '14px', color: 'var(--text-2)' }}>{item.value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card" style={{ padding: '24px', background: 'rgba(59,130,246,0.03)', borderColor: 'rgba(59,130,246,0.12)' }}>
              <p style={{ fontSize: '14px', color: 'var(--text-2)', lineHeight: 1.75 }}>
                Whether you have a role to discuss, a project to collaborate on, or just want to connect — don't hesitate to reach out.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

const MailIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 7l10 7 10-7"/></svg>
const PhoneIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.02 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.13 1 .39 1.97.76 2.9a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.93.37 1.9.63 2.9.76A2 2 0 0122 14.92z"/></svg>
const LIIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
const GHIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
const ArrowIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--text-3)" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
