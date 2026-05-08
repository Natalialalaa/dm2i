import { useEffect, useRef } from 'react'
import DvPageLayout from '../components/DvPageLayout'
import { OUTILS_RAW, CATS, COLORS, MOD_DATA } from '../data/outils'

function buildCumulative() {
  const years = []
  for (let y = 2001; y <= 2025; y++) years.push(y)
  const running = {}
  CATS.forEach(c => running[c] = 0)
  const cum = {}
  years.forEach(yr => {
    OUTILS_RAW.forEach(d => { if (d.year === yr) d.types.forEach(t => { if (running[t] !== undefined) running[t]++ }) })
    cum[yr] = {}; CATS.forEach(c => cum[yr][c] = running[c])
  })
  return { years, cum }
}

function LineChart() {
  const svgRef = useRef(null)
  const tooltipRef = useRef(null)

  useEffect(() => {
    const svg = svgRef.current; const tt = tooltipRef.current
    if (!svg || !tt) return
    const { years, cum } = buildCumulative()
    const W=900,H=340,mL=46,mR=90,mT=20,mB=44
    const cW=W-mL-mR, cH=H-mT-mB, maxV=40

    const xp = y => mL+((y-2001)/(2025-2001))*cW
    const yp = v => mT+cH-(v/maxV)*cH

    let html = ''
    for (let v=0;v<=40;v+=10) {
      html += `<line x1="${mL}" y1="${yp(v)}" x2="${W-mR}" y2="${yp(v)}" stroke="rgba(37,67,150,.07)" stroke-width="1"/>`
      html += `<text x="${mL-8}" y="${yp(v)+4}" text-anchor="end" font-family="'Barlow Condensed',sans-serif" font-size="11" font-weight="600" fill="#bbb">${v}</text>`
    }
    ;[2001,2005,2010,2015,2016,2018,2020,2022,2024,2025].forEach(yr => {
      const x = xp(yr)
      html += `<line x1="${x}" y1="${mT}" x2="${x}" y2="${mT+cH}" stroke="rgba(37,67,150,.06)" stroke-width="1" stroke-dasharray="3,4"/>`
      html += `<text x="${x}" y="${H-8}" text-anchor="middle" font-family="'Barlow Condensed',sans-serif" font-size="10" font-weight="600" fill="#bbb">${yr}</text>`
    })

    CATS.forEach(cat => {
      const color = COLORS[cat]
      const pts = years.map(y => ({ x:xp(y), y:yp(cum[y][cat]) }))
      let area = `M ${pts[0].x},${yp(0)}`
      pts.forEach(p => area += ` L ${p.x},${p.y}`)
      area += ` L ${pts[pts.length-1].x},${yp(0)} Z`
      html += `<path d="${area}" fill="${color}" fill-opacity="0.07"/>`
      let line = `M ${pts[0].x},${pts[0].y}`
      pts.forEach((p,i) => { if(i>0) line += ` L ${p.x},${p.y}` })
      html += `<path d="${line}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`
      const last = pts[pts.length-1]; const lv = cum[2025][cat]
      if (lv > 0) {
        html += `<circle cx="${last.x}" cy="${last.y}" r="5" fill="${color}" stroke="#fff" stroke-width="2"/>`
        html += `<text x="${last.x+10}" y="${last.y+5}" fill="${color}" font-family="'Barlow Condensed',sans-serif" font-size="18" font-weight="900">${lv}</text>`
      }
    })

    const x2016 = xp(2016)
    html += `<line x1="${x2016}" y1="${mT}" x2="${x2016}" y2="${mT+cH}" stroke="#3F73EB" stroke-width="1.5" opacity="0.5" stroke-dasharray="4,3"/>`
    html += `<rect x="${x2016+4}" y="${mT+4}" width="116" height="22" rx="11" fill="rgba(63,115,235,.1)" stroke="rgba(63,115,235,.25)" stroke-width="1"/>`
    html += `<text x="${x2016+62}" y="${mT+18}" text-anchor="middle" fill="#3F73EB" font-family="'Barlow Condensed',sans-serif" font-size="10" font-weight="700" letter-spacing="1.5">↗ TOURNANT 2016</text>`

    years.forEach(yr => {
      const x = xp(yr)-cW/years.length/2
      html += `<rect x="${x}" y="${mT}" width="${cW/years.length}" height="${cH}" fill="transparent" class="hz" data-year="${yr}" style="cursor:crosshair"/>`
    })
    html += `<line id="cline" x1="0" y1="${mT}" x2="0" y2="${mT+cH}" stroke="rgba(37,67,150,.3)" stroke-width="1" stroke-dasharray="3,3" opacity="0" pointer-events="none"/>`
    svg.innerHTML = html

    svg.querySelectorAll('.hz').forEach(r => {
      r.addEventListener('mouseenter', e => {
        const yr = +r.getAttribute('data-year')
        const cl = svg.getElementById('cline')
        if (cl) { cl.setAttribute('x1',xp(yr)); cl.setAttribute('x2',xp(yr)); cl.setAttribute('opacity','1') }
        let h = `<div style="font-family:'Barlow Condensed',sans-serif;font-weight:900;font-size:1rem;margin-bottom:.4rem">${yr}</div>`
        CATS.forEach(c => { const v=cum[yr][c]; if(v>0) h+=`<div style="display:flex;justify-content:space-between;gap:1rem;font-size:.78rem;padding:.2rem 0"><span style="color:${COLORS[c]}">${c}</span><span>${v}</span></div>` })
        const launched = OUTILS_RAW.filter(d=>d.year===yr&&d.types.length>0).map(d=>d.name)
        if (launched.length) h += `<div style="font-size:.72rem;color:#aaa;margin-top:.4rem;border-top:1px solid rgba(255,255,255,.1);padding-top:.4rem">${launched.join(' · ')}</div>`
        tt.innerHTML = h; tt.style.opacity = '1'
      })
      r.addEventListener('mousemove', e => { tt.style.left=(e.clientX+16)+'px'; tt.style.top=(e.clientY-20)+'px' })
      r.addEventListener('mouseleave', () => { tt.style.opacity='0'; const cl=svg.getElementById('cline'); if(cl) cl.setAttribute('opacity','0') })
    })
  }, [])

  return (
    <div style={{ position:'relative' }}>
      <svg ref={svgRef} viewBox="0 0 900 340" style={{ width:'100%', height:'auto', overflow:'visible' }} />
      <div ref={tooltipRef} className="viz-tooltip" style={{ position:'fixed', zIndex:1000, background:'var(--dark)', color:'#fff', padding:'.75rem 1rem', borderRadius:3, pointerEvents:'none', opacity:0, transition:'opacity .15s', maxWidth:260, borderTop:'2px solid var(--neon)', boxShadow:'0 8px 32px rgba(0,0,0,.4)' }} />
    </div>
  )
}

