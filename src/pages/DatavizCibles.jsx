import { useState } from 'react'
import DvPageLayout from '../components/DvPageLayout'
import { TARGET_DATA, VALUE_DATA } from '../data/cibles'

function TargetBar({ d, isActive, onClick }) {
  return (
    <div onClick={onClick} style={{ cursor:'pointer', marginBottom:'.9rem', padding:'1rem', borderRadius:2, background: isActive ? 'rgba(37,67,150,.06)' : 'transparent', border:`1px solid ${isActive ? 'rgba(37,67,150,.2)' : 'transparent'}`, transition:'all .2s' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', marginBottom:'.4rem' }}>
        <div>
          <div style={{ fontFamily:'var(--font-title)', fontSize:'.9rem', fontWeight:800, textTransform:'uppercase', letterSpacing:'.04em', color:'var(--dark)' }}>{d.label}</div>
          <div style={{ fontFamily:'var(--font-title)', fontSize:'.72rem', color:'var(--grey)', letterSpacing:'.06em' }}>{d.sublabel}</div>
        </div>
        <div style={{ fontFamily:'var(--font-mono)', fontSize:'1.3rem', fontWeight:700, color:d.color, flexShrink:0 }}>{d.n}</div>
      </div>
      <div style={{ height:6, background:'rgba(0,0,0,.07)', borderRadius:3 }}>
        <div style={{ height:'100%', width:`${d.pct}%`, background:d.color, borderRadius:3, transition:'width .6s cubic-bezier(.4,0,.2,1)' }} />
      </div>
      {isActive && (
        <div style={{ marginTop:'.8rem', fontSize:'.8rem', color:'var(--grey)', lineHeight:1.6, fontStyle:'italic' }}>
          <strong style={{ color:'var(--dark)', fontStyle:'normal' }}>Outils : </strong>{d.tools}
        </div>
      )}
    </div>
  )
}

export default function DatavizCibles() {
  const [active, setActive] = useState(null)

  return (
    <DvPageLayout
      eyebrow="DM2i · Programme de recherche · Visualisation 3 sur 4"
      title="À QUI S'ADRESSENT"
      titleEm="LES OUTILS IA ?"
      badge="6 segments de cibles"
      subtitle="Artistes, labels, amateurs : segmentation des cibles et promesses de valeur des outils d'intelligence artificielle musicale — corpus DM2i, 2025."
    >
      <div className="intro-box">
        <strong>Comment lire cette visualisation ?</strong> Chaque barre représente le nombre d'outils ciblant ce profil d'utilisateur. <strong>Cliquez sur une cible</strong> pour voir les outils associés. Un outil peut viser plusieurs cibles. Les créateurs de contenu dominent largement le marché.
      </div>

      <div className="grid2" style={{ alignItems:'start' }}>
        <div className="panel p-rose">
          <div className="panel-label">Cibles · par nombre d'outils</div>
          <div className="panel-title">Qui sont les utilisateurs visés ?</div>
          {TARGET_DATA.map(d => (
            <TargetBar key={d.label} d={d} isActive={active===d.label} onClick={() => setActive(active===d.label ? null : d.label)} />
          ))}
        </div>

        <div>
          <div className="panel p-blue">
            <div className="panel-label">Promesses de valeur · par fréquence</div>
            <div className="panel-title">Ce que l'IA promet aux artistes</div>
            {VALUE_DATA.map(v => (
              <div key={v.label} style={{ marginBottom:'.7rem' }}>
                <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'.25rem', fontFamily:'var(--font-title)', fontSize:'.8rem', fontWeight:700, letterSpacing:'.04em', color:'var(--grey)' }}>
                  <span>{v.label}</span>
                  <span style={{ color:v.color }}>{v.n} outils</span>
                </div>
                <div style={{ height:5, background:'rgba(0,0,0,.07)', borderRadius:3 }}>
                  <div style={{ height:'100%', width:`${v.pct}%`, background:v.color, borderRadius:3 }} />
                </div>
              </div>
            ))}
          </div>

          <div className="panel p-deep" style={{ marginTop:'1.2rem' }}>
            <div className="panel-label" style={{ color:'rgba(255,255,255,.4)' }}>Synthèse · Enjeux</div>
            <div className="panel-title" style={{ color:'#fff' }}>Ce que révèle la segmentation</div>
            <p style={{ fontSize:'.87rem', color:'rgba(255,255,255,.65)', lineHeight:1.65, marginBottom:'1rem' }}>
              Les outils d'IA musicale ciblent massivement les <strong style={{ color:'#fff' }}>créateurs de contenu</strong> (YouTubers, podcasteurs, streamers) plutôt que les musiciens professionnels. Cette orientation commerciale crée un décalage avec les besoins des artistes indépendants.
            </p>
            <div className="inner-sep-light" />
            <p style={{ fontSize:'.87rem', color:'rgba(255,255,255,.65)', lineHeight:1.65 }}>
              Les <strong style={{ color:'#fff' }}>musiciens indépendants</strong> ne représentent que 30% des cibles primaires, soulevant la question de l'adéquation entre les promesses de ces outils et les réalités de la création musicale indépendante.
            </p>
            <div className="synth-box" style={{ marginTop:'1rem' }}>
              70% des investisseurs sont américains. Cette concentration signifie que les décisions sur quels outils IA musicaux se développent sont prises majoritairement depuis les États-Unis.
            </div>
          </div>
        </div>
      </div>

      <div className="source-block">
        <span>📁</span>
        <div><strong>Source :</strong> data_service.json, corpus DM2i — IUT Bordeaux Montaigne, 2025. Champs exploités : <em>target</em> (cibles), <em>val</em> (promesses de valeur).</div>
      </div>
    </DvPageLayout>
  )
}
