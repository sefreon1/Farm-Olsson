// Farm-Olsson – spa till B&B på slottet: designa spaet själv på en karta. Varje del kostar pengar och ger intäkter.
const SPA={pool:['🏊','Pool',60000,2500],jacuzzi:['🛁','Bubbelbad',30000,1400],sauna:['🧖','Bastu',25000,1100],cold:['🧊','Kallbad',15000,600],
 massage:['💆','Massage',40000,2000],therapy:['🧘','Terapi',35000,1600],bar:['🍹','Bar',20000,900],lounge:['🪑','Vilstolar',5000,200],
 shower:['🚿','Dusch',8000,0],plant:['🌿','Växter',2000,0]};
const SPW=6,SPH=7;S.spa=S.spa||Array(SPW*SPH).fill(null);
const spaOk=()=>S.e>=3&&S.h.u.bnb,nb=i=>{const x=i%SPW,y=Math.floor(i/SPW),r=[];if(x>0)r.push(i-1);if(x<SPW-1)r.push(i+1);if(y>0)r.push(i-SPW);if(y<SPH-1)r.push(i+SPW);return r};
function spaCalc(){const c=S.spa,fac=c.filter(k=>k&&SPA[k][3]>0).length,showers=c.filter(k=>k=='shower').length,need=Math.ceil(fac/4);let total=0;const per=[];
 c.forEach((k,i)=>{if(!k||!SPA[k][3])return per[i]=0;let m=1;const n=nb(i).map(j=>c[j]);
  m+=.1*n.filter(x=>x=='plant').length;if((k=='sauna'&&n.includes('cold'))||(k=='cold'&&n.includes('sauna')))m+=.25;if(k=='pool'&&n.includes('lounge'))m+=.2;
  if((k=='massage'&&n.includes('therapy'))||(k=='therapy'&&n.includes('massage')))m+=.15;if(k=='bar'&&n.includes('pool'))m+=.2;per[i]=SPA[k][3]*m;total+=per[i]});
 const showerOk=showers>=need,inc=Math.round(total*(showerOk?1:.7)*repMul()),upkeep=c.reduce((a,k)=>a+(k?Math.round(SPA[k][2]*.01):0),0);
 return {fac,showers,need,showerOk,inc,upkeep,per}}
let spaTool='pool';
function spaDraw(){const c=spaCalc();st().innerHTML=`<div class="spagrid">${S.spa.map((k,i)=>`<button class="spac ${k?'has':''}" onclick="spaCell(${i})">${k?SPA[k][0]:''}${k&&c.per[i]>SPA[k][3]?'<i>✨</i>':''}</button>`).join('')}</div>`;
 hud(`Ger <b>${kr(c.inc)}</b>/dag · underhåll ${kr(c.upkeep)}/dag · netto <b class="${c.inc-c.upkeep>=0?'':'n'}">${kr(c.inc-c.upkeep)}</b>${c.showerOk?'':` · ⚠️ ${c.need-c.showers} duschar saknas (−30 %)`}<br><small>Bastu bredvid kallbad +25 %, pool bredvid vilstolar +20 %, bar bredvid pool +20 %, massage bredvid terapi +15 %, växter +10 % till grannarna. 1 dusch per 4 anläggningar.</small>`);
 ctl(Object.keys(SPA).map(k=>`<button class="seed ${spaTool==k?'on':''}" onclick="spaTool='${k}';spaDraw()"><span>${SPA[k][0]}</span>${SPA[k][1]}<br><small>${kr(SPA[k][2])}${SPA[k][3]?' · +'+kr(SPA[k][3]):''}</small></button>`).join('')+`<button class="seed ${spaTool=='rm'?'on':''}" onclick="spaTool='rm';spaDraw()"><span>🗑️</span>Riv<br><small>halva pengarna tillbaka</small></button>`)}
function spaCell(i){const k=S.spa[i];if(spaTool=='rm'){if(!k)return tell('Rutan är redan tom.');const v=Math.round(SPA[k][2]/2);cash(v,'Rev '+SPA[k][1].toLowerCase()+' i spaet');S.spa[i]=null;sfx('pop');return spaDraw()}
 if(k)return tell(`Här står redan ${SPA[k][1].toLowerCase()}. Välj 🗑️ Riv först om du vill byta.`);const s=SPA[spaTool];if(S.m<s[2])return tell(`${s[1]} kostar ${kr(s[2])}. Du har ${kr(S.m)}.`);
 cash(-s[2],'Byggde '+s[1].toLowerCase()+' i spaet');S.spa[i]=spaTool;stat('spa');sfx('coin');pop(s[0],(i%SPW+.5)/SPW*100,(Math.floor(i/SPW)+.5)/SPH*100,'ok');spaDraw()}
SCN.spa={t:'🧖 Designa spaet',can:()=>S.e<3?'Spaet kan byggas när du bor på slott.':!S.h.u.bnb?'Spaet hör till B&B:t. Gör om huset till B&B först.':'',start(){spaDraw()}};
function spaCard(){if(S.e<3)return '';if(!S.h.u.bnb)return '<div class="card"><h2>🧖 Spa</h2><small>Gör om huset till B&B så kan du bygga ett spa till gästerna.</small></div>';const c=spaCalc(),n=S.spa.filter(Boolean).length;
 return `<div class="card"><h2>🧖 Spaet</h2><div class="row"><div>${n?`${n} delar · ger ${kr(c.inc)}/dag · underhåll ${kr(c.upkeep)}/dag`:'Inget byggt än'}<small>Designa spaet på en egen karta med pool, bubbelbad, bastu, massage, terapi och mer. Rätt grannar ger bonus.</small></div></div><div class="btns"><button class="btn big" onclick="scene('spa')">🧖 Designa spaet</button></div></div>`}
const _homeSpa=V.home;V.home=()=>{const h=_homeSpa(),i=h.indexOf('<div class="card"><h2>Bygg ut');return i<0?h+spaCard():h.slice(0,i)+spaCard()+h.slice(i)};
const _dhSpa=dayHook;dayHook=()=>{_dhSpa();if(!spaOk())return;const c=spaCalc();if(c.inc)cash(c.inc,'Spaet');if(c.upkeep)cash(-c.upkeep,'Underhåll av spaet')};
ACH.push(['🧖','Spadesigner',()=>S.spa.filter(Boolean).length>=12,20000]);
HELP[2][1].push(['🧖','Spaet','På slottet kan B&B:t få ett spa. Placera pool, bubbelbad, bastu, kallbad, massage, terapi, bar, vilstolar, duschar och växter på kartan. Varje del kostar pengar och ger intäkter varje dag, och rätt grannar ger bonus.']);
