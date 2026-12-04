// Farm-Olsson – frysen och vettigare beställningar: inga beställningar på sådant som inte går att få fram före
// sista dagen, man kan tacka nej (−1 rykte) och man kan frysa in varor under säsong till senare.
B.freezer=['🧊','Frys',8000,5,'Frys in varor från jordkällaren och leverera dem utanför säsong'];
S.frz=S.frz||{};const frzCap=()=>[40,60,100,160][S.e]+((S.up||{}).cold?100:0),frzN=()=>Object.values(S.frz).reduce((a,b)=>a+b,0);
const seasonAt=d=>Math.floor(d/7)%4;
function okUntil(k,last,qty){if(have(k)>=(qty||1))return true;const [t,x]=k.split(':');if(!producible(k))return false;
 for(let d=day();d<=last;d++){const s=seasonAt(d);if(t=='c'&&!(SE[x]||[0,1,2]).includes(s))return false;if(['apple','pear','cherry','honey'].includes(x)&&s==3)return false}return true}
const ordOk=o=>Object.keys(o.its).every(k=>okUntil(k,o.due,o.its[k]-(o.got[k]||0)));
const _noF=newOrder;newOrder=()=>{for(let i=0;i<6;i++){const n=S.ord.length;_noF();if(S.ord.length==n)return;const o=S.ord[S.ord.length-1];if(ordOk(o))return;S.ord.pop()}};
function declineOrd(i){const o=S.ord[i];if(!o)return;S.ord.splice(i,1);repUp(-1,'Tackade nej till en beställning');tell(`Du tackade nej till ${o.w}. Ryktet sjönk med 1.`);render()}
const _delF=delBtn;delBtn=o=>{const i=S.ord.indexOf(o),d=_delF(o).replace(/^<div class="btns">|<\/div>$/g,''),bad=!ordOk(o);
 return `${bad?'<small class="warn2">⚠️ Något här går inte att få fram innan sista dagen. Tacka nej eller leverera från frysen.</small>':''}<div class="btns">${d}<button class="btn alt" onclick="declineOrd(${i})">Tacka nej (−1 rykte)</button></div>`};
// Frys in från jordkällaren
function freeze(k,el){if(!S.b.freezer)return tell('Bygg en frys i Butiken först.');const n=Math.min(S.cel[k]||0,frzCap()-frzN());if(!n)return tell(frzN()>=frzCap()?`Frysen är full (${frzCap()} platser).`:'Det finns inget att frysa in.');
 S.cel[k]-=n;S.frz[k]=(S.frz[k]||0)+n;tell(`🧊 Du frös in ${n} ${item(k)[1].toLowerCase()}.`);render()}
function freezeAll(){if(!S.b.freezer)return tell('Bygg en frys i Butiken först.');let n=0;for(const k in S.cel){const m=Math.min(S.cel[k]||0,frzCap()-frzN());if(m>0){S.cel[k]-=m;S.frz[k]=(S.frz[k]||0)+m;n+=m}}
 tell(n?`🧊 Du frös in ${n} varor.`:frzN()>=frzCap()?'Frysen är full.':'Jordkällaren är tom.');render()}
function thaw(k){const n=S.frz[k]||0;if(!n)return;S.frz[k]=0;S.cel[k]=(S.cel[k]||0)+n;tell(`Du tog ut ${n} ${item(k)[1].toLowerCase()} till jordkällaren.`);render()}
// Automatisk infrysning under säsong
S.autoFrz=S.autoFrz||0;
const _tcF=toCellar;toCellar=k=>{if(S.autoFrz&&S.b.freezer&&k[0]=='c'&&frzN()<frzCap()&&(S.frz[k]||0)<S.autoFrz){S.frz[k]=(S.frz[k]||0)+1;return true}return _tcF(k)};
function freezer(){const ks=Object.keys(S.frz).filter(k=>S.frz[k]>0);
 return `<div class="sec frys"><h3>🧊 Frysen <small>${frzN()}/${frzCap()} platser</small></h3>${ks.length?'<div class="ficons">'+ks.map(k=>`<button onclick="thaw('${k}')" title="Ta ut till jordkällaren"><span>${item(k)[0]}</span><b>${S.frz[k]}</b><small>${item(k)[1]}</small></button>`).join('')+'</div>':'<small class="crop">Frysen är tom. Frys in varor från jordkällaren med ❄️.</small>'}
 <div class="row jrow" style="color:#fff"><div>Frys in automatiskt<small style="color:#fff">${S.autoFrz?`Upp till ${S.autoFrz} av varje gröda fryses in direkt när du skördar.`:'Av. Tryck för att frysa in grödor direkt vid skörd.'}</small></div><button class="btn alt" onclick="S.autoFrz=[0,5,10,20][([0,5,10,20].indexOf(S.autoFrz)+1)%4];render()">${S.autoFrz?S.autoFrz+' st':'Av'}</button></div>
 <small class="crop">Det som ligger i frysen räknas med när du levererar till beställningar och kontrakt. Tryck på en vara för att ta ut den till jordkällaren.</small></div>`}
// Lägg ❄️-knappar i jordkällaren och visa frysen på gården
const _celF=cellar;cellar=function(){let h=_celF();if(!S.b.freezer)return h;h=h.replace(/(<button class="chipb" onclick="celSell\('([^']+)',this\)"[^>]*>.*?<\/button>)/g,(m,btn,k)=>`<span class="chipw">${btn}<button class="chipb fz" onclick="freeze('${k}',this)" aria-label="Frys in">❄️</button></span>`);
 return h.replace('<div class="btns">','<div class="btns"><button class="btn alt" onclick="freezeAll()">❄️ Frys in allt</button>')};
const _farmF=V.farm;V.farm=()=>{const h=_farmF();if(!S.b.freezer)return h;const i=h.indexOf('<div class="sec skog">');return i<0?h+freezer():h.slice(0,i)+freezer()+h.slice(i)};
HELP[0][1].push(['🧊','Frysen','Bygg en frys och frys in varor från jordkällaren med ❄️, eller slå på automatisk infrysning. Då kan du leverera till beställningar även när varan inte går att odla. Beställningar som inte går att klara kan du tacka nej till för −1 rykte.']);
