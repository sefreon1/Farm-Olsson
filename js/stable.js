// Farm-Olsson – låt rader som scrollar i sidled stå still när spelet ritas om, och rita inte om medan man drar med fingret.
let touching=0,touchEnd=0;
addEventListener('touchstart',()=>{touching=1},{passive:true});addEventListener('touchend',()=>{touching=0;touchEnd=Date.now()},{passive:true});addEventListener('touchcancel',()=>{touching=0;touchEnd=Date.now()},{passive:true});
addEventListener('click',()=>{touchEnd=0;touching=0},true);
addEventListener('pointerdown',e=>{if(e.pointerType=='mouse')touching=1});addEventListener('pointerup',e=>{if(e.pointerType=='mouse'){touching=0;touchEnd=Date.now()}});
const hKey=(e,i)=>{const s=e.closest('.sec,.card');const h=s&&s.querySelector('h2,h3');return (h?h.textContent.slice(0,20):'')+'#'+i};
let lastScroll=0,renderAt=0;
$('#view').addEventListener('scroll',()=>{if(Date.now()-renderAt>80)lastScroll=Date.now()},{passive:true});
addEventListener('wheel',()=>{lastScroll=Date.now()},{passive:true});
const _rS=render;render=(force)=>{const busy=(touching||Date.now()-touchEnd<400||Date.now()-lastScroll<800)&&force!==true;
 const pos={};document.querySelectorAll('#view .seeds,#view .stock,#view .mkt').forEach((e,i)=>{if(e.scrollLeft)pos[hKey(e,i)]=e.scrollLeft});
 if(busy&&$('#view').children.length){const L=lvl();$('#money').textContent='💰 '+kr(S.m);return}
 renderAt=Date.now();_rS();renderAt=Date.now();document.querySelectorAll('#view .seeds,#view .stock,#view .mkt').forEach((e,i)=>{const v=pos[hKey(e,i)];if(v)e.scrollLeft=v})};
