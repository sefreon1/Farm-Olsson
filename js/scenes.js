// Farm-Olsson – egna fönster (scener) för köket, jakten, fisket och bryggeriet.
K.vilt=['🍖','Viltkött',0,250,'hunt'];
let SC=null;
const every=(f,ms)=>SC.iv.push(setInterval(f,ms)),after=(f,ms)=>SC.iv.push(setTimeout(f,ms)),st=()=>$('#stage'),hud=t=>{$('#hud').innerHTML=t},ctl=t=>{$('#ctl').innerHTML=t};
function scene(id){const d=SCN[id];const m=d.can&&d.can();if(m)return tell(m);closeScene(1);
 document.body.insertAdjacentHTML('beforeend',`<div id="scene" class="scene sc-${id}" role="dialog" aria-label="${d.t}"><div class="sc-top"><b>${d.t}</b><button class="btn alt" onclick="closeScene()">✕ Stäng</button></div><div class="sc-stage" id="stage"></div><div class="sc-hud" id="hud"></div><div class="sc-ctl" id="ctl"></div></div>`);
 SC={id,iv:[]};d.start()}
function closeScene(q){if(!SC)return;SC.iv.forEach(i=>{clearInterval(i);clearTimeout(i)});const d=SCN[SC.id];if(!q&&d.end)d.end();const e=$('#scene');if(e)e.remove();SC=null;save();render()}
function pop(txt,x,y,cls){const s=st();if(!s)return;const e=document.createElement('div');e.className='sc-pop '+(cls||'');e.innerHTML=txt;e.style.left=x+'%';e.style.top=y+'%';s.append(e);setTimeout(()=>e.remove(),1200)}
function result(icon,title,lines){st().insertAdjacentHTML('beforeend',`<div class="sc-res"><div class="big">${icon}</div><b>${title}</b>${lines.map(l=>`<p>${l}</p>`).join('')}</div>`)}
const stars=n=>'⭐'.repeat(n)+'☆'.repeat(3-n);

// ---------- Köket ----------
const kIngs=()=>[...new Set(Object.values(KR).flatMap(r=>Object.keys(r[0])))];
const kAmt=k=>k=='grain'?S.grain||0:S.cel[k]||0;
function kDraw(){const s=st();s.innerHTML=`<div class="shelf">${kIngs().map(k=>`<button class="ing ${kAmt(k)?'':'empty'}" onclick="ingTap('${k}',this)">${k=='grain'?'🌾':item(k)[0]}<small>${kAmt(k)}</small></button>`).join('')}</div><div class="stove"></div><button class="pot" id="pot" onclick="potTap()">🍲</button>`;
 if(!SC.r){hud('Välj vad du vill laga. Råvarorna står på hyllan och kommer från jordkällaren.');
  ctl(Object.keys(KR).map(r=>`<button class="seed ${lvl()<KL[r]||!kHave(r)?'dis':''}" onclick="pickR('${r}')"><span>${K[r][0]}</span>${K[r][1]}<br><small>${lvl()<KL[r]?'Nivå '+KL[r]:Object.keys(KR[r][0]).map(k=>KR[r][0][k]+(k=='grain'?'🌾':item(k)[0])).join('+')}</small></button>`).join(''))}}
function pickR(r){if(lvl()<KL[r])return tell(`${K[r][1]} låses upp på nivå ${KL[r]}.`);if(!kHave(r)){const n=KR[r][0];return tell(`Till ${K[r][1].toLowerCase()} behöver du ${Object.keys(n).map(k=>n[k]+' '+ingName(k)).join(' och ')}. Spara skörd i jordkällaren${n.grain?' och säd i bryggeriet':''}.`)}
 SC.r=r;SC.need={...KR[r][0]};SC.used={};kNeed();ctl(`<button class="btn alt" onclick="kCancel()">Avbryt receptet</button>`)}
function kNeed(){const n=SC.need,left=Object.keys(n).filter(k=>n[k]>0);hud(left.length?`${K[SC.r][0]} ${K[SC.r][1]}: tryck på hyllan och lägg i ${left.map(k=>n[k]+' '+ingName(k)).join(' och ')}.`:`Allt är i grytan! <b>Rör om</b> genom att trycka på grytan, så fort du kan.`)}
function ingTap(k,el){if(!SC.r)return tell('Välj först vad du vill laga i raden längst ner.');if(SC.stir!=null)return tell('Allt är redan i grytan. Rör om!');
 if(!(SC.need[k]>0))return tell(`${ingName(k)} behövs inte i ${K[SC.r][1].toLowerCase()}.`);if(!kAmt(k))return tell(`Du har slut på ${ingName(k)}.`);
 if(k=='grain')S.grain--;else S.cel[k]--;SC.need[k]--;SC.used[k]=(SC.used[k]||0)+1;el.querySelector('small').textContent=kAmt(k);
 const r=el.getBoundingClientRect(),p=$('#pot').getBoundingClientRect(),f=document.createElement('div');f.className='fly';f.textContent=el.firstChild.textContent;f.style.left=r.left+'px';f.style.top=r.top+'px';document.body.append(f);
 requestAnimationFrame(()=>{f.style.transform=`translate(${p.left-r.left+20}px,${p.top-r.top+10}px) scale(.6)`;f.style.opacity=.2});setTimeout(()=>f.remove(),600);sfx('pop');
 if(Object.values(SC.need).every(v=>v<=0)){SC.stir=0;SC.t0=Date.now();$('#pot').classList.add('hot')}kNeed()}
