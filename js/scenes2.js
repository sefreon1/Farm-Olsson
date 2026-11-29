// Farm-Olsson – fler fönster: sågverket, bikuporna, mjölkning och travloppet.
const bonusOf=(v,n)=>Math.round(v*[0,0,.1,.25][n]);

// ---------- Sågverket ----------
function swDraw(){st().innerHTML=`<div class="blade" id="blade"></div><div class="cutline"></div><div class="logs">🪵 ${S.logs||0} timmer</div>`;
 hud('Välj vad du vill såga. Sedan sågar du när det röda märket på stocken är mitt under sågklingan.');
 ctl(Object.keys(P).map(k=>{const p=P[k];return `<button class="seed ${lvl()<p[5]||(S.logs||0)<p[2]?'dis':''}" onclick="swPick('${k}')"><span>${p[0]}</span>${p[1]}<br><small>${lvl()<p[5]?'Nivå '+p[5]:p[2]+' 🪵'}</small></button>`}).join(''))}
function swPick(k){const p=P[k];if(lvl()<p[5])return tell(`${p[1]} låses upp på nivå ${p[5]}.`);if((S.logs||0)<p[2])return tell(`${p[1]} behöver ${p[2]} timmer och du har ${S.logs||0}. Hugg träd i skogen.`);
 S.logs-=p[2];Object.assign(SC,{k,left:Math.max(3,p[2]*2),good:0,tot:0});ctl('<button class="btn big" onclick="swCut()">🪚 Såga!</button>');swLog()}
function swLog(){const e=document.createElement('div');e.className='log';e.id='log';SC.mark=.2+Math.random()*.6;e.innerHTML=`<i style="left:${SC.mark*100}%"></i>`;st().append(e);SC.x=-40;SC.sp=.9+Math.random()*.5+SC.tot*.05;
 SC.mv=setInterval(()=>{SC.x+=SC.sp;e.style.left=SC.x+'%';if(SC.x>100){clearInterval(SC.mv);e.remove();SC.tot++;pop('Missade stocken',50,30);swNext()}},30);SC.iv.push(SC.mv);swHud()}
function swHud(){hud(`${P[SC.k][0]} ${P[SC.k][1]} · bra snitt ${SC.good} av ${SC.tot} · ${SC.left-SC.tot} kvar`)}
function swCut(){const e=$('#log');if(!e||SC.k==null)return;e.removeAttribute('id');clearInterval(SC.mv);const mx=SC.x+SC.mark*40,d=Math.abs(mx-50);SC.tot++;
 if(d<4){SC.good++;pop('✔️ Perfekt snitt!',50,30,'ok');sfx('coin');e.classList.add('split')}else{pop(d<9?'Nästan!':'❌ Snett snitt',50,30);sfx('pop')}setTimeout(()=>e.remove(),400);swNext()}
function swNext(){swHud();if(SC.tot>=SC.left)return setTimeout(swDone,500);setTimeout(()=>SC&&swLog(),450)}
function swDone(){if(!SC||SC.k==null)return;const k=SC.k,p=P[k],q=SC.good/SC.tot,n=q>=.8?3:q>=.5?2:1,b=bonusOf(p[4],n);SC.k=null;stat('saw');S.xp+=p[2]*8;sfx('fanfare');
 let msg;if(k=='plank'&&S.b.yard){S.planks=(S.planks||0)+2;msg='2 plankor skickades till båtvarvet.'}else{cash(p[4]+b,'Sålde '+p[1].toLowerCase());msg=`Såld för ${kr(p[4]+b)}.`}
 result(p[0],`${p[1]} är klara!`,[stars(n),`${SC.good} av ${SC.tot} snitt var perfekta.`,msg]);setTimeout(()=>SC&&swDraw(),2400)}

