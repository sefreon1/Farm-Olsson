// Farm-Olsson – årstider, väder, marknad, uppdrag, bedrifter, lån, djuromsorg, personal, ljud, dag/natt och sparkod.
const SEAS=[['🌸','Vår'],['☀️','Sommar'],['🍂','Höst'],['❄️','Vinter']],
SE={wheat:[0,1,2],carrot:[0,2],tomato:[0,1],corn:[1,2],straw:[0,1],pumpkin:[2]},
WX={sol:['☀️','Sol'],regn:['🌧️','Regn','Regn idag: grödorna växer 50 % snabbare.'],torka:['🔥','Torka','Torka idag: grödorna växer hälften så fort om du inte har bevattning.'],storm:['🌪️','Storm'],sno:['🌨️','Snö']},
NAMES=['Anna','Erik','Maja','Olle','Sara','Nils','Elsa','Karl','Ida','Gustav','Greta','Lars','Stina','Pelle','Astrid','Hugo'],
ANAMES=['Rosa','Bella','Stjärna','Klara','Mysan','Pricken','Doris','Blenda','Svante','Kalle','Lotta','Fia','Majros','Tösen','Bamse','Selma'],
WHO=['🍽️ Restaurang Smultronstället','🏨 Hotell Strandbaden','👵 Grannen Berit','🏫 Skolköket','🛒 Lanthandeln','🎪 Sommarfesten'],
day=()=>Math.floor(S.t/DAY),season=()=>Math.floor(day()/7)%4,inSeason=k=>SE[k]?SE[k].includes(season()):true,
pick=a=>a[Math.floor(Math.random()*a.length)],nm=()=>pick(ANAMES),hm=a=>S.t-(a.f??a.t)>DAY?2:1,
lvC=c=>Math.min(5,1+Math.floor(c.xp/5)),syncWk=()=>{for(const k in W)S.wk[k]=S.crew.filter(c=>c.k==k).length},
wages=()=>S.crew.reduce((s,c)=>s+c.sal,0),cap2=k=>S.crew.filter(c=>c.k==k).reduce((s,c)=>s+{hand:1,herd:2,lumber:1}[k]+lvC(c),0),
stat=k=>{S.st[k]=(S.st[k]||0)+1},loanMax=()=>[20000,80000,300000,1000000][S.e],
winC=()=>S.t%DAY/DAY>=.7?'#ffd76a':'#bfe3f5',
mkeys=()=>[...Object.keys(C).map(k=>'c:'+k),...Object.keys(G).map(k=>'g:'+k),...Object.keys(O).map(k=>'o:'+k),...Object.keys(K).map(k=>'k:'+k),...Object.keys(A).filter(k=>k!='horse').map(k=>'a:'+k)],
mul=k=>(S.mk[k]||1)*(k=='o:jul'&&season()==3?2:1),pct=k=>{const v=Math.round((mul(k)-1)*100);return (v>=0?'+':'')+v+' %'};
B.irr=['💧','Bevattning',4000,4,'Skyddar fälten mot torka'];

// Gamla sparningar
S.mk=S.mk||{};S.mk0=S.mk0||{};S.st=S.st||{};S.ach=S.ach||{};S.ord=S.ord||[];S.notes=S.notes||[];S.loan=S.loan||0;S.wx=S.wx||'sol';S.snd=S.snd??1;
S.an.forEach(a=>{a.n=a.n||nm();a.f=a.f??S.t});
if(!S.crew){S.crew=[];for(const k in W)for(let i=0;i<(S.wk[k]||0);i++)S.crew.push({k,n:pick(NAMES),xp:0,sal:W[k][3]})}
syncWk();

function note(m){S.notes.unshift(m);S.notes.length=Math.min(S.notes.length,3)}
function notes(){return S.notes.map((m,i)=>`<button class="say" onclick="S.notes.splice(${i},1);render()">${m}<small>Tryck för att stänga</small></button>`).join('')}

// Ljud och vibration
let AC,lastS=0;
function sfx(t){if(!S.snd)return;const n0=Date.now();if(n0-lastS<120)return;lastS=n0;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();
 const P={coin:[880,1320,.12,'square'],pop:[400,650,.08,'sine'],rooster:[480,950,.45,'sawtooth'],tractor:[60,95,.9,'sawtooth'],fanfare:[523,1047,.6,'triangle']}[t],o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime;
 o.type=P[3];o.frequency.setValueAtTime(P[0],n);o.frequency.exponentialRampToValueAtTime(P[1],n+P[2]);g.gain.setValueAtTime(.07,n);g.gain.exponentialRampToValueAtTime(.001,n+P[2]);o.connect(g).connect(AC.destination);o.start(n);o.stop(n+P[2])}catch(e){}}
