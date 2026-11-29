// Farm-Olsson – regler för avel: parningssäsong, dräktighet, vila efter födsel, ungar som måste växa upp och veterinäravgift.
const BR={hen:[[0,1],1,2,'ruvar','kycklingarna kläcks'],duck:[[0,1],1,2,'ruvar','ällingarna kläcks'],goose:[[0,1],2,3,'ruvar','gässlingarna kläcks'],rabbit:[[0,1,2],1,2,'är dräktig','ungarna föds'],
 pig:[[0,1,2,3],2,3,'är dräktig','kultingarna föds'],cow:[[0,1],4,5,'är dräktig','kalven föds'],sheep:[[2],3,4,'är dräktig','lammet föds'],goat:[[2],3,4,'är dräktig','killingen föds'],horse:[[0,1],5,6,'är dräktig','fölet föds']};
const seasonNames=s=>s.length==4?'hela året':s.map(i=>SEAS[i][1].toLowerCase()).join(' och '),vet=k=>Math.round(A[k][2]*.15/10)*10;
const isYoung=a=>a.young!=null&&a.young>day(),canMom=a=>!a.m&&!isYoung(a)&&a.preg==null&&!(a.rest>day())&&hm(a)==1,canDad=a=>a.m&&!isYoung(a)&&hm(a)==1;
breed=function(b){const ks=Object.keys(A).filter(k=>A[k][8]==b&&S.an.some(a=>a.k==k&&!a.m)&&S.an.some(a=>a.k==k&&a.m));if(!ks.length)return tell(breedWhy(b));
 const why=[];let done=0;for(const k of ks){const r=BR[k],moms=S.an.filter(a=>a.k==k&&!a.m),dads=S.an.filter(a=>a.k==k&&a.m);
  if(S.br[b+k]===day()){why.push(`${PL[k][1][0].toUpperCase()+PL[k][1].slice(1)} har redan parat sig idag. Försök igen i morgon.`);continue}
  if(!r[0].includes(season())){why.push(`${PL[k][1][0].toUpperCase()+PL[k][1].slice(1)} parar sig bara på ${seasonNames(r[0])}.`);continue}
  if(!dads.some(canDad)){why.push(dads.some(isYoung)?`${def(MALE[k][1])} är för ung än.`:`${def(MALE[k][1])} är hungrig. Mata djuren först.`);continue}
  const mom=moms.find(canMom);if(!mom){const a=moms[0];why.push(moms.every(a=>a.preg!=null)?`Alla ${PL[k][0]} ${r[3]=='ruvar'?'ruvar':'är dräktiga'} redan.`:moms.some(a=>a.rest>day())?`${PL[k][1][0].toUpperCase()+PL[k][1].slice(1)} vilar efter förra kullen. De kan para sig igen dag ${Math.min(...moms.filter(a=>a.rest>day()).map(a=>a.rest))+1}.`:moms.some(isYoung)?`Honorna är för unga än.`:`Honorna är hungriga. Mata djuren först.`);continue}
  const c=vet(k);if(S.m<c){why.push(`Veterinären tar ${kr(c)} för att undersöka ${mom.n}. Du har ${kr(S.m)}.`);continue}
  cash(-c,'Veterinär, avel');S.br[b+k]=day();done++;stat('breed');mom.preg=day()+r[1];note(`💕 ${esc(mom.n)} ${r[3]}. ${r[4][0].toUpperCase()+r[4].slice(1)} dag ${mom.preg+1}.`);sfx('pop')}
 if(done)return render();tell(why.join(' '))};
function births(){S.an.slice().forEach(mom=>{if(mom.preg==null||mom.preg>day())return;const k=mom.k,r=BR[k],b=A[k][8],boy=Math.random()<.3;delete mom.preg;mom.rest=day()+r[1]*2;
 if(cnt(b)<cap()){S.an.push({k,t:S.t,f:S.t,n:boy?mnm():nm(),m:boy?1:0,young:day()+r[2]});note(`🐣 ${r[4][0].toUpperCase()+r[4].slice(1)} hos ${esc(mom.n)}! En liten ${boy?'hane':'hona'} som är vuxen dag ${day()+r[2]+1}.`)}
 else{const v=Math.round(A[k][2]*(k=='horse'?.8:.4));cash(v,'Sålde djurunge');note(`🐣 ${esc(mom.n)} fick en unge, men ${B[b][1].toLowerCase()}en var full. Ungen såldes för ${kr(v)}.`)}})}
const _dhB=dayHook;dayHook=()=>{_dhB();births()};
// Ungar producerar inget förrän de är vuxna
const _thB=tickHook;tickHook=()=>{S.an.forEach(a=>{if(isYoung(a))a.t=S.t});_thB()};
const _rB=render;render=()=>{_rB();S.an.forEach((a,j)=>{const e=$('#a'+j);if(!e)return;
 if(isYoung(a)){e.classList.remove('rdy','t');e.classList.add('young');e.innerHTML=`${a.m?MALE[a.k][0]:A[a.k][0]}<small class="nm">${esc(a.n)} · unge</small>`;e.onclick=()=>tell(`${esc(a.n)} är en unge och blir vuxen dag ${a.young+1}. Då börjar den producera${a.m?' och kan bli pappa':''}.`)}
 else if(a.preg!=null){const s=e.querySelector('.nm');if(s&&!s.textContent.includes('💕'))s.textContent+=' 💕'}})};
// Butikens text om avel
const _shB=V.shop;V.shop=()=>_shB().replace('<small>En hane behövs för att djuren ska få ungar. Hanar ger inga produkter men äter foder och tar en plats.</small>',
 '<small>En hane behövs för att djuren ska få ungar. Hanar ger inga produkter men äter foder och tar en plats.</small><div class="how" style="color:var(--ink);background:#3a2a1a0d"><b>Regler för avel</b><ul>'+
 Object.keys(BR).map(k=>`<li>${A[k][0]} ${PL[k][0][0].toUpperCase()+PL[k][0].slice(1)}: parar sig ${seasonNames(BR[k][0])}, ungen kommer efter ${BR[k][1]} ${BR[k][1]==1?'dag':'dagar'} och är vuxen efter ${BR[k][2]} dagar</li>`).join('')+
 '<li>Honan vilar lika länge som dräktigheten efter födseln. Djuren måste vara matade. Veterinären tar 15 % av djurets pris.</li></ul></div>');
HELP[2][1].forEach(r=>{if(r[1]=='Avel')r[2]='Med en hona och en hane av samma sort kan djuren få ungar, men bara under sin parningssäsong. Ungen kommer efter några dagar och måste växa upp innan den producerar. Reglerna står i Butiken.'});
