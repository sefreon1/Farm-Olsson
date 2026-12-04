// Farm-Olsson – tydligare kontrakt: varor som ett kontrakt eller en beställning behöver går alltid dit först,
// man kan leverera från förråden, avbryta och se hur det går. Erbjudanden gäller bara varor man kan få fram nu.
const conNeed=k=>S.con&&S.con.k==k&&S.con.today<S.con.n,ordNeed=k=>S.ord.some(o=>(o.got[k]||0)<(o.its[k]||0));
const _saC=sale;sale=(k,el)=>{if((conNeed(k)||ordNeed(k))&&toOrder(k)){float('📜 '+item(k)[0],el);return}_saC(k,el)};
function producible(k){const [t,x]=k.split(':');if(t=='o')return !!S.b.brew;if(t=='k'&&!K[x])return false;if(t=='c')return inSeason(x);if(t=='g')return !!S.b.gh;if(t=='a')return S.an.some(a=>a.k==x&&!a.m);
 if(['apple','pear','cherry','honey'].includes(x))return season()!=3&&has(x);if(['rondo','solaris'].includes(x))return false;return has(x)}
const _ocC=offerContract;offerContract=()=>{for(let i=0;i<8;i++){S.offer=null;_ocC();if(!S.offer||okUntil(S.offer.k,day()+S.offer.days,S.offer.n*S.offer.days))return}S.offer=null};
function conDeliver(){if(!S.con)return;const k=S.con.k,left=S.con.n-S.con.today,n=Math.min(left,have(k));if(!left)return tell('Dagens leverans är redan klar.');
 if(!n)return tell(`Du har ingen ${item(k)[1].toLowerCase()} i förråden. ${producible(k)?'Skörda eller tillverka så levereras den automatiskt.':'Den går inte att få fram just nu. Fundera på att avbryta kontraktet.'}`);
 take(k,n);S.con.today+=n;if(S.con.today>=S.con.n)note(`✅ Dagens leverans till ${S.con.w} är klar.`);tell(`📦 Du levererade ${n} ${item(k)[1].toLowerCase()} till ${S.con.w}.`);render()}
let conAsk=false;
function conCancel(){if(!S.con)return;cash(-S.con.fine,'Avbröt kontrakt');repUp(-3,'Avbröt ett kontrakt');note(`✍️ Du avbröt kontraktet med ${S.con.w}.`);S.con=null;conAsk=false;render()}
function conCard(){const c=S.con,k=c.k,left=c.n-c.today,h=have(k),hrs=secs((DAY-S.t%DAY));
 return `<div class="card"><h2>✍️ Kontrakt</h2><div class="row"><span class="ic">${item(k)[0]}</span><div>${c.w} vill ha <b>${c.n} ${item(k)[1].toLowerCase()} varje dag</b> <button class="chipb" onclick="tell(howTo('${k}'))">❓ Hur?</button><small>Idag: ${c.today}/${c.n} levererade · dagen slutar om ${hrs} · ${c.left} ${c.left==1?'dag':'dagar'} kvar · ${kr(c.pay)} per klar dag · avgift ${kr(c.fine)} om du missar</small></div></div>
 <div class="how" style="color:var(--ink);background:#3a2a1a0d">${left?`Det fattas <b>${left}</b> idag. ${item(k)[1]} du skördar eller tillverkar går hit först. Du har ${h} i förråden.`:'✅ Dagens leverans är klar. Bra jobbat!'}${producible(k)?'':' ⚠️ Den här varan går inte att få fram just nu.'}</div>
 <div class="btns">${left?`<button class="btn ${h?'':'dis'}" onclick="conDeliver()">📦 Leverera från förråden (${Math.min(h,left)})</button>`:''}${conAsk?`<button class="btn" style="background:var(--red);color:#fff" onclick="conCancel()">Ja, avbryt (−${kr(c.fine)})</button><button class="btn alt" onclick="conAsk=false;render()">Nej</button>`:`<button class="btn alt" onclick="conAsk=true;render()">Avbryt kontraktet</button>`}</div></div>`}
const _qC=V.quest;V.quest=()=>{let h=_qC();if(S.con)h=h.replace(/<div class="card"><h2>✍️ Kontrakt<\/h2>.*?<\/div><\/div><\/div>/s,conCard());return h};
HELP[0][1].splice(1,0,['✍️','Kontrakt','Ett kontrakt betyder att du lovar att leverera en vara varje dag. Varorna går dit automatiskt när du skördar, eller så levererar du från förråden under Uppdrag. Missar du en dag betalar du en avgift och ryktet sjunker.']);
// Beställningar: bara varor man kan få fram (eller redan har), och leverans från alla förråd
const _avC=avail;avail=()=>_avC().filter(k=>producible(k)||have(k)>0);
deliver=function(i){const o=S.ord[i];if(!o)return;const c=S.con;S.con=null;S.ord=[o,...S.ord.filter(x=>x!==o)];let n=0;
 for(const k in o.its)while(have(k)>0&&S.ord.includes(o)&&(o.got[k]||0)<o.its[k]){take(k,1);toOrder(k);n++}S.con=c;
 if(n&&S.ord.includes(o))note(`📦 Du levererade ${n} varor till ${o.w}.`);tell(n?`📦 Du levererade ${n} varor.`:'Du har inget i förråden som beställningen behöver.');render()};
delBtn=function(o){const n=Object.keys(o.its).reduce((a,k)=>a+Math.min(have(k),o.its[k]-(o.got[k]||0)),0);return n>0?`<div class="btns"><button class="btn" onclick="deliver(${S.ord.indexOf(o)})">📦 Leverera från förråden (${n})</button></div>`:''};
