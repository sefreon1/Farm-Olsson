if(!Object.keys(S.mk).length)newMarket();if(!S.ord.length)newOrder();
document.body.insertAdjacentHTML('beforeend','<div id="pause" class="pause"><div class="card"><h2>☀️ God morgon på Farm-Olsson</h2><p id="pmsg"></p><button class="btn" onclick="paused=0;showPause()">Starta dag <span id="pd"></span></button></div></div>');
function showPause(){$('#pmsg').innerHTML=S.t==0?'Du är en fattig torpare med 100 kr och ett litet fält. Odla, sälj och bygg ut tills du äger ett slott. En guide visar de första stegen.':'Gården står still när skärmen är släckt eller spelet ligger i bakgrunden.';$('#pause h2').textContent=S.t==0?'🌾 Välkommen till Farm-Olsson':'☀️ God morgon på '+esc(farmName());$('#pause').hidden=!paused;$('#pd').textContent=Math.floor(S.t/DAY)+1}
document.addEventListener('visibilitychange',()=>{if(document.hidden){paused=1;save()}showPause()});
render();showPause();setInterval(()=>tick(),1000);