export default function DatavizOutils() {
  return (
    <DvPageLayout
      eyebrow="DM2i · Programme de recherche · Visualisation 1 sur 4"
      title="L'EXPLOSION DES"
      titleEm="OUTILS IA MUSICAUX"
      badge={`${OUTILS_RAW.length} outils analysés`}
      subtitle="Chronologie de l'essor des outils d'IA musicale : génération, transformation, traitement et distribution. Corpus DM2i, IUT Bordeaux Montaigne, 2025."
    >
      {/* Intro box */}
      <div className="intro-box">
        <strong>Comment lire cette visualisation ?</strong> Chaque ligne représente l'évolution cumulative d'une <strong>catégorie d'outils IA musicaux</strong> depuis 2001. Les chiffres à droite indiquent le total en 2025. Survolez le graphique pour voir les outils lancés chaque année.
      </div>

      {/* Section 1 — Timeline */}
      <div className="section-hd">
        <div className="section-title">Évolution chronologique des outils IA musicaux</div>
        <div className="section-explain">Nombre cumulatif d'outils par catégorie, de 2001 à 2025. Le tournant 2016 marque l'accélération de la génération automatique.</div>
      </div>

      {/* Legend */}
      <div style={{ display:'flex', flexWrap:'wrap', gap:'.6rem', marginBottom:'1rem' }}>
        {CATS.map(c => (
          <div key={c} style={{ display:'flex', alignItems:'center', gap:'.4rem', fontFamily:'var(--font-title)', fontSize:'.78rem', fontWeight:700, letterSpacing:'.06em', textTransform:'uppercase', color:'var(--grey)' }}>
            <div style={{ width:10, height:10, borderRadius:'50%', background:COLORS[c], flexShrink:0 }} />
            {c}
          </div>
        ))}
      </div>

      <div className="panel p-rose">
        <div className="panel-label">{OUTILS_RAW.length} outils · 2001–2025</div>
        <div className="panel-title">Croissance cumulative par catégorie</div>
        <LineChart />
      </div>

      <div className="source-block">
        <span>📁</span>
        <div><strong>Source :</strong> data_service.json, corpus DM2i — IUT Bordeaux Montaigne, 2025 ({OUTILS_RAW.length} outils). Champs : <em>types</em>, <em>mod</em>, <em>year</em>.</div>
      </div>

      {/* Section 2 — Modalités + KPIs */}
      <div className="section-hd" style={{ marginTop:'2.5rem' }}>
        <div className="section-title">Pour aller plus loin</div>
      </div>

      <div className="grid2">
        <div className="panel p-blue">
          <div className="panel-label">Modalités de traitement</div>
          <div className="panel-title">Comment l'IA travaille le son</div>
          <div className="panel-explain" style={{ fontSize:'.85rem', color:'var(--grey)', marginBottom:'1rem' }}>Nombre d'outils utilisant chaque modalité — un outil peut en combiner plusieurs.</div>
          {MOD_DATA.map(m => (
            <div key={m.name} style={{ marginBottom:'.8rem' }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', marginBottom:'.3rem' }}>
                <span style={{ fontFamily:'var(--font-title)', fontSize:'.82rem', fontWeight:700, letterSpacing:'.04em', color:'var(--grey)' }}>{m.name}</span>
                <span style={{ fontFamily:'var(--font-mono)', fontSize:'.9rem', fontWeight:700, color:m.color }}>{m.n}<span style={{ fontFamily:'var(--font-body)', fontSize:11, color:'#999', marginLeft:4 }}>outils</span></span>
              </div>
              <div style={{ height:6, background:'rgba(0,0,0,.07)', borderRadius:3, overflow:'hidden' }}>
                <div style={{ height:'100%', width:`${m.pct}%`, borderRadius:3, background:m.color, transition:'width .8s cubic-bezier(.4,0,.2,1)' }} />
              </div>
            </div>
          ))}
        </div>

        <div className="panel p-rose">
          <div className="panel-label">Mise en contexte · Industrie musicale</div>
          <div className="panel-title">L'impact de l'IA en chiffres</div>
          {[
            { num:'97%', color:'var(--plum)', text:"des auditeur·rices <strong>ne distinguent pas</strong> une musique générée par IA d'une musique humaine" },
            { num:'50 000', color:'var(--blue)', text:"titres générés par IA <strong>chaque jour</strong> sur Deezer en 2024, soit environ 35 titres par minute" },
            { num:'2,79 Md$', color:'var(--blue-light)', text:"marché estimé de l'IA générative musicale <strong>d'ici 2030</strong>" },
          ].map((kpi, i, arr) => (
            <div key={i}>
              <div style={{ display:'flex', alignItems:'center', gap:'1rem', marginBottom:'.8rem' }}>
                <span style={{ fontFamily:'var(--font-mono)', fontSize:'2.2rem', fontWeight:700, lineHeight:1, flexShrink:0, color:kpi.color }}>{kpi.num}</span>
                <span style={{ fontSize:'.85rem', color:'var(--grey)', lineHeight:1.55 }} dangerouslySetInnerHTML={{__html:kpi.text}} />
              </div>
              {i < arr.length-1 && <div style={{ height:1, background:'rgba(0,0,0,.06)', margin:'.8rem 0' }} />}
            </div>
          ))}
        </div>
      </div>

      <div className="source-block">
        <span>📁</span>
        <div><strong>Sources :</strong> 97 % : IFPI Global Music Report 2024 · 50 000 titres/jour : Deezer, rapport annuel 2024 · 2,79 Md$ : Grand View Research, <em>AI in Music Market Size Report</em>, 2023 · Modalités : data_service.json, champ <em>mod</em>, DM2i 2025.</div>
      </div>
    </DvPageLayout>
  )
}
