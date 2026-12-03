// Farm-Olsson – jordkällare: spara skörd, frukt och öl till uppdragen.
B.cellar=['🥔','Jordkällare',1500,3,'Lagra grödor, frukt och öl till uppdragen'];
S.cel=S.cel||{};S.cs=S.cs??1;
const celCap=()=>[20,40,80,150][S.e]+((S.up||{}).cold?150:0),celN=()=>Object.values(S.cel).reduce((a,b)=>a+b,0);
function toCellar(k){if(!S.b.cellar||!S.cs||celN()>=celCap())return false;S.cel[k]=(S.cel[k]||0)+1;return true}
const _sale=sale;sale=(k,el)=>{if(!S.ord.some(o=>(o.got[k]||0)<(o.its[k]||0))&&toCellar(k)){float('+1 '+item(k)[0]+' 🥔',el);return}_sale(k,el)};
function deliver(i){const o=S.ord[i];if(!o)return;S.ord=[o,...S.ord.filter(x=>x!==o)];let n=0;
 for(const k in o.its)while((S.cel[k]||0)>0&&S.ord.includes(o)&&(o.got[k]||0)<o.its[k]){S.cel[k]--;toOrder(k);n++}
 if(n&&S.ord.includes(o))note(`📦 Du levererade ${n} varor till ${o.w}.`);render()}
function delBtn(o){return Object.keys(o.its).some(k=>(S.cel[k]||0)>0&&(o.got[k]||0)<o.its[k])?`<button class="btn" onclick="deliver(${S.ord.indexOf(o)})">Leverera från källaren</button>`:''}
function celSell(k,el){const n=S.cel[k]||0;if(!n)return;const v=item(k)[2]*n;cash(v,'Sålde '+item(k)[1].toLowerCase()+' från källaren');S.cel[k]=0;float('+'+v,el);render()}
function celShop(){for(const k in S.cel){S.inv=S.inv||{};S.inv[k]=(S.inv[k]||0)+S.cel[k];S.cel[k]=0}render()}
function cellar(){const ks=Object.keys(S.cel).filter(k=>S.cel[k]>0);
 let g=`<div class="sec kallare"><h3>🥔 Jordkällaren <small>${celN()}/${celCap()}</small><button class="btn" onclick="S.cs=S.cs?0:1;render()">${S.cs?'Sparar skörden ✓':'Sparar inte'}</button></h3>`;
 g+=ks.length?'<div class="stock">'+ks.map(k=>`<button class="chipb" onclick="celSell('${k}',this)" aria-label="Sälj ${item(k)[1]}">${item(k)[0]} ${S.cel[k]} · sälj ${kr(item(k)[2]*S.cel[k])}</button>`).join('')+'</div>':'';
 g+=`<small class="crop">${S.cs?'Det du skördar läggs här tills källaren är full. Varor som behövs till en beställning levereras direkt.':'Skörden säljs direkt. Tryck på knappen för att börja spara.'}</small>`;
 if(ks.length&&S.b.fshop)g+='<div class="btns"><button class="btn alt" onclick="celShop()">Flytta allt till gårdsbutiken</button></div>';
 return g+'</div>'}
const _farmC=V.farm;V.farm=()=>{const h=_farmC();if(!S.b.cellar)return h;const i=h.indexOf('<div class="sec skog">');return i<0?h+cellar():h.slice(0,i)+cellar()+h.slice(i)};