function potTap(){if(SC.stir==null)return tell(SC.r?'Lägg i alla råvaror först.':'Välj vad du vill laga först.');SC.stir++;const p=$('#pot');p.classList.remove('spin');void p.offsetWidth;p.classList.add('spin');pop('🌀',45+Math.random()*10,62);
 hud(`Rör om! ${'●'.repeat(SC.stir)}${'○'.repeat(Math.max(0,12-SC.stir))}`);if(SC.stir>=12)kDone()}
function kDone(){const r=SC.r,s=(Date.now()-SC.t0)/1000,n=s<5?3:s<8?2:1,bonus=Math.round(K[r][3]*[0,0,.1,.25][n]);SC.r=null;SC.stir=null;SC.used={};
 sale('k:'+r,null);if(bonus)cash(bonus,'Kvalitetsbonus '+K[r][1].toLowerCase());stat('cook');S.xp+=20;sfx('fanfare');
 result(K[r][0],`${K[r][1]} är klar!`,[stars(n),bonus?`Bra omrört! Kvalitetsbonus +${kr(bonus)}.`:'Rör snabbare nästa gång för bonus.',S.b.cellar&&S.cs?'Den ligger i jordkällaren.':'Den är såld.']);after(kDraw,2200)}
function kCancel(){for(const k in SC.used){if(k=='grain')S.grain+=SC.used[k];else S.cel[k]+=SC.used[k]}SC.r=null;SC.stir=null;SC.used={};kDraw()}

// ---------- Jakt ----------
const HUNT=[['🦌','Rådjur',2,35],['🐗','Vildsvin',3,20],['🐇','Hare',1,30],['🐄','grannens ko',-1,8],['🐕','grannens hund',-1,7]],SPOTS=[[8,58],[28,48],[48,62],[68,50],[86,60],[58,36],[18,36]];
function hSpawn(){const free=SPOTS.map((p,i)=>i).filter(i=>!SC.busy[i]);if(!free.length)return;const i=pick(free),tot=HUNT.reduce((a,h)=>a+h[3],0);let r=Math.random()*tot,h=HUNT[0];for(const x of HUNT){if((r-=x[3])<0){h=x;break}}
 const b=document.createElement('button');b.className='crit';b.textContent=h[0];b.style.left=SPOTS[i][0]+'%';b.style.top=SPOTS[i][1]+'%';b.onclick=e=>{e.stopPropagation();hShoot(h,b,i)};st().append(b);SC.busy[i]=1;
 setTimeout(()=>{if(b.isConnected){b.classList.add('gone');setTimeout(()=>b.remove(),200)}SC&&(SC.busy[i]=0)},900+Math.random()*500)}
function hShoot(h,b,i){if(SC.ammo<=0)return tell('Slut på patroner.');SC.ammo--;b.remove();SC.busy[i]=0;sfx('pop');
 if(h[2]<0){SC.fine+=1000;pop('❌',SPOTS[i][0],SPOTS[i][1]);tell(`Aj! Det var ${h[1]}. Den sprang hem oskadd, men du får böter på 1 000 kr. Titta noga innan du trycker.`)}else{SC.bag.push(h);pop('✔️ '+h[1],SPOTS[i][0],SPOTS[i][1],'ok')}hHud()}
function hHud(){hud(`⏱️ ${SC.time} s · 🎯 ${SC.ammo} patroner · 🍖 ${SC.bag.reduce((a,h)=>a+h[2],0)} kött${SC.fine?` · böter ${kr(SC.fine)}`:''}`)}
function hEnd(){if(SC.done)return;SC.done=1;SC.iv.forEach(i=>{clearInterval(i);clearTimeout(i)});SC.iv=[];const meat=SC.bag.reduce((a,h)=>a+h[2],0);S.b.hunt=1;
 for(let i=0;i<meat;i++)sale('k:vilt',null);if(SC.fine){cash(-SC.fine,'Böter på jakten');repUp(-3)}stat('hunt');if(meat)S.xp+=meat*5;
 result('🍖','Jakten är slut',[`Du fick ${SC.bag.length} djur och ${meat} viltkött.`,SC.fine?`Böter: ${kr(SC.fine)}.`:'Inga misstag, bra jagat!',meat?(S.b.cellar&&S.cs?'Köttet ligger i jordkällaren.':'Köttet är sålt.'):'']);ctl('<button class="btn" onclick="closeScene()">Gå hem</button>')}

