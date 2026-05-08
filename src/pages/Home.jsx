import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

// ── Animated hero canvas ─────────────────
function HeroCanvas() {
  const canvasRef = useRef(null)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let raf, particles, waves
    const BL=[63,115,235], PL=[150,90,116], NEO=[57,255,106], BLU=[37,67,150]
    let W, H

    function resize() {
      W = canvas.width = canvas.parentElement.offsetWidth
      H = canvas.height = canvas.parentElement.offsetHeight
    }

    function mkP() {
      const pal=[BL,PL,NEO,BLU], c=pal[Math.floor(Math.random()*pal.length)]
      return { x:Math.random()*W, y:Math.random()*H, r:Math.random()*1.6+.4,
               vx:(Math.random()-.5)*.22, vy:(Math.random()-.5)*.16,
               alpha:Math.random()*.4+.08, color:c,
               pulse:Math.random()*Math.PI*2, ps:.008+Math.random()*.01 }
    }

    function initP() {
      const n = Math.floor(W*H/7000)
      particles = Array.from({length:n}, mkP)
    }

    waves = [
      {amp:38,freq:.006,phase:0,speed:.008,y:.52,c:BL, a:.18,w:1.5},
      {amp:22,freq:.009,phase:1,speed:.012,y:.56,c:NEO,a:.13,w:1.0},
      {amp:55,freq:.004,phase:2,speed:.005,y:.48,c:PL, a:.10,w:2.0},
      {amp:8, freq:.018,phase:3,speed:.028,y:.50,c:NEO,a:.20,w:.8},
    ]

    function draw() {
      ctx.clearRect(0,0,W,H)
      const bg = ctx.createLinearGradient(0,0,W,H)
      bg.addColorStop(0,'rgb(8,12,28)'); bg.addColorStop(1,'rgb(18,28,65)')
      ctx.fillStyle=bg; ctx.fillRect(0,0,W,H)
      const gR=ctx.createRadialGradient(W*.85,H*.3,0,W*.85,H*.3,W*.5)
      gR.addColorStop(0,'rgba(63,115,235,.14)'); gR.addColorStop(1,'rgba(0,0,0,0)')
      ctx.fillStyle=gR; ctx.fillRect(0,0,W,H)
      waves.forEach(wv => {
        wv.phase+=wv.speed
        ctx.beginPath()
        for(let x=0;x<=W;x+=2){
          const y=H*wv.y+Math.sin(x*wv.freq+wv.phase)*wv.amp
          x===0?ctx.moveTo(x,y):ctx.lineTo(x,y)
        }
        ctx.strokeStyle=`rgba(${wv.c.join(',')},${wv.a})`
        ctx.lineWidth=wv.w; ctx.stroke()
      })
      particles.forEach(p => {
        p.x+=p.vx; p.y+=p.vy; p.pulse+=p.ps
        if(p.x<-4)p.x=W+4; if(p.x>W+4)p.x=-4
        if(p.y<-4)p.y=H+4; if(p.y>H+4)p.y=-4
        const a=p.alpha*(0.7+0.3*Math.sin(p.pulse))
        ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2)
        ctx.fillStyle=`rgba(${p.color.join(',')},${a})`; ctx.fill()
      })
      raf = requestAnimationFrame(draw)
    }

    resize(); initP(); draw()
    const onResize = () => { resize(); initP() }
    window.addEventListener('resize', onResize)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize) }
  }, [])

  return <canvas ref={canvasRef} style={{ position:'absolute', inset:0, width:'100%', height:'100%', display:'block', pointerEvents:'none' }} />
}

// ── Count-up hook ────────────────────────
function useCountUp(ref, target, decimals = 0) {
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) return
      obs.disconnect()
      const steps = 55; let step = 0
      const timer = setInterval(() => {
        step++
        const eased = 1 - Math.pow(1 - step/steps, 3)
        const cur = target * eased
        const val = step >= steps ? target : cur
        el.textContent = decimals > 0
          ? val.toFixed(decimals).replace('.',',')
          : Math.round(val).toLocaleString('fr-FR')
        if (step >= steps) clearInterval(timer)
      }, 1500/steps)
    }, { threshold: .5 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
}

