import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const NAV_LINKS = [
  { to: '/#about',     label: 'Le projet' },
  { to: '/#explorer',  label: 'Découvertes' },
  { to: '/#axes',      label: 'Nos angles' },
  { to: '/#chaine',    label: 'La filière' },
  { to: '/#partners',  label: 'Partenaires' },
]

const DV_LINKS = [
  { to: '/cartographie',           label: 'Cartographie' },
  { to: '/dataviz-acteurs',        label: 'Acteurs' },
  { to: '/dataviz-cibles-valeurs', label: 'Cibles' },
  { to: '/dataviz-financeurs',     label: 'Financeurs' },
  { to: '/dataviz-outils',         label: 'Outils' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => { setOpen(false) }, [location])

  const links = isHome ? NAV_LINKS : DV_LINKS

  function handleAnchor(e, to) {
    if (to.startsWith('/#')) {
      if (isHome) {
        e.preventDefault()
        const id = to.slice(2)
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: 'var(--blue)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 2.5rem', height: 54,
      borderBottom: scrolled ? '2px solid var(--blue-mid)' : '2px solid transparent',
      transition: 'border-color .3s',
    }}>
      {/* Logo */}
      <Link to="/" style={{ display: 'flex', alignItems: 'center' }}>
        <span style={{
          fontFamily: 'var(--font-title)', fontWeight: 900,
          fontSize: '1.25rem', letterSpacing: '.06em',
          color: '#fff', textTransform: 'uppercase',
        }}>
          DM<span style={{ color: 'var(--neon)' }}>2</span>i
        </span>
      </Link>

      {/* Desktop links */}
      <ul style={{
        display: 'flex', gap: '2rem', listStyle: 'none',
        '@media(max-width:840px)': { display: 'none' },
      }} className="nav-ul">
        {links.map(l => (
          <li key={l.to}>
            <Link
              to={l.to}
              onClick={(e) => handleAnchor(e, l.to)}
              style={{
                fontFamily: 'var(--font-title)', fontWeight: 600,
                fontSize: '.85rem', letterSpacing: '.08em',
                textTransform: 'uppercase', color: 'rgba(255,255,255,.6)',
                transition: 'color .2s',
              }}
              onMouseEnter={e => e.target.style.color = '#fff'}
              onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,.6)'}
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>

      {/* Hamburger */}
      <button
        onClick={() => setOpen(o => !o)}
        aria-label="Menu"
        style={{
          display: 'none', flexDirection: 'column', gap: 5,
          cursor: 'pointer', border: 'none', background: 'none', padding: 4,
        }}
        className="hamburger-btn"
      >
        {[0,1,2].map(i => (
          <span key={i} style={{ width: 22, height: 2, background: '#fff', display: 'block',
            transition: 'transform .2s, opacity .2s',
            transform: open && i === 0 ? 'translateY(7px) rotate(45deg)' : open && i === 2 ? 'translateY(-7px) rotate(-45deg)' : 'none',
            opacity: open && i === 1 ? 0 : 1,
          }}/>
        ))}
      </button>

      {/* Mobile menu */}
      {open && (
        <div style={{
          position: 'absolute', top: 54, left: 0, right: 0,
          background: 'var(--blue)', padding: '1rem 1.5rem',
          display: 'flex', flexDirection: 'column', gap: '1rem',
          borderTop: '1px solid rgba(255,255,255,.1)', zIndex: 99,
        }}>
          {links.map(l => (
            <Link
              key={l.to} to={l.to}
              onClick={(e) => { handleAnchor(e, l.to); setOpen(false) }}
              style={{
                fontFamily: 'var(--font-title)', fontWeight: 700,
                fontSize: '.95rem', letterSpacing: '.08em',
                textTransform: 'uppercase', color: 'rgba(255,255,255,.8)',
              }}
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 840px) {
          .nav-ul { display: none !important; }
          .hamburger-btn { display: flex !important; }
        }
      `}</style>
    </nav>
  )
}
