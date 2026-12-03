// Farm-Olsson – fler sätt att tjäna pengar: kök, fruktträdgård, bin, fiske, turism, evenemang, energi, avel,
// jakt, försäkring, rykte, tidningen Byabladet, kontrakt, tävlingar, säsongsuppdrag och akuta uppdrag.
// Här finns också förklaringar när något inte går att göra.

// ---------- Varor ----------
const AP={hen:'Ägg',duck:'Ankägg',goose:'Dun',rabbit:'Kaninungar',pig:'Bacon',cow:'Mjölk',sheep:'Ull',goat:'Getost',horse:'Ridlektion'};
const K={apple:['🍎','Äpple',0,60,'orchard'],pear:['🍐','Päron',0,80,'orchard'],cherry:['🍒','Körsbär',0,120,'orchard'],honey:['🍯','Honung',0,180,'bees'],fish:['🐟','Fisk',0,90,'pier'],
 jam:['🫙','Sylt',0,1100,'kitchen'],must:['🧃','Äppelmust',0,350,'kitchen'],pie:['🥧','Pumpapaj',0,1800,'kitchen'],butter:['🧈','Smör',0,750,'kitchen'],ost:['🧀','Lagrad ost',0,1100,'kitchen'],bread:['🍞','Bröd',0,150,'kitchen'],smoked:['🐠','Rökt fisk',0,520,'kitchen'],hcake:['🍰','Honungskaka',0,900,'kitchen']};
const KL={bread:5,jam:6,butter:6,must:7,smoked:8,ost:9,pie:10,hcake:11};
const KR={jam:[{'c:straw':3},90],must:[{'k:apple':3},60],pie:[{'c:pumpkin':2,'a:hen':3},150],butter:[{'a:cow':2},90],ost:[{'a:cow':3},180],bread:[{grain:3},60],smoked:[{'k:fish':3},120],hcake:[{'k:honey':2,'a:hen':2},120]};
const NB={kitchen:['🍳','Gårdskök',5000,5,'Laga sylt, paj, smör, ost, bröd, rökt fisk och honungskaka av råvaror i jordkällaren (bygg den först)'],orchard:['🌳','Fruktträdgård',3000,3,'Äpple-, päron- och körsbärsträd'],bees:['🐝','Bikupor',2000,3,'Bin som gör honung'],
 pier:['🎣','Brygga & fiskesjö',3500,4,'Fiska i sjön. Har du byggt en båt fiskar du mer'],cafe:['☕','Gårdscafé',4000,4,'Besökare fikar och betalar hela dagen'],camp:['⛺','Camping',5000,5,'Campinggäster vid sjön ger pengar varje dag'],
 solar:['🔆','Solpaneler',6000,5,'Ger el att sälja varje dag, mest på sommaren'],wind:['🌬️','Vindkraftverk',15000,7,'Ger el att sälja varje dag']};
Object.assign(B,NB);
const has=x=>!!S.b[K[x][4]],ORCH={apple:['🍎',100],pear:['🍐',150],cherry:['🍒',250]};
// Gamla sparningar
S.rep=S.rep??50;S.orch=S.orch||[];S.hives=S.hives||0;S.hacc=S.hacc||0;S.cafe=S.cafe||0;S.news=S.news||[];S.br=S.br||{};S.ins=S.ins||0;
const yr=()=>Math.floor(day()/28),sd=()=>day()%7,maxOrd=()=>2+Math.floor(S.rep/50),repUp=(n,why)=>{S.rep=Math.max(0,Math.min(100,S.rep+n));S.repLog=[[day()+1,n,why||''],...(S.repLog||[])].slice(0,6)};

// ---------- Förklaringar ----------
function moneyTip(){const t=[];if(S.b.cellar&&celN()>0)t.push('sälj något från jordkällaren');if(S.logs)t.push('sälj timret i skogen');if(S.f.some(F=>F.p.some(p=>p&&ripe(p))))t.push('skörda det som är klart');
 if(S.an.some(a=>S.t-a.t>=A[a.k][5]*hm(a)))t.push('samla in från djuren');if(S.inv&&Object.values(S.inv).some(v=>v>0))t.push('sälj till grossisten i gårdsbutiken');if(S.b.cellar&&S.cs&&S.m<200)t.push('stäng av ”Sparar skörden” i jordkällaren så säljs skörden direkt');
 if(!t.length)t.push(S.loan+10000<=loanMax()?'ta ett banklån under Budget':'vänta tills något har vuxit klart');return 'Tips: '+t.slice(0,2).join(' eller ')+'.'}
