// Farm-Olsson – spara till fil, dela gården som länk och påminnelse om säkerhetskopia.
const GH='https://sefreon1.github.io/Farm-Olsson/',onGH=/github\.io$/.test(location.hostname)||location.protocol=='file:';
S.bk=S.bk??day();
const b64u=b=>{let s='';for(const c of b)s+=String.fromCharCode(c);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')},
unb64u=t=>{t=t.replace(/-/g,'+').replace(/_/g,'/');while(t.length%4)t+='=';return Uint8Array.from(atob(t),c=>c.charCodeAt(0))};
async function pack(){const j=JSON.stringify(S);if(window.CompressionStream){const s=new Blob([j]).stream().pipeThrough(new CompressionStream('deflate-raw'));return 'z'+b64u(new Uint8Array(await new Response(s).arrayBuffer()))}return 'j'+b64u(new TextEncoder().encode(j))}
async function unpack(t){t=t.trim();let o;
 try{if(t[0]=='z'){const s=new Blob([unb64u(t.slice(1))]).stream().pipeThrough(new DecompressionStream('deflate-raw'));o=JSON.parse(await new Response(s).text())}else if(t[0]=='j')o=JSON.parse(new TextDecoder().decode(unb64u(t.slice(1))))}catch(e){}
 if(!o)try{o=JSON.parse(decodeURIComponent(escape(atob(t))))}catch(e){}
 if(!o)try{o=JSON.parse(t)}catch(e){}
 if(!o||!o.f)throw 0;return o}
function askLoad(o,src){$('#help').innerHTML=`<div class="card"><h2>📥 Ladda gården?</h2><p>${src} innehåller en gård på <b>dag ${Math.floor(o.t/DAY)+1}</b> med <b>${kr(o.m)}</b> i kassan, som bor på <b>${E[o.e||0][0].toLowerCase()}</b>.</p><p>Din nuvarande gård (dag ${day()+1}, ${kr(S.m)}) ersätts.</p><div class="btns"><button class="btn" id="ldyes">Ja, ladda gården</button><button class="btn alt" onclick="$('#help').hidden=true">Nej, behåll min gård</button></div></div>`;
 $('#ldyes').onclick=()=>{S=o;S.bk=Math.floor(o.t/DAY);save();history.replaceState(null,'',location.pathname);location.reload()};$('#help').hidden=false}
async function saveFile(){const t=await pack(),n=`farm-olsson-dag-${day()+1}.sav`;
 try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'application/octet-stream'}));a.download=n;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}catch(e){}
 S.bk=day();save();render();tell(onGH?`💾 Gården sparades i filen <b>${n}</b>. Du hittar den bland telefonens hämtade filer.`:'💾 Här går det inte att ladda ner filer. Använd ”Dela gården som länk” eller spela på GitHub-versionen.')}
function loadFile(){const i=document.createElement('input');i.type='file';i.accept='.sav,.txt,.json,application/octet-stream,text/plain';
 i.onchange=()=>{const f=i.files[0];if(!f)return;const r=new FileReader();r.onload=async()=>{try{askLoad(await unpack(r.result),'Filen '+f.name)}catch(e){tell('Filen gick inte att läsa. Välj en fil som heter något i stil med farm-olsson-dag-12.sav.')}};r.readAsText(f);i.remove()};i.hidden=true;document.body.append(i);i.click()}
async function shareLink(){const url=(onGH&&location.protocol!='file:'?location.origin+location.pathname:GH)+'#gard='+await pack();S.bk=day();save();
 let done=false;try{if(navigator.share){await navigator.share({title:farmName()+' i Farm-Olsson',url});done=true}}catch(e){}
 if(!done){try{await navigator.clipboard.writeText(url);tell('🔗 Länken är kopierad. Skicka den till dig själv och öppna den på den andra telefonen.')}catch(e){tell('🔗 Kopiera länken i rutan och skicka den till dig själv.')}}
 const c=$('#code');if(c){c.value=url;c.select()}}
saveCard=function(){return `<div class="card"><h2>💾 Spara och flytta gården</h2><small>Spelet sparas automatiskt på den här telefonen. Gör en säkerhetskopia eller flytta gården till en annan enhet här.${S.bk!=null?` Senaste kopian: dag ${S.bk+1}.`:''}</small>
 <div class="btns"><button class="btn" onclick="saveFile()">💾 Spara till fil</button><button class="btn alt" onclick="loadFile()">📂 Ladda från fil</button><button class="btn" onclick="shareLink()">🔗 Dela gården som länk</button></div>
 <div class="row"><div>Påminnelse om säkerhetskopia<small>${S.remind?'Du får en påminnelse var 7:e speldag.':'Av. Du sparar själv när du vill.'}</small></div><button class="btn alt" onclick="S.remind=S.remind?0:1;render()">${S.remind?'Stäng av':'Slå på'}</button></div>
 <details><summary>Klistra in en länk eller sparkod</summary><textarea id="code" rows="3" aria-label="Länk eller sparkod"></textarea><div class="btns"><button class="btn alt" onclick="pasteLoad()">Ladda</button></div></details></div>`};
async function pasteLoad(){const v=$('#code').value.trim(),t=v.includes('#gard=')?v.split('#gard=')[1]:v;if(!t)return tell('Klistra in en länk eller sparkod i rutan först.');try{askLoad(await unpack(t),'Länken')}catch(e){tell('Länken eller koden fungerade inte. Kontrollera att hela texten kom med.')}}
// Påminnelse var 7:e speldag
function later(){S.bk=day()-4;render()}
const _farmS=V.farm;V.farm=()=>(S.remind&&day()-S.bk>=7&&S.t>DAY?`<div class="say"><b>💾 Dags att göra en säkerhetskopia av gården</b><small>Om telefonens webbläsardata rensas försvinner gården. Med en kopia kan du alltid ladda tillbaka den.</small><div class="btns"><button class="btn" onclick="saveFile()">Spara till fil</button><button class="btn alt" onclick="shareLink()">Dela som länk</button><button class="btn alt" onclick="later()">Senare</button><button class="btn alt" onclick="S.remind=0;render()">Påminn inte mer</button></div></div>`:'')+_farmS();
// Öppnades spelet med en länk till en gård?
function fromHash(){if(location.hash.startsWith('#gard='))unpack(location.hash.slice(6)).then(o=>askLoad(o,'Länken')).catch(()=>{tell('Länken till gården fungerade inte. Kontrollera att hela länken kom med.');history.replaceState(null,'',location.pathname)})}
fromHash();addEventListener('hashchange',fromHash);
