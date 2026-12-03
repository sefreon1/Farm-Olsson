// Farm-Olsson – spa till B&B på slottet: designa spaet själv på en karta. Varje del kostar pengar och ger intäkter.
const SPA={pool:['🏊','Pool',60000,2500],jacuzzi:['🛁','Bubbelbad',30000,1400],sauna:['🧖','Bastu',25000,1100],cold:['🧊','Kallbad',15000,600],
 massage:['💆','Massage',40000,2000],therapy:['🧘','Terapi',35000,1600],bar:['🍹','Bar',20000,900],lounge:['🪑','Vilstolar',5000,200],
 shower:['🚿','Dusch',8000,0],plant:['🌿','Växter',2000,0]};
const SPW=6,SPH=7;S.spa=S.spa||Array(SPW*SPH).fill(null);
const spaOk=()=>S.e>=3&&S.h.u.bnb,nb=i=>{const x=i%SPW,y=Math.floor(i/SPW),r=[];if(x>0)r.push(i-1);if(x<SPW-1)r.push(i+1);if(y>0)r.push(i-SPW);if(y<SPH-1)r.push(i+SPW);return r};
const MAXS={pool:2,jacuzzi:3,sauna:2,cold:2,massage:3,therapy:3,bar:1,lounge:8,plant:6},WET=['pool','jacuzzi'],QUIET=['massage','therapy'];
function probs(i,c){const k=c[i];if(!k)return [];const n=nb(i).map(j=>c[j]),p=[],nm=x=>SPA[x][1].toLowerCase(),idx=c.slice(0,i+1).filter(x=>x==k).length;
 if(MAXS[k]&&idx>MAXS[k])p.push(`Högst ${MAXS[k]} ${nm(k)} får plats i spaet.`);
 if(k=='shower'){const fac=c.filter(x=>x&&SPA[x][3]>0).length;if(idx>Math.ceil(fac/4)+1)p.push('För många duschar. Det behövs 1 dusch per 4 anläggningar.')}
 if(k=='cold'&&!n.includes('sauna'))p.push('Kallbadet måste ligga bredvid en bastu.');
 if(k=='pool'&&!n.includes('shower'))p.push('Poolen måste ha en dusch bredvid.');
 if(k=='lounge'&&!n.some(x=>WET.includes(x)))p.push('Vilstolar ska stå bredvid en pool eller ett bubbelbad.');
 if(k=='bar'&&!c.some(x=>WET.includes(x)))p.push('Baren behöver en pool eller ett bubbelbad i spaet.');
 if(QUIET.includes(k)&&n.some(x=>WET.includes(x)||x=='bar'))p.push(`${SPA[k][1]} behöver lugn och får inte ligga bredvid pool, bubbelbad eller bar.`);
 if((WET.includes(k)||k=='bar')&&n.some(x=>QUIET.includes(x)))p.push(`${SPA[k][1]} får inte ligga bredvid massage eller terapi, det blir för stökigt.`);
 if(k=='pool'&&n.includes('pool'))p.push('Två pooler får inte ligga bredvid varandra.');
 if((k=='bar'&&n.includes('sauna'))||(k=='sauna'&&n.includes('bar')))p.push('Bar och bastu får inte ligga bredvid varandra.');
 return p}