function tell(m){let t=$('#toast');if(!t){document.body.insertAdjacentHTML('beforeend','<div id="toast" role="alert"></div>');t=$('#toast')}t.innerHTML=m;t.className='show';clearTimeout(tell.h);tell.h=setTimeout(()=>t.className='',4200)}
const secs=n=>n>=60?Math.ceil(n/60)+' min':Math.ceil(n)+' s';
function why(b){const x=b.textContent,m=x.match(/([\d  ]+) kr/),n=m?+m[1].replace(/\D/g,''):0;
 if(b.dataset.why)return b.dataset.why;
 if(/Nivå (\d+)/.test(x))return `Det här låses upp på nivå ${x.match(/Nivå (\d+)/)[1]}. Du är på nivå ${lvl()}. Du får nivåer genom att skörda och sälja.`;
 if(/Ej säsong/.test(x))return `Den grödan går inte att så på ${SEAS[season()][1].toLowerCase()}en. Välj en annan gröda eller vänta till rätt årstid.`;
 if(/Vilar/.test(x))return 'Jorden behöver vila. Samma gröda får bara komma tillbaka var tredje omgång på samma fält.';
 if(/Ej nu/.test(x))return 'Först måste du odla grödorna under ”Måste odlas nu”. Alla grödor måste odlas minst en gång per 12 omgångar.';
 if(b.classList.contains('swc'))return 'Du har inte råd att måla. Fasaden kostar 400 kr och knutarna 200 kr.';
 if(/→/.test(x))return 'Du har inte tillräckligt med råvaror. Siffran före pilen visar hur många som behövs.';
 if(/Skörda/.test(x))return 'Traktorn kör redan. Vänta tills den är klar.';
 if(/Ta betalt|kr$/.test(x)&&b.closest('.row')&&b.closest('.row').querySelector('.bar'))return 'Det är inte klart än. Vänta tills mätaren är full.';
 if(n&&n>S.m)return `Du har inte råd. Det kostar ${kr(n)} och du har ${kr(S.m)}. ${moneyTip()}`;
 return 'Det går inte just nu.'}
function explain(){document.querySelectorAll('#view button[disabled]').forEach(b=>{b.disabled=false;b.classList.add('dis');b.setAttribute('aria-disabled','true');b.onclick=e=>{e.preventDefault();tell(why(b))}})}
const _tap=tap;tap=(f,i,el)=>{const F=S.f[f],p=F.p[i];
 if(!p){if(!F.c){tell('Välj först vilken gröda fältet ska ha. Tryck på en gröda i raden ovanför fältet.');return _tap(f,i,el)}
  if(!inSeason(F.c))return tell(`${C[F.c][1]} kan inte sås på ${SEAS[season()][1].toLowerCase()}en. ${season()==3?'På vintern vilar fälten. Använd växthuset, djuren och fabrikerna.':'Byt gröda med knappen Byt gröda.'}`),render();
  if(S.m<C[F.c][2])return tell(`Du har inte råd med utsäde (${kr(C[F.c][2])}). Du har ${kr(S.m)}. ${moneyTip()}`)}
 else if(!ripe(p))return tell(`${C[p.c][1]} växer. Klar om ${secs(C[p.c][4]-(S.t-p.t))}.`);
 _tap(f,i,el)};
const _col=collect;collect=(j,el)=>{const a=S.an[j],d=A[a.k],w=d[5]*hm(a)-(S.t-a.t);if(w>0)return tell(`${a.n} är inte klar än. Om ${secs(w)}.${hm(a)>1?' Djuret är hungrigt och producerar hälften så fort. Tryck på Mata.':''}`);_col(j,el)};
const _cut=cut;cut=(i,el)=>{const t=S.w[i];if(t==null&&S.m<20)return tell('En trädplanta kostar 20 kr och du har inte råd.');if(t!=null&&S.t-t<TREE)return tell(`Trädet växer. Det kan huggas om ${secs(TREE-(S.t-t))}.`);_cut(i,el)};
const _pot=pot;pot=(i,el)=>{const p=(S.gh||[])[i];if(p&&S.t-p.t<G[p.c][4])return tell(`${G[p.c][1]} växer. Klar om ${secs(G[p.c][4]-(S.t-p.t))}.`);const g=G[S.gf||'orange'];if(!p&&S.m<g[2])return tell(`Plantan kostar ${kr(g[2])} och du har inte råd.`);if(!p&&lvl()<g[5])return tell(`${g[1]} låses upp på nivå ${g[5]}.`);_pot(i,el)};
const _drv=drive;drive=f=>{if(busy)return tell('Traktorn kör redan.');_drv(f)};