document.addEventListener('pointerdown',()=>{try{AC&&AC.resume()}catch(e){}});
const _float=float;float=(txt,el)=>{_float(txt,el);if(el&&txt[0]=='+'){sfx(/\d$/.test(txt)?'coin':'pop');try{navigator.vibrate&&navigator.vibrate(15)}catch(e){}}};
const _drive=drive;drive=f=>{if(S.b.tractor&&!busy)sfx('tractor');_drive(f)};

// Marknad
function newMarket(){mkeys().forEach(k=>{const v=S.mk[k]||1;S.mk0[k]=v;S.mk[k]=Math.min(1.6,Math.max(.6,v+(Math.random()-.5)*.35+(1-v)*.3))})}
function market(){const L=lvl(),ks=mkeys().filter(k=>{const [t,x]=k.split(':');return t=='c'?L>=C[x][5]:t=='g'?S.b.gh:t=='o'?S.b.brew:t=='a'?S.an.some(a=>a.k==x):has(x)}),best=ks.slice().sort((a,b)=>mul(b)-mul(a))[0];
 return `<div class="card"><h2>📈 Marknaden idag</h2>${best&&mul(best)>1.1?`<small>Hetast: ${item(best)[0]} ${item(best)[1]} ${pct(best)}!</small>`:'<small>Priserna ändras varje morgon.</small>'}<div class="mkt">${ks.map(k=>{const d=(S.mk[k]||1)-(S.mk0[k]||1);return `<span>${item(k)[0]} ${kr(item(k)[2])} <b class="${d>=0?'p':'n'}">${d>=0?'▲':'▼'}</b></span>`}).join('')}</div></div>`}

// Väder
function newWeather(){const s=season();S.wx=s==3?pick(['sno','sno','sol']):pick(s==1?['sol','sol','torka','torka','regn','storm']:['sol','regn','regn','storm','sol']);
 if(S.wx=='storm'){let n=0;S.w.forEach((t,i)=>{if(t!=null&&Math.random()<.35){S.w[i]=null;S.logs=(S.logs||0)+1;n++}});note(n?`🌪️ Stormen fällde ${n} träd. Timret ligger i lagret.`:'🌪️ Storm idag, men skogen klarade sig.')}
 else if(WX[S.wx][2])note(WX[S.wx][0]+' '+WX[S.wx][2])}

// Uppdrag
function avail(){const L=lvl();return [...Object.keys(C).filter(k=>L>=C[k][5]&&!(S.b.brew&&GR[k])).map(k=>'c:'+k),...(S.b.gh?Object.keys(G).filter(k=>L>=G[k][5]).map(k=>'g:'+k):[]),...(S.b.brew?Object.keys(O).filter(k=>L>=O[k][5]).map(k=>'o:'+k):[])]}
function newOrder(){const a=avail();if(!a.length)return;const its={},n=a.length>1&&Math.random()<.5?2:1;for(let i=0;i<n;i++){const k=pick(a);its[k]=(its[k]||0)+3+Math.floor(Math.random()*(k[0]=='o'?3:8))}
 let v=0;for(const k in its)v+=item(k)[2]*its[k];S.ord.push({w:pick(WHO),its,got:{},due:day()+2+Math.floor(Math.random()*2),pay:Math.round(v*2*(.75+(S.rep??50)/200))})}
function toOrder(k){for(const o of S.ord)if((o.got[k]||0)<(o.its[k]||0)){o.got[k]=(o.got[k]||0)+1;
 if(Object.keys(o.its).every(x=>(o.got[x]||0)>=o.its[x])){S.ord=S.ord.filter(x=>x!==o);cash(o.pay,'Uppdrag: '+o.w.split(' ').slice(1).join(' '));S.xp+=50;stat('ord');repUp(5);note(`📜 ${o.w} tackar för leveransen! +${kr(o.pay)}`);sfx('fanfare')}return true}return false}