function StatCard({ target, decimals, unit, headline, detail, source, sourceUrl }) {
  const valRef = useRef(null)
  useCountUp(valRef, target, decimals)
  return (
    <div className="stat-card-home">
      <div style={{ fontFamily:'var(--font-mono)', fontSize:'clamp(2.4rem,4vw,3.4rem)', fontWeight:700, lineHeight:1, color:'var(--blue)', marginBottom:'.35rem', display:'flex', alignItems:'baseline', gap:'.15em' }}>
        <span ref={valRef} style={{ color:'var(--plum)' }}>0</span>
        <span style={{ color:'var(--blue)', fontSize:'.68em' }}>{unit}</span>
      </div>
      <div style={{ fontFamily:'var(--font-title)', fontSize:'1rem', fontWeight:800, textTransform:'uppercase', letterSpacing:'.04em', color:'var(--dark)', marginBottom:'.35rem' }}>{headline}</div>
      <div style={{ fontSize:'.82rem', color:'var(--grey)', lineHeight:1.55, maxWidth:250 }} dangerouslySetInnerHTML={{__html:detail}} />
      <div style={{ fontFamily:'var(--font-mono)', fontSize:'.6rem', letterSpacing:'.06em', textTransform:'uppercase', color:'var(--plum)', opacity:.6, marginTop:'.5rem' }}>
        <a href={sourceUrl} target="_blank" rel="noopener" style={{ color:'var(--plum)', borderBottom:'1px solid rgba(150,90,116,.3)' }}>{source}</a>
      </div>
    </div>
  )
}

// ── Fade-in observer ─────────────────────
function useFadeIn(ref) {
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) { el.classList.add('visible'); obs.disconnect() }
    }, { threshold: .08 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
}

function FadeSection({ children, style }) {
  const ref = useRef(null)
  useFadeIn(ref)
  return <div ref={ref} className="fade-in" style={style}>{children}</div>
}

