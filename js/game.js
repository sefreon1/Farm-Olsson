// Uppdatera bara det som har ändrats i stället för att byta ut hela sidan, så att scroll och animationer inte störs
function morph(a,b){if(a.nodeType!==b.nodeType||a.nodeName!==b.nodeName){a.replaceWith(b);return}
 if(a.nodeType!==1){if(a.nodeValue!==b.nodeValue)a.nodeValue=b.nodeValue;return}
 for(const at of [...a.attributes])if(!b.hasAttribute(at.name))a.removeAttribute(at.name);
 for(const at of b.attributes)if(at.name=='onclick'||a.getAttribute(at.name)!==at.value)a.setAttribute(at.name,at.value);
 if(!b.hasAttribute('onclick')&&a.onclick)a.onclick=null;if(a.disabled!==b.disabled)a.disabled=b.disabled;
 if(a.tagName=='INPUT'||a.tagName=='TEXTAREA')return;morphKids(a,b)}
function morphKids(a,b){const ac=[...a.childNodes],bc=[...b.childNodes];bc.forEach((n,i)=>{if(i<ac.length)morph(ac[i],n);else a.appendChild(n)});for(let i=bc.length;i<ac.length;i++)ac[i].remove()}
function patchHTML(el,html){const t=document.createElement('div');t.innerHTML=html;morphKids(el,t)}
const DAY=150,CAP=6,C={wheat:['🌾','Vete',5,12,20,1],carrot:['🥕','Morot',15,36,45,2],tomato:['🍅','Tomat',30,80,90,3],corn:['🌽','Majs',60,160,150,4],straw:['🍓','Jordgubbe',100,260,200,6],pumpkin:['🎃','Pumpa',180,480,300,8]},
A={hen:['🐔','Höna',250,'🥚',30,60,8,2,'coop'],pig:['🐖','Gris',900,'🥓',140,150,25,4,'sty'],cow:['🐄','Ko',2000,'🥛',120,180,45,6,'stable'],duck:['🦆','Anka',450,'🥚',55,75,10,3,'coop'],rabbit:['🐇','Kanin',350,'🐰',60,80,8,2,'hutch'],goose:['🪿','Gås',600,'🪶',70,90,12,3,'coop'],sheep:['🐑','Får',1100,'🧶',150,150,20,4,'fold'],goat:['🐐','Get',1300,'🧀',180,160,22,5,'fold'],horse:['🏇','Häst (ridskola)',3000,'🎟️',220,90,50,5,'paddock']},
B={coop:['🛖','Hönsgård',400,2,'Plats för höns, gäss och ankor'],sty:['🐷','Grisstia',1200,4,'Plats för grisar'],stable:['🏚️','Ladugård',2000,6,'Kostall med plats för 6 kor'],hutch:['🐰','Kaninhus',600,2,'Plats för kaniner'],fold:['🐏','Fårhus',1800,4,'Plats för får och getter'],paddock:['🐴','Hage & ridskola',2500,5,'Plats för hästar som barn rider på'],saw:['🏭','Sågverk',3000,3,'Förädlar timmer till plankor, staket, möbler och stugor'],yard:['⚓','Båtvarv',8000,6,'Bygger båtar av plankor från sågverket'],gh:['🪴','Växthus',5000,5,'Odla apelsin, citron, lime, kiwi, ananas och mango'],brew:['🍺','MicroOlsson',6000,4,'Mikrobryggeri: köper säd från fälten och brygger öl'],fshop:['🏪','Gårdsbutik',3500,3,'Kunder köper öl, grödor och frukt för 50 % mer'],tractor:['🚜','Traktor',1200,3,'Skördar och sår ett helt fält på en gång']},
W={hand:['🧑‍🌾','Dräng',300,60,'Skördar och sår automatiskt',1],herd:['👩‍🌾','Djurskötare',600,90,'Samlar in från djuren',5],lumber:['🪓','Skogshuggare',800,80,'Hugger mogna träd och planterar nya',4]},
$=s=>document.querySelector(s),kr=n=>Math.round(n).toLocaleString('sv-SE')+' kr',N=()=>({n:3,p:Array(9).fill(null),c:null,h:[],k:0});
let S,tab='farm',busy=0;
const fresh=()=>({dayLen:150,m:100,xp:0,t:0,f:[N()],b:{},h:{c:'#a8322a',k:'#f2efe6',u:{},g:0},seed:'wheat',an:[],wk:{hand:0,herd:0,lumber:0},e:0,w:[],inc:0,exp:0,hist:[],led:[]});
try{S=JSON.parse(localStorage.getItem('farm1'))}catch(e){}
if(S&&S.plots){S.f=[{n:S.size,p:S.plots}];S.b={coop:+S.an.some(a=>a.k=='hen'),stable:+S.an.some(a=>a.k!='hen'),tractor:0};delete S.plots}
S=S||fresh();
// Längre dagar (150 s i stället för 60 s): flytta alla tider så att dagnumret och det som växer blir rätt
if(S.dayLen!=DAY){const old=S.dayLen||60,nt=Math.floor(S.t/old)*DAY+Math.round(S.t%old*DAY/old),d=nt-S.t,sh=o=>{if(o&&typeof o.t=='number')o.t+=d};
 S.f.forEach(F=>F.p.forEach(sh));(S.an||[]).forEach(a=>{sh(a);if(typeof a.f=='number')a.f+=d});S.w=(S.w||[]).map(t=>t==null?t:t+d);(S.gh||[]).forEach(sh);
 (S.orch||[]).forEach(o=>{sh(o);if(typeof o.p=='number')o.p+=d});['wed','hap','bj','saw','boat','kj','fish','urg'].forEach(k=>sh(S[k]));if(S.h&&typeof S.h.g=='number')S.h.g+=d;S.t=nt;S.dayLen=DAY}S.h=S.h||{c:'#a8322a',k:'#f2efe6',u:{},g:0};if(S.b.stable&&S.an.some(a=>a.k=='pig'))S.b.sty=1;