// ---------- Jordkällaren, tydligare ----------
const _tc=toCellar;toCellar=k=>S.m<100?false:_tc(k);
function deliverAll(){let n=0;for(const k in S.cel)while(S.cel[k]>0&&(S.con&&S.con.k==k&&S.con.today<S.con.n||S.ord.some(o=>(o.got[k]||0)<(o.its[k]||0)))){S.cel[k]--;toOrder(k);n++}
 tell(n?`📦 Du levererade ${n} varor från jordkällaren.`:'Inget i källaren behövs till uppdragen just nu. Titta i fliken Uppdrag vad som efterfrågas.');render()}
cellar=function(){const ks=Object.keys(S.cel).filter(k=>S.cel[k]>0),need={};
 S.ord.forEach(o=>{for(const k in o.its){const r=o.its[k]-(o.got[k]||0);if(r>0)need[k]=(need[k]||0)+r}});if(S.con&&S.con.today<S.con.n)need[S.con.k]=(need[S.con.k]||0)+S.con.n-S.con.today;
 const can=ks.some(k=>need[k]);
 let g=`<div class="sec kallare"><h3>🥔 Jordkällaren <small>${celN()}/${celCap()} platser</small><button class="btn" onclick="S.cs=S.cs?0:1;render()">${S.cs?'Sparar skörden ✓':'Sparar inte'}</button></h3>`;
 g+=`<div class="how"><b>Så här gör du:</b><ol><li>Det du skördar läggs här${S.cs?'':' när du slår på ”Sparar skörden”'}. Är det mindre än 100 kr i kassan säljs skörden direkt så att du har råd med utsäde.</li><li>Tryck <b>Leverera till uppdrag</b> för att skicka varor till beställningarna.</li><li>Tryck på en vara för att sälja just den sorten.</li></ol></div>`;
 g+=ks.length?'<div class="stock">'+ks.map(k=>`<button class="chipb" onclick="celSell('${k}',this)" aria-label="Sälj ${item(k)[1]}">${item(k)[0]} ${S.cel[k]} · sälj för ${kr(item(k)[2]*S.cel[k])}${need[k]?` · <span class="p">behövs ${need[k]}</span>`:''}</button>`).join('')+'</div>':'<small class="crop">Källaren är tom.</small>';
 g+='<div class="btns">'+(ks.length?`<button class="btn" ${can?'':`data-why="Inget i källaren behövs till uppdragen just nu. Titta i fliken Uppdrag vad som efterfrågas."`} onclick="deliverAll()">📦 Leverera till uppdrag</button>`:'')+(ks.length&&S.b.fshop?'<button class="btn alt" onclick="celShop()">Flytta allt till gårdsbutiken</button>':'')+'</div>';
 return g+'</div>'};

// ---------- Rykte och uppdrag ----------
const THEME=[['🐣 Påskmarknaden',['a:hen','a:duck','a:rabbit','k:honey','c:carrot','k:bread']],['🌼 Midsommarfesten',['c:straw','o:lager','o:vete','k:jam','k:fish','k:smoked']],['🍂 Skördefesten',['c:pumpkin','c:corn','k:apple','k:must','k:pie','k:bread']],['🎄 Julmarknaden',['o:jul','a:sheep','k:hcake','k:ost','k:butter','g:orange']]];
const _av=avail;avail=()=>[..._av(),...Object.keys(A).filter(k=>k!='horse'&&S.an.some(a=>a.k==k)).map(k=>'a:'+k),...Object.keys(K).filter(has).map(k=>'k:'+k)];
const _no=newOrder;newOrder=()=>{const th=THEME[season()],a=avail(),pool=th[1].filter(k=>a.includes(k));
 if(pool.length&&Math.random()<.35){const its={};const k=pick(pool);its[k]=2+Math.floor(Math.random()*4);let v=0;for(const x in its)v+=item(x)[2]*its[x];S.ord.push({w:th[0],its,got:{},due:day()+4,pay:Math.round(v*2.5*(.75+S.rep/200))})}else _no()};
function repStars(){return '★'.repeat(Math.round(S.rep/20))+'☆'.repeat(5-Math.round(S.rep/20))}

// ---------- Kontrakt ----------
function offerContract(){if(lvl()<6)return;const a=avail().filter(k=>k[0]!='o');if(!a.length)return;const k=pick(a),n=2+Math.floor(Math.random()*4),pay=Math.round(item(k)[2]*n*1.6);
 S.offer={w:pick(['🛒 Lanthandeln','🏨 Hotell Strandbaden','🍽️ Restaurang Smultronstället','🏫 Skolköket']),k,n,days:5,pay,fine:Math.round(pay*.6)}}
