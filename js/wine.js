// Farm-Olsson – vinodling: plantera vinrankor, samla druvorna i druvkorgen, välj fritt vilka druvor som ska pressas
// (blandar man blir det rosé), lagra vinet på fat och sälj när det har lagrats.
B.vine=['🍇','Vinodling',6000,7,'Plantera vinrankor, gör eget vin och lagra det på fat'];
K.rondo=['🍇','Rondo-druvor',0,70,'vine'];K.solaris=['🍇','Solaris-druvor',0,70,'vine'];K.rose=['🍷','Rosé',0,70,'vine'];
const GRAPE={rondo:['Rondo','rödvin',300,'Rött vin blir bättre ju längre det lagras.'],solaris:['Solaris','vitt vin',300,'Vitt vin är bäst efter ungefär 3 dagar.'],rose:['Rosé','rosévin',0,'Rosé är bäst efter ungefär 2 dagar.']};
S.vines=S.vines||[];S.barrels=S.barrels||[];S.gb=S.gb||{};
const vSlots=()=>[2,4,6,8][S.e],bCap=()=>4+((S.rooms||{}).vink?4:0),VMAT=600,VPICK=180,GBCAP=36,PER=6,MINAGE=1,grapeSeason=()=>season()==1||season()==2;
const gbN=()=>(S.gb.rondo||0)+(S.gb.solaris||0),gHave=k=>(S.gb[k]||0)+(S.cel['k:'+k]||0);
const bAge=b=>Math.max(0,(S.t-b.t)/DAY),bMul=b=>{const d=bAge(b);if(b.g=='rondo')return Math.min(4,1.5+d*.35);if(b.g=='rose')return d<=2?1.5+d*.45:Math.max(1.2,2.4-(d-2)*.12);return d<=3?1.5+d*.4:Math.max(1.2,2.7-(d-3)*.15)};
const bVal=b=>Math.round(b.n*70*bMul(b)*((S.rooms||{}).vink?1.2:1)*repMul()),wName=g=>GRAPE[g][1][0].toUpperCase()+GRAPE[g][1].slice(1);
function gbAdd(g,n,el){let kept=0;for(let i=0;i<n;i++){if(gbN()<GBCAP){S.gb[g]=(S.gb[g]||0)+1;kept++}else sale('k:'+g,null)}if(kept)float(`+${kept} 🍇`,el);if(kept<n&&el)tell('Druvkorgen är full (36 klasar). Pressa vin så blir det plats. Resten såldes.')}
function vTap(i,el){const v=S.vines[i];if(!v){const g=GRAPE[S.vg||'rondo'];if(S.m<g[2])return tell(`En vinranka kostar ${kr(g[2])} och du har ${kr(S.m)}.`);cash(-g[2],'Vinranka '+g[0]);S.vines[i]={g:S.vg||'rondo',t:S.t,p:S.t};return render()}
 if(S.t-v.t<VMAT)return tell(`Vinrankan växer. Den ger druvor om ${secs(VMAT-(S.t-v.t))}, på sommaren och hösten.`);if(!grapeSeason())return tell('Druvorna mognar bara på sommaren och hösten. Nu vilar vinrankorna.');
 const w=VPICK-(S.t-Math.max(v.p,v.t+VMAT-VPICK));if(w>0)return tell(`Druvorna mognar om ${secs(w)}.`);v.p=S.t;S.xp+=5;stat('grape');gbAdd(v.g,3,el);render()}
function sellBarrel(i,el){const b=S.barrels[i];if(!b)return;if(bAge(b)<MINAGE)return tell(`Vinet måste lagras minst ${MINAGE} dag innan det kan säljas. Det är klart om ${secs((MINAGE-bAge(b))*DAY)}.`);
 const v=bVal(b);cash(v,`Sålde ett fat ${GRAPE[b.g][1]}`);stat('wine');S.xp+=30;float('+'+v,el);S.barrels.splice(i,1);render()}
