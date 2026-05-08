import { Link } from 'react-router-dom'

export default function DvPageLayout({ eyebrow, title, titleEm, badge, subtitle, children }) {
  return (
    <main style={{ background: 'var(--off-white)', minHeight: '100vh' }}>
      {/* Header */}
      <div className="dv-page-header" style={{ background: 'var(--dark)', color: '#fff', padding: '4rem 2.5rem 3.5rem' }}>
        <div style={{ maxWidth: 980, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-title)', fontSize: '.72rem', fontWeight: 700, letterSpacing: '.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,.4)', marginBottom: '1rem' }}>
              {eyebrow}
            </div>
            <h1 style={{ fontFamily: 'var(--font-title)', fontWeight: 900, fontSize: 'clamp(2.4rem, 6vw, 4.5rem)', textTransform: 'uppercase', letterSpacing: '-.02em', lineHeight: .95, marginBottom: '1.2rem' }}>
              {title}<br /><span style={{ color: 'var(--neon)' }}>{titleEm}</span>
            </h1>
            <div style={{ width: 48, height: 3, background: 'var(--neon)', marginBottom: '1rem' }} />
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '.95rem', color: 'rgba(255,255,255,.55)', maxWidth: 680, lineHeight: 1.7 }}>
              {subtitle}
            </p>
          </div>
          {badge && (
            <div style={{ fontFamily: 'var(--font-title)', fontSize: '.75rem', fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--neon)', border: '1px solid rgba(57,255,106,.3)', padding: '.4rem 1rem', borderRadius: 2, alignSelf: 'flex-start', marginTop: '.4rem' }}>
              {badge}
            </div>
          )}
        </div>
      </div>

      {/* Breadcrumb nav */}
      <div style={{ background: '#fff', borderBottom: '1px solid rgba(0,0,0,.06)', padding: '.8rem 2.5rem' }}>
        <div style={{ maxWidth: 980, margin: '0 auto', display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
          <Link to="/" style={{ fontFamily: 'var(--font-title)', fontSize: '.72rem', fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--plum)', display: 'inline-flex', alignItems: 'center', gap: '.4rem' }}>
            ← Accueil
          </Link>
          {[
            ['/cartographie','Cartographie'],
            ['/dataviz-outils','Outils'],
            ['/dataviz-acteurs','Acteurs'],
            ['/dataviz-cibles-valeurs','Cibles'],
            ['/dataviz-financeurs','Financeurs'],
          ].map(([to, label]) => (
            <Link key={to} to={to} style={{ fontFamily: 'var(--font-title)', fontSize: '.72rem', fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: 'rgba(0,0,0,.35)', transition: 'color .2s' }}
              onMouseEnter={e => e.target.style.color = 'var(--blue)'}
              onMouseLeave={e => e.target.style.color = 'rgba(0,0,0,.35)'}>
              {label}
            </Link>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 980, margin: '0 auto', padding: '3rem 2.5rem 5rem' }}>
        {children}
      </div>
    </main>
  )
}
