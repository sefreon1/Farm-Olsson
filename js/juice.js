// Farm-Olsson – juicepressen i växthuset: blanda frukt från jordkällaren, fler sorter ger dyrare juice.
const FRUITS=()=>[...Object.keys(G).map(k=>'g:'+k),'k:apple','k:pear','k:cherry'],JMUL=[0,1.3,1.6,2,2.4,2.8],JMAX=6;
const SPECIAL=[['Citrusexplosion',['g:orange','g:lemon','g:lime']],['Tropisk dröm',['g:pine','g:papaya','g:kiwi']],['Bärsommar',['k:cherry','k:apple','k:pear']]];
function jInfo(){const ks=Object.keys(SC.mix),n=ks.reduce((a,k)=>a+SC.mix[k],0);if(!n)return null;const base=ks.reduce((a,k)=>a+item(k)[2]*SC.mix[k],0),sp=SPECIAL.find(s=>s[1].every(k=>SC.mix[k]));
 const m=JMUL[Math.min(5,ks.length)]*(sp?1.2:1),names=ks.map(k=>item(k)[1].toLowerCase());
 return {n,price:Math.round(base*m),mult:m,name:sp?sp[0]:ks.length==1?item(ks[0])[1]+'juice':ks.length==2?`${names[0][0].toUpperCase()+names[0].slice(1)}- och ${names[1]}juice`:`Fruktmix med ${names.slice(0,-1).join(', ')} och ${names.at(-1)}`,sp:!!sp}}
function jDraw(){const s=st();s.innerHTML=`<div class="shelf">${FRUITS().map(k=>`<button class="ing ${jHave(k)?'':'empty'}" onclick="jAdd('${k}',this)">${item(k)[0]}<small>${jHave(k)}</small></button>`).join('')}</div>
 <div class="jug" id="jug"><div class="jfill" id="jfill"></div><div class="jin">${Object.keys(SC.mix).map(k=>item(k)[0].repeat(SC.mix[k])).join('')}</div></div><button class="press" id="press" onclick="jPress()">🗜️</button>`;jHud()}
function jHud(){const i=jInfo();hud(i?`${i.name} · ${i.n}/${JMAX} frukter · ${Object.keys(SC.mix).length} ${Object.keys(SC.mix).length==1?'sort':'sorter'} ×${i.mult.toFixed(1).replace('.',',')}${i.sp?' (specialrecept!)':''} · värd <b>${kr(i.price)}</b>`:'Tryck på frukt på hyllan för att lägga den i pressen. Fler sorter ger dyrare juice.');
 ctl(SC.pressing!=null?'<button class="btn big" onclick="jPress()">🗜️ Pressa!</button>':`<button class="btn big ${i?'':'dis'}" onclick="jGo()">🧃 Pressa juice</button><button class="btn alt" onclick="jUndo()">Töm pressen</button>`)}
function jAdd(k,el){if(SC.pressing!=null)return tell('Pressen är igång. Tryck på Pressa!');if(!jHave(k))return tell(`Du har ingen ${item(k)[1].toLowerCase()} i fruktkorgen. Skörda i växthuset eller fruktträdgården så hamnar frukten här.`);
 const n=Object.values(SC.mix).reduce((a,b)=>a+b,0);if(n>=JMAX)return tell(`Pressen rymmer ${JMAX} frukter.`);SC.from=SC.from||[];if(S.jb[k]){S.jb[k]--;SC.from.push([k,1])}else{S.cel[k]--;SC.from.push([k,0])}SC.mix[k]=(SC.mix[k]||0)+1;sfx('pop');jDraw()}
function jUndo(){(SC.from||[]).forEach(([k,b])=>{const o=b?S.jb:S.cel;o[k]=(o[k]||0)+1});SC.from=[];SC.mix={};SC.pressing=null;jDraw()}
function jGo(){if(!jInfo())return tell('Lägg i minst en frukt först.');SC.pressing=0;SC.t0=Date.now();hud('Tryck på pressen så fort du kan!');jHud()}
function jPress(){if(SC.pressing==null)return tell(jInfo()?'Tryck på Pressa juice först.':'Lägg i frukt först.');SC.pressing++;const p=$('#press');p.classList.remove('squash');void p.offsetWidth;p.classList.add('squash');
 $('#jfill').style.height=Math.min(100,SC.pressing*10)+'%';pop('💧',45+Math.random()*10,55);if(SC.pressing>=10)jDone()}
function jDone(){SC.from=[];const i=jInfo(),s=(Date.now()-SC.t0)/1000,st3=s<4?3:s<7?2:1,b=Math.round(i.price*[0,0,.1,.2][st3]);SC.mix={};SC.pressing=null;
 cash(i.price+b,'Sålde '+i.name.toLowerCase());stat('juice');S.xp+=10+i.n*2;sfx('fanfare');
 result('🧃',`${i.name}!`,[stars(st3),`Såld till kaféer för ${kr(i.price+b)}${b?` (varav ${kr(b)} i bonus för snabb pressning)`:''}.`,'Tips: blanda fler sorter för dyrare juice.']);after(jDraw,2400)}
SCN.juice={t:'🧃 Juicepressen',can:()=>!S.b.gh?'Bygg ett växthus först.':lvl()<6?`Juicepressen låses upp på nivå 6. Du är på nivå ${lvl()}.`:'',
 start(){SC.mix={};SC.pressing=null;jDraw()},end(){if(Object.keys(SC.mix||{}).length)jUndo()}};
const _grJ=green;green=()=>_grJ().replace('</h3>',`<button class="btn ${lvl()>=6?'':'dis'}" onclick="scene('juice')">🧃 Gör juice</button></h3>${lvl()>=6?jRow():''}`);
HELP[2][1].push(['🧃','Juicepressen','Frukten du skördar i växthuset och fruktträdgården hamnar i fruktkorgen vid juicepressen. Där pressar du juice. En sort ger ×1,3 i pris, två sorter ×1,6, tre ×2 och fler ännu mer. Vissa blandningar är specialrecept.']);
// Fruktkorgen vid pressen: frukt från växthuset och fruktträdgården hamnar här direkt
S.jb=S.jb||{};const JCAP=30,jbN=()=>Object.values(S.jb).reduce((a,b)=>a+b,0),jHave=k=>(S.jb[k]||0)+(S.cel[k]||0);
const needed=k=>S.ord.some(o=>(o.got[k]||0)<(o.its[k]||0))||(S.con&&S.con.k==k&&S.con.today<S.con.n);
const _saJ=sale;sale=(k,el)=>{if(FRUITS().includes(k)&&S.ghJ!==0&&lvl()>=6&&!needed(k)){if(jbN()<JCAP){S.jb[k]=(S.jb[k]||0)+1;float('+1 '+item(k)[0]+' 🧃',el);return}if(el)tell('Fruktkorgen vid juicepressen är full (30 frukter). Pressa juice, så får det plats mer. Den här frukten såldes.')}_saJ(k,el)};
function jRow(){return `<div class="row jrow"><div>🧃 Fruktkorgen: <b>${jbN()}/${JCAP}</b><small>${S.ghJ!==0?'Frukten du skördar går till juicepressen.':'Frukten du skördar säljs eller sparas som vanligt.'}</small></div><button class="btn alt" onclick="S.ghJ=S.ghJ===0?1:0;render()">${S.ghJ!==0?'Sälj frukten i stället':'Skicka till pressen'}</button></div>`}
