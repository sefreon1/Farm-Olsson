// Farm-Olsson – mer personal: bryggmästare, kock, sågare, båtbyggare, cafébiträde, butiksbiträde, biodlare, fiskare, trädgårdsmästare och vinodlare.
Object.assign(W,{brew:['🍺','Bryggmästare',1500,120,'Brygger öl av säden i MicroOlsson',6,'brew'],cook:['👨‍🍳','Kock',1500,120,'Lagar mat i gårdsköket av råvarorna i jordkällaren',6,'kitchen'],
 sawer:['🪚','Sågare',1200,100,'Sågar timmer i sågverket, plankor går till båtvarvet',5,'saw'],boatb:['⚓','Båtbyggare',2000,150,'Bygger och säljer båtar av plankorna',7,'yard'],
 cafe:['☕','Cafébiträde',800,80,'Fler gäster i gårdscaféet, +50 % per biträde',5,'cafe'],shop:['🛍️','Butiksbiträde',800,80,'Fler kunder i gårdsbutiken',5,'fshop'],
 bees:['🐝','Biodlare',900,80,'Skördar honungen i bikuporna',5,'bees'],fisher:['🎣','Fiskare',900,80,'Fiskar i sjön hela dagen',5,'pier'],
 garden:['🌷','Trädgårdsmästare',1200,100,'Plockar frukt i växthuset och fruktträdgården',6,'gh'],vintner:['🍇','Vinodlare',1500,120,'Skördar druvorna i vinodlingen',7,'vine']});
const crewN=k=>S.crew.filter(c=>c.k==k).length,hasB=k=>W[k][6]?(k=='garden'?S.b.gh||S.b.orchard:S.b[W[k][6]]):true;
hire=function(k){const d=W[k];if(S.e<2)return tell('Personal kan bara anställas på herrgård eller slott.');if(lvl()<d[5])return tell(`${d[1]} kan anställas från nivå ${d[5]}.`);
 if(!hasB(k))return tell(`En ${d[1].toLowerCase()} behöver ${B[d[6]][1].toLowerCase()}. Bygg det först.`);if(S.m<d[2])return tell(`Att anställa en ${d[1].toLowerCase()} kostar ${kr(d[2])}. Du har ${kr(S.m)}.`);
 const n=pick(NAMES);cash(-d[2],'Anställde '+n);S.crew.push({k,n,xp:0,sal:d[3]});syncWk();render()};
V.staff=()=>{const L=lvl();let h='<div class="card"><h2>Personal</h2>'+(S.e<2?'<small>Personal kan bara anställas på herrgård eller slott.</small>':S.crew.length?`<small>${S.crew.length} anställda · löner ${kr(wages())} per dag</small>`:'<small>Inga anställda än.</small>');
 const c0=S.ask&&S.crew[S.ask.i];if(c0)h+=`<div class="say">${W[c0.k][0]} ${c0.n}: ”Jag vill ha ${kr(S.ask.a)} mer i lön per dag.”<div class="btns"><button class="btn" onclick="raise(1)">Ja, höj lönen</button><button class="btn alt" onclick="raise(0)">Nej</button></div></div>`;
 S.crew.forEach((c,i)=>{h+=`<div class="row"><span class="ic">${W[c.k][0]}</span><div>${c.n} · ${W[c.k][1]}<small>${'★'.repeat(lvC(c))} nivå ${lvC(c)} · lön ${kr(c.sal)}/dag${hasB(c.k)?'':' · har ingen arbetsplats!'}</small></div><button class="btn alt" onclick="fire(${i})">Säg upp</button></div>`});
 h+='</div><div class="card"><h2>Anställ</h2>';
 for(const k in W){const d=W[k];h+=`<div class="row"><span class="ic">${d[0]}</span><div>${d[1]}${crewN(k)?` · ${crewN(k)} anställd${crewN(k)>1?'a':''}`:''}<small>${d[4]} · från ${kr(d[3])}/dag${d[6]&&!hasB(k)?` · kräver ${B[d[6]][1].toLowerCase()}`:''}</small></div>${S.e<2?'<small>Kräver herrgård</small>':L<d[5]?L0(d[5]):pbtn(d[2],1,`hire('${k}')`)}</div>`}
 return h+'</div><div class="card"><small>Personalen jobbar av sig själv och blir bättre för varje dag. Ibland vill någon ha högre lön. Säger du nej kan de säga upp sig.</small></div>'};