function vineyard(){let g=`<div class="sec vin"><h3>🍇 Vinodlingen <small>${vSlots()} rankor</small><button class="btn" onclick="scene('wine')">🍷 Vinpressen</button></h3><div class="seeds">`+
 ['rondo','solaris'].map(k=>`<button class="seed ${(S.vg||'rondo')==k?'on':''}" onclick="S.vg='${k}';render()"><span>🍇</span>${GRAPE[k][0]}<br><small>${GRAPE[k][1]} · ${GRAPE[k][2]} kr</small></button>`).join('')+'</div><div class="pens">';
 for(let i=0;i<vSlots();i++){const v=S.vines[i];if(!v){g+=`<button class="pen" onclick="vTap(${i},this)"><small class="pl">Plantera</small></button>`;continue}
  const young=S.t-v.t<VMAT,q=young?(S.t-v.t)/VMAT:Math.min(1,(S.t-Math.max(v.p,v.t+VMAT-VPICK))/VPICK),ok=!young&&q>=1&&grapeSeason();
  g+=`<button class="pen ${ok?'t rdy':''}" onclick="vTap(${i},this)">${young?'🌱':ok?'🍇':'🌿'}<small class="nm" style="color:#fff">${GRAPE[v.g][0]}</small>${ok?'':prog(young?q:grapeSeason()?q:0)}</button>`}
 g+=`</div><div class="row barrel"><span class="ic">🧺</span><div>Druvkorgen: ${gbN()}/${GBCAP}<small>Rondo ${S.gb.rondo||0} · Solaris ${S.gb.solaris||0}. Druvorna du skördar hamnar här.</small></div></div>`;
 g+='<h3 style="margin-top:10px">🛢️ Vinkällaren <small>'+S.barrels.length+'/'+bCap()+' fat</small></h3>';
 g+=S.barrels.length?S.barrels.map((b,i)=>{const ready=bAge(b)>=MINAGE;return `<div class="row barrel"><span class="ic">🛢️</span><div>${wName(b.g)} från dag ${Math.floor(b.t/DAY)+1}<small>Lagrat ${bAge(b).toFixed(1).replace('.',',')} dagar${ready?` · värde ×${bMul(b).toFixed(1).replace('.',',')}`:' · lagras minst 1 dag'}${b.g!='rondo'&&bAge(b)>(b.g=='rose'?2:3)?' · börjar bli för gammalt':''}</small></div><button class="btn ${ready?'':'dis'}" onclick="sellBarrel(${i},this)">${ready?'Sälj '+kr(bVal(b)):'Lagras'}</button></div>`}).join(''):'<small class="crop">Inga fat än. Pressa druvor i vinpressen så lagras vinet här.</small>';
 return g+'<small class="crop">Rött vin blir bättre ju längre det lagras. Vitt är bäst efter 3 dagar och rosé efter 2. Vinet måste lagras minst 1 dag innan det kan säljas.</small></div>'}
// Vinpressen: välj fritt, 6 klasar per fat. Bara Rondo blir rött, bara Solaris blir vitt, en blandning blir rosé.
const wType=()=>{const r=SC.mix.rondo||0,s=SC.mix.solaris||0;return !r&&!s?null:!s?'rondo':!r?'solaris':'rose'},wN=()=>(SC.mix.rondo||0)+(SC.mix.solaris||0);
function wDraw(){st().innerHTML=`<div class="shelf">${['rondo','solaris'].map(k=>`<button class="ing wide ${gHave(k)?'':'empty'}" onclick="wAdd('${k}')">🍇<small>${GRAPE[k][0]} ${gHave(k)}</small></button>`).join('')}</div>
 <div class="vat" id="vat"><div class="jfill" id="must" style="height:${SC.g?Math.min(100,SC.n*100/16):wN()*100/PER/3}%;background:${wType()=='solaris'?'linear-gradient(#f3e38a,#d9c04a)':wType()=='rose'?'linear-gradient(#f4a6b8,#d9667f)':'linear-gradient(#7b1e3a,#4a0f22)'}"></div><span>${'🍇'.repeat(wN())}</span></div><div class="feet" id="feet">🦶🦶</div>`;wHud()}