const SPARULES=['Högst 2 pooler, 3 bubbelbad, 2 bastur, 2 kallbad, 3 massage, 3 terapi, 1 bar, 8 vilstolar och 6 växter','Poolen måste ha en dusch bredvid','Kallbad måste ligga bredvid en bastu','Vilstolar ska stå bredvid pool eller bubbelbad','Baren behöver en pool eller ett bubbelbad','Massage och terapi får inte ligga bredvid pool, bubbelbad eller bar','Två pooler får inte ligga bredvid varandra','Bar och bastu får inte ligga bredvid varandra','1 dusch per 4 anläggningar, och inte fler än en extra'];
let spaRules=false;
function spaCalc(){const c=S.spa,fac=c.filter(k=>k&&SPA[k][3]>0).length,showers=c.filter(k=>k=='shower').length,need=Math.ceil(fac/4);let total=0;const per=[];
 c.forEach((k,i)=>{if(!k||!SPA[k][3]||probs(i,c).length)return per[i]=0;let m=1;const n=nb(i).map(j=>c[j]);
  m+=.1*n.filter(x=>x=='plant').length;if((k=='sauna'&&n.includes('cold'))||(k=='cold'&&n.includes('sauna')))m+=.25;if(k=='pool'&&n.includes('lounge'))m+=.2;
  if((k=='massage'&&n.includes('therapy'))||(k=='therapy'&&n.includes('massage')))m+=.15;if(k=='bar'&&n.includes('pool'))m+=.2;per[i]=SPA[k][3]*m*spaCat(k);total+=per[i]});
 const showerOk=showers>=need,inc=Math.round(total*(showerOk?1:.7)*spaHostR()*repMul()),upkeep=c.reduce((a,k)=>a+(k?Math.round(SPA[k][2]*.01):0),0);
 return {fac,showers,need,showerOk,inc,upkeep,per}}
let spaTool='pool';
function spaDraw(){const c=spaCalc(),bad=S.spa.filter((k,i)=>k&&probs(i,S.spa).length).length;st().innerHTML=`<div class="spagrid">${S.spa.map((k,i)=>`<button class="spac ${k?'has':''} ${probs(i,S.spa).length?'bad':''}" onclick="spaCell(${i})">${k?SPA[k][0]:''}${k&&c.per[i]>SPA[k][3]?'<i>✨</i>':''}</button>`).join('')}</div>`;
 hud(`Ger <b>${kr(c.inc)}</b>/dag · underhåll ${kr(c.upkeep)}/dag · netto <b class="${c.inc-c.upkeep>=0?'':'n'}">${kr(c.inc-c.upkeep)}</b>${c.showerOk?'':` · ⚠️ ${c.need-c.showers} duschar saknas (−30 %)`}${bad?`<br>❌ ${bad} ${bad==1?'del bryter':'delar bryter'} mot reglerna och ger inget. Tryck på en röd ruta för att se varför.`:''}<br><small>Bonus: bastu bredvid kallbad +25 %, pool bredvid vilstolar +20 %, bar bredvid pool +20 %, massage bredvid terapi +15 %, växter +10 %. <u onclick="spaRules=!spaRules;spaDraw()">${spaRules?'Dölj reglerna':'📖 Visa reglerna'}</u>${spaRules?'<br>'+SPARULES.map(r=>'• '+r).join('<br>'):''}</small>`);
 spaCtl(`<button class="seed rip ${spaTool=='rm'?'on':''}" onclick="spaTool='rm';spaDraw()"><span>🗑️</span>Riv<br><small>halva pengarna tillbaka</small></button>`+Object.keys(SPA).map(k=>`<button class="seed ${spaTool==k?'on':''}" onclick="spaTool='${k}';spaDraw()"><span>${SPA[k][0]}</span>${SPA[k][1]}<br><small>${kr(SPA[k][2])}${SPA[k][3]?' · +'+kr(SPA[k][3]):''}</small></button>`).join(''))}
function spaCell(i){const k=S.spa[i];if(spaTool=='rm'){if(!k)return tell('Rutan är redan tom.');const v=Math.round(SPA[k][2]/2);cash(v,'Rev '+SPA[k][1].toLowerCase()+' i spaet');S.spa[i]=null;sfx('pop');return spaDraw()}
 if(k){const pr=probs(i,S.spa);return tell(pr.length?`❌ ${SPA[k][1]}: ${pr.join(' ')}`:`${SPA[k][1]} följer reglerna. Välj 🗑️ Riv om du vill byta.`)}
 const test=S.spa.slice();test[i]=spaTool;const np=probs(i,test),hurt=nb(i).filter(j=>probs(j,test).length>probs(j,S.spa).length).map(j=>probs(j,test).filter(x=>!probs(j,S.spa).includes(x))[0]);
 if(np.length||hurt.length)return tell(`Det går inte att bygga ${SPA[spaTool][1].toLowerCase()} här. ${[...np,...hurt].join(' ')}`);const s=SPA[spaTool];if(S.m<s[2])return tell(`${s[1]} kostar ${kr(s[2])}. Du har ${kr(S.m)}.`);
 cash(-s[2],'Byggde '+s[1].toLowerCase()+' i spaet');S.spa[i]=spaTool;stat('spa');sfx('coin');pop(s[0],(i%SPW+.5)/SPW*100,(Math.floor(i/SPW)+.5)/SPH*100,'ok');spaDraw()}
