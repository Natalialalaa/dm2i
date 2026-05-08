import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

// ── Minimal DATA subset (key nodes + edges) for performance ──
// Full dataset is in the original cartographie.html
const TYPE_CFG = {
  service:   { name:'Service IA',      color:'#3F73EB' },
  financeur: { name:'Financeur',       color:'#E040FB' },
  distr:     { name:'Distributeur',    color:'#C8F55A' },
  infra:     { name:'Infrastructure',  color:'#FF8A80' },
  majors:    { name:'Major',           color:'#FFD180' },
  ag:        { name:'Agrégateur',      color:'#69FFCC' },
  stream:    { name:'Streaming',       color:'#40C4FF' },
}

const EDGE_CFG = {
  financeur:         { color:'#E040FB', w:1.5 },
  fournisseur:       { color:'#FF8A80', w:1.2 },
  acquisition:       { color:'#FFD180', w:2.0 },
  partenariat:       { color:'#69FFCC', w:1.2 },
  'contrat de licence': { color:'#40C4FF', w:1.5 },
  filiale:           { color:'#C8F55A', w:1.5 },
  litige:            { color:'#FF5252', w:2.0, dash:'4,3' },
}

const FILTERS = [
  { id:'all',      label:'Vue globale',      types:null, edges:null },
  { id:'finance',  label:'Financement',       types:['service','financeur','ag','infra'], edges:['financeur'] },
  { id:'droits',   label:'Droits & litiges',  types:['service','majors','distr','stream','ag'], edges:['contrat de licence','litige','acquisition','partenariat'] },
  { id:'distrib',  label:'Distribution',      types:['distr','ag','majors','service'], edges:['acquisition','filiale','partenariat'] },
  { id:'stream',   label:'Streaming',         types:['stream','service','majors'], edges:null },
]

