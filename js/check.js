// Farm-Olsson – kollar om det finns en ny version och erbjuder uppdatering.
let newV=null;
async function checkVersion(){try{const r=await fetch('version.json?t='+Date.now(),{cache:'no-store'});if(!r.ok)return;const j=await r.json();
 if(j.v>VERSION){newV=j;showUpd()}}catch(e){}}
function showUpd(){if(!newV||$('#upd'))return;document.body.insertAdjacentHTML('beforeend',`<button id="upd" class="upd" onclick="doUpdate()"><b>🎉 Ny version av Farm-Olsson finns</b><small>${newV.nytt?newV.nytt+' · ':''}Tryck för att uppdatera. Din gård sparas.</small></button>`)}
function doUpdate(){save();const u=new URL(location.href);u.searchParams.set('v',newV.v);u.hash='';location.replace(u.toString())}
// Visa vad som är nytt efter en uppdatering
if(S.ver!=null&&S.ver<VERSION)fetch('version.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.json()).then(j=>{if(j.nytt){note(`🎉 Uppdaterad till version ${VERSION}: ${j.nytt}`);render()}}).catch(()=>{});
S.ver=VERSION;
checkVersion();setInterval(checkVersion,5*60*1000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkVersion()});
