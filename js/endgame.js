// Farm-Olsson – livet efter slottet: godset med tio gårdar, slottets rum, titlar, slottsbal, travlopp,
// kungligt besök och nya släktled. Uppgraderingarna har ingen gräns, så spelet tar aldrig slut.
const RANKS=[[0,'Gods'],[100,'Storgods'],[300,'Friherreskap'],[700,'Grevskap'],[1500,'Kunglig hovleverantör']];
const ROOMS={riddar:['🛡️','Riddarsalen',50000,1500,20,'Museum med rustningar. Besökare betalar entré.'],bibl:['📚','Biblioteket',80000,1000,25,'Forskare och skolor hyr biblioteket.'],
 bal:['💃','Balsalen',150000,1500,40,'Låser upp Slottsbalen.'],vink:['🍷','Vinkällaren',120000,800,30,'Vingården ger dubbelt så mycket vin.'],
 orang:['🍋','Orangeriet',100000,1800,30,'Exotiska växter som turister vill se.'],kapell:['⛪','Kapellet',90000,1600,30,'Vigslar i slottskapellet.'],
 torn:['🗼','Tornet',200000,2500,50,'Utsiktstorn för turister.'],park:['🌳','Slottsparken',250000,3000,60,'Labyrint, rosor och sommarkonserter.']};
const ESTS={grannt:['🛖','Grannens torp',30000,800],backst:['🛖','Backstugan',45000,1000],lind:['🏡','Lindgården',80000,1500],kvarn:['⚙️','Kvarnen',110000,1800,'k:bread',4],
 sjo:['🛶','Sjögården',150000,2200,'k:fish',6],mejeri:['🧈','Mejeriet',200000,2600,'k:butter',3],ek:['🏛️','Ekbacka herrgård',300000,4000],vin:['🍇','Vingården',400000,4500,'k:wine',3],
 stut:['🐎','Stuteriet',500000,5000],prast:['⛪','Prästgården',650000,6000],bjork:['🏛️','Björkviks herrgård',850000,8000],on:['🏝️','Ön i sjön',1100000,10000],torn:['🏰','Tornholms slott',1600000,15000],kung:['👑','Kungsgården',2500000,25000]};
const PLACES=['Ängsbacken','Granlunda','Sjövik','Hagaby','Stensjö','Mossebo','Ekeby','Rosendal','Vallby','Furudal','Bäckaskog','Ljungby','Solberga','Tallmo','Kvarnby','Lövåsen'],PTYPE=[['🛖','torp'],['🏡','gård'],['🏛️','herrgård'],['🏰','slott']];
K.wine=['🍷','Vin',0,600,'vinE'];
S.xest=S.xest||[];S.xest.forEach(x=>{ESTS[x.k]=[x.i,x.n,x.c,x.inc]});S.hon=S.hon||0;S.rooms=S.rooms||{};S.est=S.est||{};S.gen=S.gen||0;S.legacy=S.legacy||[];if(S.est.vin)S.b.vinE=1;
const rank=()=>RANKS.filter(r=>S.hon>=r[0]).length-1,rMul=()=>1+.1*rank(),gMul=()=>1+.25*S.gen,
estInc=k=>Math.round(ESTS[k][3]*S.est[k]*rMul()),upCost=k=>Math.round(ESTS[k][2]*.5*Math.pow(S.est[k],1.5)),
allRooms=()=>Object.keys(ROOMS).every(k=>S.rooms[k]),ekeys=Object.keys(ESTS),nextEst=()=>{let k=ekeys.find(k=>!S.est[k]);if(!k){genEst();k=ekeys.find(k=>!S.est[k])}return k};
// Nya släktled får mer betalt för allt
const _cashG=cash;cash=(v,w)=>_cashG(v>0?Math.round(v*gMul()):v,w);
function hon(n,why){S.hon+=n;const r0=RANKS[rank()][1];note(`🎖️ +${n} ära: ${why}.`);if(r0!=hon.last&&hon.last!=null)note(`👑 Godset är nu ett ${r0}!`);hon.last=r0}hon.last=null;
function restore(k){const r=ROOMS[k];if(S.rooms[k])return;if(S.m<r[2])return tell(`Att restaurera ${r[1].toLowerCase()} kostar ${kr(r[2])}. Du har ${kr(S.m)}.`);cash(-r[2],'Restaurerade '+r[1].toLowerCase());S.rooms[k]=1;hon(r[4],r[1]+' är restaurerad');sfx('fanfare');render()}
function buyEst(k){const e=ESTS[k];if(S.est[k])return;if(!S.gods)return tell('Du måste bli ett gods innan du kan köpa grannarnas egendomar. Se kravlistan under Hem.');if(k!=nextEst())return tell(`Köp ${ESTS[nextEst()][1]} först. Gårdarna säljs i tur och ordning.`);if(S.m<e[2])return tell(`${e[1]} kostar ${kr(e[2])}. Du har ${kr(S.m)}. Ta ett banklån under Budget om du vill köpa nu.`);
 cash(-e[2],'Köpte '+e[1]);S.est[k]=1;if(k=='vin')S.b.vinE=1;hon(10,'Köpte '+e[1]);sfx('fanfare');render()}
