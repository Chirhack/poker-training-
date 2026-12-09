/* Données partagées des ranges (ranges d'apprentissage, proches GTO, 6-max 100 BB).
   Utilisé par poker_ranges.html et poker_revision.html : un seul endroit à modifier. */
const RK="AKQJT98765432";
const RANK_TO_VAL={};"23456789TJQKA".split("").forEach((r,i)=>RANK_TO_VAL[r]=i+2);
const VAL_TO_RANK={};for(const r in RANK_TO_VAL)VAL_TO_RANK[RANK_TO_VAL[r]]=r;
function expandToken(tok){
  const out=new Set();
  if(tok.includes("-")){
    const[lo,hi]=tok.split("-");
    let a=RANK_TO_VAL[lo[0]],b=RANK_TO_VAL[hi[0]];if(a>b)[a,b]=[b,a];
    for(let v=a;v<=b;v++)out.add(VAL_TO_RANK[v]+VAL_TO_RANK[v]);
    return out;
  }
  const plus=tok.endsWith("+");const base=plus?tok.slice(0,-1):tok;
  if(base.length===2){const v=RANK_TO_VAL[base[0]];
    if(plus){for(let vv=v;vv<=14;vv++)out.add(VAL_TO_RANK[vv]+VAL_TO_RANK[vv]);}else out.add(base[0]+base[0]);
  }else{const r1=base[0],r2=base[1],su=base[2];const v1=RANK_TO_VAL[r1],v2=RANK_TO_VAL[r2];
    if(plus){for(let vv=v2;vv<v1;vv++)out.add(r1+VAL_TO_RANK[vv]+su);}else out.add(r1+r2+su);}
  return out;
}
const R=str=>{const s=new Set();for(const t of str.split(/\s+/).filter(Boolean))for(const h of expandToken(t))s.add(h);return s;};

/* ---------------- DONNÉES (ranges d'apprentissage, proches GTO) ---------------- */
const OPEN={
  UTG:"22+ A2s+ KTs+ QTs+ J9s+ T9s 98s 87s 76s AJo+ KQo",
  MP:"22+ A2s+ K9s+ Q9s+ J9s+ T8s+ 98s 87s 76s 65s ATo+ KJo+ QJo",
  CO:"22+ A2s+ K7s+ Q8s+ J8s+ T8s+ 97s+ 86s+ 76s 65s 54s A9o+ KTo+ QTo+ JTo",
  BTN:"22+ A2s+ K2s+ Q4s+ J6s+ T6s+ 96s+ 85s+ 74s+ 64s+ 53s+ 43s A2o+ K8o+ Q9o+ J9o+ T8o+ 98o 87o",
  SB:"22+ A2s+ K2s+ Q4s+ J6s+ T6s+ 96s+ 85s+ 75s+ 64s+ 54s A2o+ K7o+ Q9o+ J9o+ T9o 98o"
};
/* face à une ouverture : clé "relanceur>situation du héros" (MID = MP/CO, BTN, SB, BB) */
const VSO={
  "UTG>MID":{b:"QQ+ AKs AKo", c:"77-JJ AQs AJs KQs AQo"},
  "MP>MID": {b:"QQ+ AKs AKo", c:"66-JJ AQs AJs ATs KQs QJs JTs AQo"},
  "UTG>BTN":{b:"QQ+ AKs AKo", c:"22-JJ AQs AJs ATs KQs KJs QJs JTs T9s AQo"},
  "MP>BTN": {b:"JJ+ AQs+ AKo A5s", c:"22-TT AJs ATs KQs KJs QJs JTs T9s 98s AQo KQo"},
  "CO>BTN": {b:"TT+ AQs+ AKo A5s A4s", c:"22-99 AJs ATs KJs KQs QJs JTs T9s 98s AQo KQo"},
  "UTG>SB": {b:"QQ+ AKs AKo A5s", c:"99-JJ AQs AJs KQs"},
  "MP>SB":  {b:"JJ+ AQs+ AKo A5s A4s", c:"77-TT AJs KQs"},
  "CO>SB":  {b:"TT+ AJs+ AQo+ KQs A5s A4s", c:"88-99 ATs KQs"},
  "BTN>SB": {b:"99+ ATs+ AJo+ KQs A5s A4s A3s", c:"55-88 A9s KTs+ QTs+ JTs T9s"},
  "UTG>BB": {b:"QQ+ AKs AKo A5s A4s", c:"22-JJ A9s+ KQs KJs KTs QJs QTs JTs J9s T9s 98s 87s 76s AQo AJo KQo"},
  "MP>BB":  {b:"TT+ AQs+ AKo A5s A4s", c:"22-99 A2s+ K9s+ Q9s+ J9s+ T9s 98s 87s 76s 65s AJo+ KQo"},
  "CO>BB":  {b:"99+ AQs+ AKo A5s A4s A3s", c:"22-88 A2s+ K8s+ Q9s+ J9s+ T9s 98s 87s 76s 65s 54s ATo+ KJo+ QJo"},
  "BTN>BB": {b:"99+ AQs+ AKo A5s A4s A3s K9s Q9s J9s T8s 76s", c:"22-88 A2s+ K2s+ Q8s+ J8s+ T8s+ 97s+ 86s+ 75s+ 65s 54s A8o+ KTo+ QTo+ JTo"},
  "SB>BB":  {b:"99+ AJs+ AQo+ KQs A5s A4s A3s", c:"22-88 A2s+ K5s+ Q7s+ J8s+ T8s+ 97s+ 86s+ 75s+ 65s 54s A2o+ K9o+ Q9o+ J9o+ T9o 98o"}
};
/* face à un 3-bet : clé "ouvreur|IP/OOP" (IP = tu es en position sur le 3-beteur) */
const V3={
  "UTG|OOP":{b:"KK+ AKs AKo A5s", c:"TT-QQ AQs"},
  "UTG|IP": {b:"QQ+ AKs AKo A5s A4s", c:"88-JJ AQs AJs KQs"},
  "MP|OOP": {b:"KK+ AKs AKo A5s", c:"TT-QQ AQs AJs"},
  "MP|IP":  {b:"QQ+ AKs AKo A5s A4s", c:"77-JJ AQs AJs ATs KQs AQo"},
  "CO|OOP": {b:"QQ+ AKs AKo A5s A4s", c:"88-JJ AQs AJs KQs"},
  "CO|IP":  {b:"QQ+ AKs AKo A5s A4s A3s", c:"66-JJ AQs AJs ATs KQs KJs QJs JTs AQo"},
  "BTN|IP": {b:"QQ+ AKs AKo A5s A4s A3s", c:"55-JJ A9s+ KTs+ QTs+ JTs T9s 98s AJo+ KQo"},
  "SB|OOP": {b:"QQ+ AKs AKo A5s A4s", c:"66-JJ AQs AJs ATs KQs KJs QJs JTs AQo"}
};
/* face à un 4-bet : tu avais 3-bet */
const V4={
  early:{b:"KK+ AKs", c:"QQ AKo", label:"4-bet d'un joueur de début de table (UTG / MP)"},
  lateIP:{b:"KK+ AKs A5s A4s", c:"TT-QQ AQs AKo", label:"4-bet d'un joueur tardif — tu es en position"},
  lateOOP:{b:"KK+ AKs A5s", c:"JJ-QQ AQs AKo", label:"4-bet d'un joueur tardif — tu es hors position"}
};
const POS=["UTG","MP","CO","BTN","SB","BB"];
