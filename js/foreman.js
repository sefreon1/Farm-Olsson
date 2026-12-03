// Farm-Olsson – förman som bestämmer vad som odlas på fälten: mest pengar eller det som uppdragen behöver.
W.foreman=['🧢','Förman',2500,150,'Väljer gröda på fälten när de behöver bytas (kräver drängar)',6,null];
JOBS.foreman={t:'Förmannen odlar',o:()=>[['money','💰','Mest pengar',0,'bäst betalt'],['orders','📜','För uppdragen',0,'det som beställs']]};
const _hireF=hire;hire=k=>{if(k=='foreman'&&!crewN('hand'))return tell('En förman leder drängarna på fälten. Anställ minst en dräng först.');_hireF(k)};
const cropNeed=k=>{let n=0;S.ord.forEach(o=>{n+=Math.max(0,(o.its['c:'+k]||0)-(o.got['c:'+k]||0))});if(S.con&&S.con.k=='c:'+k)n+=S.con.n*S.con.left;return n},
 cropProfit=k=>(item('c:'+k)[2]-C[k][2])/C[k][4];
function foremanPick(f){const ok=Object.keys(C).filter(k=>!cropOk(f,k)&&!(S.b.brew&&GR[k]&&false));if(!ok.length)return null;const mode=jobOf('foreman');
 if(mode!='money'){const need=ok.filter(k=>cropNeed(k)>0).sort((a,b)=>cropNeed(b)-cropNeed(a));if(need.length)return need[0];if(mode=='orders')return ok.sort((a,b)=>cropProfit(b)-cropProfit(a))[0]}
 return ok.sort((a,b)=>cropProfit(b)-cropProfit(a))[0]}
const _swF=staffWork;staffWork=()=>{_swF();if(S.e<2||!crewN('foreman')||!crewN('hand'))return;
 S.f.forEach((F,f)=>{if(F.c&&inSeason(F.c)&&!(jobOf('foreman')!='money'&&F.k==0&&cropNeed(F.c)==0&&Object.keys(C).some(k=>!cropOk(f,k)&&cropNeed(k)>0)))return;
  const k=foremanPick(f);if(k&&k!=F.c){setCrop(f,k);note(`🧢 Förmannen sår ${C[k][1].toLowerCase()} på fält ${f+1}${cropNeed(k)?' till uppdragen':''}.`)}})};
const _jsF=jobStatus;jobStatus=r=>r=='foreman'?`Bestämmer över ${S.f.length} ${S.f.length==1?'fält':'fält'}${crewN('hand')?'':' · ⚠️ inga drängar att leda'}`:_jsF(r);
HELP[1][1].forEach(r=>{if(r[1]=='Personal')r[2]+=' En förman väljer vad drängarna sår.'});