function acceptCon(){if(S.con)return tell('Du har redan ett kontrakt. Gör klart det först.');S.con={...S.offer,left:S.offer.days,today:0,start:day()};S.offer=null;note(`✍️ Kontrakt klart: ${S.con.n} ${item(S.con.k)[1].toLowerCase()} per dag till ${S.con.w}.`);render()}
const _to=toOrder;toOrder=k=>{if(S.con&&S.con.k==k&&S.con.today<S.con.n){S.con.today++;if(S.con.today==S.con.n)note(`✅ Dagens leverans till ${S.con.w} är klar.`);return true}return _to(k)};

// ---------- Akuta uppdrag ----------
const URG=[['🐄','Grannens kor har rymt ut på vägen! Hjälp till att fånga dem.'],['🔥','Det brinner i grannens halmbal! Spring och hjälp till att släcka.'],['🚗','En turist har kört fast i diket. Dra upp bilen med traktorn.',()=>S.b.tractor],['🐑','Ett lamm har fastnat i staketet hos grannen.'],['🌩️','Åskan slog ut strömmen i byn. Hjälp grannarna med ficklampor och ved.']];
function helpUrg(el){if(!S.urg)return;cash(S.urg.pay,'Hjälpte grannen');repUp(3,'Hjälpte grannen');float('+'+S.urg.pay,el);note(`🙏 Tack för hjälpen! +${kr(S.urg.pay)}`);S.urg=null;render()}

// ---------- Kök ----------
function kHave(r){for(const k in KR[r][0]){if(have(k)<KR[r][0][k])return false}return true}
const ingName=k=>k=='grain'?'🌾 säd':item(k)[0]+' '+item(k)[1].toLowerCase();
function cook(r){if(lvl()<KL[r])return tell(`${K[r][1]} låses upp på nivå ${KL[r]}. Du är på nivå ${lvl()}.`);if(S.kj)return tell('Köket lagar redan något. Vänta tills det är klart.');const need=KR[r][0];
 if(!kHave(r))return tell(`Du behöver ${Object.keys(need).map(k=>need[k]+' '+ingName(k)).join(' och ')}. ${missingWhy(need)}`);
 for(const k in need)take(k,need[k]);S.kj={r,t:S.t};render()}
function cookDone(el){const j=S.kj;if(!j)return;if(S.t-j.t<KR[j.r][1])return tell(`${K[j.r][1]} är klar om ${secs(KR[j.r][1]-(S.t-j.t))}.`);S.kj=null;stat('cook');S.xp+=20;sale('k:'+j.r,el);render()}
function kitchen(){const j=S.kj;let g='<div class="sec kok"><h3>🍳 Gårdsköket <small>Råvaror från jordkällaren</small></h3>';
 if(j){const q=Math.min(1,(S.t-j.t)/KR[j.r][1]);g+=`<div class="card" style="margin:0"><div class="row"><span class="ic">${K[j.r][0]}</span><div>${K[j.r][1]}<small>${q<1?'Lagas…':'Klart!'}</small>${q<1?`<b class="bar"><i style="width:${q*100}%"></i></b>`:''}</div><button class="btn" onclick="cookDone(this)">${q<1?'Vänta':'Ta ut'}</button></div></div>`}
 else g+='<div class="pens">'+Object.keys(KR).map(r=>`<button class="pen mp ${kHave(r)?'':'dis'}" onclick="cook('${r}')"><span>${K[r][0]}</span>${K[r][1]}<br>${lvl()<KL[r]?'Nivå '+KL[r]+'<br>':''}${Object.keys(KR[r][0]).map(k=>KR[r][0][k]+(k=='grain'?'🌾':item(k)[0])).join('+')} → ${kr(K[r][3])}</button>`).join('')+'</div>';
 return g+'</div>'}

// ---------- Fruktträdgård ----------
const oSlots=()=>[2,4,6,8][S.e];
function oTap(i,el){const p=S.orch[i];if(!p){const o=ORCH[S.of||'apple'];if(S.m<o[1])return tell(`Ett träd kostar ${kr(o[1])} och du har inte råd.`);cash(-o[1],'Fruktträd');S.orch[i]={c:S.of||'apple',t:S.t,p:S.t};return render()}
 if(S.t-p.t<300)return tell(`Trädet är ungt och bär frukt om ${secs(300-(S.t-p.t))}.`);if(season()==3)return tell('Fruktträden vilar på vintern.');
 const w=120-(S.t-Math.max(p.p,p.t+300-120));if(w>0)return tell(`Frukten mognar om ${secs(w)}.`);p.p=S.t;S.xp+=4;stat('fruit');sale('k:'+p.c,el);render()}
