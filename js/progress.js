// Farm-Olsson – tuffare krav för att flytta, nivåkrav för uppdrag och steget från slott till gods.
const nB=()=>Object.keys(B).filter(k=>S.b[k]).length,nR=()=>Object.keys(S.rooms||{}).length;
const REQ=[null,
 [['💰','Pengar (betalas vid flytten)',()=>S.m,25000,1],['⭐','Nivå',()=>lvl(),5],['🧺','Skördar',()=>S.st.harv||0,60],['🐔','Djur',()=>S.an.length,3]],
 [['💰','Pengar (betalas vid flytten)',()=>S.m,150000,1],['⭐','Nivå',()=>lvl(),10],['📜','Levererade uppdrag',()=>S.st.ord||0,8],['🐄','Djur',()=>S.an.length,10],['🏗️','Byggnader',nB,6]],
 [['💰','Pengar (betalas vid flytten)',()=>S.m,600000,1],['⭐','Nivå',()=>lvl(),15],['⭐','Rykte',()=>S.rep,70],['📜','Levererade uppdrag',()=>S.st.ord||0,25],['🎉','Evenemang',()=>S.st.event||0,3]],
 [['💰','Pengar (betalas när godset bildas)',()=>S.m,2000000,1],['⭐','Nivå',()=>lvl(),18],['🏰','Restaurerade rum i slottet',nR,4],['⭐','Rykte',()=>S.rep,80],['📜','Levererade uppdrag',()=>S.st.ord||0,40]]];
const reqOk=i=>REQ[i].every(r=>r[2]()>=r[3]),fmt=(r,v)=>r[4]?kr(v):Math.floor(v);
function reqList(i){return '<ul class="req">'+REQ[i].map(r=>{const v=r[2](),ok=v>=r[3];return `<li class="${ok?'ok':''}"><span>${ok?'✅':'⬜'} ${r[0]} ${r[1]}</span><b>${fmt(r,Math.min(v,r[3]))} / ${fmt(r,r[3])}</b></li>`}).join('')+'</ul>'}
function missing(i){return REQ[i].filter(r=>r[2]()<r[3]).map(r=>`${r[1].replace(/ \(.*\)/,'')}: ${fmt(r,r[2]())} av ${fmt(r,r[3])}`).join(', ')}
move=function(el){const i=S.e+1;if(!REQ[i]||i>3)return;if(!reqOk(i))return tell(`Du klarar inte kraven än. Det saknas: ${missing(i)}.`);
 const n=E[i];cash(-REQ[i][0][3],'Flyttade till '+n[0].toLowerCase());S.e=i;if(S.f.length<n[3])S.f.push(N());S.xp+=100;float('Välkommen till '+n[0].toLowerCase()+'!',el);sfx('fanfare');render()};
function becomeGods(el){if(S.gods)return;if(!reqOk(4))return tell(`Du klarar inte kraven än. Det saknas: ${missing(4)}.`);cash(-REQ[4][0][3],'Godset bildades');S.gods=1;hon(50,'Slottet blev ett gods');note('👑 Grattis! Ditt slott är nu ett gods. Öppna fliken Gods och börja köpa upp grannarna.');sfx('fanfare');render()}
moveCard=function(){const c=E[S.e],d=x=>`${x[3]} fält upp till ${x[4]}×${x[4]} · ${x[5]} träd skog · ${x[7]} djur per stall · B&amp;B ×${x[6]}${E.indexOf(x)>=2?' · personal':''}`;
 const title=S.gods?'Gods':c[0];let h=`<div class="card"><h2>${S.gods?'👑':IC[S.e]} ${esc(farmName())} · ${title} <button class="btn alt sm" onclick="startName()">✏️ Byt namn</button></h2><small>${d(c)}</small>`;
 if(S.e<3){const n=E[S.e+1];h+=`<h3 class="rq">${IC[S.e+1]} Nästa steg: flytta till ${n[0].toLowerCase()}</h3><small>${d(n)} · ett nytt fält ingår</small>${reqList(S.e+1)}<div class="btns"><button class="btn ${reqOk(S.e+1)?'':'dis'}" onclick="move(this)">Flytta till ${n[0].toLowerCase()}</button></div>`}
 else if(!S.gods)h+=`<h3 class="rq">👑 Nästa steg: gör slottet till ett gods</h3><small>Som gods kan du köpa upp grannarnas torp, gårdar, herrgårdar och slott, och få titlar och kungligt besök.</small>${reqList(4)}<div class="btns"><button class="btn ${reqOk(4)?'':'dis'}" onclick="becomeGods(this)">Bilda godset</button></div>`;
 else h+='<small style="display:block;margin-top:6px">Ditt slott är ett gods. Öppna fliken 👑 Gods för att köpa grannar och bygga ut.</small>';
 return h+'</div>'};
// Uppdrag låses upp på nivå 3
const _noP=newOrder;newOrder=()=>{if(lvl()>=3)_noP()};
const _qP=V.quest;V.quest=()=>{let h=_qP();if(lvl()<3)h=`<div class="card"><h2>🔒 Uppdrag</h2><small>Beställningar låses upp på nivå 3, kontrakt på nivå 6 och akuta uppdrag på nivå 4. Du är på nivå ${lvl()}. Skörda och sälj för att gå upp i nivå.</small></div>`+h;return h};
const _rP=render;render=()=>{if(S.e>=3&&S.gods&&!S.godsIntro2){S.godsIntro2=1}_rP()};