// Bedrifter
const ACH=[['🌱','Första skörden',()=>S.st.harv>=1,100],['🧺','100 skördar',()=>S.st.harv>=100,2000],['🏡','Gårdsägare',()=>S.e>=1,1000],['🏛️','Herrgårdsherre',()=>S.e>=2,5000],['🏰','Slottsherre',()=>S.e>=3,20000],['🛶','Första båten',()=>S.st.boat>=1,1500],['⛵','Varvsmästare',()=>S.st.boat>=10,10000],['💒','Bröllopsfixare',()=>S.st.wed>=3,8000],['🍺','Bryggmästare',()=>S.st.beer>=10,3000],['🌲','Skogsvän',()=>S.st.tree>=50,3000],['🛍️','Nöjda kunder',()=>S.st.cust>=100,4000],['📜','Pålitlig leverantör',()=>S.st.ord>=10,6000],['🐄','Djurvän',()=>S.an.length>=10,3000],['👥','Arbetsgivare',()=>S.crew.length>=5,3000],['💰','Miljonär',()=>S.m>=1e6,50000]];
function checkAch(){ACH.forEach((a,i)=>{if(!S.ach[i]&&a[2]()){S.ach[i]=day()+1;cash(a[3],'Bedrift: '+a[1]);note(`🏆 Bedrift: ${a[0]} ${a[1]}! +${kr(a[3])}`);sfx('fanfare')}})}
V.quest=()=>{let h='<div class="card"><h2>📜 Beställningar</h2>'+(S.ord.length?'':'<small>Nya beställningar kommer snart.</small>');
 S.ord.forEach(o=>{h+=`<div class="row"><div>${o.w}<small>${Object.keys(o.its).map(k=>`${item(k)[0]} ${o.got[k]||0}/${o.its[k]}`).join(' · ')} · senast dag ${o.due+1}</small></div><b class="p">${kr(o.pay)}</b></div>${delBtn(o)}`});
 h+='<small>Det du skördar och tillverkar går först till beställningarna. Du får dubbelt betalt när en beställning är klar.</small></div><div class="card"><h2>🏆 Bedrifter</h2>';
 ACH.forEach((a,i)=>{h+=`<div class="row" style="${S.ach[i]?'':'opacity:.45'}"><span class="ic">${a[0]}</span><div>${a[1]}<small>${S.ach[i]?'Klarad dag '+S.ach[i]:'Belöning '+kr(a[3])}</small></div>${S.ach[i]?'✓':''}</div>`});
 return h+'</div>'};
TABS.splice(4,0,['quest','📜','Uppdrag']);

// Djuromsorg
const hungry=b=>S.an.filter(a=>A[a.k][8]==b&&S.t-(a.f??a.t)>DAY*.5);
function feedBtn(b){const h=hungry(b),c=h.reduce((s,a)=>s+A[a.k][6],0);return h.length?`<button class="btn" ${S.m<c?'disabled':''} onclick="feed('${b}')">Mata · ${kr(c)}</button>`:''}
function feed(b,q){const h=hungry(b),c=h.reduce((s,a)=>s+A[a.k][6],0);if(!h.length||S.m<c)return;cash(-c,'Djurfoder');h.forEach(a=>a.f=S.t);if(!q){sfx('pop');render()}}

// Personal
function hire(k){const d=W[k];if(S.m<d[2]||S.e<2)return;const n=pick(NAMES);cash(-d[2],'Anställde '+n);S.crew.push({k,n,xp:0,sal:d[3]});syncWk();render()}
function fire(i){const c=S.crew[i];if(!c)return;S.crew.splice(i,1);S.ask=null;syncWk();note(`👋 ${c.n} har slutat.`);render()}
function raise(y){const c=S.ask&&S.crew[S.ask.i];if(!c){S.ask=null;return render()}const a=S.ask.a;S.ask=null;
 if(y){c.sal+=a;c.xp+=3;note(`😊 ${c.n} blev glad och jobbar ännu bättre.`)}else if(Math.random()<.4)return fire(S.crew.indexOf(c));else note(`😐 ${c.n} är besviken men stannar kvar.`);render()}
V.staff=()=>{const L=lvl();let h='<div class="card"><h2>Personal</h2>'+(S.e<2?'<small>Personal kan bara anställas på herrgård eller slott.</small>':S.crew.length?'':'<small>Inga anställda än.</small>');
 const c0=S.ask&&S.crew[S.ask.i];if(c0)h+=`<div class="say">${W[c0.k][0]} ${c0.n}: ”Jag vill ha ${kr(S.ask.a)} mer i lön per dag.”<div class="btns"><button class="btn" onclick="raise(1)">Ja, höj lönen</button><button class="btn alt" onclick="raise(0)">Nej</button></div></div>`;
 S.crew.forEach((c,i)=>{h+=`<div class="row"><span class="ic">${W[c.k][0]}</span><div>${c.n} · ${W[c.k][1]}<small>${'★'.repeat(lvC(c))} nivå ${lvC(c)} · lön ${kr(c.sal)}/dag</small></div><button class="btn alt" onclick="fire(${i})">Säg upp</button></div>`});
 h+='</div><div class="card"><h2>Anställ</h2>';
 for(const k in W){const d=W[k];h+=`<div class="row"><span class="ic">${d[0]}</span><div>${d[1]}<small>${d[4]} · från ${kr(d[3])}/dag</small></div>${S.e<2?'<small>Kräver herrgård</small>':L<d[5]?L0(d[5]):pbtn(d[2],1,`hire('${k}')`)}</div>`}
 return h+'</div><div class="card"><small>Personalen blir bättre för varje dag de jobbar (upp till nivå 5) och hinner då mer. Ibland vill någon ha högre lön. Säger du nej kan de säga upp sig.</small></div>'};