function orchard(){let g=`<div class="sec frukt"><h3>🌳 Fruktträdgården <small>${oSlots()} platser</small></h3><div class="seeds">`+Object.keys(ORCH).map(k=>`<button class="seed ${(S.of||'apple')==k?'on':''}" onclick="S.of='${k}';render()"><span>${ORCH[k][0]}</span>${ORCH[k][1]} kr</button>`).join('')+'</div><div class="pens">';
 for(let i=0;i<oSlots();i++){const p=S.orch[i];if(!p){g+=`<button class="pen" onclick="oTap(${i},this)"><small class="pl">Plantera</small></button>`;continue}
  const young=S.t-p.t<300,q=young?(S.t-p.t)/300:Math.min(1,(S.t-Math.max(p.p,p.t+180))/120),ok=!young&&q>=1&&season()!=3;
  g+=`<button class="pen ${ok?'t rdy':''}" onclick="oTap(${i},this)">${young?'🌱':ok?ORCH[p.c][0]:'🌳'}${ok?'':prog(young?q:season()==3?0:q)}</button>`}
 return g+'</div><small class="crop">Träden tar 5 min att växa upp. Sedan ger de frukt varannan minut, utom på vintern.</small></div>'}

// ---------- Bikupor ----------
const hiveMax=()=>[2,4,6,8][S.e];
function buyHive(){if(S.hives>=hiveMax())return tell(`Du har så många kupor som får plats (${hiveMax()}). Flytta till större hem för fler.`);if(S.m<400)return tell('En bikupa kostar 400 kr.');cash(-400,'Bikupa');S.hives++;render()}
function honey(el){const n=Math.floor(S.hacc);if(!n)return tell(season()==3?'Bina sover på vintern.':'Ingen honung än. Bina jobbar, kom tillbaka snart.');S.hacc-=n;for(let i=0;i<n;i++)sale('k:honey',i?null:el);stat('honey');render()}
function bees(){const n=Math.floor(S.hacc);return `<div class="sec bin"><h3>🐝 Bikuporna <small>${S.hives}/${hiveMax()} kupor</small></h3><div class="btns"><button class="btn" onclick="honey(this)">🍯 Skörda honung (${n})</button><button class="btn alt" onclick="buyHive()">Köp kupa · 400 kr</button></div><small class="crop">Varje kupa ger en burk honung ungefär var 150:e sekund. ${S.orch.length?'Fruktträden gör att bina jobbar 50 % snabbare.':'Fruktträd i närheten gör bina 50 % snabbare.'} Bina sover på vintern.</small></div>`}

// ---------- Fiske ----------
function fishGo(el){const f=S.fish,tm=S.st.boat?40:60;if(!f){S.fish={t:S.t};return render()}if(S.t-f.t<tm)return tell(`Du fiskar. Tillbaka om ${secs(tm-(S.t-f.t))}.`);
 const n=(2+Math.floor(Math.random()*4))*(S.st.boat?2:1);S.fish=null;stat('fish');for(let i=0;i<n;i++)sale('k:fish',i?null:el);note(`🎣 Du fick ${n} fiskar!`);render()}
function pier(){const f=S.fish,tm=S.st.boat?40:60,q=f?Math.min(1,(S.t-f.t)/tm):0;return `<div class="sec hamn"><h3>🎣 Fiskesjön</h3><div class="row" style="color:#fff"><span class="ic">${f?'🚣':'🎣'}</span><div>${f?(q<1?'Du är ute och fiskar':'Du är tillbaka med fångsten'):'Åk ut och fiska'}${f&&q<1?`<b class="bar"><i style="width:${q*100}%"></i></b>`:''}</div><button class="btn" onclick="fishGo(this)">${f?(q<1?'Vänta':'Ta hand om fångsten'):'Fiska'}</button></div><small class="crop">${S.st.boat?'Du har en egen båt och fiskar dubbelt så mycket.':'Bygg en båt på båtvarvet så fiskar du dubbelt så mycket.'} Fisken kan bli rökt fisk i gårdsköket.</small></div>`}

// ---------- Evenemang (ersätter bröllopskortet) ----------
const EV={wed:['💒','Bröllop',4000,15000,240,2,-1],conf:['💼','Konferens',2000,7000,180,2,-1],concert:['🎻','Konsert',6000,24000,300,3,-1],mids:['🌼','Midsommarfirande',3000,12000,240,2,1],jul:['🎄','Julbord',4000,15000,240,2,3]};
const evOk=k=>S.e>=EV[k][5]&&(EV[k][6]<0||EV[k][6]==season()),evMul=()=>S.e==3?2:1;
function evStart(k){if(S.wed)return tell('Det pågår redan ett evenemang.');const e=EV[k];if(!evOk(k))return tell(S.e<e[5]?`${e[1]} kräver ${e[5]==3?'slott':'herrgård'}.`:`${e[1]} går bara att ordna på ${SEAS[e[6]][1].toLowerCase()}en.`);
 const c=e[2]*evMul();if(S.m<c)return tell(`${e[1]} kostar ${kr(c)} att ordna. Du har ${kr(S.m)}.`);cash(-c,e[1]+', förberedelser');S.wed={t:S.t,k};render()}