// ---------- Fiske ----------
function fDip(){if(!SC||SC.done)return;if(Date.now()<(SC.skip||0))return fNext();SC.dip=1;const b=$('#bob');if(b)b.classList.add('dip');pop('💦',58,50);after(()=>{if(SC&&SC.dip){SC.dip=0;$('#bob')&&$('#bob').classList.remove('dip');hud(`Fisken slapp! ⏱️ ${SC.time} s · 🐟 ${SC.n}`);fNext()}},900)}
function fNext(x){after(fDip,(S.st.boat?1200:1800)+Math.random()*2500+(x||0))}
function fPull(){if(SC.done)return;if(!SC.dip){hud('För tidigt! Fisken simmade iväg. Vänta tills flötet dyker.');SC.skip=Date.now()+1500;return}
 SC.dip=0;$('#bob').classList.remove('dip');const c=pick([['🐟','Abborre',1],['🐟','Abborre',1],['🐠','Gädda',2],['🦞','Kräfta',1],['🥾','Gammal stövel',0]]);SC.n+=c[2];pop(c[0]+' '+c[1],50,40,'ok');sfx(c[2]?'coin':'pop');hud(`Du fick en ${c[1].toLowerCase()}! ⏱️ ${SC.time} s · 🐟 ${SC.n}`);fNext()}
function fEnd(){if(SC.done)return;SC.done=1;SC.iv.forEach(i=>{clearInterval(i);clearTimeout(i)});SC.iv=[];for(let i=0;i<SC.n;i++)sale('k:fish',null);stat('fish');S.xp+=SC.n*3;
 result('🎣','Fisketuren är slut',[`Du fick ${SC.n} fiskar.`,SC.n?(S.b.cellar&&S.cs?'Fisken ligger i jordkällaren.':'Fisken är såld.'):'Bättre lycka nästa gång!']);ctl('<button class="btn" onclick="closeScene()">Gå hem</button>')}

// ---------- Bryggeriet ----------
function bDraw(){st().innerHTML=`<div class="kettle" id="ket">🍺</div><div class="thermo"><div class="zone"></div><div class="mark" id="mark"></div></div><div class="grainbox">🌾 ${S.grain||0} säd</div>`;
 hud('Välj vilken öl du vill brygga. Sedan håller du mäsken mellan 64 och 70 grader.');
 ctl(Object.keys(O).map(k=>{const p=O[k];return `<button class="seed ${lvl()<p[5]||(S.grain||0)<p[2]?'dis':''}" onclick="bPick('${k}')"><span>${p[0]}</span>${p[1]}<br><small>${lvl()<p[5]?'Nivå '+p[5]:p[2]+' 🌾'}</small></button>`}).join(''))}
function bPick(k){const p=O[k];if(lvl()<p[5])return tell(`${p[1]} låses upp på nivå ${p[5]}.`);if((S.grain||0)<p[2])return tell(`${p[1]} behöver ${p[2]} säd och du har ${S.grain||0}. Odla vete eller majs så blir det säd.`);
 S.grain-=p[2];SC.k=k;SC.temp=56;SC.in=0;SC.tot=0;SC.left=10;ctl('<button class="btn big" onclick="bHeat()">🔥 Värm</button>');
 every(()=>{SC.temp=Math.max(20,SC.temp-.8);SC.tot++;if(SC.temp>=64&&SC.temp<=70)SC.in++;const m=$('#mark');if(m)m.style.bottom=Math.min(100,Math.max(0,(SC.temp-30)/60*100))+'%';
  $('#ket').classList.toggle('boil',SC.temp>70);hud(`${O[k][0]} ${O[k][1]} · ${Math.round(SC.temp)} °C ${SC.temp<64?'(för kallt, värm!)':SC.temp>70?'(för varmt, vänta)':'(perfekt!)'} · ${Math.ceil(SC.left)} s kvar`);SC.left-=.2;if(SC.left<=0)bDone()},200)}