const E=[['Torp',0,0,2,4,2,1,3],['Gård',12000,4,3,5,4,1.5,6],['Herrgård',60000,8,4,6,6,2.5,9],['Slott',250000,12,5,7,9,4,12]],TREE=240,cap=()=>E[S.e][7],IC=['🏠','🏡','🏛️','🏰'];
if(S.e==null){S.e=1;const mx=Math.max(...S.f.map(F=>F.n));while(S.e<3&&(E[S.e][3]<S.f.length||E[S.e][4]<mx))S.e++}
S.w=S.w||[];S.f.forEach(F=>{if(F.h==null){F.h=[];F.k=0;F.c=F.c===undefined?(S.seed||'wheat'):F.c}});S.pick=-1;
const miss=f=>{const h=S.f[f].h,un=Object.keys(C).filter(x=>lvl()>=C[x][5]&&inSeason(x));return h.length>=11?un.filter(x=>!h.slice(-11).includes(x)):[]},
cropOk=(f,k)=>{const m=miss(f);if(lvl()<C[k][5])return 'Nivå '+C[k][5];if(!inSeason(k))return 'Ej säsong';if(S.f[f].h.slice(-2).includes(k))return 'Vilar';if(m.length&&!m.includes(k))return 'Ej nu';return ''};
function setCrop(f,k){const F=S.f[f];if(F.c==k||cropOk(f,k))return;if(F.c&&F.k>0){F.h.push(F.c);F.h=F.h.slice(-12);F.k=0}F.c=k;S.pick=-1;render()}
function done(f){const F=S.f[f];if(++F.k>=F.n*F.n){F.h.push(F.c);F.h=F.h.slice(-12);F.k=0;F.c=null}}
function chooser(f){const F=S.f[f],m=miss(f);return '<div class="seeds">'+Object.keys(C).map(k=>{const r=cropOk(f,k),on=F.c==k;return `<button class="seed ${on?'on':''}" ${r&&!on?'disabled':''} onclick="setCrop(${f},'${k}')"><span>${C[k][0]}</span>${r&&!on?r:C[k][2]+' kr'}</button>`}).join('')+'</div>'+(m.length?`<small class="crop">Måste odlas nu: ${m.map(k=>C[k][1]).join(', ')}</small>`:'')}
const Q={row:['🛶','Roddbåt',4,90,1400,6],sail:['⛵','Segelbåt',10,180,4200,8],motor:['🚤','Motorbåt',16,300,8000,10]};
function toYard(){const j=S.saw;if(!j||j.r!='plank'||S.t-j.t<P.plank[3])return;S.planks=(S.planks||0)+2;S.saw=null;render()}
function build(k){const p=Q[k];if(S.boat||(S.planks||0)<p[2]||lvl()<p[5])return;S.planks-=p[2];S.boat={r:k,t:S.t};render()}
function sellBoat(el){const j=S.boat,p=j&&Q[j.r];if(!p||S.t-j.t<p[3])return;cash(Math.round(p[4]*repMul()),'Sålde '+p[1].toLowerCase());S.xp+=p[2]*10;S.boat=null;stat('boat');float('+'+p[4],el);render()}
const G={orange:['🍊','Apelsin',40,110,120,5],lemon:['🍋','Citron',45,125,130,5],lime:['🍋‍🟩','Lime',50,140,140,6],kiwi:['🥝','Kiwi',70,200,180,7],pine:['🍍','Ananas',120,340,260,8],papaya:['🥭','Mango',150,420,300,9]};
function pot(i,el){S.gh=S.gh||[];const p=S.gh[i];if(p){const g=G[p.c];if(S.t-p.t<g[4])return;sale('g:'+p.c,el);S.xp+=g[5]*3;S.gh[i]=null;}
 const g=G[S.gf||'orange'];if(lvl()>=g[5]&&S.m>=g[2]){cash(-g[2],'Plantor '+g[1].toLowerCase());S.gh[i]={c:S.gf||'orange',t:S.t}}render()}
function green(){const L=lvl(),n=cap(),sel=S.gf||'orange';S.gh=S.gh||[];let g=`<div class="sec vaxt"><h3>🪴 Växthus <small>${n} platser</small></h3><div class="seeds">`;
 for(const k in G){const c=G[k];g+=`<button class="seed ${sel==k?'on':''}" ${L<c[5]?'disabled':''} onclick="S.gf='${k}';render()"><span>${c[0]}</span>${L<c[5]?'Nivå '+c[5]:c[2]+' kr'}</button>`}
 g+='</div><div class="pens">';for(let i=0;i<n;i++){const p=S.gh[i];let inner='<small class="pl">Plantera</small>',cl='pen';
  if(p){const c=G[p.c],q=(S.t-p.t)/c[4];inner=(q>=1?c[0]:q>.5?'🌿':'🌱')+(q<1?prog(q):'');if(q>=1)cl+=' t rdy'}
  g+=`<button class="${cl}" onclick="pot(${i},this)" aria-label="Växthusplats ${i+1}">${inner}</button>`}
 return g+'</div></div>'}