wed=function(el){const w=S.wed;if(!w)return;const e=EV[w.k||'wed'];if(S.t-w.t<e[4])return tell(`${e[1]} pågår. Klart om ${secs(e[4]-(S.t-w.t))}.`);const p=e[3]*evMul();cash(p,e[1]);if((w.k||'wed')=='wed')stat('wed');stat('event');repUp(2,'Ordnade ett evenemang');S.xp+=80;S.wed=null;float('+'+p,el);render()};
wedCard=function(){if(S.e<2)return '<div class="card"><h2>🎉 Evenemang</h2><small>Flytta till herrgård eller slott för att ordna bröllop, konferenser och fester.</small></div>';
 const w=S.wed;let h=`<div class="card"><h2>🎉 Evenemang på ${['','','herrgården','slottet'][S.e]}</h2>`;
 if(w){const e=EV[w.k||'wed'],q=Math.min(1,(S.t-w.t)/e[4]);h+=`<div class="row"><span class="ic">${e[0]}</span><div>${e[1]}<small>${q<1?'Pågår':'Gästerna tackar för en fin dag'}</small>${q<1?`<b class="bar"><i style="width:${q*100}%"></i></b>`:''}</div><button class="btn" onclick="wed(this)">Ta betalt · ${kr(e[3]*evMul())}</button></div>`}
 else for(const k in EV){const e=EV[k];if(S.e<e[5])continue;h+=`<div class="row"><span class="ic">${e[0]}</span><div>${e[1]}<small>Kostar ${kr(e[2]*evMul())} · ger ${kr(e[3]*evMul())}${e[6]>=0?' · bara på '+SEAS[e[6]][1].toLowerCase()+'en':''}</small></div><button class="btn ${evOk(k)?'':'dis'}" onclick="evStart('${k}')">Ordna</button></div>`}
 return h+'</div>'};

// ---------- Avel ----------
const breedable=b=>Object.keys(A).filter(k=>A[k][8]==b&&S.an.some(a=>a.k==k&&!a.m)&&S.an.some(a=>a.k==k&&a.m));
function breed(b){const s=breedable(b);if(!s.length)return tell(breedWhy(b));if(S.br[b]===day())return tell('Djuren har redan fått ungar idag. Försök igen i morgon.');
 const k=pick(s),mom=pick(S.an.filter(a=>a.k==k&&!a.m)),boy=Math.random()<.3;S.br[b]=day();stat('breed');
 if(cnt(b)<cap()){S.an.push({k,t:S.t,f:S.t,n:boy?mnm():nm(),m:boy?1:0});note(`🐣 ${mom.n} fick en unge (${boy?'hane':'hona'})! Den bor nu i ${B[b][1].toLowerCase()}en.`)}
 else{const v=Math.round(A[k][2]*(k=='horse'?1:.6));cash(v,'Sålde '+(k=='horse'?'föl':'djurunge'));note(`🐣 ${mom.n} fick en unge. Det fanns ingen plats, så den såldes för ${kr(v)}.`)}render()}
const _fb=feedBtn;feedBtn=b=>_fb(b)+(S.an.some(a=>A[a.k][8]==b)?`<button class="btn alt" onclick="breed('${b}')">🐣 Avla</button>`:'');

// ---------- Rubrik för gården ----------
const _farmM=V.farm;V.farm=()=>{let h=_farmM();
 const extra=(S.urg?`<button class="say urg" onclick="helpUrg(this)">${S.urg.i} ${S.urg.txt}<small>Tryck för att hjälpa till · ${secs(60-(S.t-S.urg.t))} kvar · belöning ${kr(S.urg.pay)}</small></button>`:'')+(S.b.kitchen?kitchen():'')+(S.b.orchard?orchard():'')+(S.b.bees?bees():'')+(S.b.pier?pier():'');
 const i=h.indexOf('<div class="sec skog">');return i<0?h+extra:h.slice(0,i)+extra+h.slice(i)};

// ---------- Uppdrag: tidningen, kontrakt, erbjudanden ----------
const offers=()=>{const o=[];if(lvl()>=5&&S.an.length>=5)o.push(['🏫','Ta emot en skolklass','Barnen tittar på djuren.',S.school===day()?'Kom tillbaka i morgon':'',`school`,Math.round(600*(1+S.e/2))]);
 if(lvl()>=7&&season()==2&&S.w.length>=4)o.push(['🦌','Hyr ut skogen till jaktlaget','En gång per höst.',S.hunt===yr()?'Redan uthyrd i år':'','hunt',1500*(1+S.e)]);return o};