function wHud(){const t=wType();if(SC.g){hud('Trampa druvorna! Tryck växelvis på vänster och höger fot.');return ctl('<button class="btn big" onclick="wStomp(0)">🦶 Vänster</button><button class="btn big" onclick="wStomp(1)">Höger 🦶</button>')}
 hud(t?`${wN()}/${PER} klasar i karet → blir <b>${GRAPE[t][1]}</b>${t=='rose'?' (blandning)':''}. ${wN()<PER?'Lägg i fler.':'Redo att trampa!'}`:`Tryck på druvorna på hyllan och lägg ${PER} klasar i karet. Bara Rondo blir rödvin, bara Solaris blir vitt vin och en blandning blir rosé.`);
 ctl(`<button class="btn big ${wN()==PER&&S.barrels.length<bCap()?'':'dis'}" onclick="wGo()">🦶 Börja trampa</button><button class="btn alt" onclick="wUndo()">Töm karet</button>`)}
function wAdd(k){if(SC.g)return tell('Du trampar redan. Tryck på fötterna!');if(wN()>=PER)return tell(`Karet rymmer ${PER} klasar. Börja trampa eller töm karet.`);if(!gHave(k))return tell(`Du har inga ${GRAPE[k][0]}-druvor. Plantera ${GRAPE[k][0]} i vinodlingen och skörda på sommaren eller hösten.`);
 if(S.gb[k]){S.gb[k]--;SC.from.push([k,1])}else{S.cel['k:'+k]--;SC.from.push([k,0])}SC.mix[k]=(SC.mix[k]||0)+1;sfx('pop');wDraw()}
function wUndo(){SC.from.forEach(([k,b])=>{if(b)S.gb[k]=(S.gb[k]||0)+1;else S.cel['k:'+k]=(S.cel['k:'+k]||0)+1});SC.from=[];SC.mix={};wDraw()}
function wGo(){if(S.barrels.length>=bCap())return tell(`Vinkällaren är full (${bCap()} fat). Sälj ett fat först.`);if(wN()<PER)return tell(`Lägg i ${PER-wN()} klasar till först.`);SC.g=wType();SC.n=0;SC.last=null;wDraw()}
function wStomp(s){if(!SC.g)return;if(s===SC.last)return pop('Byt fot!',50,40);SC.last=s;SC.n++;$('#must').style.height=Math.min(100,SC.n*100/16)+'%';pop('💦',35+s*30,55);const f=$('#feet');f.classList.remove('stomp');void f.offsetWidth;f.classList.add('stomp');
 if(SC.n>=16){const g=SC.g;SC.g=null;SC.mix={};SC.from=[];S.barrels.push({g,t:S.t,n:PER});stat('barrel');S.xp+=15;sfx('fanfare');result('🛢️',`Ett fat ${GRAPE[g][1]} lagras nu`,[GRAPE[g][3],'Vinet måste lagras minst 1 dag. Sedan säljer du fatet i vinkällaren på gårdsvyn.']);after(wDraw,2600)}}
SCN.wine={t:'🍷 Vinpressen',can:()=>!S.b.vine?'Bygg en vinodling i Butiken först.':'',start(){Object.assign(SC,{g:null,mix:{},from:[]});wDraw()},end(){if(!SC.g)wUndo();else{SC.from.forEach(([k,b])=>{if(b)S.gb[k]=(S.gb[k]||0)+1;else S.cel['k:'+k]=(S.cel['k:'+k]||0)+1})}}};
const _farmW=V.farm;V.farm=()=>{const h=_farmW();if(!S.b.vine)return h;const i=h.indexOf('<div class="sec skog">');return i<0?h+vineyard():h.slice(0,i)+vineyard()+h.slice(i)};
ACH.push(['🍷','Vinmakare',()=>(S.st.wine||0)>=5,6000]);
HELP[2][1].push(['🍇','Vinodlingen','Plantera Rondo och Solaris. Druvorna hamnar i druvkorgen. I vinpressen väljer du själv vilka druvor du lägger i: bara Rondo blir rödvin, bara Solaris vitt vin och en blandning rosé. Vinet lagras på fat minst 1 dag innan det kan säljas.']);