const GR={wheat:1,corn:4},O={lager:['🍺','Ljus lager',3,60,220,4],vete:['🍻','Veteöl',5,90,400,5],porter:['🥃','Porter',8,150,750,7],jul:['🍾','Julöl',12,240,1300,9]},WD=[0,0,[4000,15000,240],[8000,32000,300]];
function sellGrain(el){const n=S.grain||0;if(!n)return;cash(n*20,'Sålde säd');S.grain=0;float('+'+n*20,el);render()}
function brewStart(k){const p=O[k];if(S.bj||(S.grain||0)<p[2]||lvl()<p[5])return;S.grain-=p[2];S.bj={r:k,t:S.t};render()}
function brewSell(el){const j=S.bj,p=j&&O[j.r];if(!p||S.t-j.t<p[3])return;sale('o:'+j.r,el);S.xp+=p[2]*6;S.bj=null;stat('beer');render()}
function brewery(){const j=S.bj,L=lvl(),n=S.grain||0;let g=`<div class="sec bryggeri"><h3>🍺 MicroOlsson ${n?`<button class="btn" onclick="sellGrain(this)">Sälj ${n} 🌾 · ${kr(n*20)}</button>`:'<small>0 säd i lager</small>'}</h3>`;
 if(j){const p=O[j.r],q=(S.t-j.t)/p[3];g+=`<div class="card" style="margin:0"><div class="row"><span class="ic">${p[0]}</span><div>${p[1]}<small>${q<1?'Brygger…':'Klart att sälja'}</small>${q<1?`<b class="bar"><i style="width:${q*100}%"></i></b>`:''}</div><button class="btn" ${q<1?'disabled':''} onclick="brewSell(this)">${kr(p[4])}</button></div></div>`}
 else{g+='<div class="pens">';for(const k in O){const p=O[k];g+=`<button class="pen mp" ${L<p[5]||n<p[2]?'disabled':''} onclick="brewStart('${k}')"><span>${p[0]}</span>${p[1]}<br>${L<p[5]?'Nivå '+p[5]:p[2]+' 🌾 → '+kr(p[4])}</button>`}g+='</div>'}
 return g+'<small class="crop">Vete ger 1 säd och majs 4 säd när de skördas.</small></div>'}
function wed(el){const w=S.wed,d=WD[S.e];if(!d)return;if(!w){if(S.m<d[0])return;cash(-d[0],'Bröllopsförberedelser');S.wed={t:S.t}}else{if(S.t-w.t<d[2])return;cash(d[1],'Bröllop');stat('wed');S.xp+=80;S.wed=null;float('+'+d[1],el)}render()}
function wedCard(){const d=WD[S.e],w=S.wed;if(!d)return '<div class="card"><h2>💒 Bröllop</h2><small>Flytta till herrgård eller slott för att arrangera bröllop.</small></div>';
 const q=w?Math.min(1,(S.t-w.t)/d[2]):0;return `<div class="card"><h2>💒 Bröllop på ${['','','herrgården','slottet'][S.e]}</h2><div class="row"><span class="ic">${w?'👰':'💐'}</span><div>${w?(q<1?'Bröllopsfesten pågår':'Brudparet tackar för en fin dag'):'Arrangera ett bröllop'}<small>Kostar ${kr(d[0])} · ger ${kr(d[1])}</small>${w&&q<1?`<b class="bar"><i style="width:${q*100}%"></i></b>`:''}</div>${w?`<button class="btn" ${q<1?'disabled':''} onclick="wed(this)">Ta betalt</button>`:pbtn(d[0],1,'wed(this)')}</div></div>`}
const item=k=>{const [t,x]=k.split(':');if(t=='a'){const d=A[x];return [d[3],AP[x],Math.round(d[4]*mul(k)*repMul())]}const d=t=='c'?C[x]:t=='g'?G[x]:t=='k'?K[x]:O[x];return [d[0],d[1],Math.round((t=='o'?d[4]:d[3])*mul(k)*repMul())]};
function addInv(k){S.inv=S.inv||{};S.inv[k]=(S.inv[k]||0)+1}
function sale(k,el){const it=item(k);if(toOrder(k)){float('📜'+it[0],el);return}if(S.b.fshop){addInv(k);float('+1 '+it[0],el)}else{cash(it[2],'Sålde '+it[1].toLowerCase());float('+'+it[2],el)}}
let cAcc=0,lastSale='',paused=1;
function customers(){if(!S.b.fshop||++cAcc<[4,3,2,1][S.e])return;cAcc=0;const ks=Object.keys(S.inv||{}).filter(k=>S.inv[k]>0);if(!ks.length)return;
 const k=ks[Math.floor(Math.random()*ks.length)],it=item(k),v=Math.round(it[2]*1.5);S.inv[k]--;stat('cust');S.m+=v;S.inc+=v;S.till=(S.till||0)+v;S.xp+=1;
 lastSale=`${['🧑','👩','👴','👧','🧔'][Math.floor(Math.random()*5)]} köpte ${it[0]} ${it[1].toLowerCase()} för ${kr(v)}`}
function wholesale(el){let v=0;for(const k in S.inv||{})v+=item(k)[2]*S.inv[k];if(!v)return;S.inv={};cash(v,'Sålde till grossist');float('+'+v,el);render()}
function fshop(){const ks=Object.keys(S.inv||{}).filter(k=>S.inv[k]>0);let g=`<div class="sec gbutik"><h3>🏪 Gårdsbutiken ${ks.length?'<button class="btn" onclick="wholesale(this)">Sälj allt till grossist</button>':''}</h3>`;
 g+=ks.length?'<div class="stock">'+ks.map(k=>`<span>${item(k)[0]} ${S.inv[k]}</span>`).join('')+'</div>':'<small class="crop">Hyllorna är tomma. Skörda grödor och frukt eller brygg öl så fylls de på.</small>';
 return g+`<small class="crop">${lastSale||'Väntar på kunder…'} · Idag: ${kr(S.till||0)}</small></div>`}
