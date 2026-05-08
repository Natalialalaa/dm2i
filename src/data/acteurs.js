export const STREAMS = [
  { name:'Spotify',       val:'40 Md$',  country:'Suède',       year:2006, color:'#1DB954' },
  { name:'Apple Music',   val:'20 Md$',  country:'États-Unis',  year:2015, color:'#FC3C44' },
  { name:'Amazon Music',  val:'3,8 Md$', country:'États-Unis',  year:2007, color:'#FF9900' },
  { name:'YouTube Music', val:'10 Md$',  country:'États-Unis',  year:2018, color:'#FF0000' },
  { name:'Deezer',        val:'700 M$',  country:'France',      year:2007, color:'#A238FF' },
  { name:'Tidal',         val:'500 M$',  country:'États-Unis',  year:2014, color:'#00FFFF' },
  { name:'SoundCloud',    val:'800 M$',  country:'Allemagne',   year:2007, color:'#FF5500' },
  { name:'Qobuz',         val:'200 M$',  country:'France',      year:2007, color:'#2D5BE3' },
  { name:'Bandcamp',      val:'400 M$',  country:'États-Unis',  year:2008, color:'#1DA0C3' },
];

export const DISTRIBUTORS_GEO = [
  { country:'États-Unis', n:14, pct:58, color:'#3F73EB' },
  { country:'Europe',     n:7,  pct:29, color:'#965A74' },
  { country:'Canada',     n:2,  pct:8,  color:'#3B5AA5' },
  { country:'Autre',      n:1,  pct:4,  color:'#6B8FD4' },
];

export const DISTRIBUTORS_ERAS = [
  { era:'Avant 2010', n:8,  color:'#254396' },
  { era:'2010–2019',  n:10, color:'#3B5AA5' },
  { era:'2020+',      n:6,  color:'#3F73EB' },
];

export const MAJORS = [
  { name:'Universal Music', country:'Pays-Bas/États-Unis', year:1934, color:'#3F73EB' },
  { name:'Sony Music',      country:'États-Unis',          year:1929, color:'#965A74' },
  { name:'Warner Music',    country:'États-Unis',          year:1958, color:'#254396' },
  { name:'BMG Rights',      country:'Allemagne',           year:2008, color:'#3B5AA5' },
  { name:'Warner Chappell', country:'États-Unis',          year:1987, color:'#6B8FD4' },
];

export const INFRA = [
  { name:'AWS',         country:'États-Unis', year:2006, color:'#FF9900' },
  { name:'Google Cloud',country:'États-Unis', year:2008, color:'#4285F4' },
  { name:'Microsoft Azure',country:'États-Unis',year:2008, color:'#0089D6' },
  { name:'OpenAI',      country:'États-Unis', year:2015, color:'#10A37F' },
  { name:'NVIDIA',      country:'États-Unis', year:1993, color:'#76B900' },
  { name:'Oracle Cloud',country:'États-Unis', year:1977, color:'#F80000' },
  { name:'Microsoft',   country:'États-Unis', year:1975, color:'#0089D6' },
];

export const GEO_LAYERS = [
  { label:'Streaming',     us:78, eu:22 },
  { label:'Distribution',  us:58, eu:42 },
  { label:'Majors',        us:80, eu:20 },
  { label:'Infrastructure',us:100,eu:0  },
];