// ── Main Home ────────────────────────────
export default function Home() {
  return (
    <main>
      {/* HERO */}
      <header style={{ position:'relative', overflow:'hidden', minHeight:'82vh', display:'flex', alignItems:'center', padding:'6rem 2.5rem 5rem', background:'#0a0f1e', color:'#fff' }}>
        <HeroCanvas />
        <div style={{ position:'absolute', inset:0, background:'linear-gradient(105deg,rgba(10,15,30,.92) 0%,rgba(37,67,150,.28) 60%,rgba(59,90,165,.08) 100%)' }} />
        <div style={{ position:'relative', zIndex:2, maxWidth:820, margin:'0 auto', width:'100%' }}>
          <div style={{ display:'inline-flex', alignItems:'center', gap:'.6rem', fontFamily:'var(--font-title)', fontSize:'.72rem', fontWeight:700, letterSpacing:'.2em', textTransform:'uppercase', color:'rgba(255,255,255,.45)', marginBottom:'1.4rem', animation:'fadeUp .6s .1s both' }}>
            <span style={{ display:'inline-block', width:28, height:1, background:'var(--neon)' }}/>
            Programme de recherche — France
          </div>
          <h1 style={{ fontFamily:'var(--font-title)', fontWeight:900, fontSize:'clamp(3rem,8vw,6.5rem)', textTransform:'uppercase', letterSpacing:'-.02em', lineHeight:.92, marginBottom:'1.4rem', animation:'fadeUp .6s .25s both' }}>
            Données Musicales,<br />
            <span style={{ color:'var(--neon)' }}>IA</span> &amp; (In)dépendance
          </h1>
          <p style={{ fontWeight:700, fontSize:'clamp(1.05rem,2.2vw,1.45rem)', lineHeight:1.3, color:'rgba(255,255,255,.68)', marginBottom:'1.2rem', maxWidth:500, animation:'fadeUp .65s .38s both' }}>
            Et si « être indépendant » dans la musique ne voulait plus dire la même chose ?
          </p>
          <p style={{ fontSize:'.92rem', color:'rgba(255,255,255,.42)', maxWidth:480, marginBottom:'2.8rem', lineHeight:1.7, animation:'fadeUp .65s .5s both' }}>
            Spotify, Apple Music, algorithmes, IA générative… DM2i ouvre la boîte noire et documente ce que le numérique fait réellement à l'indépendance musicale en France.
          </p>
          <div style={{ display:'flex', flexWrap:'wrap', gap:'.8rem', animation:'fadeUp .65s .6s both' }}>
            <a href="#about" className="btn btn--primary" onClick={e => { e.preventDefault(); document.getElementById('about')?.scrollIntoView({ behavior:'smooth' }) }}>
              Découvrir le projet
            </a>
            <a href="#explorer" className="btn btn--outline" onClick={e => { e.preventDefault(); document.getElementById('explorer')?.scrollIntoView({ behavior:'smooth' }) }}>
              Voir les résultats
            </a>
          </div>
        </div>
      </header>

      {/* STATS STRIP */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', background:'var(--pink)', borderTop:'3px solid var(--plum)' }} className="stats-strip-home">
        <StatCard target={0.003} decimals={3} unit="€" headline="Par écoute sur Spotify"
          detail="C'est ce que touche en moyenne un artiste indépendant pour chaque stream. Pour gagner le SMIC mensuel, il lui faudrait dépasser <strong>450 000 écoutes</strong>."
          source="Source : Spotify / SNEP, 2023 ↗" sourceUrl="https://www.snep.fr/publications/" />
        <StatCard target={100} decimals={0} unit="M+" headline="Titres sur les plateformes"
          detail="Chaque jour, <strong>120 000 nouveaux morceaux</strong> sont déposés sur les DSP — soit 1,4 titre par seconde. Dans ce flux, qui est encore audible ?"
          source="Source : Luminate / MIDiA Research, 2024 ↗" sourceUrl="https://luminatedata.com/reports/music-industry-report/" />
        <StatCard target={70} decimals={0} unit="%" headline="Des revenus captés par 1% des artistes"
          detail="Sur Spotify, 1 % des artistes captent 70 % des revenus. L'économie numérique reproduit — et amplifie — les inégalités de l'ancien monde des majors."
          source="Source : Citigroup Music Industry Report, 2022 ↗" sourceUrl="https://www.citivelocity.com/citigps/beyond-the-music/" />
      </div>

      {/* ABOUT */}
      <section id="about" style={{ background:'var(--white)', padding:'5rem 2.5rem' }}>
        <FadeSection>
          <div style={{ maxWidth:980, margin:'0 auto' }}>
            <div className="section-kicker">Contexte &amp; objectifs</div>
            <h2>Qu'est-ce que <em>DM2i</em> ?</h2>
            <div style={{ display:'grid', gridTemplateColumns:'1.15fr .85fr', gap:'3.5rem', alignItems:'start', marginTop:'2.2rem' }} className="about-grid-home">
              <div>
                <p className="intro-lead">Un programme de recherche sur ce que le numérique fait réellement à l'indépendance musicale en France — et sur les nouvelles dépendances qu'il fabrique.</p>
                <p className="intro-body">Être « indépendant » dans la musique, ça voulait dire refuser les grandes majors — Sony, Universal, Warner — et leurs contraintes commerciales. Ce modèle né dans les années 1970, du punk britannique de Rough Trade Records jusqu'aux Béruriers Noirs en France, reste une référence forte pour des milliers d'artistes.</p>
                <p className="intro-body">Mais aujourd'hui, la diffusion passe par Spotify, Apple Music ou Deezer. Les artistes produisent, distribuent et se font connaître eux-mêmes — via des algorithmes, des métadonnées, et de plus en plus des outils d'IA. Une nouvelle forme de dépendance s'est substituée à l'ancienne : non plus vis-à-vis des majors, mais vis-à-vis des plateformes, de leurs données, et de leurs règles du jeu.</p>
                <p className="intro-body">DM2i documente ces transformations avec rigueur et sans idéologie : qui sont les acteurs de cette nouvelle filière, comment les données circulent, ce que l'IA change concrètement — et pour qui.</p>
              </div>
              <aside style={{ background:'var(--blue)', color:'#fff', padding:'2rem', borderRadius:2, borderTop:'4px solid var(--neon)' }}>
                <h3 style={{ fontFamily:'var(--font-title)', fontSize:'.88rem', fontWeight:800, textTransform:'uppercase', letterSpacing:'.1em', color:'var(--neon)', marginBottom:'1.1rem' }}>
                  Les questions qui guident notre recherche
                </h3>
                <ul style={{ listStyle:'none' }}>
                  {[
                    "L'indépendance musicale est-elle encore possible à l'ère des algorithmes ?",
                    "Qui contrôle les données musicales, et à quelles fins ?",
                    "Les outils d'IA libèrent-ils les artistes ou creusent-ils les inégalités ?",
                    "Que cèdent vraiment les artistes dans les CGU des plateformes ?",
                    "Comment un artiste indépendant devient-il visible — ou invisible — dans le flux numérique ?",
                  ].map((q,i) => (
                    <li key={i} style={{ fontSize:'.88rem', color:'rgba(255,255,255,.8)', padding:'.6rem 0', borderBottom:'1px solid rgba(255,255,255,.07)', display:'flex', gap:'.6rem', alignItems:'flex-start', lineHeight:1.5 }}>
                      <span style={{ fontFamily:'var(--font-mono)', fontSize:'.78rem', color:'var(--neon)', flexShrink:0, marginTop:'.1em' }}>?</span>
                      {q}
                    </li>
                  ))}
                </ul>
              </aside>
            </div>
          </div>
        </FadeSection>
      </section>

      {/* EXPLORER */}
      <section id="explorer" style={{ background:'var(--off-white)', padding:'5rem 2.5rem' }}>
        <div style={{ maxWidth:980, margin:'0 auto' }}>
          <div className="section-kicker">Plongez dans les données</div>
          <h2>Ce que la recherche <em>révèle</em></h2>

          {/* Cartographie card */}
          <Link to="/cartographie" style={{ display:'block' }}>
            <div className="carto-card-home fade-in" style={{ background:'var(--white)', borderRadius:2, display:'grid', gridTemplateColumns:'1fr 1fr', marginTop:'2.4rem', marginBottom:'2.5rem', overflow:'hidden', border:'1px solid rgba(37,67,150,.1)', transition:'box-shadow .25s' }}
              onMouseEnter={e => e.currentTarget.style.boxShadow='0 16px 48px rgba(37,67,150,.12)'}
              onMouseLeave={e => e.currentTarget.style.boxShadow='none'}>
              <div style={{ background:'linear-gradient(140deg,#d8e3f7 0%,#b9c9ee 100%)', minHeight:260, display:'flex', alignItems:'center', justifyContent:'center', position:'relative', overflow:'hidden' }}>
                <div style={{ position:'absolute', inset:0, background:'repeating-linear-gradient(0deg,transparent,transparent 30px,rgba(37,67,150,.05) 30px,rgba(37,67,150,.05) 31px),repeating-linear-gradient(90deg,transparent,transparent 30px,rgba(37,67,150,.05) 30px,rgba(37,67,150,.05) 31px)' }} />
                <div style={{ position:'absolute', width:110, height:110, borderRadius:'50%', border:'2px dashed rgba(37,67,150,.2)', animation:'spin 20s linear infinite' }} />
                <span style={{ fontFamily:'var(--font-title)', fontSize:'.7rem', fontWeight:700, letterSpacing:'.12em', textTransform:'uppercase', color:'var(--blue)', background:'rgba(255,255,255,.8)', padding:'.35rem .9rem', borderRadius:1, position:'relative', zIndex:1 }}>Cartographie interactive</span>
              </div>
              <div style={{ padding:'2.2rem 2rem', display:'flex', flexDirection:'column', gap:'.8rem' }}>
                <span className="tag">Cartographie interactive</span>
                <h3 style={{ fontFamily:'var(--font-title)', fontSize:'1.5rem', fontWeight:900, textTransform:'uppercase', letterSpacing:'.02em', color:'var(--dark)', lineHeight:1.05 }}>
                  Qui fait vraiment tourner la musique indépendante ?
                </h3>
                <p style={{ fontSize:'.88rem', color:'var(--grey)', lineHeight:1.7 }}>
                  Une carte interactive des acteurs, flux financiers et relations de pouvoir dans la filière musicale indépendante française. Des artistes auto-produits aux grandes plateformes de streaming — visualisez l'écosystème dans son ensemble.
                </p>
                <span className="go-link">Explorer la carte</span>
              </div>
            </div>
          </Link>

          {/* DataViz grid */}
          <div style={{ fontFamily:'var(--font-title)', fontSize:'.7rem', fontWeight:700, letterSpacing:'.16em', textTransform:'uppercase', color:'var(--plum)', display:'flex', alignItems:'center', gap:'.5rem', marginBottom:'1.1rem' }}>
            <span style={{ flex:'none', width:16, height:2, background:'var(--plum)', display:'inline-block' }} />
            Visualisations de données
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:'1.3rem' }} className="dv-grid-home">
            {[
              { to:'/dataviz-outils', kicker:'Outils & création', title:"L'explosion des outils IA musicaux", desc:"Une croissance rapide des outils de création, production et mastering automatisé qui transforme en profondeur les pratiques musicales.", accent:'var(--blue-light)', bg:'linear-gradient(135deg,#eaf0fc,#ccd9f5)' },
              { to:'/dataviz-acteurs', kicker:'Pouvoir & plateformes', title:'Qui contrôle la musique ?', desc:"Plateformes, majors et nouveaux acteurs technologiques redéfinissent les rapports de force dans l'industrie musicale.", accent:'var(--plum)', bg:'linear-gradient(135deg,#f7eef3,#e8d0dc)' },
              { to:'/dataviz-cibles-valeurs', kicker:'Usages & publics', title:'À qui s\'adressent les outils IA ?', desc:"Artistes, labels, amateurs : segmentation des cibles et promesses de valeur des outils d'intelligence artificielle musicale.", accent:'var(--blue-mid)', bg:'linear-gradient(135deg,#edf1fa,#cdd9f0)' },
              { to:'/dataviz-financeurs', kicker:'Investissements', title:'Qui finance l\'IA musicale ?', desc:"Fonds d'investissement, géants tech et capital-risque structurent l'essor des technologies musicales et leurs logiques économiques.", accent:'#7B5CA5', bg:'linear-gradient(135deg,#f3edf7,#d9c8e8)' },
            ].map(card => (
              <Link key={card.to} to={card.to}>
                <div className="dv-card-home fade-in" style={{ background:'var(--white)', borderRadius:2, overflow:'hidden', border:'1px solid rgba(0,0,0,.06)', transition:'transform .2s,box-shadow .2s' }}
                  onMouseEnter={e => { e.currentTarget.style.transform='translateY(-4px)'; e.currentTarget.style.boxShadow='0 12px 36px rgba(0,0,0,.1)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow='none' }}>
                  <div style={{ height:140, background:card.bg, display:'flex', alignItems:'center', justifyContent:'center', position:'relative', overflow:'hidden' }}>
                    <div style={{ position:'absolute', inset:0, background:'repeating-linear-gradient(-45deg,transparent,transparent 12px,rgba(0,0,0,.025) 12px,rgba(0,0,0,.025) 13px)' }} />
                    <span style={{ fontFamily:'var(--font-title)', fontSize:'.65rem', fontWeight:700, letterSpacing:'.1em', textTransform:'uppercase', color:'var(--grey)', background:'rgba(255,255,255,.8)', padding:'.28rem .65rem', borderRadius:1, position:'relative', zIndex:1 }}>{card.kicker}</span>
                  </div>
                  <div style={{ height:3, background:card.accent }} />
                  <div style={{ padding:'1.3rem 1.4rem 1.6rem', display:'flex', flexDirection:'column', gap:'.45rem' }}>
                    <span style={{ fontFamily:'var(--font-title)', fontSize:'.66rem', fontWeight:700, letterSpacing:'.12em', textTransform:'uppercase', color:'var(--plum)' }}>{card.kicker}</span>
                    <h3 style={{ fontFamily:'var(--font-title)', fontSize:'1rem', fontWeight:800, textTransform:'uppercase', letterSpacing:'.03em', color:'var(--dark)', lineHeight:1.2 }}>{card.title}</h3>
                    <p style={{ fontSize:'.81rem', color:'var(--grey)', lineHeight:1.6 }}>{card.desc}</p>
                    <span style={{ display:'inline-flex', alignItems:'center', gap:'.4rem', marginTop:'.4rem', fontFamily:'var(--font-title)', fontWeight:700, fontSize:'.76rem', letterSpacing:'.08em', textTransform:'uppercase', color:'var(--blue)' }}>
                      Voir la visualisation →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* AXES */}
      <section id="axes" style={{ background:'var(--blue)', color:'#fff', padding:'5rem 2.5rem' }}>
        <FadeSection>
          <div style={{ maxWidth:980, margin:'0 auto' }}>
            <div className="section-kicker" style={{ color:'rgba(255,255,255,.4)' }}>
              <span style={{ background:'rgba(255,255,255,.22)' }} />
              Structure du programme
            </div>
            <h2 style={{ color:'#fff' }}>Trois angles pour <em>tout comprendre</em></h2>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'1.3rem', marginTop:'2.4rem' }} className="axes-grid-home">
              {[
                { num:'01', title:"L'économie de l'indépendance", accent:'var(--blue-light)', text:"Comment la plateformisation a reconfiguré les acteurs et les modèles économiques de la scène musicale indépendante — labels, collectifs, artistes auto-produits, distributeurs numériques. Qui survit, qui prospère, qui disparaît ?" },
                { num:'02', title:'La bataille des données', accent:'var(--neon)', text:"Écoutes, métadonnées, empreintes sonores, comportements d'écoute… Qui a accès à ces données, comment sont-elles exploitées ? Une cartographie des inégalités d'information entre grandes majors et acteurs indépendants." },
                { num:'03', title:"L'IA : outil ou nouveau piège ?", accent:'var(--plum)', text:"Composition automatisée, mastering en ligne, analyse de tendances… Ces outils promettent l'autonomie aux artistes. DM2i interroge ce qu'ils changent vraiment, et les nouvelles dépendances infrastructurelles qu'ils créent en silence." },
              ].map(axe => (
                <div key={axe.num} style={{ background:'rgba(255,255,255,.05)', border:`1px solid rgba(255,255,255,.09)`, borderTop:`3px solid ${axe.accent}`, borderRadius:2, padding:'1.8rem', transition:'background .2s,transform .2s', cursor:'default' }}
                  onMouseEnter={e => { e.currentTarget.style.background='rgba(255,255,255,.09)'; e.currentTarget.style.transform='translateY(-3px)' }}
                  onMouseLeave={e => { e.currentTarget.style.background='rgba(255,255,255,.05)'; e.currentTarget.style.transform='none' }}>
                  <div style={{ fontFamily:'var(--font-mono)', fontSize:'2.3rem', fontWeight:700, color:'rgba(255,255,255,.11)', lineHeight:1, marginBottom:'.7rem' }}>{axe.num}</div>
                  <h3 style={{ fontFamily:'var(--font-title)', fontSize:'1rem', fontWeight:800, textTransform:'uppercase', letterSpacing:'.05em', color:'#fff', marginBottom:'.65rem' }}>{axe.title}</h3>
                  <p style={{ fontSize:'.85rem', color:'rgba(255,255,255,.58)', lineHeight:1.65 }}>{axe.text}</p>
                </div>
              ))}
            </div>
          </div>
        </FadeSection>
      </section>

      {/* CHAÎNE */}
      <section id="chaine" style={{ background:'var(--off-white)', padding:'5rem 2.5rem' }}>
        <FadeSection>
          <div style={{ maxWidth:980, margin:'0 auto' }}>
            <div className="section-kicker">Périmètre d'analyse</div>
            <h2>Une filière <em>transformée</em> de bout en bout</h2>
            <p style={{ fontSize:'.93rem', color:'var(--grey)', maxWidth:620, marginBottom:'.5rem' }}>
              De la création d'un morceau jusqu'à sa monétisation, DM2i examine chaque maillon de la chaîne musicale — en repérant où les données et l'IA s'insèrent aujourd'hui.
            </p>
            <div style={{ display:'flex', flexWrap:'wrap', gap:'.5rem', marginTop:'1.8rem', alignItems:'center' }}>
              {['Composition','Production','Mixage & Mastering','Distribution','Promotion','Monétisation','Droits d\'auteur'].map((step, i, arr) => (
                <span key={step} style={{ display:'inline-flex', alignItems:'center', gap:'.5rem' }}>
                  <span style={{ background:'var(--white)', border:'1px solid rgba(37,67,150,.18)', borderRadius:2, padding:'.55rem 1rem', fontFamily:'var(--font-title)', fontSize:'.8rem', fontWeight:700, letterSpacing:'.06em', textTransform:'uppercase', color:'var(--blue-mid)', transition:'background .2s,color .2s,border-color .2s', cursor:'default' }}
                    onMouseEnter={e => { e.target.style.background='var(--blue)'; e.target.style.color='#fff'; e.target.style.borderColor='var(--blue)' }}
                    onMouseLeave={e => { e.target.style.background='var(--white)'; e.target.style.color='var(--blue-mid)'; e.target.style.borderColor='rgba(37,67,150,.18)' }}>
                    {step}
                  </span>
                  {i < arr.length-1 && <span style={{ color:'var(--plum)', fontSize:'1rem' }}>›</span>}
                </span>
              ))}
            </div>
            <p style={{ fontSize:'.78rem', color:'rgba(0,0,0,.3)', marginTop:'1.3rem', maxWidth:590, fontStyle:'italic' }}>
              Passez sur chaque étape — chacune est aujourd'hui traversée par des outils automatisés et des flux de données que notre recherche documente.
            </p>
          </div>
        </FadeSection>
      </section>

      {/* PARTNERS */}
      <section id="partners" style={{ background:'var(--white)', padding:'3rem 0', borderTop:'1px solid rgba(0,0,0,.06)', overflow:'hidden' }}>
        <div style={{ maxWidth:980, margin:'0 auto 1.8rem', padding:'0 2.5rem' }}>
          <div className="section-kicker">Partenaires &amp; soutiens</div>
        </div>
        <div style={{ width:'100%', overflow:'hidden', WebkitMaskImage:'linear-gradient(90deg,transparent 0%,black 7%,black 93%,transparent 100%)', maskImage:'linear-gradient(90deg,transparent 0%,black 7%,black 93%,transparent 100%)' }}>
          <div style={{ display:'flex', alignItems:'center', width:'max-content', animation:'marquee 26s linear infinite' }}
            onMouseEnter={e => e.currentTarget.style.animationPlayState='paused'}
            onMouseLeave={e => e.currentTarget.style.animationPlayState='running'}>
            {['MICA','CEMTI','LabSIC','DicenIDF','Inria','UBIC','FELIN','Banzai Lab','IUT Bordeaux Montaigne',
              'MICA','CEMTI','LabSIC','DicenIDF','Inria','UBIC','FELIN','Banzai Lab','IUT Bordeaux Montaigne'].map((p,i) => (
              <div key={i} style={{ display:'flex', alignItems:'center', justifyContent:'center', padding:'0 2.5rem', borderRight:'1px solid rgba(0,0,0,.07)', height:60, flexShrink:0 }}>
                <span style={{ fontFamily:'var(--font-title)', fontWeight:800, fontSize:'.92rem', letterSpacing:'.06em', textTransform:'uppercase', color:'var(--grey)', opacity:.45, whiteSpace:'nowrap', cursor:'pointer', transition:'opacity .2s,color .2s' }}
                  onMouseEnter={e => { e.target.style.opacity='1'; e.target.style.color='var(--blue)' }}
                  onMouseLeave={e => { e.target.style.opacity='.45'; e.target.style.color='var(--grey)' }}>
                  {p}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .stat-card-home { padding: 2.2rem 2rem; border-right: 1px solid rgba(150,90,116,.14); }
        .stat-card-home:last-child { border-right: none; }
        .intro-lead { font-family: var(--font-body); font-size: 1.05rem; font-weight: 700; color: var(--dark); max-width: 700px; margin-bottom: .9rem; }
        .intro-body { font-size: .93rem; color: var(--grey); max-width: 700px; margin-bottom: 1rem; line-height: 1.8; }
        @media (max-width: 840px) {
          .stats-strip-home { grid-template-columns: 1fr !important; }
          .stat-card-home { border-right: none; border-bottom: 1px solid rgba(150,90,116,.12); }
          .about-grid-home { grid-template-columns: 1fr !important; }
          .axes-grid-home { grid-template-columns: 1fr !important; }
          .dv-grid-home { grid-template-columns: 1fr !important; }
          .carto-card-home { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </main>
  )
}