function upEst(k){const c=upCost(k);if(S.m<c)return tell(`Uppgraderingen kostar ${kr(c)}. Du har ${kr(S.m)}.`);cash(-c,'Uppgraderade '+ESTS[k][1]);S.est[k]++;hon(5,ESTS[k][1]+' nivå '+S.est[k]);render()}
function evBtn(id,label,ok,why,js){return `<button class="btn ${ok?'':'dis'}" onclick="${ok?js:`tell('${why}')`}">${label}</button>`}
// Slottsbal, travlopp och kungligt besök: tidsatta händelser
const HAP={bal:['💃','Slottsbal',40000,160000,300,25],race:['🏇','Travlopp',20000,0,180,0],royal:['👑','Kungligt besök',1000000,0,600,500]};
function hapStart(k){if(S.hap)return tell(`${HAP[S.hap.k][1]} pågår redan.`);const h=HAP[k];
 if(k=='bal'&&!S.rooms.bal)return tell('Restaurera Balsalen först.');if(k=='race'&&!S.est.stut)return tell('Köp Stuteriet först.');if(k=='race'&&S.raced===day())return tell('Det är bara ett travlopp per dag.');
 if(k=='royal'&&(rank()<4||!allRooms()))return tell('Kungen kommer bara till ett restaurerat slott vars gods är Kunglig hovleverantör.');
 if(S.m<h[2])return tell(`${h[1]} kostar ${kr(h[2])}. Du har ${kr(S.m)}.`);cash(-h[2],h[1]+', förberedelser');if(k=='race')S.raced=day();S.hap={k,t:S.t};render()}
function hapDone(el){const j=S.hap;if(!j)return;const h=HAP[j.k];if(S.t-j.t<h[4])return tell(`${h[1]} pågår. Klart om ${secs(h[4]-(S.t-j.t))}.`);S.hap=null;
 if(j.k=='race'){const horses=S.an.filter(a=>a.k=='horse').length,win=Math.random()<.35+.05*Math.min(6,horses)+.02*S.est.stut;if(win){cash(100000,'Vann travloppet');hon(15,'Vann travloppet');stat('win');note('🏆 Din häst vann travloppet! +100 000 kr')}else note('🏇 Din häst kom på plats men vann inte den här gången.')}
 else if(j.k=='royal'){stat('royal');hon(h[5],'Kungligt besök');cash(250000,'Kungligt besök');note('👑 Kungen tackade för besöket! Nu kan du lämna över gården till nästa släktled när du vill.')}
 else{cash(h[3],h[1]);hon(h[5],h[1])}float('🎉',el);render()}