SCN.spa={t:'🧖 Designa spaet',can:()=>S.e<3?'Spaet kan byggas när du bor på slott.':!S.h.u.bnb?'Spaet hör till B&B:t. Gör om huset till B&B först.':'',start(){spaDraw()}};
function spaCard(){if(S.e<3)return '';if(!S.h.u.bnb)return '<div class="card"><h2>🧖 Spa</h2><small>Gör om huset till B&B så kan du bygga ett spa till gästerna.</small></div>';const c=spaCalc(),n=S.spa.filter(Boolean).length;
 return `<div class="card"><h2>🧖 Spaet</h2><div class="row"><div>${n?`${n} delar · ger ${kr(c.inc)}/dag · underhåll ${kr(c.upkeep)}/dag`:'Inget byggt än'}<small>Designa spaet på en egen karta med pool, bubbelbad, bastu, massage, terapi och mer. Rätt grannar ger bonus.</small></div></div><div class="btns"><button class="btn big" onclick="scene('spa')">🧖 Designa spaet</button></div></div>`}
const _homeSpa=V.home;V.home=()=>{const h=_homeSpa(),i=h.indexOf('<div class="card"><h2>Bygg ut');return i<0?h+spaCard():h.slice(0,i)+spaCard()+h.slice(i)};
const _dhSpa=dayHook;dayHook=()=>{_dhSpa();if(!spaOk())return;const c=spaCalc();if(c.inc)cash(c.inc,'Spaet');if(c.upkeep)cash(-c.upkeep,'Underhåll av spaet')};
ACH.push(['🧖','Spadesigner',()=>S.spa.filter(Boolean).length>=12,20000]);
HELP[2][1].push(['🧖','Spaet','På slottet kan B&B:t få ett spa. Placera pool, bubbelbad, bastu, kallbad, massage, terapi, bar, vilstolar, duschar och växter på kartan. Varje del kostar pengar och ger intäkter varje dag, och rätt grannar ger bonus.']);
// Personal till spaet: spavärdar, massörer och badvakter
Object.assign(W,{spahost:['🧑‍💼','Spavärd',1200,110,'Tar emot spagästerna och städar. 1 per 6 delar i spaet',5,null],
 masseur:['💆','Massör',1500,130,'Behövs till massage och terapi. 1 per 2 behandlingsrum',5,null],lifeguard:['🛟','Badvakt',1000,100,'Behövs till pool och bubbelbad. 1 per 2 bad',5,null]});
const spaParts=()=>S.spa.filter(Boolean).length,spaN=ks=>S.spa.filter(k=>ks.includes(k)).length;
function spaNeed(){if(!spaParts())return [];const r=[['🧑‍💼','Spavärdar till spaet','spahost',Math.ceil(spaParts()/6),'Spaet ger mindre']];
 const t=spaN(['massage','therapy']);if(t)r.push(['💆','Massörer till massage och terapi','masseur',Math.ceil(t/2),'Behandlingarna ger mindre']);
 const w=spaN(['pool','jacuzzi']);if(w)r.push(['🛟','Badvakter till pool och bubbelbad','lifeguard',Math.ceil(w/2),'Baden ger mindre']);return r}
