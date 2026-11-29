// Farm-Olsson – guide för nya spelare. Visas bara i början, sedan klurar man själv.
const TUT=[
 ['🌾','Välj gröda','Tryck på <b>Vete</b> under Fält 1. Det är den billigaste grödan.',()=>S.f[0].c],
 ['🌱','Så','Tryck på de tomma rutorna på fältet för att så. Varje frö kostar pengar, så håll koll på kassan högst upp.',()=>S.f.some(F=>F.p.some(p=>p))],
 ['⏳','Skörda','Vänta tills grödan är färdig och gungar. Tryck på den för att skörda och sälja. En ny planta sås direkt.',()=>S.st.harv>=1],
 ['🔁','Byt gröda','När hela fältet är skördat måste du byta gröda. Samma gröda får bara komma tillbaka var tredje gång.',()=>S.f[0].h.length>=1],
 ['📜','Uppdrag','Öppna fliken <b>Uppdrag</b> längst ner. Där kommer tidningen varje morgon, och från nivå 3 kommer beställningar som ger dubbelt betalt.',()=>tab=='quest'],
 ['🛒','Väx','Spara pengar och bygg en <b>hönsgård</b> i Butiken när du når nivå 2. Följ budgeten under Budget.',()=>S.b.coop],
 ['🏰','Nu klarar du dig själv','Målet är att gå från torp till gård, herrgård, slott och till slut ett stort gods. Kraven för nästa steg finns under Hem. Resten får du klura ut själv. Lycka till!',()=>0]];
if(S.tut==null)S.tut=S.t>0?99:0;
function tutBox(){const s=TUT[S.tut];if(!s)return '';const last=S.tut==TUT.length-1;
 return `<div class="tut" role="status"><b>${s[0]} ${last?'':`Steg ${S.tut+1} av ${TUT.length-1}: `}${s[1]}</b><p>${s[2]}</p><button class="btn ${last?'':'alt'}" onclick="S.tut=99;render()">${last?'Spela':'Hoppa över guiden'}</button></div>`}
const _rT=render;render=()=>{const s=TUT[S.tut];if(s&&s[3]()){S.tut++;sfx('pop')}_rT();let t=$('#tutbar');if(!t){document.body.insertAdjacentHTML('beforeend','<div id="tutbar"></div>');t=$('#tutbar')}const h=tutBox();if(t.dataset.h!==h){t.innerHTML=h;t.dataset.h=h}document.body.classList.toggle('has-tut',!!h)};