// Bank och sparkod
function borrow(a){if(S.loan+a>loanMax())return;S.loan+=a;S.m+=a;S.led.unshift([day()+1,'Banklån',a]);render()}
function repay(a){a=Math.min(a,S.loan,S.m);if(a<=0)return;S.loan-=a;S.m-=a;S.led.unshift([day()+1,'Amortering',-a]);render()}
function exportCode(){const c=btoa(unescape(encodeURIComponent(JSON.stringify(S))));$('#code').value=c;$('#code').select();try{navigator.clipboard.writeText(c).catch(()=>{})}catch(e){}}
function importCode(){try{const o=JSON.parse(decodeURIComponent(escape(atob($('#code').value.trim()))));if(!o||!o.f)throw 0;S=o;save();location.reload()}catch(e){$('#code').value='Koden fungerade inte. Kontrollera att hela koden kom med.'}}
const _bud=V.budget;V.budget=()=>`<div class="card"><h2>🏦 Banken</h2><div class="row"><div>Lån: ${kr(S.loan)}<small>Ränta 2 % per dag. Du kan låna upp till ${kr(loanMax())} där du bor nu.</small></div></div><div class="btns">${[10000,50000,200000].filter(a=>S.loan+a<=loanMax()).map(a=>`<button class="btn" onclick="borrow(${a})">Låna ${kr(a)}</button>`).join('')}${S.loan?`<button class="btn alt" onclick="repay(10000)">Betala 10 000 kr</button><button class="btn alt" onclick="repay(${S.loan})">Betala allt</button>`:''}</div></div>`+_bud()+
 '<div class="card"><h2>💾 Sparkod</h2><small>Kopiera koden för att flytta spelet till en annan telefon. Klistra in den där och tryck Ladda kod.</small><textarea id="code" rows="3" aria-label="Sparkod"></textarea><div class="btns"><button class="btn" onclick="exportCode()">Visa och kopiera min kod</button><button class="btn alt" onclick="importCode()">Ladda kod</button></div></div>';
const _shop=V.shop;V.shop=()=>market()+_shop();
const _farm=V.farm;V.farm=()=>notes()+_farm();

// Dagens början och varje sekund
function dayHook(){sfx('rooster');newMarket();const s=season();
 if(day()%7==0)note(s==3?'❄️ Vintern är här. Fälten vilar, men växthuset, djuren, skogen och fabrikerna jobbar på. Julölet säljs dubbelt!':`${SEAS[s][0]} ${SEAS[s][1]}en är här! Nu kan du odla ${Object.keys(C).filter(inSeason).map(k=>C[k][1].toLowerCase()).join(', ')}.`);
 newWeather();if(S.loan)cash(-Math.ceil(S.loan*.02),'Ränta på lån');
 S.ord=S.ord.filter(o=>{if(o.due<day()){note(`⌛ ${o.w} hann inte få sin beställning.`);return false}return true});
 if(S.e>=2){S.crew.forEach(c=>c.xp++);if(S.crew.length&&!S.ask&&Math.random()<.25){const i=Math.floor(Math.random()*S.crew.length);S.ask={i,a:Math.max(10,Math.round(S.crew[i].sal*.2/5)*5)};note(`💬 ${S.crew[i].n} vill prata lön. Gå till Personal.`)}}}
function tickHook(){const r=S.wx=='regn'?-.5:S.wx=='torka'&&!S.b.irr?.5:0;if(r)S.f.forEach(F=>F.p.forEach(p=>{if(p&&!ripe(p))p.t+=r}));
 if(S.e>=2&&cap2('herd'))['coop','hutch','sty','stable','fold','paddock'].forEach(b=>{if(S.an.some(a=>A[a.k][8]==b&&S.t-(a.f??a.t)>DAY*.8))feed(b,1)});
 if(S.t%30==0&&S.ord.length<maxOrd())newOrder();checkAch()}

// Utseende: dag/natt, årstid och väder i rubriken
const SKY=[[.1,'#f6b37a','#fde2c4'],[.65,'#9fd8f0','#cdeefa'],[.75,'#e8875f','#f7c59f'],[1,'#1f2a4d','#3b4a7a']];
const _render=render;render=()=>{if(tab=='budget'&&document.activeElement&&document.activeElement.id=='code')return;_render();
 const p=S.t%DAY/DAY,k=SKY.find(x=>p<x[0]),r=document.documentElement.style;r.setProperty('--sky',k[1]);r.setProperty('--sky2',k[2]);
 $('#day').innerHTML=`${SEAS[season()][0]}<span class="sn"> ${SEAS[season()][1]}</span> ${WX[S.wx][0]} Dag ${day()+1}`;$('#snd').textContent=S.snd?'🔊':'🔇'};