function doOffer(k){const o=offers().find(x=>x[4]==k);if(!o)return tell('Erbjudandet finns inte längre.');if(o[3])return tell(o[3]+'.');if(k=='school')S.school=day();else S.hunt=yr();cash(o[5],o[1]);repUp(1,o[1]);note(`${o[0]} ${o[1]}: +${kr(o[5])}`);render()}
const _q=V.quest;V.quest=()=>{let h=`<div class="card paper"><h2>📰 Byabladet</h2>${S.news.length?S.news.map(n=>`<p>${n}</p>`).join(''):'<p>Tidningen kommer varje morgon.</p>'}</div>`;
 h+=`<div class="card"><h2>⭐ Gårdens rykte</h2><div class="row"><div>${repStars()} <small>${S.rep}/100. Levererade uppdrag och hjälp till grannarna höjer ryktet. Missade uppdrag sänker det. Bra rykte ger fler och bättre betalda beställningar.</small></div></div></div>`;
 if(S.con)h+=`<div class="card"><h2>✍️ Kontrakt</h2><div class="row"><div>${S.con.w}<small>${item(S.con.k)[0]} ${S.con.today}/${S.con.n} levererade idag · ${S.con.left} dagar kvar · ${kr(S.con.pay)} per dag · avgift ${kr(S.con.fine)} om du missar</small></div></div></div>`;
 else if(S.offer)h+=`<div class="card"><h2>✍️ Erbjudande om kontrakt</h2><div class="row"><div>${S.offer.w} vill ha ${S.offer.n} ${item(S.offer.k)[0]} ${item(S.offer.k)[1].toLowerCase()} varje dag i ${S.offer.days} dagar.<small>Du får ${kr(S.offer.pay)} varje dag du levererar och betalar ${kr(S.offer.fine)} de dagar du missar.</small></div><button class="btn" onclick="acceptCon()">Skriv på</button></div></div>`;
 const of=offers();if(of.length)h+='<div class="card"><h2>🤝 Erbjudanden</h2>'+of.map(o=>`<div class="row"><span class="ic">${o[0]}</span><div>${o[1]}<small>${o[2]} Ger ${kr(o[5])}.</small></div><button class="btn ${o[3]?'dis':''}" onclick="doOffer('${o[4]}')">Ja</button></div>`).join('')+'</div>';
 return h+_q()};

// ---------- Försäkring i budgeten ----------
const prem=()=>[50,100,200,400][S.e];
const _bM=V.budget;V.budget=()=>`<div class="card"><h2>🛡️ Försäkring</h2><div class="row"><div>${S.ins?'Gården är försäkrad':'Ingen försäkring'}<small>Kostar ${kr(prem())} per dag. Betalar ut vid storm och torka.</small></div><button class="btn ${S.ins?'alt':''}" onclick="S.ins=S.ins?0:1;render()">${S.ins?'Säg upp':'Teckna'}</button></div></div>`+_bM();

