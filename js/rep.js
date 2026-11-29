// Farm-Olsson – tips om gårdens rykte: tryck på ryktet för att se vad som höjer det just nu och vad som har hänt.
let repOpen=false;
function repTips(){const t=[],L=lvl();
 if(S.ord.length)t.push(S.ord.length==1?`📜 Leverera din beställning innan dag ${S.ord[0].due+1} (+5).`:`📜 Leverera dina ${S.ord.length} beställningar innan de går ut (+5 var). Den första går ut dag ${Math.min(...S.ord.map(o=>o.due))+1}.`);else if(L<3)t.push('📜 Beställningar kommer från nivå 3. Varje levererad beställning ger +5.');else t.push('📜 Nya beställningar kommer snart. Varje levererad ger +5.');
 if(S.con)t.push(`✍️ Leverera ${S.con.n} ${item(S.con.k)[1].toLowerCase()} till ${S.con.w} varje dag (+2 per dag, −5 om du missar).`);else if(S.offer)t.push('✍️ Du har ett erbjudande om kontrakt. Varje dag du levererar ger +2.');else if(L<6)t.push('✍️ Kontrakt kommer från nivå 6 och ger +2 per dag.');
 t.push(L<4?'🚨 Från nivå 4 dyker akuta uppdrag upp. Hjälp grannen i tid (+3).':S.urg?'🚨 En granne behöver hjälp just nu! Titta på gårdsvyn (+3).':'🚨 Hjälp grannarna när akuta uppdrag dyker upp på gårdsvyn (+3).');
 if(L>=5)t.push(S.an.length>=5?(S.school===day()?'🏫 Skolklassen har varit här idag. Ta emot en ny i morgon (+1).':'🏫 Ta emot en skolklass under Erbjudanden (+1).'):'🏫 Skaffa 5 djur så kan du ta emot skolklasser (+1).');
 t.push(S.e>=2?'🎉 Ordna evenemang som bröllop och konferenser under Hem (+2).':'🎉 Som herrgård kan du ordna evenemang (+2).');
 if(S.b.fshop)t.push('🏪 Håll gårdsbutiken full med varor så kunderna blir nöjda.');
 return t}
function repCard(){const log=(S.repLog||[]).map(l=>`<li><b class="${l[1]>0?'p':'n'}">${l[1]>0?'+':''}${l[1]}</b> ${l[2]||'Ryktet ändrades'} · dag ${l[0]}</li>`).join('');
 return `<div class="card"><h2>⭐ Gårdens rykte</h2><button class="repbtn" onclick="repOpen=!repOpen;render()">${repStars()} <b>${S.rep}/100</b><small>${repOpen?'Tryck för att stänga':'Tryck för tips om hur du höjer ryktet'}</small></button>
 ${repOpen?`<div class="how" style="color:var(--ink);background:#3a2a1a0d"><b>Så höjer du ryktet</b><ul>${repTips().map(x=>`<li>${x}</li>`).join('')}</ul>${log?`<b>Senaste ändringarna</b><ul class="replog">${log}</ul>`:''}<b>Därför lönar det sig</b><p style="margin:4px 0 0">Bra rykte ger fler beställningar samtidigt, bättre betalt för dem, och fler gäster i caféet. Från rykte 70 kan du flytta till slott och från 80 bli gods.</p></div>`:''}</div>`}
const _qR=V.quest;V.quest=()=>_qR().replace(/<div class="card"><h2>⭐ Gårdens rykte<\/h2>.*?<\/div><\/div><\/div>/s,repCard());
