// Farm-Olsson – rykte påverkar priserna, mer mjölk, dyra uppgraderingar för slott och gods, och krav på personal högre upp.
const repMul=()=>.8+(S.rep??50)/250;
// Mer mjölk: en mjölkning ger flera enheter
const YIELD={cow:3,goat:2,sheep:1,hen:1,duck:1,goose:1,rabbit:1,pig:1};
const _colY=collect;collect=(j,el)=>{const a=S.an[j];const t0=a&&a.t;_colY(j,el);if(!a||a.t===t0||!YIELD[a.k]||YIELD[a.k]<2)return;const key='a:'+a.k;
 for(let i=1;i<YIELD[a.k];i++)if(!(toOrder(key)||toCellar(key)))cash(Math.round(A[a.k][4]*repMul()),'Sålde '+A[a.k][3])};
// Uppgraderingar
const UP={milkbot:['🤖','Mjölkrobot',250000,3,'Korna och getterna mjölkas dubbelt så ofta'],cold:['❄️','Kylrum',150000,3,'Jordkällaren får plats med 150 varor till'],
 climate:['🌡️','Klimatstyrt växthus',300000,3,'Frukten i växthuset växer dubbelt så fort'],combine:['🚜','Skördetröska',400000,3,'Grödorna på fälten växer 50 % snabbare'],
 restaurant:['🍽️','Gårdsrestaurang',600000,4,'Säljer upp till 12 rätter från köket varje dag för dubbelt pris'],hotel:['🏨','Hotell',800000,4,'B&B-gästerna betalar tre gånger så mycket'],
 solarpark:['🔆','Solcellspark',500000,4,'Ger 3 000 kr el varje dag'],heli:['🚁','Helikopterplatta',1500000,4,'Kända gäster kommer: +100 ära och +10 rykte direkt']};
S.up=S.up||{};const upTier=()=>S.gods?4:S.e,upkeep=k=>Math.round(UP[k][2]*.005);
function buyUp(k){const u=UP[k];if(S.up[k])return;if(upTier()<u[3])return tell(u[3]==4?`${u[1]} kräver att ditt slott har blivit ett gods.`:`${u[1]} kräver att du bor på ett slott.`);
 if(S.m<u[2])return tell(`${u[1]} kostar ${kr(u[2])}. Du har ${kr(S.m)}. Ta ett banklån under Budget om du vill bygga nu.`);cash(-u[2],'Installerade '+u[1].toLowerCase());S.up[k]=1;
 if(k=='heli'){hon(100,'Helikopterplatta');repUp(10,'Kända gäster landade med helikopter')}note(`🏗️ ${u[0]} ${u[1]} är installerad!`);sfx('fanfare');render()}
const _shU=V.shop;V.shop=()=>{let h=_shU();if(S.e<3)return h;return `<div class="card"><h2>🏗️ Stora uppgraderingar</h2><small>Dyra installationer för slott och gods. Varje uppgradering kostar 0,5 % av priset per dag i underhåll.</small>`+
 Object.keys(UP).map(k=>{const u=UP[k];return `<div class="row"><span class="ic">${u[0]}</span><div>${u[1]}<small>${u[4]} · underhåll ${kr(upkeep(k))}/dag${upTier()<u[3]?' · kräver gods':''}</small></div>${S.up[k]?'<small>Installerad ✓</small>':`<button class="btn ${upTier()<u[3]||S.m<u[2]?'dis':''}" onclick="buyUp('${k}')">${kr(u[2])}</button>`}</div>`}).join('')+'</div>'+h};
