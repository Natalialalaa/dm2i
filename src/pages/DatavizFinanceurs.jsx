import DvPageLayout from '../components/DvPageLayout'
import { TYPE_DATA, GEO_DATA, KEY_INVESTORS } from '../data/financeurs'

export default function DatavizFinanceurs() {
  const total = TYPE_DATA.reduce((s,d) => s+d.n, 0)

  return (
    <DvPageLayout
      eyebrow="DM2i · Programme de recherche · Visualisation 4 sur 4"
      title="QUI FINANCE"
      titleEm="L'IA MUSICALE ?"
      badge={`${total} investisseurs analysés`}
      subtitle="Fonds d'investissement, géants tech et capital-risque structurent l'essor des technologies musicales et leurs logiques économiques — corpus DM2i, 2025."
    >
      <div className="intro-box">
        <strong>Comment lire cette visualisation ?</strong> Analyse de <strong>{total} investisseurs</strong> identifiés dans l'écosystème IA musical mondial. Le Venture Capital domine massivement, avec une concentration géographique aux États-Unis qui interroge l'autonomie des artistes européens.
      </div>

      {/* Types d'investisseurs */}
      <div className="section-hd">
        <div className="section-title">Types d'investisseurs</div>
        <div className="section-explain">Répartition des {total} financeurs par catégorie — le Venture Capital structure l'essor de l'IA musicale.</div>
      </div>

      <div className="grid2">
        <div className="panel p-rose">
          <div className="panel-label">{total} investisseurs · 5 catégories</div>
          <div className="panel-title">Qui investit dans l'IA musicale ?</div>
          {TYPE_DATA.map(d => (
            <div key={d.type} style={{ marginBottom:'1.1rem', padding:'1rem', background:'rgba(255,255,255,.6)', borderRadius:2, border:'1px solid rgba(0,0,0,.06)' }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'.4rem' }}>
                <div>
                  <div style={{ fontFamily:'var(--font-title)', fontSize:'.9rem', fontWeight:800, textTransform:'uppercase', letterSpacing:'.04em', color:'var(--dark)' }}>{d.type}</div>
                  <div style={{ fontSize:'.75rem', color:'var(--grey)', marginTop:'.15rem', lineHeight:1.5 }}>{d.desc}</div>
                </div>
                <div style={{ fontFamily:'var(--font-mono)', fontSize:'1.5rem', fontWeight:700, color:d.color, flexShrink:0, marginLeft:'1rem' }}>{d.n}</div>
              </div>
              <div style={{ height:6, background:'rgba(0,0,0,.07)', borderRadius:3, marginBottom:'.4rem' }}>
                <div style={{ height:'100%', width:`${d.pct}%`, background:d.color, borderRadius:3 }} />
              </div>
              <div style={{ fontSize:'.72rem', color:'var(--grey)', fontStyle:'italic' }}>{d.examples}</div>
            </div>
          ))}
        </div>

        <div>
          <div className="panel p-blue">
            <div className="panel-label">Concentration géographique</div>
            <div className="panel-title">D'où vient le capital ?</div>
            {GEO_DATA.map(g => (
              <div key={g.country} style={{ marginBottom:'.7rem' }}>
                <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'.25rem' }}>
                  <span style={{ fontFamily:'var(--font-title)', fontSize:'.82rem', fontWeight:700, color:'var(--grey)' }}>{g.country}</span>
                  <span style={{ fontFamily:'var(--font-mono)', fontSize:'.88rem', fontWeight:700, color:g.color }}>{g.n} <span style={{ color:'#999', fontWeight:400, fontSize:'.72rem' }}>({g.pct}%)</span></span>
                </div>
                <div style={{ height:6, background:'rgba(0,0,0,.07)', borderRadius:3 }}>
                  <div style={{ height:'100%', width:`${g.pct}%`, background:g.color, borderRadius:3 }} />
                </div>
              </div>
            ))}
            <div style={{ marginTop:'1.2rem', padding:'.8rem', background:'rgba(37,67,150,.08)', borderRadius:2, borderLeft:'3px solid var(--blue-light)' }}>
              <p style={{ fontSize:'.83rem', color:'var(--grey)', lineHeight:1.6 }}>
                <strong>70% des investisseurs sont américains.</strong> Cette concentration signifie que les décisions sur quels outils IA musicaux se développent, pour quels usages et selon quelles valeurs, sont prises majoritairement depuis les États-Unis.
              </p>
            </div>
          </div>

          <div className="panel p-dark" style={{ marginTop:'1.2rem' }}>
            <div className="panel-label" style={{ color:'rgba(255,255,255,.4)' }}>Investisseurs clés · Portefeuilles</div>
            <div className="panel-title" style={{ color:'#fff' }}>Qui investit où ?</div>
            {KEY_INVESTORS.map(inv => (
              <div key={inv.name} style={{ marginBottom:'.8rem', paddingBottom:'.8rem', borderBottom:'1px solid rgba(255,255,255,.08)' }}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', marginBottom:'.3rem' }}>
                  <span style={{ fontFamily:'var(--font-title)', fontSize:'.88rem', fontWeight:800, textTransform:'uppercase', color:'#fff' }}>{inv.name}</span>
                  <span style={{ fontSize:'.68rem', fontFamily:'var(--font-title)', color:'rgba(255,255,255,.35)', letterSpacing:'.08em' }}>{inv.country}</span>
                </div>
                <div style={{ display:'flex', flexWrap:'wrap', gap:'.3rem' }}>
                  {inv.portfolio.map(p => (
                    <span key={p} style={{ fontFamily:'var(--font-title)', fontSize:'.68rem', fontWeight:700, letterSpacing:'.08em', textTransform:'uppercase', color:'var(--neon)', background:'rgba(57,255,106,.08)', padding:'.15rem .5rem', borderRadius:1, border:'1px solid rgba(57,255,106,.2)' }}>{p}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="source-block">
        <span>📁</span>
        <div><strong>Source :</strong> data_financeur_clean.json, corpus DM2i — IUT Bordeaux Montaigne, 2025 ({total} investisseurs). Champs exploités : <em>metadata.investype</em> (type de financeur) · <em>metadata.siege</em> (pays).</div>
      </div>
    </DvPageLayout>
  )
}