function yard(){const j=S.boat,L=lvl(),n=S.planks||0;let g=`<div class="sec hamn"><h3>⚓ Båtvarv <small>🪚 ${n} plankor i lager</small></h3>`;
 if(j){const p=Q[j.r],q=(S.t-j.t)/p[3];g+=`<div class="card" style="margin:0"><div class="row"><span class="ic">${p[0]}</span><div>${p[1]}<small>${q<1?'Byggs…':'Klar att sälja'}</small>${q<1?`<b class="bar"><i style="width:${q*100}%"></i></b>`:''}</div><button class="btn" ${q<1?'disabled':''} onclick="sellBoat(this)">${kr(p[4])}</button></div></div>`}
 else{g+='<div class="pens">';for(const k in Q){const p=Q[k];g+=`<button class="pen mp" ${L<p[5]||n<p[2]?'disabled':''} onclick="build('${k}')"><span>${p[0]}</span>${p[1]}<br>${L<p[5]?'Nivå '+p[5]:p[2]+' 🪚 → '+kr(p[4])}</button>`}g+='</div><small class="crop">Såga plankor i sågverket och skicka dem hit.</small>'}
 return g+'</div>'}

S.wk.lumber=S.wk.lumber||0;
const fillW=()=>{while(S.w.length<E[S.e][5])S.w.push(-999)};
function cut(i,el){const t=S.w[i];if(t==null){if(S.m<20)return;cash(-20,'Trädplantor');S.w[i]=S.t}else{if(S.t-t<TREE)return;S.logs=(S.logs||0)+1;S.xp+=6;stat('tree');S.w[i]=null;float('+1 🪵',el)}render()}
const P={plank:['🪚','Plankor',1,30,260,3],fence:['🚧','Staketvirke',2,60,600,4],furn:['🪑','Möbler',3,120,1100,6],cabin:['🛖','Stugsats',6,240,2800,9]};
function saw(k){const p=P[k];if(S.saw||(S.logs||0)<p[2]||lvl()<p[5])return;S.logs-=p[2];S.saw={r:k,t:S.t};render()}
function sell(el){const j=S.saw,p=j&&P[j.r];if(!p||S.t-j.t<p[3])return;cash(Math.round(p[4]*repMul()),'Sålde '+p[1].toLowerCase());S.xp+=p[2]*8;S.saw=null;float('+'+p[4],el);render()}
function sellLogs(el){const n=S.logs||0;if(!n)return;cash(n*100,'Sålde timmer');S.logs=0;float('+'+n*100,el);render()}
function mill(){const j=S.saw,L=lvl(),n=S.logs||0;let g=`<div class="sec skog"><h3>🏭 Sågverk <small>🪵 ${n} i lager</small></h3>`;
 if(j){const p=P[j.r],q=(S.t-j.t)/p[3];g+=`<div class="card" style="margin:0"><div class="row"><span class="ic">${p[0]}</span><div>${p[1]}<small>${q<1?'Sågas…':'Klart att sälja'}</small>${q<1?`<b class="bar"><i style="width:${q*100}%"></i></b>`:''}</div>${q>=1&&j.r=='plank'&&S.b.yard?'<button class="btn" onclick="toYard()">→ ⚓ 2 st</button>':''}<button class="btn" ${q<1?'disabled':''} onclick="sell(this)">${kr(p[4])}</button></div></div>`}
 else{g+='<div class="pens">';for(const k in P){const p=P[k];g+=`<button class="pen mp" ${L<p[5]||n<p[2]?'disabled':''} onclick="saw('${k}')"><span>${p[0]}</span>${p[1]}<br>${L<p[5]?'Nivå '+p[5]:p[2]+' 🪵 → '+kr(p[4])}</button>`}g+='</div>'}
 return g+'</div>'}

function forest(){let g='';S.w.forEach((t,i)=>{const q=t==null?-1:(S.t-t)/TREE;g+=`<button class="pen ${q>=1?'t rdy':''}" id="w${i}" onclick="cut(${i},this)" aria-label="${q<0?'Plantera träd':'Träd'}">${q<0?'<small class="pl">🌱 Plantera<br>20 kr</small>':(q>=1?'🌲':q>.5?'🌳':'🌱')+(q<1?prog(q):'')}</button>`});return `<div class="sec skog"><h3>🌲 Skog ${S.logs?`<button class="btn" onclick="sellLogs(this)">Sälj ${S.logs} 🪵 · ${kr(S.logs*100)}</button>`:'<small>Hugg mogna träd för timmer</small>'}</h3><div class="pens">${g}</div></div>`}
function move(el){const n=E[S.e+1];if(!n||S.m<n[1]||lvl()<n[2])return;cash(-n[1],'Flyttade till '+n[0].toLowerCase());S.e++;if(S.f.length<n[3])S.f.push(N());S.xp+=100;float('Välkommen till '+n[0].toLowerCase()+'!',el);render()}
function moveCard(){const c=E[S.e],n=E[S.e+1],d=x=>`${x[3]} fält upp till ${x[4]}×${x[4]} · ${x[5]} träd skog · ${x[7]} djur per stall · B&amp;B ×${x[6]}${E.indexOf(x)>=2?' · personal':''}`;return `<div class="card"><h2>${IC[S.e]} ${esc(farmName())} · ${c[0]} <button class="btn alt sm" onclick="startName()">✏️ Byt namn</button></h2><small>${d(c)}</small>${n?`<div class="row"><span class="ic">${IC[S.e+1]}</span><div>Flytta till ${n[0].toLowerCase()}<small>${d(n)} · ett nytt fält ingår</small></div>${lvl()<n[2]?L0(n[2]):pbtn(n[1],1,'move(this)')}</div>`:'<small style="display:block;margin-top:6px">Du bor på slottet. Öppna fliken 👑 Gods för att bygga upp ett helt gods.</small>'}</div>`}

