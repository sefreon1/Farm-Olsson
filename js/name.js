// Farm-Olsson – byt namn på gården.
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),farmName=()=>S.name||'Farm-Olsson';
let naming=false;
function nameCard(){return naming?`<div class="card"><h2>✏️ Byt namn på gården</h2><input id="fname" maxlength="24" value="${esc(farmName())}" aria-label="Gårdens namn" onkeydown="if(event.key=='Enter')saveName()"><div class="btns"><button class="btn" onclick="saveName()">Spara namnet</button><button class="btn alt" onclick="naming=false;render()">Avbryt</button></div></div>`:''}
function saveName(){const v=($('#fname').value||'').trim().replace(/\s+/g,' ');if(v.length<2)return tell('Namnet måste ha minst 2 tecken.');S.name=v.slice(0,24);naming=false;save();$('#fname').blur();note(`🏡 Gården heter nu ${esc(S.name)}.`);tell(`Gården heter nu <b>${esc(S.name)}</b>.`);render()}
function startName(){naming=true;tab='home';render();setTimeout(()=>{const i=$('#fname');if(i){i.focus();i.select()}},50)}
const _home=V.home;V.home=()=>{let h=_home();const i=h.indexOf('<div class="card"><h2>',h.indexOf('</svg>'));return nameCard()+(i<0?h:h.slice(0,i)+h.slice(i))};
const _rN=render;render=()=>{_rN();document.title=S.name?S.name+' · Farm-Olsson':'Farm-Olsson'};