function hapCard(){const j=S.hap;if(!j)return '';const h=HAP[j.k],q=Math.min(1,(S.t-j.t)/h[4]);return `<div class="card"><div class="row"><span class="ic">${h[0]}</span><div>${h[1]}<small>${q<1?'Pågår':'Klart!'}</small>${q<1?`<b class="bar"><i style="width:${q*100}%"></i></b>`:''}</div><button class="btn" onclick="hapDone(this)">${q<1?'Vänta':'Avsluta'}</button></div></div>`}
// Nytt släktled
let heirAsk=false;
function heir(){if(!S.st.royal)return tell('Ta emot kungligt besök först.');const n=fresh();Object.assign(n,{name:S.name,gen:S.gen+1,ach:S.ach,st:{royal:0},legacy:[...S.legacy,{gen:S.gen+1,day:day()+1,hon:S.hon,m:S.m}],snd:S.snd,tut:99,ver:S.ver,bk:0});
 S=n;save();location.reload()}
V.gods=()=>{const r=rank(),nx=RANKS[r+1];let h=`<div class="card"><h2>👑 ${esc(farmName())}: ${S.gods?RANKS[r][1]:'Slott på väg att bli gods'}</h2><small>Ära ${S.hon}${nx?` · ${nx[1]} vid ${nx[0]}`:' · högsta titeln'} · godsets inkomster +${Math.round((rMul()-1)*100)} %${S.gen?` · släktled ${S.gen+1}: allt betalar +${S.gen*25} %`:''}</small>${nx?`<b class="bar"><i style="width:${Math.min(100,(S.hon-RANKS[r][0])/(nx[0]-RANKS[r][0])*100)}%"></i></b>`:''}<small style="display:block;margin-top:6px">Ära får du av att restaurera slottet, köpa och bygga ut gårdar, hålla slottsbal och vinna travlopp.</small></div>`+hapCard();
 h+='<div class="card"><h2>🏰 Slottets rum</h2>'+Object.keys(ROOMS).map(k=>{const o=ROOMS[k];return `<div class="row"><span class="ic">${o[0]}</span><div>${o[1]}<small>${o[5]} ${kr(o[3])}/dag · +${o[4]} ära</small></div>${S.rooms[k]?'<small>Klar ✓</small>':`<button class="btn ${S.m<o[2]?'dis':''}" onclick="restore('${k}')">${kr(o[2])}</button>`}</div>`}).join('')+'</div>';
 h+='<div class="card"><h2>🗺️ Godsets egendomar</h2>'+estMap()+'<small>'+(S.gods?'Köp grannarnas torp, gårdar, herrgårdar och slott i tur och ordning. Varje egendom ger pengar varje dag och kan byggas ut hur mycket som helst. Det finns alltid fler grannar.':'När ditt slott har blivit ett gods kan du köpa upp grannarna. Kraven finns under Hem.')+'</small>'+ekeys.map(k=>{const e=ESTS[k],l=S.est[k];if(!l&&k!=nextEst())return '';
  return `<div class="row"><span class="ic">${e[0]}</span><div>${e[1]}${l?` · nivå ${l}`:''}<small>${l?`${kr(estInc(k))}/dag${e[4]?` + ${e[5]*l*(k=='vin'&&S.rooms.vink?2:1)} ${item(e[4])[0]}`:''}`:`Ger ${kr(e[3])}/dag${e[4]?` och ${e[5]} ${item(e[4])[0]} ${item(e[4])[1].toLowerCase()}`:''}${k=='stut'?' · låser upp travlopp':''}`}</small></div><button class="btn ${S.m<(l?upCost(k):e[2])?'dis':''}" onclick="${l?`upEst('${k}')`:`buyEst('${k}')`}">${l?'Bygg ut · ':''}${kr(l?upCost(k):e[2])}</button></div>`}).join('')+'</div>';
 h+='<div class="card"><h2>🎉 Stora händelser</h2>'+
  `<div class="row"><span class="ic">💃</span><div>Slottsbal<small>Kostar ${kr(40000)} · ger ${kr(160000)} och 25 ära · kräver Balsalen</small></div>${evBtn('bal','Ordna',S.rooms.bal&&!S.hap,'Restaurera Balsalen först, och vänta tills andra händelser är klara.',"hapStart('bal')")}</div>`+
  `<div class="row"><span class="ic">🏇</span><div>Travlopp<small>Insats ${kr(20000)} · vinst ${kr(100000)} · fler hästar ger bättre chans · kräver Stuteriet</small></div>${evBtn('race','Tävla',S.est.stut&&!S.hap&&S.raced!==day(),'Köp Stuteriet först. Det går ett lopp per dag.',"hapStart('race')")}</div>`+
  `<div class="row"><span class="ic">👑</span><div>Kungligt besök<small>Kostar ${kr(1000000)} · kräver att alla rum är restaurerade och att godset är Kunglig hovleverantör</small></div>${evBtn('royal','Bjud in',rank()>=4&&allRooms()&&!S.hap,'Kungen kommer bara till ett helt restaurerat slott vars gods är Kunglig hovleverantör.',"hapStart('royal')")}</div></div>`;
 h+=`<div class="card"><h2>👪 Nytt släktled</h2><small>När kungen har varit på besök kan du lämna över till nästa generation. Du börjar om på ett torp men behåller namnet och bedrifterna, och allt betalar ${(S.gen+1)*25} % mer för alltid.</small>`+
  (heirAsk?`<div class="say">Är du säker? Gården, pengarna och byggnaderna går vidare till nästa generation och du börjar om på ett torp.<div class="btns"><button class="btn" onclick="heir()">Ja, lämna över</button><button class="btn alt" onclick="heirAsk=false;render()">Nej</button></div></div>`:`<div class="btns">${evBtn('heir','Lämna över gården',S.st.royal,'Ta emot kungligt besök först.','heirAsk=true;render()')}</div>`)+
  (S.legacy.length?'<small>'+S.legacy.map(l=>`Släktled ${l.gen}: lämnade över dag ${l.day} med ${l.hon} ära.`).join('<br>')+'</small>':'')+'</div>';
 return h};