const PAL=[['Falu röd','#a8322a'],['Ockragul','#e2b544'],['Vit','#f2efe6'],['Duvblå','#6b8fb8'],['Salviagrön','#7f9f6e'],['Grafitgrå','#5a5d62'],['Rosa','#e3a1a8']],
H0={veranda:['🪑','Veranda',2500,3,'Ger B&B-gästerna +25 %'],bnb:['🛏️','Gör om till B&B',6000,4,'Gäster betalar för att bo hos dig'],uterum:['🪟','Uterum',5000,5,'Ger B&B-gästerna +25 %'],pool:['🏊','Pool',7000,5,'B&B-gästerna badar och betalar +50 %'],ext:['🧱','Tillbyggnad',8000,6,'Fler gästrum: dubbel B&B-intäkt']},
bnbRate=()=>{const u=S.h.u;return 150*(1+.25*!!u.veranda+.25*!!u.uterum+.5*!!u.pool)*(u.ext?2:1)*E[S.e][6]*((S.up||{}).hotel?3:1)};
function up(k){const d=H0[k];if(S.m<d[2]||S.h.u[k])return;cash(-d[2],'Byggde '+d[1].toLowerCase());S.h.u[k]=1;S.xp+=50;if(k=='bnb')S.h.g=S.t;render()}
function paint(key,col){const c=key=='c'?400:200;if(S.m<c||S.h[key]==col)return;cash(-c,'Målade huset');S.h[key]=col;render()}
function guests(el){if(S.t-S.h.g<120)return;const r=bnbRate();cash(r,'B&B-gäster');S.h.g=S.t;S.xp+=10;float('+'+r,el);render()}
function house(){const H=S.h,u=H.u,c=H.c,k=H.k,e=S.e,[a,b,y]=[[95,185,95],[70,190,70],[60,220,50],[60,220,62]][e],m=(a+b)/2,rh=[35,48,40,0][e],w=(x,y)=>`<rect x="${x}" y="${y}" width="22" height="24" fill="${winC()}" stroke="${k}" stroke-width="3"/>`;
 let s=`<svg viewBox="0 0 300 180" width="100%" style="display:block;background:linear-gradient(var(--sky),var(--sky2))" role="img" aria-label="Ditt hem: ${E[e][0]}"><rect y="150" width="300" height="30" fill="#7cbf4e"/>`;
 if(u.ext)s+=`<rect x="${b}" y="98" width="66" height="52" fill="${c}"/><polygon points="${b-6},100 ${b+33},74 ${b+72},100" fill="#4a3a32"/>${w(b+22,110)}<rect x="${b+60}" y="98" width="6" height="52" fill="${k}"/>`;
 if(u.uterum)s+=`<rect x="${a-50}" y="104" width="50" height="46" fill="#d6f1fb" fill-opacity=".8" stroke="${k}" stroke-width="3"/><path d="M${a-34} 104V150M${a-17} 104V150M${a-50} 120H${a}" stroke="${k}" stroke-width="2"/>`;
 if(e<3)s+=`<rect x="${m+20}" y="${y-rh+2}" width="12" height="30" fill="#6e4426"/>`;
 s+=`<rect x="${a}" y="${y}" width="${b-a}" height="${150-y}" fill="${c}"/>`;
 s+=e<3?`<polygon points="${a-10},${y+2} ${m},${y-rh} ${b+10},${y+2}" fill="#4a3a32"/>`:Array.from({length:10},(_,i)=>`<rect x="${a+i*16}" y="${y-10}" width="9" height="10" fill="${c}"/>`).join('');
 s+=`<rect x="${a}" y="${y}" width="6" height="${150-y}" fill="${k}"/><rect x="${b-6}" y="${y}" width="6" height="${150-y}" fill="${k}"/>`;
 const fl=e>=2?2:1,co=Math.round((b-a)/40);for(let r=0;r<fl;r++)for(let i=0;i<co;i++){const x=a+(i+.5)*(b-a)/co;if(r<fl-1||Math.abs(x-m)>20)s+=w(x-11,y+14+r*42)}
 s+=`<rect x="${m-11}" y="106" width="22" height="44" fill="#6b3f22" stroke="${k}" stroke-width="3"/>`;
 if(e==1||e==2)s+=`<rect x="${m-8}" y="${y-30}" width="16" height="16" fill="${winC()}" stroke="${k}" stroke-width="3"/>`;
 if(e==3){for(const x of[a-14,b-14])s+=`<rect x="${x}" y="${y-22}" width="28" height="${172-y}" fill="${c}" stroke="${k}" stroke-width="2"/><polygon points="${x-4},${y-22} ${x+14},${y-62} ${x+32},${y-22}" fill="#3b4a6b"/>${w(x+3,y)}`;
  s+=`<path d="M${m} ${y-10}V${y-36}" stroke="#3a2a1a" stroke-width="2"/><polygon points="${m},${y-36} ${m+16},${y-31} ${m},${y-26}" fill="#d4553a"/>`}
 if(u.veranda){let p=`M${a-4} 132H${m-18}M${m+18} 132H${b+4}`;for(let x=a-4;x<=b+4;x+=22)if(Math.abs(x-m)>16)p+=`M${x} 132V146`;s+=`<rect x="${a-6}" y="146" width="${b-a+12}" height="7" fill="#b07a45"/><path d="${p}" stroke="#f4ead2" stroke-width="3" fill="none"/>`}
 if(u.bnb)s+=`<rect x="${m-19}" y="${y+3}" width="38" height="13" rx="3" fill="#fff8e8" stroke="#6e4426" stroke-width="1.5"/><text x="${m}" y="${y+13}" font-size="9" font-weight="700" text-anchor="middle" fill="#3a2a1a">B&amp;B</text>`;
 if(u.pool)s+='<rect x="196" y="157" width="92" height="17" rx="8" fill="#4fb3e8" stroke="#fff" stroke-width="3"/><path d="M206 165q6-4 12 0t12 0t12 0" stroke="#fff" stroke-width="1.5" fill="none"/>';
 if(e<3)s+=`<circle class="smoke" cx="${m+26}" cy="${y-rh}" r="5" fill="#fff" fill-opacity=".7"/>`;
 return s+'</svg>'}