// ---------- Bikuporna ----------
function bzMove(){const s=st();if(!s)return;const calm=Date.now()<SC.smoke;SC.bees.forEach(b=>{b.x+=b.vx*(calm?.3:1);b.y+=b.vy*(calm?.3:1);if(b.x<5||b.x>92)b.vx*=-1;if(b.y<8||b.y>88)b.vy*=-1;
 if(Math.random()<.05){b.vx=(Math.random()-.5)*3;b.vy=(Math.random()-.5)*3}b.el.style.left=b.x+'%';b.el.style.top=b.y+'%';b.el.classList.toggle('calm',calm)})}
function bzSting(){if(Date.now()<SC.smoke)return;SC.sting++;sfx('pop');pop('Aj! 🐝',50,40);tell(SC.sting>=3?'Tre stick! Du fick springa därifrån.':'Aj, ett bistick! Tryck på 💨 Rök så blir bina lugna en stund.');bzHud();if(SC.sting>=3)bzDone()}
function bzJar(el){if(SC.done)return;el.remove();SC.got++;pop('+🍯',parseFloat(el.style.left),parseFloat(el.style.top),'ok');sfx('coin');bzHud();if(!document.querySelector('.jar'))bzDone()}
function bzSmoke(){if(SC.puffs<=0)return tell('Röken är slut.');SC.puffs--;SC.smoke=Date.now()+3000;pop('💨💨',50,50);bzHud()}
function bzHud(){hud(`⏱️ ${SC.time} s · 🍯 ${SC.got} av ${SC.n} · stick ${SC.sting}/3`);const b=$('#smk');if(b)b.textContent=`💨 Rök (${SC.puffs} kvar)`}
function bzDone(){if(SC.done)return;SC.done=1;SC.iv.forEach(i=>{clearInterval(i);clearTimeout(i)});SC.iv=[];const extra=SC.got==SC.n&&!SC.sting?1:0;
 S.hacc=Math.max(0,S.hacc-SC.got);for(let i=0;i<SC.got+extra;i++)sale('k:honey',null);stat('honey');S.xp+=SC.got*4;
 result('🍯','Honungen är skördad',[`Du fick ${SC.got+extra} burkar honung.`,extra?'Bina gillade dig: en extra burk!':SC.sting?`Du fick ${SC.sting} stick.`:'Hann du inte alla? Bina gör mer snart.']);ctl('<button class="btn" onclick="closeScene()">Gå hem</button>')}

// ---------- Mjölkning ----------
const readyCows=()=>S.an.map((a,j)=>[a,j]).filter(([a])=>a.k=='cow'&&S.t-a.t>=A.cow[5]*hm(a)).map(x=>x[1]);
function mkNext(){const q=readyCows().filter(j=>!SC.doneJ.includes(j));if(!q.length)return mkDone();const j=q[0],a=S.an[j];Object.assign(SC,{j,fill:0,last:null,t0:Date.now()});
 st().innerHTML=`<div class="barn"></div><div class="cow">🐄<small>${esc(a.n)}</small></div><div class="bucket"><div id="milk"></div><span>🪣</span></div>`;
 hud(`Mjölka ${esc(a.n)}! Tryck växelvis på vänster och höger spene.`);ctl('<button class="btn big" onclick="mkTap(0)">⬅️ Vänster</button><button class="btn big" onclick="mkTap(1)">Höger ➡️</button>')}
function mkTap(s){if(SC.j==null)return;if(s===SC.last){SC.fill=Math.max(0,SC.fill-4);pop('💦 Växla sida!',50,45)}else{SC.fill+=9;pop('🥛',35+s*30,62)}SC.last=s;$('#milk').style.height=Math.min(100,SC.fill)+'%';
 if(SC.fill>=100){const j=SC.j,a=S.an[j],t=(Date.now()-SC.t0)/1000;SC.j=null;SC.doneJ.push(j);SC.n++;if(S.t-a.t>=A.cow[5]*hm(a))collect(j,null);
  if(t<5){const b=Math.round(A.cow[4]*.25);cash(b,'Snabb mjölkning');SC.bonus+=b}pop(t<5?'Full hink! ⭐':'Full hink!',50,30,'ok');sfx('coin');setTimeout(()=>SC&&mkNext(),700)}}