// ---------- Varje dag ----------
const _dh=dayHook;dayHook=()=>{
 if(S.con&&S.con.start===day()-1&&S.con.today<S.con.n){S.con.today=0;note(`✍️ Kontraktet med ${S.con.w} började sent igår, så den dagen räknas inte.`)}else if(S.con){if(S.con.today>=S.con.n){cash(S.con.pay,'Kontrakt '+S.con.w.split(' ').slice(1).join(' '));repUp(2,'Levererade enligt kontrakt')}else{cash(-S.con.fine,'Missat kontrakt');repUp(-5,'Missade en kontraktsleverans');note(`⚠️ Du missade leveransen till ${S.con.w} och fick betala ${kr(S.con.fine)}.`)}
  S.con.today=0;if(--S.con.left<=0){note(`✍️ Kontraktet med ${S.con.w} är slut.`);S.con=null}}
 const nO=S.ord.length;_dh();if(S.ord.length<nO)repUp(-4*(nO-S.ord.length),'Hann inte med en beställning');
 const s=season(),news=[];
 const hot=avail().sort((a,b)=>mul(b)-mul(a))[0];if(hot&&mul(hot)>1.1)news.push(`📈 ${item(hot)[1]} är hett på marknaden: ${pct(hot)} idag.`);
 if(Math.random()<.15&&S.b.brew){Object.keys(O).forEach(k=>S.mk['o:'+k]=(S.mk['o:'+k]||1)*2);news.push('🍻 Ölfestival i byn! Öl säljs för dubbelt pris idag.')}
 if(Math.random()<.15){const before=S.ord.length;newOrder();if(S.ord.length>before){const o=S.ord[S.ord.length-1];o.w='🏨 Hotell Strandbaden (stor order)';for(const k in o.its)o.its[k]*=2;o.pay*=2;news.push('🏨 Hotell Strandbaden söker en stor leverans. Se Uppdrag.')}}
 if(!S.con&&!S.offer&&Math.random()<.3){offerContract();if(S.offer)news.push(`✍️ ${S.offer.w} söker en fast leverantör. Se Uppdrag.`)}
 if(s==2&&sd()==2)news.push(S.b.cellar?'🎃 Höstmarknadens pumptävling om två dagar. Ha pumpor i jordkällaren!':'🎃 Höstmarknadens pumptävling om två dagar. Bygg en jordkällare och spara pumpor till nästa år!');
 if(s==1&&sd()==2)news.push('🐄 Djurutställning om två dagar. Kor och hästar som är matade har bäst chans.');
 if(s==2&&sd()==4){const n=S.cel['c:pumpkin']||0;if(n){S.cel['c:pumpkin']--;const won=Math.random()<.3+.1*Math.min(5,n),p=Math.round(3000*(1+S.e*.5));if(won){cash(p,'Vann pumptävlingen');stat('win');note(`🏆 Din pumpa vann höstmarknaden! +${kr(p)}`)}else note('🎃 Din pumpa kom tvåa på höstmarknaden. Bättre lycka nästa år!')}else note('🎃 Pumptävlingen var idag, men du hade ingen pumpa i jordkällaren.')}
 if(s==1&&sd()==4){const fed=S.an.filter(a=>(a.k=='cow'||a.k=='horse')&&hm(a)==1).length;if(fed){const won=Math.random()<.4+.1*fed,p=5000;if(won){cash(p,'Vann djurutställningen');stat('win');note(`🏆 Dina djur vann djurutställningen! +${kr(p)}`)}else note('🐄 Bra djur, men ingen vinst på utställningen i år.')}}
 if(s==0&&sd()==2){const n=S.an.filter(a=>a.k=='sheep').length;if(n>=2){const p=n*300;cash(p,'Lammhelg');note(`🐑 Lammhelg! Besökare kom för att se lammen. +${kr(p)}`)}}
 if(S.b.camp){const p=Math.round([400,800,400,0][s]*(1+S.e*.5));if(p)cash(p,'Campinggäster')}
 if(S.b.solar)cash(Math.round(150*[1,2,1,.3][s]),'Solel');if(S.b.wind)cash(S.wx=='storm'?800:400,'Vindkraft');
 if(S.cafe){S.led.unshift([day(),'Gårdscaféet, dagens försäljning',S.cafe]);S.cafe=0}
 if(S.ins){cash(-prem(),'Försäkring');if(S.wx=='storm'||(S.wx=='torka'&&!S.b.irr)){const p=(S.wx=='storm'?1500:1000)*(1+S.e);cash(p,'Försäkringen betalade ut');note(`🛡️ Försäkringen betalade ${kr(p)} för ${S.wx=='storm'?'stormen':'torkan'}.`)}}
 S.news=news;if(news.length)note('📰 Byabladet har kommit. Läs den under Uppdrag.')};

// ---------- Varje sekund ----------
const _th=tickHook;tickHook=()=>{_th();const s=season();
 if(S.b.bees&&s!=3)S.hacc=Math.min(S.hives*3,S.hacc+S.hives/150*(S.orch.length?1.5:1));
 if(S.b.cafe&&S.t%20==0&&!(S.gods&&!crewN('cafe'))){const v=Math.round((15+Math.random()*25)*(1+S.rep/100)*(s==1?1.5:s==3?.6:1));S.m+=v;S.inc+=v;S.cafe+=v}
 if(S.urg&&S.t-S.urg.t>60){note('😕 Du hann inte hjälpa grannen.');S.urg=null}
 if(!S.urg&&lvl()>=4&&S.t>120&&Math.random()<1/240){const ok=URG.filter(u=>!u[2]||u[2]());const u=pick(ok);S.urg={i:u[0],txt:u[1],t:S.t,pay:300*(S.e+1)+Math.floor(Math.random()*300)}}};
// Fler bedrifter
ACH.push(['🍳','Köksmästare',()=>S.st.cook>=10,4000],['🐝','Biodlare',()=>S.st.honey>=10,2000],['🎣','Fiskelycka',()=>S.st.fish>=10,2000],['🏆','Prisvinnare',()=>S.st.win>=1,3000],['⭐','Känd i bygden',()=>S.rep>=90,8000],['🐣','Uppfödare',()=>S.st.breed>=5,3000]);
// Efter varje ritning: förklara knappar som inte går att trycka på
const _rM=render;render=()=>{_rM();if(S.m>=1e6)$('#money').textContent='💰 '+(S.m/1e6).toFixed(1).replace('.',',')+' mn kr';explain()};