export default function Cartographie() {
  const svgRef = useRef(null)
  const containerRef = useRef(null)
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)
  const [stats, setStats] = useState({ n:0, e:0 })
  const [loaded, setLoaded] = useState(false)
  const simRef = useRef(null)

  useEffect(() => {
    // Load D3 and the data dynamically
    const d3Script = document.createElement('script')
    d3Script.src = 'https://cdnjs.cloudflare.com/ajax/libs/d3/7.8.5/d3.min.js'
    d3Script.onload = () => setLoaded(true)
    document.head.appendChild(d3Script)
    return () => { try { document.head.removeChild(d3Script) } catch(e){} }
  }, [])

  useEffect(() => {
    if (!loaded) return
    const d3 = window.d3
    const container = containerRef.current
    const svgEl = svgRef.current
    if (!d3 || !container || !svgEl) return

    // Load data from original file via fetch workaround — use inline minimal dataset
    import('../data/cartoData.js').then(({ DATA }) => {
      renderGraph(d3, svgEl, container, DATA, filter, search, setStats, setSelected, simRef)
    }).catch(() => {
      // Fallback: show placeholder
      setStats({ n: 0, e: 0 })
    })
  }, [loaded, filter, search])

  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100vh', background:'#0d1220' }}>
      {/* Top bar */}
      <div style={{ background:'#0d1220', borderBottom:'1px solid rgba(255,255,255,.08)', padding:'.8rem 1.5rem', display:'flex', alignItems:'center', gap:'1.5rem', flexWrap:'wrap', zIndex:10 }}>
        <Link to="/" style={{ fontFamily:'var(--font-title)', fontWeight:700, fontSize:'.72rem', letterSpacing:'.12em', textTransform:'uppercase', color:'rgba(255,255,255,.4)', display:'flex', alignItems:'center', gap:'.4rem', transition:'color .2s' }}
          onMouseEnter={e=>e.currentTarget.style.color='#fff'} onMouseLeave={e=>e.currentTarget.style.color='rgba(255,255,255,.4)'}>
          ← DM2i
        </Link>
        <div style={{ fontFamily:'var(--font-title)', fontWeight:900, fontSize:'1rem', letterSpacing:'.06em', textTransform:'uppercase', color:'#fff' }}>
          DM<span style={{ color:'var(--neon)' }}>2</span>i · Cartographie interactive
        </div>
        <div style={{ flex:1 }} />
        {/* Stats */}
        <div style={{ display:'flex', gap:'1.2rem' }}>
          {[['Nœuds',stats.n,'#40C4FF'],['Liens',stats.e,'var(--neon)']].map(([label,val,color])=>(
            <div key={label} style={{ textAlign:'center' }}>
              <div style={{ fontFamily:'var(--font-mono)', fontSize:'1.2rem', fontWeight:700, color, lineHeight:1 }}>{String(val).padStart(3,'0')}</div>
              <div style={{ fontFamily:'var(--font-title)', fontSize:'.62rem', fontWeight:700, letterSpacing:'.1em', textTransform:'uppercase', color:'rgba(255,255,255,.35)', marginTop:2 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ flex:1, display:'flex', overflow:'hidden' }}>
        {/* Sidebar */}
        <aside style={{ width:240, background:'rgba(255,255,255,.02)', borderRight:'1px solid rgba(255,255,255,.06)', padding:'1.2rem', display:'flex', flexDirection:'column', gap:'1.2rem', overflowY:'auto', flexShrink:0 }}>
          {/* Search */}
          <div>
            <div style={{ fontFamily:'var(--font-title)', fontSize:'.68rem', fontWeight:700, letterSpacing:'.14em', textTransform:'uppercase', color:'rgba(255,255,255,.35)', marginBottom:'.5rem' }}>Rechercher</div>
            <input type="text" value={search} onChange={e=>setSearch(e.target.value)}
              placeholder="Nom d'acteur…"
              style={{ width:'100%', background:'rgba(255,255,255,.05)', border:'1px solid rgba(255,255,255,.1)', borderRadius:2, padding:'.5rem .75rem', fontFamily:'var(--font-title)', fontSize:'.82rem', color:'#fff', outline:'none' }} />
          </div>

          {/* Filters */}
          <div>
            <div style={{ fontFamily:'var(--font-title)', fontSize:'.68rem', fontWeight:700, letterSpacing:'.14em', textTransform:'uppercase', color:'rgba(255,255,255,.35)', marginBottom:'.5rem' }}>Vue</div>
            {FILTERS.map(f => (
              <button key={f.id} onClick={()=>setFilter(f.id)} style={{ display:'block', width:'100%', textAlign:'left', padding:'.5rem .75rem', marginBottom:'.3rem', borderRadius:2, border:'none', cursor:'pointer', fontFamily:'var(--font-title)', fontWeight:700, fontSize:'.8rem', letterSpacing:'.06em', textTransform:'uppercase', background: filter===f.id ? 'rgba(57,255,106,.12)' : 'transparent', color: filter===f.id ? 'var(--neon)' : 'rgba(255,255,255,.5)', borderLeft:`2px solid ${filter===f.id ? 'var(--neon)' : 'transparent'}`, transition:'all .2s' }}>
                {f.label}
              </button>
            ))}
          </div>

          {/* Legend */}
          <div>
            <div style={{ fontFamily:'var(--font-title)', fontSize:'.68rem', fontWeight:700, letterSpacing:'.14em', textTransform:'uppercase', color:'rgba(255,255,255,.35)', marginBottom:'.5rem' }}>Types de nœuds</div>
            {Object.entries(TYPE_CFG).map(([id,cfg])=>(
              <div key={id} style={{ display:'flex', alignItems:'center', gap:'.5rem', marginBottom:'.4rem' }}>
                <div style={{ width:10, height:10, borderRadius:'50%', background:cfg.color, flexShrink:0 }} />
                <span style={{ fontFamily:'var(--font-title)', fontSize:'.72rem', fontWeight:700, letterSpacing:'.06em', textTransform:'uppercase', color:'rgba(255,255,255,.5)' }}>{cfg.name}</span>
              </div>
            ))}
          </div>

          <div>
            <div style={{ fontFamily:'var(--font-title)', fontSize:'.68rem', fontWeight:700, letterSpacing:'.14em', textTransform:'uppercase', color:'rgba(255,255,255,.35)', marginBottom:'.5rem' }}>Types de liens</div>
            {Object.entries(EDGE_CFG).map(([id,cfg])=>(
              <div key={id} style={{ display:'flex', alignItems:'center', gap:'.5rem', marginBottom:'.35rem' }}>
                <div style={{ width:20, height:2, background:cfg.color, flexShrink:0 }} />
                <span style={{ fontFamily:'var(--font-title)', fontSize:'.68rem', fontWeight:600, letterSpacing:'.06em', textTransform:'uppercase', color:'rgba(255,255,255,.4)' }}>{id}</span>
              </div>
            ))}
          </div>

          {/* Selected node info */}
          {selected && (
            <div style={{ marginTop:'auto', background:'rgba(255,255,255,.04)', borderRadius:2, padding:'1rem', border:'1px solid rgba(255,255,255,.08)', borderTop:`2px solid ${TYPE_CFG[selected.type]?.color || '#fff'}` }}>
              <div style={{ fontFamily:'var(--font-title)', fontWeight:900, fontSize:'.95rem', textTransform:'uppercase', color:'#fff', marginBottom:'.3rem' }}>{selected.name}</div>
              <div style={{ fontFamily:'var(--font-title)', fontSize:'.68rem', fontWeight:700, letterSpacing:'.1em', textTransform:'uppercase', color:TYPE_CFG[selected.type]?.color || '#fff', marginBottom:'.6rem' }}>
                {TYPE_CFG[selected.type]?.name || selected.type}
              </div>
              {selected.metadata && (
                <div style={{ fontSize:'.75rem', color:'rgba(255,255,255,.5)', lineHeight:1.6 }}>
                  {selected.metadata.creation && <div><span style={{ color:'rgba(255,255,255,.3)' }}>Création</span> {selected.metadata.creation}</div>}
                  {selected.metadata.siege && <div><span style={{ color:'rgba(255,255,255,.3)' }}>Siège</span> {selected.metadata.siege.split(',')[0]}</div>}
                  {selected.metadata.val && <div><span style={{ color:'rgba(255,255,255,.3)' }}>Valorisation</span> {selected.metadata.val}</div>}
                </div>
              )}
            </div>
          )}
        </aside>

        {/* Graph */}
        <div ref={containerRef} style={{ flex:1, position:'relative', overflow:'hidden' }}>
          {!loaded && (
            <div style={{ position:'absolute', inset:0, display:'flex', alignItems:'center', justifyContent:'center', color:'rgba(255,255,255,.4)', fontFamily:'var(--font-title)', fontSize:'.88rem', letterSpacing:'.1em', textTransform:'uppercase' }}>
              Chargement du graphe…
            </div>
          )}
          <svg ref={svgRef} style={{ width:'100%', height:'100%', display:'block' }}>
            <defs>
              {Object.entries(EDGE_CFG).map(([id,cfg])=>(
                <marker key={id} id={`mk-${id}`} viewBox="0 -5 10 10" refX="20" refY="0" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M0,-5L10,0L0,5" fill={cfg.color} opacity=".7"/>
                </marker>
              ))}
            </defs>
          </svg>
          <div style={{ position:'absolute', bottom:'1rem', right:'1rem', display:'flex', flexDirection:'column', gap:'.4rem' }}>
            {['+','−','⟳'].map((btn,i)=>(
              <button key={i} style={{ width:32, height:32, background:'rgba(255,255,255,.08)', border:'1px solid rgba(255,255,255,.12)', borderRadius:2, color:'rgba(255,255,255,.7)', fontFamily:'var(--font-title)', fontSize:'1.1rem', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', transition:'background .2s' }}
                onMouseEnter={e=>e.currentTarget.style.background='rgba(255,255,255,.15)'}
                onMouseLeave={e=>e.currentTarget.style.background='rgba(255,255,255,.08)'}>
                {btn}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function renderGraph(d3, svgEl, container, DATA, filterKey, searchQ, setStats, setSelected, simRef) {
  if (!DATA) return
  const filterCfg = FILTERS.find(f=>f.id===filterKey) || FILTERS[0]

  let nodes = DATA.nodes.filter(n => !filterCfg.types || filterCfg.types.includes(n.type))
  if (searchQ) { const q=searchQ.toLowerCase(); nodes=nodes.filter(n=>n.name.toLowerCase().includes(q)) }
  const ids = new Set(nodes.map(n=>n.id))
  let edges = DATA.edges.filter(e => {
    const s=e.source?.id??e.source, t=e.target?.id??e.target
    return ids.has(s)&&ids.has(t)&&(!filterCfg.edges||filterCfg.edges.includes(e.type))
  })

  setStats({ n:nodes.length, e:edges.length })

  const W = container.clientWidth || 800
  const H = container.clientHeight || 600

  // Clear existing
  d3.select(svgEl).selectAll('.graph-layer').remove()
  if (simRef.current) simRef.current.stop()

  const svg = d3.select(svgEl)
  const gRoot = svg.append('g').attr('class','graph-layer')
  const gLinks = gRoot.append('g').attr('class','links')
  const gNodes = gRoot.append('g').attr('class','nodes')

  const zoom = d3.zoom().scaleExtent([0.05,5]).on('zoom', ev => gRoot.attr('transform', ev.transform))
  svg.call(zoom)

  const sn = nodes.map(n => ({ ...n }))
  const idMap = new Map(sn.map(n=>[n.id,n]))
  const se = edges.map(e => ({
    ...e,
    source: idMap.get(e.source?.id??e.source),
    target: idMap.get(e.target?.id??e.target),
  })).filter(e=>e.source&&e.target)

  const getR = n => {
    const deg = DATA.edges.filter(e=>(e.source===n.id||e.target===n.id||(e.source?.id??e.source)===n.id||(e.target?.id??e.target)===n.id)).length
    return Math.max(8, Math.min(26, 8 + deg * 1.1))
  }

  // Links
  const linkSel = gLinks.selectAll('line').data(se).join('line')
    .attr('stroke', d=>EDGE_CFG[d.type]?.color||'#3B5AA5')
    .attr('stroke-width', d=>EDGE_CFG[d.type]?.w||1)
    .attr('stroke-dasharray', d=>EDGE_CFG[d.type]?.dash||null)
    .attr('marker-end', d=>`url(#mk-${d.type})`)
    .attr('opacity', 0.6)

  // Nodes
  const nodeGrp = gNodes.selectAll('g.node').data(sn, d=>d.id).join('g').attr('class','node')
    .style('cursor','pointer')
    .call(d3.drag()
      .on('start', (ev,d)=>{ if(!ev.active) sim.alphaTarget(.3).restart(); d.fx=d.x; d.fy=d.y })
      .on('drag',  (ev,d)=>{ d.fx=ev.x; d.fy=ev.y })
      .on('end',   (ev,d)=>{ if(!ev.active) sim.alphaTarget(0); d.fx=null; d.fy=null }))

  nodeGrp.append('circle')
    .attr('r', d=>getR(d)+2)
    .attr('fill', d=>TYPE_CFG[d.type]?.color||'#888')
    .attr('fill-opacity', .12)
    .attr('stroke', d=>TYPE_CFG[d.type]?.color||'#888')
    .attr('stroke-width', 1).attr('stroke-opacity', .35)

  nodeGrp.append('circle')
    .attr('r', d=>getR(d))
    .attr('fill', d=>TYPE_CFG[d.type]?.color||'#888')
    .attr('fill-opacity', .88)
    .attr('stroke','#0d1220').attr('stroke-width',1.5)

  nodeGrp.append('text')
    .attr('dy', d=>getR(d)+11)
    .attr('text-anchor','middle')
    .attr('fill','rgba(255,255,255,.7)')
    .attr('font-family',"'Barlow Condensed',sans-serif")
    .attr('font-size',10).attr('font-weight',700)
    .text(d=>d.name.length>22?d.name.slice(0,20)+'…':d.name)

  nodeGrp.on('click', (ev,d) => { ev.stopPropagation(); setSelected(d) })
    .on('mouseover', function(ev,d) { d3.select(this).select('circle:nth-child(2)').attr('fill-opacity',1) })
    .on('mouseout', function(ev,d) { d3.select(this).select('circle:nth-child(2)').attr('fill-opacity',.88) })

  svg.on('click', () => setSelected(null))

  const sim = d3.forceSimulation(sn)
    .force('link', d3.forceLink(se).id(d=>d.id).distance(e=>e.type==='filiale'?50:e.type==='acquisition'?70:e.type==='financeur'?120:100).strength(.35))
    .force('charge', d3.forceManyBody().strength(-280).distanceMax(360))
    .force('center', d3.forceCenter(W/2, H/2))
    .force('collide', d3.forceCollide().radius(d=>getR(d)+4))
    .force('x', d3.forceX(W/2).strength(.04))
    .force('y', d3.forceY(H/2).strength(.04))
    .alphaDecay(.025)

  sim.on('tick', () => {
    linkSel.attr('x1',d=>d.source.x).attr('y1',d=>d.source.y).attr('x2',d=>d.target.x).attr('y2',d=>d.target.y)
    nodeGrp.attr('transform', d=>`translate(${d.x},${d.y})`)
  })

  simRef.current = sim
}
