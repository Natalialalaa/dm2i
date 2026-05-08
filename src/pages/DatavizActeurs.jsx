import DvPageLayout from '../components/DvPageLayout'
import { STREAMS, DISTRIBUTORS_GEO, DISTRIBUTORS_ERAS, MAJORS, INFRA, GEO_LAYERS } from '../data/acteurs'

function GeoBar({ data }) {
  return (
    <div>
      {data.map(d => (
        <div key={d.country} style={{ marginBottom:'.6rem' }}>
          <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'.25rem', fontFamily:'var(--font-title)', fontSize:'.78rem', fontWeight:700, letterSpacing:'.04em', color:'var(--grey)' }}>
            <span>{d.country}</span>
            <span style={{ color:d.color }}>{d.n} <span style={{ color:'#999', fontWeight:400 }}>({d.pct}%)</span></span>
          </div>
          <div style={{ height:5, background:'rgba(0,0,0,.07)', borderRadius:3 }}>
            <div style={{ height:'100%', width:`${d.pct}%`, background:d.color, borderRadius:3 }} />
          </div>
        </div>
      ))}
    </div>
  )
}

export default function DatavizActeurs() {
  return (
    <DvPageLayout
      eyebrow="DM2i · Programme de recherche · Visualisation 2 sur 4"
      title="QUI CONTRÔLE"
      titleEm="LA MUSIQUE ?"
      badge="4 groupes d'acteurs"
      subtitle="Cartographie des acteurs qui structurent l'industrie musicale à l'ère de l'IA : plateformes de streaming, distributeurs numériques, majors et fournisseurs d'infrastructure cloud — corpus DM2i, 2025."
    >
      <div className="intro-box">
        <strong>Comment lire cette visualisation ?</strong> L'industrie musicale est organisée en <strong>4 groupes d'acteurs</strong> : les plateformes d'écoute (streaming), les distributeurs (intermédiaires entre artistes et plateformes), les majors (grands labels historiques) et les fournisseurs d'infrastructure cloud (qui font tourner les algorithmes d'IA). Le résultat révèle une <strong>concentration massive aux États-Unis</strong>.
      </div>

      {/* STREAMING */}
      <div className="section-hd">
        <div className="section-title">Les plateformes de streaming musical</div>
        <div className="section-explain">Services d'écoute en ligne classés par valorisation financière — indicateur de leur poids dans l'industrie. Elles intègrent de plus en plus l'IA pour la recommandation et l'analyse des goûts.</div>
      </div>

      <div className="panel p-rose">
        <div className="panel-label">9 plateformes · Classées par valorisation financière</div>
        <div className="panel-title">Valorisation des plateformes de streaming</div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'1rem' }} className="stream-grid-resp">
          {STREAMS.map(s => (
            <div key={s.name} style={{ background:'rgba(255,255,255,.7)', borderRadius:2, padding:'1rem', border:'1px solid rgba(0,0,0,.06)' }}>
              <div style={{ fontFamily:'var(--font-title)', fontWeight:900, fontSize:'1.1rem', textTransform:'uppercase', letterSpacing:'.04em', color:'var(--dark)', marginBottom:'.25rem' }}>{s.name}</div>
              <div style={{ fontFamily:'var(--font-mono)', fontSize:'1.3rem', fontWeight:700, color:'var(--blue)', marginBottom:'.25rem' }}>{s.val}</div>
              <div style={{ display:'flex', justifyContent:'space-between', fontSize:'.72rem', color:'var(--grey)', fontFamily:'var(--font-title)', letterSpacing:'.04em' }}>
                <span>{s.country}</span><span>Fondé {s.year}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="source-block">
        <span>📁</span>
        <div><strong>Source :</strong> data_streams.json, corpus DM2i — IUT Bordeaux Montaigne, 2025 (9 plateformes). Valorisations issues de Statista, Bloomberg et rapports annuels.</div>
      </div>

      {/* DISTRIBUTION + MAJORS */}
      <div className="section-hd" style={{ marginTop:'2.5rem' }}>
        <div className="section-title">Distributeurs numériques &amp; majors</div>
        <div className="section-explain">Les <strong>distributeurs</strong> sont les intermédiaires entre artistes et plateformes (DistroKid, TuneCore…). Les <strong>majors</strong> (Sony, Universal, Warner…) signent les artistes et contrôlent de vastes catalogues de droits musicaux, au cœur des débats juridiques sur l'IA.</div>
      </div>

      <div className="grid2">
        <div className="panel p-blue">
          <div className="panel-label">24 distributeurs numériques</div>
          <div className="panel-title">Origine géographique des distributeurs</div>
          <GeoBar data={DISTRIBUTORS_GEO} />
          <div className="inner-sep" />
          <div style={{ fontFamily:'var(--font-title)', fontSize:'.72rem', fontWeight:700, letterSpacing:'.1em', textTransform:'uppercase', color:'var(--blue-mid)', marginBottom:'.6rem' }}>Époque de création</div>
          {DISTRIBUTORS_ERAS.map(e => (
            <div key={e.era} style={{ display:'flex', alignItems:'center', gap:'.8rem', marginBottom:'.5rem' }}>
              <div style={{ width:e.n*4, height:8, background:e.color, borderRadius:2, flexShrink:0 }} />
              <span style={{ fontFamily:'var(--font-title)', fontSize:'.78rem', fontWeight:700, color:'var(--grey)' }}>{e.era} — {e.n} distributeurs</span>
            </div>
          ))}
        </div>

        <div className="panel p-deep">
          <div className="panel-label" style={{ color:'rgba(255,255,255,.45)' }}>5 majors historiques</div>
          <div className="panel-title" style={{ color:'#fff' }}>Les majors de l'industrie musicale</div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:14 }}>
            {MAJORS.map(m => (
              <div key={m.name} style={{ background:'rgba(255,255,255,.06)', borderRadius:2, padding:'.8rem', border:'1px solid rgba(255,255,255,.08)' }}>
                <div style={{ fontFamily:'var(--font-title)', fontWeight:800, fontSize:'.88rem', textTransform:'uppercase', color:'#fff', marginBottom:'.2rem' }}>{m.name}</div>
                <div style={{ fontSize:'.72rem', color:'rgba(255,255,255,.5)', fontFamily:'var(--font-title)' }}>{m.country} · {m.year}</div>
              </div>
            ))}
          </div>
          <div className="inner-sep-light" />
          <div style={{ fontFamily:'var(--font-title)', fontSize:'.72rem', fontWeight:700, letterSpacing:'.1em', textTransform:'uppercase', color:'rgba(255,255,255,.4)', marginBottom:'.8rem' }}>Concentration géographique — tous acteurs</div>
          {[{label:'États-Unis',pct:70,color:'#3F73EB'},{label:'Europe',pct:22,color:'#965A74'},{label:'Reste du monde',pct:8,color:'#6B8FD4'}].map(g => (
            <div key={g.label} style={{ marginBottom:'.5rem' }}>
              <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'.2rem', fontSize:'.78rem', fontFamily:'var(--font-title)', fontWeight:700, color:'rgba(255,255,255,.7)' }}>
                <span>{g.label}</span><span style={{ color:g.color }}>{g.pct}%</span>
              </div>
              <div style={{ height:4, background:'rgba(255,255,255,.1)', borderRadius:3 }}>
                <div style={{ height:'100%', width:`${g.pct}%`, background:g.color, borderRadius:3 }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* INFRASTRUCTURE */}
      <div className="section-hd" style={{ marginTop:'2.5rem' }}>
        <div className="section-title">Les fournisseurs d'infrastructure</div>
        <div className="section-explain">Ces entreprises fournissent la puissance de calcul (serveurs, GPU) sur laquelle repose toute l'IA musicale. C'est un socle technologique souvent invisible, mais indispensable à des outils comme Suno, Udio ou LANDR.</div>
      </div>

      <div className="grid2">
        <div className="panel p-mid">
          <div className="panel-label">7 entreprises · Infrastructure cloud et IA</div>
          <div className="panel-title">Fournisseurs d'infrastructure pour l'IA musicale</div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10 }}>
            {INFRA.map(inf => (
              <div key={inf.name} style={{ background:'rgba(37,67,150,.06)', borderRadius:2, padding:'.8rem', border:'1px solid rgba(37,67,150,.1)' }}>
                <div style={{ fontFamily:'var(--font-title)', fontWeight:800, fontSize:'.85rem', textTransform:'uppercase', color:'var(--dark)', marginBottom:'.2rem' }}>{inf.name}</div>
                <div style={{ fontSize:'.7rem', color:'var(--grey)', fontFamily:'var(--font-title)' }}>{inf.country} · {inf.year}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="panel p-dark">
          <div className="panel-label" style={{ color:'rgba(255,255,255,.4)' }}>Synthèse · Concentration géographique par groupe</div>
          <div className="panel-title" style={{ color:'#fff' }}>La domination américaine à chaque niveau</div>
          {GEO_LAYERS.map(layer => (
            <div key={layer.label} style={{ marginBottom:'.8rem' }}>
              <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'.2rem', fontSize:'.78rem', fontFamily:'var(--font-title)', fontWeight:700 }}>
                <span style={{ color:'rgba(255,255,255,.7)' }}>{layer.label}</span>
                <span style={{ color:'#3F73EB' }}>{layer.us}% US</span>
              </div>
              <div style={{ height:8, background:'rgba(255,255,255,.08)', borderRadius:3, overflow:'hidden', display:'flex' }}>
                <div style={{ width:`${layer.us}%`, background:'#3F73EB', height:'100%' }} />
                <div style={{ flex:1, background:'#965A74', height:'100%' }} />
              </div>
            </div>
          ))}
          <div className="synth-box">
            Qu'on écoute, distribue, signe ou héberge de la musique, <strong>on passe par des entreprises majoritairement américaines</strong>, une concentration qui interroge l'autonomie des artistes indépendants et des industries culturelles européennes face à l'IA.
          </div>
        </div>
      </div>

      <div className="source-block">
        <span>📁</span>
        <div><strong>Sources :</strong> data_streams.json · data_distr.json (24 distributeurs) · data_majors.json (5 majors) · data_infra.json (7 entreprises) — corpus DM2i, IUT Bordeaux Montaigne, 2025.</div>
      </div>

      <style>{`
        .stream-grid-resp { grid-template-columns: repeat(3,1fr) !important; }
        @media (max-width: 640px) { .stream-grid-resp { grid-template-columns: 1fr !important; } }
      `}</style>
    </DvPageLayout>
  )
}