const ratio=(role,need)=>need?Math.min(1,crewN(role)/need):1;
function spaCat(k){if(['massage','therapy'].includes(k))return ratio('masseur',Math.ceil(spaN(['massage','therapy'])/2));if(['pool','jacuzzi'].includes(k))return ratio('lifeguard',Math.ceil(spaN(['pool','jacuzzi'])/2));return 1}
function spaHostR(){return spaParts()?Math.max(.2,ratio('spahost',Math.ceil(spaParts()/6))):1}
const _hireSpa=hire;hire=k=>{if(['spahost','masseur','lifeguard'].includes(k)&&!spaOk())return tell('Den här personalen jobbar i spaet. Spaet finns på slottet när huset är ett B&B.');_hireSpa(k)};
const _snSpa=staffNeed;staffNeed=()=>[..._snSpa(),...(S.e>=3?spaNeed().map(x=>[x[0],x[1],crewN(x[2]),x[3],x[4]]):[])];
const _sdSpa=spaDraw;spaDraw=()=>{_sdSpa();const n=spaNeed();if(n.length){const miss=n.filter(x=>crewN(x[2])<x[3]);$('#hud').insertAdjacentHTML('beforeend',`<br>${miss.length?'⚠️':'✅'} Personal: ${n.map(x=>`${x[0]} ${crewN(x[2])}/${x[3]}`).join(' · ')}${miss.length?' · anställ under Personal':''}`)}};
// Riv-verktyget först, behåll scrollen i verktygsraden och möjlighet att riva hela spaet
function spaCtl(html){const c=$('#ctl'),x=c?c.scrollLeft:0;ctl(html+`<button class="seed" onclick="spaAll()"><span>💥</span>Riv allt<br><small>töm hela spaet</small></button>`);if(c)c.scrollLeft=x}
let spaAllAsk=0;function spaAll(){const n=spaParts();if(!n)return tell('Spaet är redan tomt.');if(Date.now()-spaAllAsk>4000){spaAllAsk=Date.now();return tell(`Tryck på 💥 Riv allt igen inom 4 sekunder för att riva alla ${n} delar. Du får tillbaka halva priset.`)}
 let v=0;S.spa.forEach((k,i)=>{if(k){v+=Math.round(SPA[k][2]/2);S.spa[i]=null}});cash(v,'Rev hela spaet');spaAllAsk=0;tell(`💥 Spaet är rivet. Du fick tillbaka ${kr(v)}.`);spaDraw()}
const _sdT=spaDraw;spaDraw=()=>{_sdT();$('#hud').insertAdjacentHTML('afterbegin',`<span class="tool">${spaTool=='rm'?'🗑️ Riv: tryck på det du vill riva':`Bygger: ${SPA[spaTool][0]} ${SPA[spaTool][1]}`}</span>`)};
// Personaldrivna delar kräver att personalen redan är anställd
const NEEDSTAFF={massage:['masseur',2,'massör'],therapy:['masseur',2,'massör'],pool:['lifeguard',2,'badvakt'],jacuzzi:['lifeguard',2,'badvakt'],bar:['spahost',1,'spavärd']};
const GROUP={masseur:['massage','therapy'],lifeguard:['pool','jacuzzi'],spahost:['bar']};
const _cellS=spaCell;spaCell=i=>{const t=spaTool,n=NEEDSTAFF[t];if(n&&!S.spa[i]){const [role,per,name]=n,count=spaN(GROUP[role])+1,need=Math.ceil(count/per);
 if(crewN(role)<need)return tell(`${SPA[t][1]} kräver personal: ${need} ${name}${need>1?(name=='massör'?'er':'ar'):''} för ${count} ${count==1?'sådan del':'sådana delar'} (1 per ${per}). Du har ${crewN(role)}. Anställ under Personal först.`)}_cellS(i)};
const _sdN=spaDraw;spaDraw=()=>{_sdN();document.querySelectorAll('#ctl .seed').forEach(b=>{const m=(b.getAttribute('onclick')||'').match(/spaTool='(\w+)'/);if(m&&NEEDSTAFF[m[1]])b.querySelector('small').insertAdjacentHTML('beforeend',`<br>👤 ${NEEDSTAFF[m[1]][2]}`)})};