// Bemanning: på slott och gods räcker det inte att göra allt själv
function staffNeed(){const r=[];if(S.e<3)return r;const fields=S.f.length,an=S.an.length;
 r.push(['🧑‍🌾','Drängar till fälten',crewN('hand'),Math.ceil(fields/2),'Fälten växer 40 % långsammare']);
 if(an)r.push(['👩‍🌾','Djurskötare till djuren',crewN('herd'),Math.ceil(an/10),'Djuren producerar 40 % långsammare']);
 if(S.gods){if(S.b.cafe)r.push(['☕','Cafébiträde',crewN('cafe'),1,'Caféet är stängt']);if(S.b.fshop)r.push(['🛍️','Butiksbiträde',crewN('shop'),1,'Gårdsbutiken har inga kunder']);if(S.h.u.bnb)r.push(['🛎️','B&B-värd',crewN('host'),1,'Inga B&B-gäster checkar in'])}
 return r}
const short=n=>staffNeed().some(x=>x[1]==n&&x[2]<x[3]);
const _custU=customers;customers=()=>{if(S.gods&&S.b.fshop&&!crewN('shop'))return;_custU()};
const _gU=guests;guests=el=>{if(S.gods&&!crewN('host'))return tell('På ett gods behövs en B&B-värd för att ta emot gästerna. Anställ en under Personal.');_gU(el)};
const _thU=tickHook;tickHook=()=>{_thU();
 if(short('Drängar till fälten'))S.f.forEach(F=>F.p.forEach(p=>{if(p&&!ripe(p))p.t+=.4}));if(short('Djurskötare till djuren'))S.an.forEach(a=>{if(!a.m&&S.t-a.t<A[a.k][5])a.t+=.4});
 if(S.up.milkbot)S.an.forEach(a=>{if((a.k=='cow'||a.k=='goat')&&!a.m&&S.t-a.t<A[a.k][5])a.t-=1});
 if(S.up.climate)(S.gh||[]).forEach(p=>{if(p&&S.t-p.t<G[p.c][4])p.t-=1});
 if(S.up.combine)S.f.forEach(F=>F.p.forEach(p=>{if(p&&!ripe(p))p.t-=.5}))};
const _dhU=dayHook;dayHook=()=>{_dhU();let up=0;for(const k in S.up)up+=upkeep(k);if(up)cash(-up,'Underhåll av uppgraderingar');if(S.up.solarpark)cash(3000,'Solcellspark');
 if(S.up.restaurant){let n=0,v=0;Object.keys(KR).forEach(r=>{while(n<12&&have('k:'+r)>0){take('k:'+r,1);v+=item('k:'+r)[2]*2;n++}});if(v){cash(v,'Gårdsrestaurangen');note(`🍽️ Restaurangen sålde ${n} rätter för ${kr(v)}.`)}}
 const miss=staffNeed().filter(x=>x[2]<x[3]);if(miss.length){repUp(-1,'För lite personal');note(`⚠️ För lite personal: ${miss.map(x=>x[1].toLowerCase()).join(', ')}. Se Personal.`)}};
const _stU=V.staff;V.staff=()=>{const r=staffNeed();if(!r.length)return _stU();return `<div class="card"><h2>📋 Bemanning</h2><small>${S.gods?'Ett gods':'Ett slott'} är för stort för att sköta själv. Har du för lite personal går arbetet långsammare och ryktet sjunker.</small>`+
 r.map(x=>`<div class="row"><span class="ic">${x[0]}</span><div>${x[1]}<small>${x[2]>=x[3]?'Tillräckligt':'⚠️ '+x[4]}</small></div><b class="${x[2]>=x[3]?'p':'n'}">${x[2]}/${x[3]}</b></div>`).join('')+'</div>'+_stU()};
// Visa prisnivån i ryktet
const _rcU=repCard;repCard=()=>_rcU().replace('<b>Därför lönar det sig</b>',`<b>Priser just nu: ×${repMul().toFixed(2).replace('.',',')}</b><p style="margin:4px 0">Allt du säljer får ett pris efter ryktet: rykte 0 ger ×0,80, rykte 50 ×1,00 och rykte 100 ×1,20.</p><b>Därför lönar det sig</b>`);
HELP[0][1].push(['⭐','Rykte och priser','Ju bättre rykte, desto mer får du betalt för allt du säljer: från ×0,80 vid rykte 0 till ×1,20 vid rykte 100.']);
