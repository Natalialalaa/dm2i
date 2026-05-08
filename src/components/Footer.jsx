import { Link, useLocation } from 'react-router-dom'

export default function Footer() {
  const location = useLocation()
  const isHome = location.pathname === '/'

  function handleAnchor(e, to) {
    if (to.startsWith('/#') && isHome) {
      e.preventDefault()
      document.getElementById(to.slice(2))?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer style={{ background: 'var(--dark)', color: 'rgba(255,255,255,.45)', padding: 0 }}>
      <div style={{
        maxWidth: 980, margin: '0 auto',
        display: 'grid', gridTemplateColumns: '1.6fr 1fr 1fr',
        gap: '3rem', padding: '3.2rem 2.5rem 2.8rem',
        borderBottom: '1px solid rgba(255,255,255,.07)',
      }} className="footer-main-grid">
        {/* Brand */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <Link to="/" style={{
            fontFamily: 'var(--font-title)', fontWeight: 900,
            fontSize: '1.5rem', letterSpacing: '.06em',
            color: 'rgba(255,255,255,.6)', textTransform: 'uppercase',
          }}>
            DM<span style={{ color: 'var(--neon)' }}>2</span>i
          </Link>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '.83rem', color: 'rgba(255,255,255,.38)', lineHeight: 1.65, maxWidth: 260 }}>
            Un programme de recherche sur les données musicales, l'IA et les nouvelles formes d'indépendance dans la filière musicale française.
          </p>
          <a href="mailto:contact@dm2i.fr" style={{
            display: 'inline-flex', alignItems: 'center', gap: '.5rem',
            fontFamily: 'var(--font-title)', fontWeight: 700, fontSize: '.76rem',
            letterSpacing: '.1em', textTransform: 'uppercase',
            color: 'var(--neon)', borderBottom: '1px solid rgba(57,255,106,.28)',
            paddingBottom: 2, transition: 'border-color .2s', marginTop: '.3rem',
          }}>
            ✉ Nous contacter
          </a>
        </div>

        {/* Navigation */}
        <div>
          <h4 style={{ fontFamily: 'var(--font-title)', fontSize: '.7rem', fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', color: 'rgba(255,255,255,.28)', marginBottom: '1rem' }}>
            Navigation
          </h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '.5rem' }}>
            {[['/#about','Le projet'],['/#explorer','Découvertes'],['/#axes','Nos angles'],['/#chaine','La filière'],['/#partners','Partenaires']].map(([href, label]) => (
              <li key={href}>
                <Link to={href} onClick={e => handleAnchor(e, href)} style={{ fontFamily: 'var(--font-title)', fontSize: '.86rem', fontWeight: 600, letterSpacing: '.04em', color: 'rgba(255,255,255,.5)', transition: 'color .18s' }}
                  onMouseEnter={e => e.target.style.color = '#fff'}
                  onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,.5)'}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Résultats */}
        <div>
          <h4 style={{ fontFamily: 'var(--font-title)', fontSize: '.7rem', fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', color: 'rgba(255,255,255,.28)', marginBottom: '1rem' }}>
            Résultats
          </h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '.5rem' }}>
            {[
              ['/cartographie','Cartographie interactive'],
              ['/dataviz-outils','Outils & création'],
              ['/dataviz-acteurs','Pouvoir & plateformes'],
              ['/dataviz-cibles-valeurs','Usages & publics'],
              ['/dataviz-financeurs','Investissements'],
            ].map(([href, label]) => (
              <li key={href}>
                <Link to={href} style={{ fontFamily: 'var(--font-title)', fontSize: '.86rem', fontWeight: 600, letterSpacing: '.04em', color: 'rgba(255,255,255,.5)', transition: 'color .18s' }}
                  onMouseEnter={e => e.target.style.color = '#fff'}
                  onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,.5)'}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ maxWidth: 980, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', padding: '1.3rem 2.5rem' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '.65rem', letterSpacing: '.06em', color: 'rgba(255,255,255,.22)', textTransform: 'uppercase' }}>
          © 2025 DM2i — Données Musicales, IA &amp; (In)dépendance
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '.45rem', flexWrap: 'wrap' }}>
          <span style={{ fontFamily: 'var(--font-title)', fontSize: '.66rem', fontWeight: 600, letterSpacing: '.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,.22)' }}>Site réalisé par</span>
          <span style={{ color: 'rgba(255,255,255,.1)' }}>—</span>
          {[
            ['https://www.linkedin.com/in/priscilla-natalia','Priscilla Natalia'],
            ['https://www.linkedin.com/in/laura-cocq-duche','Laura Cocq–Duché'],
            ['https://www.linkedin.com/in/marine-louis','Marine Louis'],
            ['https://www.linkedin.com/in/fanta-kouyate','Fanta Kouyaté'],
          ].map(([href, name], i) => (
            <span key={href} style={{ display: 'inline-flex', alignItems: 'center', gap: '.45rem' }}>
              {i > 0 && <span style={{ color: 'rgba(255,255,255,.1)', fontSize: '.58rem' }}>•</span>}
              <a href={href} target="_blank" rel="noopener" style={{ fontSize: '.76rem', color: 'rgba(255,255,255,.35)', transition: 'color .18s' }}
                onMouseEnter={e => e.target.style.color = 'rgba(255,255,255,.72)'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,.35)'}>
                {name}
              </a>
            </span>
          ))}
        </div>
        <button className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <span className="arr">↑</span> Haut de page
        </button>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-main-grid { grid-template-columns: 1fr !important; gap: 2rem !important; }
        }
      `}</style>
    </footer>
  )
}
