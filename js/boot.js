document.body.insertAdjacentHTML('beforeend','<div id="pause" class="pause"><div class="card"><h2>☀️ God morgon på Farm-Olsson</h2><p>Gården står still när skärmen är släckt eller spelet ligger i bakgrunden.</p><button class="btn" onclick="paused=0;showPause()">Starta dag <span id="pd"></span></button></div></div>');
function showPause(){$('#pause').hidden=!paused;$('#pd').textContent=Math.floor(S.t/DAY)+1}
document.addEventListener('visibilitychange',()=>{if(document.hidden){paused=1;save()}showPause()});
render();showPause();setInterval(()=>tick(),1000);
