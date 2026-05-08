export const TYPE_DATA = [
  { type:'Venture Capital',    n:35, pct:66, color:'#3F73EB',
    desc:"Fonds d'investissement spécialisés dans les startups à forte croissance. Modèle dominant dans l'IA musicale.",
    examples:'Sequoia Capital, Andreessen Horowitz, General Catalyst, Lightspeed…' },
  { type:'Business Angel',     n:7,  pct:13, color:'#965A74',
    desc:"Investisseurs individuels qui apportent capital et expertise aux premières étapes.",
    examples:'Will.i.am, Nat Friedman, Daniel Gross, Mike Krieger, Oriol Vinyals…' },
  { type:'Strategic Investor', n:6,  pct:11, color:'#3B5AA5',
    desc:"Entreprises qui investissent dans un secteur lié à leur activité principale (ex. Sony Innovation Fund).",
    examples:'Warner Music Group, Sony Innovation Fund, Native Instruments, UnitedMasters…' },
  { type:'Corporate VC',       n:3,  pct:6,  color:'#254396',
    desc:"Bras d'investissement de grandes corporations technologiques.",
    examples:'NVentures (NVIDIA), SMBC Venture Capital, NetEase…' },
  { type:'Public Fund',        n:2,  pct:4,  color:'#6B8FD4',
    desc:"Financements publics ou para-publics européens et canadiens.",
    examples:'Horizon 2020 (UE), Investissement Québec, Fonds FTQ…' },
];

export const GEO_DATA = [
  { country:'États-Unis',   n:37, pct:70, color:'#3F73EB' },
  { country:'Europe',       n:9,  pct:17, color:'#965A74' },
  { country:'Canada',       n:3,  pct:6,  color:'#3B5AA5' },
  { country:'Asie',         n:2,  pct:4,  color:'#254396' },
  { country:'Autre',        n:2,  pct:4,  color:'#6B8FD4' },
];

export const KEY_INVESTORS = [
  { name:'Andreessen Horowitz', portfolio:['Udio', 'ElevenLabs', 'UnitedMasters'], country:'États-Unis' },
  { name:'Sequoia Capital',     portfolio:['Suno', 'ElevenLabs'],                  country:'États-Unis' },
  { name:'Lightspeed Ventures', portfolio:['Suno', 'ElevenLabs'],                  country:'États-Unis' },
  { name:'Menlo Ventures',      portfolio:['Suno'],                                 country:'États-Unis' },
  { name:'Warner Music Group',  portfolio:['LANDR', 'Boomy', 'Endel'],             country:'États-Unis' },
  { name:'Sony Innovation Fund',portfolio:['LANDR'],                                country:'Japon' },
];
