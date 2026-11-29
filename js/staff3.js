// Farm-Olsson – välj vad personalen gör: vilken öl bryggmästaren brygger, vad kocken lagar, vad sågaren sågar,
// vilka båtar som byggs och vilken frukt trädgårdsmästaren planterar. "Automatiskt" prioriterar det uppdragen behöver.
S.job=S.job||{};
const JOBS={brew:{t:'Bryggmästaren brygger',o:()=>Object.keys(O).map(k=>[k,O[k][0],O[k][1],O[k][5],O[k][2]+' 🌾'])},
 cook:{t:'Kocken lagar',o:()=>Object.keys(KR).map(r=>[r,K[r][0],K[r][1],KL[r],Object.keys(KR[r][0]).map(k=>KR[r][0][k]+(k=='grain'?'🌾':item(k)[0])).join('+')])},
 sawer:{t:'Sågaren sågar',o:()=>Object.keys(P).map(k=>[k,P[k][0],P[k][1],P[k][5],P[k][2]+' 🪵'])},
 boatb:{t:'Båtbyggaren bygger',o:()=>Object.keys(Q).map(k=>[k,Q[k][0],Q[k][1],Q[k][5],Q[k][2]+' 🪚'])},
 garden:{t:'Trädgårdsmästaren planterar',o:()=>Object.keys(G).map(k=>[k,G[k][0],G[k][1],G[k][5],G[k][2]+' kr'])}};
const jobOf=r=>S.job[r]||'auto',needs=k=>conNeed(k)||ordNeed(k);
function setJob(r,v){const o=JOBS[r].o().find(x=>x[0]==v);if(o&&lvl()<o[3])return tell(`${o[2]} låses upp på nivå ${o[3]}.`);S.job[r]=v;tell(v=='auto'?'Personalen väljer själv och prioriterar det som uppdragen behöver.':`Nu gör personalen bara ${o[2].toLowerCase()}.`);render()}
// Välj jobb innan den vanliga personalrutinen körs
function pickJob(r){const v=jobOf(r);if(v!='auto')return v;const ok=JOBS[r].o().filter(x=>lvl()>=x[3]);
 const want=r=='brew'?ok.find(x=>needs('o:'+x[0])):r=='cook'?ok.find(x=>needs('k:'+x[0])):null;return want?want[0]:null}
function jobStatus(r){const v=jobOf(r),name=v=='auto'?'väljer själv':JOBS[r].o().find(x=>x[0]==v)[2].toLowerCase();
 const busy=r=='brew'?S.bj&&O[S.bj.r]:r=='cook'?S.kj&&K[S.kj.r]:r=='sawer'?S.saw&&P[S.saw.r]:r=='boatb'?S.boat&&Q[S.boat.r]:null;
 if(busy)return `Gör nu: ${busy[0]} ${busy[1]}`;if(v=='auto')return 'Väntar på råvaror';
 const miss=r=='brew'?`behöver ${O[v][2]} säd, har ${S.grain||0}`:r=='cook'?missingWhy(KR[v][0]).split('.')[0]:r=='sawer'?`behöver ${P[v][2]} timmer, har ${S.logs||0}`:r=='boatb'?`behöver ${Q[v][2]} plankor, har ${S.planks||0}`:'';return miss?'Väntar: '+miss:''}
const _swJ=staffWork;staffWork=()=>{if(S.e>=2){
 if(crewN('brew')&&S.b.brew&&!S.bj){const k=pickJob('brew');if(k&&(S.grain||0)>=O[k][2])brewStart(k)}
 if(crewN('cook')&&S.b.kitchen&&!S.kj){const r=pickJob('cook');if(r&&kHave(r))cook(r)}
 if(crewN('sawer')&&S.b.saw&&!S.saw&&jobOf('sawer')!='auto'){const k=jobOf('sawer');if((S.logs||0)>=P[k][2])saw(k)}
 if(crewN('boatb')&&S.b.yard&&!S.boat&&jobOf('boatb')!='auto'){const k=jobOf('boatb');if((S.planks||0)>=Q[k][2])build(k)}}
 const g=S.gf;if(jobOf('garden')!='auto')S.gf=jobOf('garden');
 try{_swJ()}finally{S.gf=g}};
// Inställningar i fliken Personal
const _stJ=V.staff;V.staff=()=>{let h=_stJ();const roles=Object.keys(JOBS).filter(r=>crewN(r));if(!roles.length)return h;
 h+='<div class="card"><h2>🛠️ Vad personalen gör</h2><small>Välj vad personalen ska göra. ”Automatiskt” gör först det som beställningar och kontrakt behöver, annars det som ger mest pengar.</small>';
 roles.forEach(r=>{const v=jobOf(r);h+=`<h3 class="rq">${W[r][0]} ${JOBS[r].t}</h3><div class="seeds jobs"><button class="seed ${v=='auto'?'on':''}" onclick="setJob('${r}','auto')"><span>🤖</span>Automatiskt</button>`+
  JOBS[r].o().map(x=>`<button class="seed ${v==x[0]?'on':''} ${lvl()<x[3]?'dis':''}" onclick="setJob('${r}','${x[0]}')"><span>${x[1]}</span>${x[2]}<br><small>${lvl()<x[3]?'Nivå '+x[3]:x[4]}</small></button>`).join('')+`</div><small class="jobst">${jobStatus(r)}</small>`});
 return h+'</div>'};