function mkDone(){SC.done=1;result('🥛','Mjölkningen är klar',[SC.n?`Du mjölkade ${SC.n} ${SC.n==1?'ko':'kor'}.`:'Ingen ko behövde mjölkas.',SC.bonus?`Bonus för snabb mjölkning: ${kr(SC.bonus)}.`:'Mjölka snabbare än 5 sekunder per ko för bonus.',S.b.cellar&&S.cs?'Mjölken ligger i jordkällaren.':'Mjölken är såld.']);ctl('<button class="btn" onclick="closeScene()">Gå hem</button>')}

// ---------- Travloppet ----------
const RIVALS=['Stjärnan','Virvelvind','Tornado'];
function rcDraw(){st().innerHTML='<div class="track">'+SC.h.map((h,i)=>`<div class="lane ${i?'':'me'}"><span class="hn">${h.n}</span><div class="horse" id="h${i}">🏇</div></div>`).join('')+'<div class="goal"></div></div><div class="count" id="cnt"></div>'}
function rcStart(){let c=3;const el=$('#cnt');el.textContent=c;const t=setInterval(()=>{c--;el.textContent=c>0?c:'KÖR!';sfx('pop');if(c<=0){clearInterval(t);setTimeout(()=>el.remove(),500);SC.go=1}},800);SC.iv.push(t);
 SC.iv.push(setInterval(()=>{if(!SC.go||SC.done)return;SC.h.forEach((h,i)=>{if(h.fin)return;let v=h.v;if(!i){SC.st=Math.min(100,SC.st+.35);if(SC.st<10)v*=.6;v+=SC.boost;SC.boost*=.9}else v*=.9+Math.random()*.2;h.p+=v;
  const e=$('#h'+i);if(e)e.style.left=Math.min(88,h.p*.88)+'%';if(h.p>=100){h.fin=++SC.place}});rcHud();if(SC.h.every(h=>h.fin)||SC.h[0].fin&&SC.h.filter(h=>h.fin).length>=3)rcDone()},50))}
function rcHeja(){if(!SC.go)return tell('Vänta på starten!');if(SC.st<9)return tell('Hästen är trött. Vänta en stund så den hämtar andan.');SC.st-=9;SC.boost+=.22;pop('💨',20,30+Math.random()*10)}
function rcHud(){hud(`${SC.h[0].n} · ork ${'▮'.repeat(Math.round(SC.st/10))}${'▯'.repeat(10-Math.round(SC.st/10))} ${SC.st<10?'(trött!)':''}`)}
function rcDone(){if(SC.done)return;SC.done=1;const pl=SC.h[0].fin||4,pr=[0,100000,30000,10000,0][pl];if(pr)cash(pr,'Travlopp, plats '+pl);if(pl==1){hon(15,'Vann travloppet');stat('win')}stat('race');sfx(pl==1?'fanfare':'pop');
 result(pl==1?'🏆':'🏇',pl==1?'Du vann travloppet!':`Plats ${pl}`,[pr?`Prispengar: ${kr(pr)}.`:'Inga prispengar den här gången.','Tips: heja i jämn takt så hästen orkar hela vägen.']);ctl('<button class="btn" onclick="closeScene()">Gå hem</button>')}