// Arbetet, varannan sekund
const ready=(t,secs)=>S.t-t>=secs;
function staffWork(){if(S.e<2)return;
 if(crewN('brew')&&S.b.brew){if(S.bj){if(ready(S.bj.t,O[S.bj.r][3]))brewSell(null)}else if(jobOf('brew')=='auto'){const k=Object.keys(O).filter(k=>lvl()>=O[k][5]&&(S.grain||0)>=O[k][2]).sort((a,b)=>O[b][4]-O[a][4])[0];if(k)brewStart(k)}}
 if(crewN('cook')&&S.b.kitchen){if(S.kj){if(ready(S.kj.t,KR[S.kj.r][1]))cookDone(null)}else if(jobOf('cook')=='auto'){const r=Object.keys(KR).filter(r=>lvl()>=KL[r]&&kHave(r)).sort((a,b)=>K[b][3]-K[a][3])[0];if(r)cook(r)}}
 if(crewN('sawer')&&S.b.saw){if(S.saw){if(ready(S.saw.t,P[S.saw.r][3])){if(S.saw.r=='plank'&&S.b.yard)toYard();else sell(null)}}else if(S.logs&&jobOf('sawer')=='auto'){const k=S.b.yard&&(S.planks||0)<16?'plank':Object.keys(P).filter(k=>lvl()>=P[k][5]&&S.logs>=P[k][2]).sort((a,b)=>P[b][4]-P[a][4])[0];if(k&&S.logs>=P[k][2])saw(k)}}
 if(crewN('boatb')&&S.b.yard){if(S.boat){if(ready(S.boat.t,Q[S.boat.r][3]))sellBoat(null)}else if(jobOf('boatb')=='auto'){const k=Object.keys(Q).filter(k=>lvl()>=Q[k][5]&&(S.planks||0)>=Q[k][2]).sort((a,b)=>Q[b][4]-Q[a][4])[0];if(k)build(k)}}
 if(crewN('bees')&&S.b.bees&&Math.floor(S.hacc)>=Math.max(1,S.hives))honey(null);
 if(crewN('fisher')&&S.b.pier){const tm=S.st.boat?40:60;if(!S.fish)S.fish={t:S.t};else if(ready(S.fish.t,tm)){const n=(2+Math.floor(Math.random()*3))*(S.st.boat?2:1);S.fish=null;stat('fish');for(let i=0;i<n;i++)sale('k:fish',null)}}
 if(crewN('garden')){(S.gh||[]).forEach((p,i)=>{if(p&&ready(p.t,G[p.c][4]))pot(i,null)});if(season()!=3)(S.orch||[]).forEach((p,i)=>{if(p&&S.t-p.t>=300&&S.t-Math.max(p.p,p.t+180)>=120)oTap(i,null)})}
 if(crewN('vintner')&&grapeSeason())(S.vines||[]).forEach((v,i)=>{if(v&&S.t-v.t>=VMAT&&S.t-Math.max(v.p,v.t+VMAT-VPICK)>=VPICK)vTap(i,null)});
 for(let i=0;i<crewN('shop');i++)customers()}
let swAcc=0;const _thS=tickHook;tickHook=()=>{_thS();if(++swAcc>=2){swAcc=0;staffWork()}
 if(S.b.cafe&&crewN('cafe')&&S.e>=2&&S.t%20==0){const v=Math.round(25*(1+S.rep/100)*.5*crewN('cafe')*(season()==1?1.5:season()==3?.6:1));S.m+=v;S.inc+=v;S.cafe=(S.cafe||0)+v}};
HELP[1][1].forEach(r=>{if(r[1]=='Personal')r[2]='Anställ drängar, djurskötare, skogshuggare, bryggmästare, kock, sågare, båtbyggare, biträden i café och butik, biodlare, fiskare, trädgårdsmästare och vinodlare. Bara på herrgård och slott.'});
// Djuruppfödare: parar djuren när det går, en gång per stall och dag, och bara när det finns plats för ungen
W.breeder=['🐣','Djuruppfödare',1500,110,'Parar djuren under rätt säsong när det finns plats för ungarna',6,null];
const _swB=staffWork;staffWork=()=>{_swB();if(S.e<2||!crewN('breeder'))return;
 ['coop','hutch','sty','stable','fold','paddock'].forEach(b=>{if(!S.b[b]||cnt(b)+S.an.filter(a=>A[a.k][8]==b&&a.preg!=null).length>=cap())return;
  const ok=Object.keys(A).some(k=>A[k][8]==b&&S.br[b+k]!==day()&&BR[k][0].includes(season())&&S.an.some(a=>a.k==k&&canDad(a))&&S.an.some(a=>a.k==k&&canMom(a))&&S.m>=vet(k));if(ok)breed(b)})};
// B&B-värd: tar emot gästerna och tar betalt när de checkar ut
W.host=['🛎️','B&B-värd',1000,90,'Tar betalt av B&B-gästerna när de checkar ut (kräver B&B)',5,null];
const _hireH=hire;hire=k=>{if(k=='host'&&!S.h.u.bnb)return tell('En B&B-värd behövs först när huset är ett B&B. Gör om huset till B&B under Hem.');_hireH(k)};
const _swH=staffWork;staffWork=()=>{_swH();if(S.e>=2&&crewN('host')&&S.h.u.bnb&&S.t-S.h.g>=120)guests(null)};