const sw=(key,c)=>'<div class="sw">'+PAL.map(p=>`<button class="swc ${S.h[key]==p[1]?'on':''}" style="background:${p[1]}" aria-label="${p[0]}" title="${p[0]}" ${S.m<c?'disabled':''} onclick="paint('${key}','${p[1]}')"></button>`).join('')+'</div>';
const lvl=()=>Math.floor(Math.sqrt(S.xp/40))+1,need=l=>40*l*l,save=()=>{try{localStorage.setItem('farm1',JSON.stringify(S))}catch(e){}};
function cash(v,why){S.m+=v;v>0?S.inc+=v:S.exp-=v;S.led.unshift([Math.floor(S.t/DAY)+1,why,v]);S.led.length=Math.min(S.led.length,40)}
function float(txt,el){if(!el)return;const r=el.getBoundingClientRect(),f=document.createElement('div');f.className='fl';f.textContent=txt;f.style.left=r.left+r.width/3+'px';f.style.top=r.top+'px';document.body.append(f);setTimeout(()=>f.remove(),1000)}
const ripe=p=>p&&S.t-p.t>=C[p.c][4];
function plant(f,i){const F=S.f[f];if(!F.c){S.pick=f;return}if(!inSeason(F.c)){S.pick=f;return}const c=C[F.c];if(S.m<c[2])return;cash(-c[2],'Utsäde '+c[1]);F.p[i]={c:F.c,t:S.t}}
function harvest(f,i,el){const k=S.f[f].p[i].c,c=C[k];if(S.b.brew&&GR[k]){S.grain=(S.grain||0)+GR[k];float('+'+GR[k]+' 🌾',el)}else sale('c:'+k,el);S.xp+=c[5]*3;S.f[f].p[i]=null;done(f);stat('harv')}
function tap(f,i,el){const p=S.f[f].p[i];if(!p)plant(f,i);else if(ripe(p)){harvest(f,i,el);plant(f,i)}render()}
function collect(j,el){const a=S.an[j],d=A[a.k];if(S.t-a.t<d[5]*hm(a))return;if(a.k=='horse'||!(toOrder('a:'+a.k)||toCellar('a:'+a.k)))cash(Math.round(d[4]*repMul()),'Sålde '+d[3]);else{float('+1 '+d[3],el);el=null}S.xp+=d[7]*2;a.t=S.t;float('+'+d[4],el);render()}
function drive(f){if(!S.b.tractor||busy)return;const r=$('#f'+f).getBoundingClientRect(),t=document.createElement('div');busy=1;t.className='trac';t.textContent='🚜';t.style.left=r.left-40+'px';t.style.top=r.top+r.height/2-30+'px';document.body.append(t);
 t.animate([{transform:'scaleX(-1) translateX(0)'},{transform:`scaleX(-1) translateX(${-(r.width+40)}px)`}],{duration:1400,easing:'ease-in-out'}).onfinish=()=>{t.remove();busy=0;
 const F=S.f[f],c=C[F.c||'wheat'];let v=0,s=0,x=0;F.p.forEach((p,i)=>{if(ripe(p)){stat('harv');if(S.b.brew&&GR[p.c])S.grain=(S.grain||0)+GR[p.c];else if(toOrder('c:'+p.c)||toCellar('c:'+p.c));else if(S.b.fshop)addInv('c:'+p.c);else v+=item('c:'+p.c)[2];x+=C[p.c][5]*3;F.p[i]=null;done(f)}});
 F.p.forEach((p,i)=>{if(!p&&F.c&&inSeason(F.c)&&S.m+v-s>=c[2]){s+=c[2];F.p[i]={c:F.c,t:S.t}}});
 if(v)cash(v,'Traktorskörd fält '+(f+1));if(s)cash(-s,'Utsäde fält '+(f+1));S.xp+=x;if(v)float('+'+v,$('#f'+f));render()}}
function endDay(){dayHook();if(S.till){S.led.unshift([Math.floor(S.t/DAY),'Gårdsbutiken, dagens försäljning',S.till]);S.till=0}let s=0,f=0;s=wages();if(s)cash(-s,'Löner');if(f)cash(-f,'Djurfoder');S.hist.unshift([Math.floor(S.t/DAY),S.inc,S.exp]);S.hist.length=Math.min(S.hist.length,7);S.inc=S.exp=0}
let wAcc=0;
function tick(){if(paused||document.hidden)return;S.t++;customers();tickHook();if(S.t%DAY==0)endDay();if(++wAcc>=2){wAcc=0;const st=S.e>=2;let n=st?cap2('hand'):0;
 S.f.forEach((F,f)=>F.p.forEach((p,i)=>{if(n<=0)return;if(ripe(p)){harvest(f,i,$(`#f${f} [data-i="${i}"]`));if(F.c)plant(f,i);n--}else if(!p&&F.c&&S.m>C[F.c][2]*3){plant(f,i);n--}}));
 let h=st?cap2('herd'):0;S.an.forEach((a,j)=>{if(h>0&&S.t-a.t>=A[a.k][5]*hm(a)){collect(j,$('#a'+j));h--}});let l=st?cap2('lumber'):0;S.w.forEach((t,i)=>{if(l<=0)return;if(t==null){if(S.m>100){cut(i);l--}}else if(S.t-t>=TREE){cut(i,$('#w'+i));l--}})}
 save();render()}
