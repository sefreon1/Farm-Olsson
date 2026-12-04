// Farm-Olsson – så hänger varorna ihop. Köket, juicepressen och vinpressen hämtar från alla förråd,
// och spelet förklarar vart varorna tar vägen.
const grapeKey=k=>k=='k:rondo'||k=='k:solaris'?k.slice(2):null;
function stores(k){if(k=='grain')return [['🌾 Bryggeriets säd',S.grain||0],...stores('c:wheat').map(x=>[x[0]+' (vete)',x[1]])].filter(x=>x[1]>0);const g=grapeKey(k);
 return [['🧊 Frysen',(S.frz||{})[k]||0],['🥔 Jordkällaren',(S.cel||{})[k]||0],['🧃 Fruktkorgen',(S.jb||{})[k]||0],['🧺 Druvkorgen',g?(S.gb||{})[g]||0:0],['🏪 Gårdsbutiken',(S.inv||{})[k]||0]].filter(x=>x[1]>0)}
function have(k){return stores(k).reduce((a,x)=>a+x[1],0)}
function take(k,n){if(k=='grain'){const g=Math.min(n,S.grain||0);S.grain=(S.grain||0)-g;if(n-g>0)take('c:wheat',n-g);return}const g=grapeKey(k);for(const [o,key] of [[S.cel,k],[S.jb,k],[S.gb,g],[S.inv,k],[S.frz,k]]){if(!o||!key)continue;const t=Math.min(n,o[key]||0);o[key]=(o[key]||0)-t;n-=t;if(n<=0)return}}
// Var hamnar en vara när den skördas eller tillverkas?
function routeOf(k){if(k=='grain'||GR[k.slice(2)]&&k[0]=='c'&&S.b.brew)return 'blir säd i bryggeriet';if(grapeKey(k))return 'hamnar i 🧺 druvkorgen';
 if(FRUITS().includes(k)&&S.ghJ!==0&&lvl()>=6)return 'hamnar i 🧃 fruktkorgen';if(S.b.cellar&&S.cs&&S.m>=100)return 'hamnar i 🥔 jordkällaren';if(S.b.fshop&&k[0]!='a')return 'hamnar i 🏪 gårdsbutiken';return 'säljs direkt just nu'}
function missingWhy(need){const miss=Object.keys(need).filter(k=>have(k)<need[k]);if(!miss.length)return '';
 const tips=miss.map(k=>{const src=k=='grain'?'Odla vete. Med bryggeriet byggt blir vete och majs säd, annars sparas vetet i jordkällaren.':k[0]=='a'?`Samla in från ${PL[k.slice(2)]?PL[k.slice(2)][1]:'djuren'}.`:k[0]=='c'?`Skörda ${C[k.slice(2)][1].toLowerCase()} på fälten.`:'';return `${ingName(k)}: du har ${have(k)}. Nya ${routeOf(k)}. ${src}`});
 let w=tips.join(' ');if(S.b.cellar&&!S.cs)w+=' Tips: slå på ”Sparar skörden” i jordkällaren så sparas varorna.';else if(S.b.cellar&&S.m<100)w+=' Just nu säljs skörden direkt eftersom kassan är under 100 kr.';return w}
// Översikt över alla varor
function goodsCard(){const keys=new Set();[S.cel,S.jb,S.inv,S.frz].forEach(o=>Object.keys(o||{}).forEach(k=>{if(o[k]>0)keys.add(k)}));Object.keys(S.gb||{}).forEach(g=>{if(S.gb[g]>0)keys.add('k:'+g)});
 const ks=[...keys].filter(k=>{try{return item(k)}catch(e){return false}});
 return `<div class="card"><h2>📦 Dina varor</h2>${ks.length?'<div class="goods">'+ks.map(k=>`<div><b>${item(k)[0]} ${item(k)[1]} · ${have(k)}</b><small>${stores(k).map(s=>s[0]+' '+s[1]).join(' · ')}</small></div>`).join('')+'</div>':'<small>Inga sparade varor just nu.</small>'}${S.grain?`<small>🌾 Säd i bryggeriet: ${S.grain}</small>`:''}<div class="btns"><button class="btn alt" onclick="openHelp()">❓ Så går varorna</button></div></div>`}
const _qG=V.quest;V.quest=()=>{const h=_qG(),i=h.indexOf('<div class="card"><h2>⭐ Gårdens rykte');return i<0?goodsCard()+h:h.slice(0,i)+goodsCard()+h.slice(i)};
HELP.unshift(['Så går varorna',[['📜','1. Beställningar först','Behöver en beställning eller ett kontrakt varan går den alltid dit först.'],
 ['🌾','2. Vete och majs','Blir säd i bryggeriet MicroOlsson om du har byggt det. Säden används till öl och bröd.'],
 ['🧃','3. Frukt','Frukt från växthuset och fruktträdgården hamnar i fruktkorgen vid juicepressen (från nivå 6). Det kan stängas av i växthuset.'],
 ['🧺','4. Druvor','Druvorna hamnar i druvkorgen i vinodlingen.'],
 ['🥔','5. Allt annat','Grödor, ägg, mjölk, fisk, honung och mat hamnar i jordkällaren om du har en, ”Sparar skörden” är på och kassan har minst 100 kr.'],
 ['🏪','6. Annars','Har du en gårdsbutik hamnar varorna där och säljs till kunder. Annars säljs de direkt.'],
 ['🍳','Köket och pressarna','Köket, juicepressen och vinpressen hämtar från alla förråd: jordkällaren, korgarna och gårdsbutiken. Under Uppdrag ser du var alla dina varor finns.']]]);