// Fliken Gods visas när man bor på slottet
const _rE=render;render=()=>{const i=TABS.findIndex(t=>t[0]=='gods');if(S.e>=3&&i<0)TABS.splice(2,0,['gods','👑','Gods']);if(S.e<3&&i>=0)TABS.splice(i,1);if(tab=='gods'&&S.e<3)tab='home';
 if(S.e>=3&&!S.godsIntro){S.godsIntro=1;note('👑 Välkommen till slottet! Nu kan du bygga upp ett helt gods. Öppna fliken Gods.')}_rE()};
// Varje dag: inkomster från rum och gårdar
const _dhE=dayHook;dayHook=()=>{_dhE();let v=0;for(const k in S.rooms)v+=ROOMS[k][3];for(const k in S.est){v+=estInc(k);const e=ESTS[k];if(e[4]){let n=e[5]*S.est[k]*(k=='vin'&&S.rooms.vink?2:1);while(n-->0)if(!(toOrder(e[4])||toCellar(e[4])))v+=item(e[4])[2]}}
 if(v)cash(v,'Godsets inkomster')};
ACH.push(['🏰','Slottet restaurerat',()=>allRooms(),50000],['🗺️','Tio egendomar',()=>Object.keys(S.est).length>=10,100000],['🎖️','Kunglig hovleverantör',()=>rank()>=4,100000],['👑','Kungligt besök',()=>S.st.royal>=1,250000],['👪','Nytt släktled',()=>S.gen>=1,10000]);
HELP[2][1].push(['👑','Godset','När du bor på slottet: restaurera rummen, köp grannarnas gårdar, ordna slottsbal och travlopp, få kungligt besök och lämna över till nästa släktled.']);
function genEst(){const n=S.xest.length,t=PTYPE[n%4],c=Math.round(2500000*Math.pow(1.35,n+1)/1000)*1000,x={k:'x'+n,i:t[0],n:PLACES[n%PLACES.length]+(n>=PLACES.length?' '+(Math.floor(n/PLACES.length)+1):'')+' '+t[1],c,inc:Math.round(c/100)};S.xest.push(x);ESTS[x.k]=[x.i,x.n,x.c,x.inc];ekeys.push(x.k)}
function estMap(){const ks=Object.keys(S.est);return ks.length?`<div class="emap">${ks.map(k=>`<span title="${ESTS[k][1]}">${ESTS[k][0]}<small>${S.est[k]}</small></span>`).join('')}</div><small>Du äger ${ks.length} egendomar som ger ${kr(ks.reduce((a,k)=>a+estInc(k),0))} per dag.</small>`:''}