const growCost=n=>[0,0,0,0,500,2000,6000,15000][n+1],fieldCost=()=>[0,800,3000,8000,20000][S.f.length],cnt=b=>S.an.filter(a=>A[a.k][8]==b).length;
function buy(kind,k){
 if(kind=='grow'){const F=S.f[k],c=growCost(F.n);if(S.m<c||F.n>=E[S.e][4])return;cash(-c,'Utökade fält '+(k+1));const n=F.n+1,np=Array(n*n).fill(null);F.p.forEach((p,i)=>np[Math.floor(i/F.n)*n+i%F.n]=p);F.p=np;F.n=n}
 if(kind=='field'){const c=fieldCost();if(S.m<c||S.f.length>=E[S.e][3])return;cash(-c,'Nytt fält');S.f.push(N())}
 if(kind=='b'){const d=B[k];if(S.m<d[2]||S.b[k])return;cash(-d[2],'Byggde '+d[1]);S.b[k]=1}
 if(kind=='an'){const d=A[k];if(S.m<d[2]||!S.b[d[8]]||cnt(d[8])>=cap())return;cash(-d[2],'Köpte '+d[1]);S.an.push({k,t:S.t,f:S.t,n:nm()})}
 if(kind=='wk'){const d=W[k];if(S.m<d[2]||S.e<2)return;cash(-d[2],'Anställde '+d[1]);S.wk[k]++}
 if(kind=='fire'&&S.wk[k]>0)S.wk[k]--;
 render()}
const prog=v=>`<b><i style="width:${Math.min(100,v*100)}%"></i></b>`,L0=l=>`<small>Nivå ${l}</small>`,
pbtn=(c,on,js)=>`<button class="btn" ${S.m<c||!on?'disabled':''} onclick="${js}">${kr(c)}</button>`;
function pen(b){let g='';S.an.forEach((a,j)=>{const d=A[a.k];if(d[8]!=b)return;const f=(S.t-a.t)/(d[5]*hm(a));g+=`<button class="pen ${f>=1?'t rdy':''}" style="background:#e9d39b" id="a${j}" onclick="collect(${j},this)">${f>=1?d[3]:d[0]}<small class="nm">${a.n||''}${hm(a)>1?' 😟':''}</small>${f<1?prog(f):''}</button>`});
 return `<div class="sec ${b}"><h3>${B[b][0]} ${B[b][1]} <small>${cnt(b)}/${cap()}</small>${feedBtn(b)}</h3>${g?`<div class="pens">${g}</div>`:'<small style="color:#fff">Tomt. Köp djur i butiken.</small>'}</div>`}
