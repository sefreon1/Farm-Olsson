// Farm-Olsson – översiktskarta: se hela gården med byggnader, fält, djur, skog, sjö, personal och godsets egendomar.
const MAPPOS={coop:[12,17],hutch:[30,17],sty:[70,17],stable:[88,17],fold:[12,27],paddock:[88,27],gh:[14,52],orchard:[38,52],vine:[62,52],bees:[86,52],cellar:[14,62],
 saw:[38,62],brew:[62,62],fshop:[86,62],kitchen:[14,72],cafe:[38,72],camp:[62,72],irr:[86,72],tractor:[86,40],solar:[14,5],wind:[86,5],yard:[66,88],pier:[86,85]};
const STAFFAT={hand:'fields',foreman:'fields',herd:'coop',breeder:'stable',lumber:'forest',brew:'brew',cook:'kitchen',sawer:'saw',boatb:'yard',cafe:'cafe',shop:'fshop',bees:'bees',fisher:'pier',garden:'gh',vintner:'vine',host:'house'};
const ANCH={fields:[50,36],forest:[20,84],house:[50,7]};
function mapInfo(t){tell(t)}
function mapHtml(){let h='<div class="map"><div class="lake"></div><div class="road"></div>';
 const lbl=(x,y,ic,txt,info,cls)=>`<button class="mi ${cls||''}" style="left:${x}%;top:${y}%" onclick="mapInfo('${info.replace(/'/g,'’')}')">${ic}<small>${txt}</small></button>`;
 h+=lbl(50,7,S.gods?'🏰':IC[S.e],esc(farmName()),`${S.gods?'Godset':E[S.e][0]} ${esc(farmName())}. ${Object.keys(S.h.u).filter(k=>S.h.u[k]).length} tillbyggnader${S.h.u.bnb?', B&B':''}.`,'big');
 if((S.spa||[]).some(Boolean))h+=lbl(30,6,'🧖','Spa',`Spaet har ${S.spa.filter(Boolean).length} delar.`);
 for(const k in B){if(!S.b[k]||!MAPPOS[k])continue;const [x,y]=MAPPOS[k],an=S.an.filter(a=>A[a.k][8]==k);
  h+=lbl(x,y,B[k][0],B[k][1],`${B[k][1]}${an.length?`: ${an.length} djur (${[...new Set(an.map(a=>A[a.k][1].toLowerCase()))].join(', ')})`:''}.`);
  if(an.length)h+=`<div class="herd" style="left:${x}%;top:${y+5.5}%">${an.slice(0,6).map(a=>`<span title="${esc(a.n)}">${a.m&&MALE[a.k]?MALE[a.k][0]:A[a.k][0]}</span>`).join('')}${an.length>6?`<b>+${an.length-6}</b>`:''}</div>`}
 // Fälten
 h+=`<div class="fields" style="top:34%">`+S.f.map((F,f)=>`<button class="fpatch" onclick="mapInfo('Fält ${f+1}: ${F.n}×${F.n}, ${F.c?C[F.c][1].toLowerCase()+', '+F.p.filter(Boolean).length+' rutor sådda':'ingen gröda vald'}.')" style="--n:${F.n}">${F.p.map(p=>`<i>${p?(ripe(p)?C[p.c][0]:'🌱'):''}</i>`).join('')}</button>`).join('')+'</div>';
 // Skogen
 h+=`<button class="mi forest" style="left:4%;top:84%" onclick="mapInfo('Skogen: ${S.w.length} träd, ${S.w.filter(t=>t!=null&&S.t-t>=TREE).length} mogna, ${S.logs||0} timmer i lager.')">${'🌲'.repeat(Math.min(6,S.w.length))}<small>Skog · ${S.w.length} träd</small></button>`;
 // Personal
 const groups={};S.crew.forEach(c=>{const at=STAFFAT[c.k]||'house';(groups[at]=groups[at]||[]).push(c)});
 for(const at in groups){const p=ANCH[at]||MAPPOS[at]||ANCH.house;const cs=groups[at];h+=`<button class="crew" style="left:${p[0]}%;top:${p[1]+(ANCH[at]?-6:-6)}%" onclick="mapInfo('${cs.map(c=>W[c.k][1]+' '+c.n).join(', ')}.')">${cs.slice(0,4).map(c=>W[c.k][0]).join('')}${cs.length>4?'+'+(cs.length-4):''}</button>`}
 // Godsets egendomar
 const ek=Object.keys(S.est||{});if(ek.length)h+=`<div class="estates"><small>Godsets egendomar</small>${ek.map(k=>`<button onclick="mapInfo('${ESTS[k][1]}, nivå ${S.est[k]}.')">${ESTS[k][0]}</button>`).join('')}</div>`;
 return h+'</div>'}
SCN.map={t:'🗺️ Översiktskarta',start(){st().innerHTML=mapHtml();const n=Object.keys(B).filter(k=>S.b[k]).length;
 hud(`${n} byggnader · ${S.f.length} fält · ${S.an.length} djur · ${S.crew.length} anställda · ${S.w.length} träd. Tryck på något för att se mer.`);ctl('<button class="btn" onclick="closeScene()">Tillbaka till gården</button>');
 every(()=>{const s=st();if(!s)return;const y=s.scrollTop;s.innerHTML=mapHtml();s.scrollTop=y},3000)}};
const _farmMap=V.farm;V.farm=()=>`<div class="maprow"><button class="btn" onclick="scene('map')">🗺️ Översiktskarta</button></div>`+_farmMap();
HELP[1][1].push(['🗺️','Översiktskarta','Knappen överst på gårdsvyn visar hela gården på en karta: byggnader, fält, djur, skog, personal och godsets egendomar.']);