Object.assign(SCN,{
 saw:{t:'🪚 Sågverket',can:()=>S.b.saw?'':'Bygg sågverket i Butiken först.',start(){swDraw()},end(){if(SC.k!=null&&SC.tot==0)S.logs+=P[SC.k][2]}},
 bees:{t:'🐝 Bikuporna',can:()=>!S.b.bees?'Bygg bikupor i Butiken först.':season()==3?'Bina sover på vintern.':!S.hives?'Köp en bikupa först.':Math.floor(S.hacc)<1?'Ingen honung än. Bina jobbar, kom tillbaka om en stund.':'',
  start(){const n=Math.min(8,Math.floor(S.hacc));Object.assign(SC,{n,got:0,sting:0,puffs:3,smoke:0,time:20,bees:[]});const s=st();
   s.innerHTML='<div class="hive">🏠</div><div class="flowers">🌼🌸🌼🌷🌼</div>';
   for(let i=0;i<n;i++)s.insertAdjacentHTML('beforeend',`<button class="jar" style="left:${12+Math.random()*72}%;top:${18+Math.random()*58}%" onclick="bzJar(this)">🍯</button>`);
   for(let i=0;i<3+S.hives;i++){const el=document.createElement('button');el.className='bee';el.textContent='🐝';el.onclick=bzSting;s.append(el);SC.bees.push({el,x:10+Math.random()*80,y:10+Math.random()*75,vx:(Math.random()-.5)*3,vy:(Math.random()-.5)*3})}
   ctl('<button class="btn big" id="smk" onclick="bzSmoke()">💨 Rök</button>');bzHud();every(bzMove,60);every(()=>{SC.time--;bzHud();if(SC.time<=0)bzDone()},1000)}},
 milk:{t:'🥛 Mjölkning i ladugården',can:()=>{const c=S.an.filter(a=>a.k=='cow');if(!c.length)return 'Du har inga kor. Köp kor till ladugården i Butiken.';if(!readyCows().length){const w=Math.min(...c.map(a=>A.cow[5]*hm(a)-(S.t-a.t)));return `Ingen ko behöver mjölkas just nu. Nästa om ${secs(w)}.`}return ''},
  start(){Object.assign(SC,{doneJ:[],n:0,bonus:0});mkNext()}},
 race:{t:'🏇 Travloppet',can:()=>!(S.est&&S.est.stut)?'Travlopp kräver Stuteriet. Köp det under fliken Gods.':S.raced===day()?'Det går bara ett travlopp per dag.':S.hap?'Vänta tills den andra händelsen är klar.':S.m<20000?`Insatsen är ${kr(20000)} och du har ${kr(S.m)}.`:'',
  start(){cash(-20000,'Travlopp, insats');S.raced=day();const horses=S.an.filter(a=>a.k=='horse'),me=horses.length?horses[0].n:'Blixten',base=.42+.02*Math.min(6,horses.length)+.01*Math.min(10,S.est.stut);
   Object.assign(SC,{st:100,boost:0,place:0,go:0,h:[{n:me,v:base,p:0},...RIVALS.map(n=>({n,v:.5+Math.random()*.12,p:0}))]});rcDraw();hud('Gör dig redo…');ctl('<button class="btn big" onclick="rcHeja()">📣 Heja!</button>');rcStart()}}});

// Knappar in till fönstren
const _mlS=mill;mill=()=>_mlS().replace('</h3>',`</h3><div class="btns"><button class="btn big" onclick="scene('saw')">Gå in i sågverket</button></div>`);
const _bzS=bees;bees=()=>_bzS().replace('</h3>',`</h3><div class="btns"><button class="btn big" onclick="scene('bees')">🐝 Gå till kuporna</button></div>`);
const _fbS=feedBtn;feedBtn=b=>_fbS(b)+(b=='stable'&&S.an.some(a=>a.k=='cow')?`<button class="btn" onclick="scene('milk')">🥛 Mjölka</button>`:'');
const _gS=V.gods;V.gods=()=>_gS().replace(/onclick="hapStart\('race'\)"/,`onclick="scene('race')"`).replace(/tell\('Köp Stuteriet först\. Det går ett lopp per dag\.'\)/,"scene('race')");
HELP[2][1].push(['🪟','Fler fönster','Sågverket, bikuporna, mjölkning i ladugården och travloppet har egna fönster där du gör jobbet själv och kan få bonus.']);