const V={
farm(){const L=lvl();let g=`<div class="wrap"><div class="yard"><button class="bld" onclick="tab='home';render()"><span>${IC[S.e]}</span>${E[S.e][0]}</button>`;
 for(const k in B)g+=`<div class="bld ${S.b[k]?'':'off'}"><span>${B[k][0]}</span>${B[k][1]}</div>`;
 g+='</div>';if(S.b.fshop)g+=fshop();for(const b of['coop','hutch','sty','stable','fold','paddock'])if(S.b[b])g+=pen(b);if(S.b.gh)g+=green();g+=forest();if(S.b.brew)g+=brewery();if(S.b.saw)g+=mill();if(S.b.yard)g+=yard();
 const bad=S.f.map((F,f)=>F.c?0:f+1).filter(x=>x);if(S.e>=2&&S.wk.hand&&bad.length)g+=`<div class="say">🧑‍🌾 ”Fel gröda på fält ${bad.join(' och ')}! Samma gröda får bara komma tillbaka var tredje gång. Välj en ny gröda så sår vi.”</div>`;
 S.f.forEach((F,f)=>{g+=`<div class="sec"><h3>Fält ${f+1} · ${F.n}×${F.n}${S.b.tractor?`<button class="btn" ${busy?'disabled':''} onclick="drive(${f})">🚜 Skörda</button>`:''}</h3><div class="crop">${F.c?`${C[F.c][0]} ${C[F.c][1]} · ${F.k}/${F.n*F.n} skördade`:'<b class="warn">⚠️ Välj gröda för nästa omgång</b>'}<span class="hist" title="Senaste omgångar">${F.h.slice(-6).map(k=>C[k][0]).join('')}</span><button class="btn" onclick="S.pick=S.pick==${f}?-1:${f};render()">Byt gröda</button></div>${!F.c||S.pick==f?chooser(f):''}<div class="field" id="f${f}" style="grid-template-columns:repeat(${F.n},1fr)">`;
  F.p.forEach((p,i)=>{let inner='',cl='t';if(p){const c=C[p.c],q=(S.t-p.t)/c[4];inner=(q>=1?c[0]:q>.5?'🌿':'🌱')+(q<1?prog(q):'');if(q>=1)cl+=' rdy'}
   g+=`<button class="${cl}" data-i="${i}" onclick="tap(${f},${i},this)" aria-label="Fält ${f+1} ruta ${i+1}">${inner}</button>`});g+='</div></div>'});
 return g+'</div>'},
home(){const H=S.h,u=H.u,L=lvl(),q=u.bnb?Math.min(1,(S.t-H.g)/120):0;let h=`<div class="card" style="padding:0;overflow:hidden">${house()}</div>`+moveCard()+wedCard();
 if(u.bnb)h+=`<div class="card"><h2>B&amp;B</h2><div class="row"><span class="ic">🧳</span><div>Gästerna betalar ${kr(bnbRate())}<small>${q<1?'Gästerna bor kvar':'Gästerna vill checka ut'}</small><b style="display:block;height:6px;background:#0001;border-radius:3px;margin-top:4px;overflow:hidden"><i style="display:block;height:100%;width:${q*100}%;background:var(--gold)"></i></b></div><button class="btn" ${q<1?'disabled':''} onclick="guests(this)">Ta betalt</button></div></div>`;
 h+='<div class="card"><h2>Bygg ut</h2>';for(const k in H0){const d=H0[k];h+=`<div class="row"><span class="ic">${d[0]}</span><div>${d[1]}<small>${d[4]}</small></div>${u[k]?'<small>Klar ✓</small>':L<d[3]?L0(d[3]):pbtn(d[2],1,`up('${k}')`)}</div>`}
 return h+`</div><div class="card"><h2>Måla huset</h2><small>Fasad · 400 kr</small>${sw('c',400)}<small>Knutar, fönster och dörr · 200 kr</small>${sw('k',200)}</div>`},
shop(){const L=lvl();let h='<div class="card"><h2>Byggnader</h2>';
 for(const k in B){const d=B[k];h+=`<div class="row"><span class="ic">${d[0]}</span><div>${d[1]}<small>${d[4]}</small></div>${S.b[k]?'<small>Byggd ✓</small>':L<d[3]?L0(d[3]):pbtn(d[2],1,`buy('b','${k}')`)}</div>`}
 h+='</div><div class="card"><h2>Fält</h2><small>'+E[S.e][0]+': högst '+E[S.e][3]+' fält, upp till '+E[S.e][4]+'×'+E[S.e][4]+'. Flytta för mer mark.</small>';
 S.f.forEach((F,f)=>{h+=`<div class="row"><span class="ic">🟫</span><div>Fält ${f+1}<small>${F.n}×${F.n} rutor${F.n<E[S.e][4]?', utöka till '+(F.n+1)+'×'+(F.n+1):''}</small></div>${F.n<E[S.e][4]?pbtn(growCost(F.n),1,`buy('grow',${f})`):'<small>Max</small>'}</div>`});
 if(S.f.length<E[S.e][3])h+=`<div class="row"><span class="ic">🌾</span><div>Köp nytt fält<small>Börjar som 3×3</small></div>${pbtn(fieldCost(),1,"buy('field')")}</div>`;
 h+='</div><div class="card"><h2>Djur</h2>';
 for(const k in A){const d=A[k],b=d[8];h+=`<div class="row"><span class="ic">${d[0]}</span><div>${d[1]}<small>${d[3]} ${kr(d[4])} var ${d[5]}s · foder ${kr(d[6])}/dag</small></div>${L<d[7]?L0(d[7]):!S.b[b]?`<small>Kräver ${B[b][1].toLowerCase()}</small>`:cnt(b)>=cap()?'<small>Fullt</small>':pbtn(d[2],1,`buy('an','${k}')`)}</div>`}
 return h+'</div>'},
staff(){const L=lvl();let h='<div class="card"><h2>Personal</h2>';
 for(const k in W){const d=W[k];h+=`<div class="row"><span class="ic">${d[0]}</span><div>${d[1]} × ${S.wk[k]}<small>${d[4]} · lön ${kr(d[3])}/dag</small></div>${S.e<2?'<small>Kräver herrgård</small>':L<d[5]?L0(d[5]):`${S.wk[k]?`<button class="btn" style="background:#e9d39b" onclick="buy('fire','${k}')">Säg upp</button>`:''}${pbtn(d[2],1,`buy('wk','${k}')`)}`}</div>`}
 return h+'</div><div class="card"><small>Personal kan bara anställas på herrgård eller slott. Drängen sår fältets gröda och säger till när den måste bytas. Löner och foder dras vid varje dags slut.</small></div>'},
budget(){let sal=0,feed=0;sal=wages();S.an.forEach(a=>feed+=A[a.k][6]);
 let h=`<div class="card"><h2>Idag</h2><table><tr><td>Intäkter</td><td class="p">${kr(S.inc)}</td></tr><tr><td>Utgifter</td><td class="n">${kr(S.exp)}</td></tr><tr><td>Väntande löner</td><td class="n">${kr(sal)}</td></tr><tr><td><b>Netto</b></td><td><b>${kr(S.inc-S.exp)}</b></td></tr></table></div>`;
 h+='<div class="card"><h2>Senaste dagarna</h2><table>'+(S.hist.map(d=>`<tr><td>Dag ${d[0]}</td><td><span class="p">+${kr(d[1])}</span> / <span class="n">−${kr(d[2])}</span> = <b>${kr(d[1]-d[2])}</b></td></tr>`).join('')||'<tr><td>Ingen avslutad dag än</td><td></td></tr>')+'</table></div>';
 h+='<div class="card"><h2>Kassabok</h2><table>'+S.led.slice(0,20).map(l=>`<tr><td>Dag ${l[0]} · ${l[1]}</td><td class="${l[2]>0?'p':'n'}">${l[2]>0?'+':''}${kr(l[2])}</td></tr>`).join('')+'</table></div>';
 return h+`<div class="card"><button class="btn" style="background:#e9d39b" onclick="if(this.dataset.ok){S=fresh();save();location.reload()}else{this.dataset.ok=1;this.textContent='Tryck igen för att börja om'}">Börja om</button></div>`}};
const TABS=[['farm','🌻','Gård'],['home','🏡','Hem'],['shop','🛒','Butik'],['staff','🧑‍🌾','Personal'],['budget','📒','Budget']];
function render(){fillW();const L=lvl();$('#money').textContent='💰 '+kr(S.m);$('#lvl').textContent='⭐ '+L;
 $('#day').textContent=(S.t%DAY<DAY*.75?'☀️':'🌙')+' Dag '+(Math.floor(S.t/DAY)+1);
 $('#xp i').style.width=(S.xp-need(L-1))/(need(L)-need(L-1))*100+'%';
 const sc=$('#view').scrollTop;patchHTML($('#view'),V[tab]());$('#view').scrollTop=sc;
 patchHTML($('#nav'),TABS.map(t=>`<button class="${tab==t[0]?'on':''}" onclick="document.activeElement&&document.activeElement.blur();tab='${t[0]}';render()"><span>${t[1]}</span>${t[2]}</button>`).join(''))}
