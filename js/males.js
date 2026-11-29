// Farm-Olsson – hanar för avel: tupp, andrake, gåskarl, kaninhane, galt, tjur, bagge, bock och hingst.
const MALE={hen:['🐓','Tupp'],duck:['🦆','Andrake'],goose:['🪿','Gåskarl'],rabbit:['🐇','Kaninhane'],pig:['🐗','Galt'],cow:['🐂','Tjur'],sheep:['🐏','Bagge'],goat:['🐐','Bock'],horse:['🐎','Hingst']};
const PL={hen:['höns','hönsen'],duck:['ankor','ankorna'],goose:['gäss','gässen'],rabbit:['kaniner','kaninerna'],pig:['grisar','grisarna'],cow:['kor','korna'],sheep:['får','fåren'],goat:['getter','getterna'],horse:['hästar','hästarna']},
 art=k=>k=='sheep'?'ett':'en',def=n=>n.endsWith('e')?n+'n':n+'en',
MN=['Kalle','Sixten','Valter','Ture','Bosse','Elvis','Rocky','Gösta','Arne','Pelle','Hugo','Totte'],mnm=()=>pick(MN),
malePrice=k=>Math.round(A[k][2]*1.6/50)*50;
function breedWhy(b){const ks=Object.keys(A).filter(k=>A[k][8]==b&&S.an.some(a=>a.k==k));
 for(const k of ks){const f=S.an.some(a=>a.k==k&&!a.m),m=S.an.some(a=>a.k==k&&a.m);if(f&&!m)return `För att få ungar behöver du en ${MALE[k][1].toLowerCase()} till dina ${PL[k][0]}. Hanar köper du i Butiken.`;if(m&&!f)return `${def(MALE[k][1])} behöver ${art(k)} ${A[k][1].toLowerCase()} för att det ska bli ungar.`}
 return 'Det behövs en hona och en hane av samma sort för att få ungar.'}
function buyMale(k){const d=A[k],b=d[8],c=malePrice(k);if(lvl()<d[7])return tell(`${MALE[k][1]} låses upp på nivå ${d[7]}.`);if(!S.b[b])return tell(`Bygg ${B[b][1].toLowerCase()} först.`);
 if(cnt(b)>=cap())return tell(`${B[b][1]} är full (${cap()} platser).`);if(S.m<c)return tell(`En ${MALE[k][1].toLowerCase()} kostar ${kr(c)}. Du har ${kr(S.m)}.`);
 cash(-c,'Köpte '+MALE[k][1].toLowerCase());S.an.push({k,t:S.t,f:S.t,n:mnm(),m:1});note(`${MALE[k][0]} Du köpte en ${MALE[k][1].toLowerCase()}. Nu kan dina ${PL[k][0]} få ungar.`);render()}
const _shM=V.shop;V.shop=()=>{const L=lvl();return _shM()+'<div class="card"><h2>♂ Hanar för avel</h2><small>En hane behövs för att djuren ska få ungar. Hanar ger inga produkter men äter foder och tar en plats.</small>'+
 Object.keys(MALE).map(k=>{const d=A[k],b=d[8];return `<div class="row"><span class="ic">${MALE[k][0]}</span><div>${MALE[k][1]}<small>Till ${PL[k][0]} · bor i ${B[b][1].toLowerCase()}</small></div>${L<d[7]?L0(d[7]):!S.b[b]?`<small>Kräver ${B[b][1].toLowerCase()}</small>`:cnt(b)>=cap()?'<small>Fullt</small>':pbtn(malePrice(k),1,`buyMale('${k}')`)}</div>`}).join('')+'</div>'};
// Hanar producerar inget: håll deras klocka nollställd och visa dem med egen bild
const _thM=tickHook;tickHook=()=>{S.an.forEach(a=>{if(a.m)a.t=S.t});_thM()};
const _rM2=render;render=()=>{_rM2();S.an.forEach((a,j)=>{if(!a.m)return;const e=$('#a'+j);if(!e)return;e.classList.remove('rdy','t','dis');e.innerHTML=`${MALE[a.k][0]}<small class="nm">${esc(a.n)} ♂${hm(a)>1?' 😟':''}</small>`;
 e.onclick=()=>tell(`${def(MALE[a.k][1])} ${esc(a.n)} ger inga produkter, men behövs för att ${PL[a.k][1]} ska få ungar. Tryck på 🐣 Avla.`)})};
if(!S.maleNote&&Object.keys(A).some(k=>S.an.filter(a=>a.k==k).length>=2)&&!S.an.some(a=>a.m)){S.maleNote=1;note('🐓 Nyhet: för att djuren ska få ungar behövs nu en hane, till exempel en tupp eller en tjur. Hanar finns i Butiken.')}