function bHeat(){SC.temp=Math.min(95,SC.temp+5);pop('🔥',30+Math.random()*30,70)}
function bDone(){SC.iv.forEach(i=>clearInterval(i));SC.iv=[];const q=SC.in/Math.max(1,SC.tot),n=q>=.7?3:q>=.45?2:1,k=SC.k,p=O[k],bonus=Math.round(p[4]*[0,0,.1,.25][n]);
 sale('o:'+k,null);if(bonus)cash(bonus,'Kvalitetsbonus '+p[1].toLowerCase());stat('beer');S.xp+=p[2]*6;sfx('fanfare');SC.k=null;
 result(p[0],`${p[1]} är färdigbryggd!`,[stars(n),`${Math.round(q*100)} % av tiden i rätt temperatur.`,bonus?`Kvalitetsbonus +${kr(bonus)}.`:'Håll temperaturen bättre nästa gång för bonus.']);after(bDraw,2400)}

// ---------- Scenerna ----------
const SCN={
 kitchen:{t:'🍳 Gårdsköket',can:()=>!S.b.kitchen?'Bygg Gårdsköket i Butiken först.':!S.b.cellar?'Köket lagar mat av råvaror från jordkällaren. Bygg en jordkällare i Butiken först.':'',start(){SC.r=null;kDraw()},end(){if(SC.r)kCancel()}},
 hunt:{t:'🦌 Jakt i skogen',can:()=>lvl()<7?`Jakt låses upp på nivå 7. Du är på nivå ${lvl()}.`:season()<2?'Jaktsäsongen är på hösten och vintern.':S.hunted===day()?'Du har redan jagat idag. Kom tillbaka i morgon.':S.m<500?'Jaktkortet kostar 500 kr och du har inte råd.':'',
  start(){cash(-500,'Jaktkort');S.hunted=day();Object.assign(SC,{ammo:8,time:30,bag:[],fine:0,busy:{}});
   st().innerHTML='<div class="trees">🌲🌲🌳🌲🌲🌳🌲</div>'+SPOTS.map(p=>`<div class="bush" style="left:${p[0]}%;top:${p[1]+5}%">🌿</div>`).join('');
   st().onclick=()=>{if(SC.done)return;if(SC.ammo>0){SC.ammo--;pop('Bom!',45,30);hHud()}};
   ctl('<small style="color:#fff">Tryck på vilt som tittar fram. Skjut inte grannens ko eller hund!</small>');hHud();every(hSpawn,1000);every(()=>{SC.time--;hHud();if(SC.time<=0||SC.ammo<=0&&!SC.done)after(hEnd,300)},1000)}},
 fish:{t:'🎣 Fiske vid bryggan',can:()=>!S.b.pier?'Bygg Brygga & fiskesjö i Butiken först.':(S.fishDay===day()&&S.fishN>=3)?'Du har fiskat tre gånger idag. Fisken behöver vila till i morgon.':'',
  start(){if(S.fishDay!==day()){S.fishDay=day();S.fishN=0}S.fishN++;Object.assign(SC,{time:30,n:0,dip:0});
   st().innerHTML='<div class="sun">🌤️</div><div class="reeds">🌾🌾</div><div class="pier"></div><div class="rod"></div><div class="bob" id="bob"></div>';
   hud('Vänta tills flötet dyker och tryck då <b>Dra upp!</b>');ctl('<button class="btn big" onclick="fPull()">🎣 Dra upp!</button>');
   every(()=>{SC.time--;if(SC.time<=0)fEnd()},1000);fNext()}},
 brew:{t:'🍺 MicroOlsson',can:()=>S.b.brew?'':'Bygg MicroOlsson i Butiken först.',start(){bDraw()},end(){if(SC.k){S.grain+=O[SC.k][2]}}}};

// Knappar in till scenerna
kitchen=function(){return `<div class="sec kok"><h3>🍳 Gårdsköket</h3><div class="btns"><button class="btn big" onclick="scene('kitchen')">Gå in i köket</button></div><small class="crop">Laga sylt, paj, smör och mer av råvarorna i jordkällaren. Rör om snabbt för kvalitetsbonus.</small></div>`};
const _brS=brewery;brewery=()=>_brS().replace('</h3>',`</h3><div class="btns"><button class="btn big" onclick="scene('brew')">Gå in i bryggeriet</button></div>`);
const _piS=pier;pier=()=>_piS().replace('</h3>',`</h3><div class="btns"><button class="btn big" onclick="scene('fish')">🎣 Fiska själv vid bryggan</button></div>`);
const _foS=forest;forest=()=>_foS().replace('</h3>',`<button class="btn ${lvl()>=7&&season()>=2&&S.hunted!==day()?'':'dis'}" onclick="scene('hunt')">🦌 Jakt</button></h3>`);
HELP[2][1].push(['🚪','Egna fönster','Köket, jakten, fisket och bryggeriet öppnas i egna fönster där du själv lagar, jagar, fiskar och brygger.']);
