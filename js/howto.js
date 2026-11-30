// Farm-Olsson – tryck på en vara i en beställning för att se hur du får tag i den.
function howTo(k){const [t,x]=k.split(':'),it=item(k),L=lvl(),lv=n=>L<n?` Det låses upp på nivå ${n}, du är på nivå ${L}.`:'',bld=b=>S.b[b]?'':` Du behöver bygga ${B[b][1].toLowerCase()} först.`,have0=have(k)?` Du har ${have(k)} i förråden.`:'';
 let h;if(t=='c')h=`Odla ${C[x][1].toLowerCase()} på fälten. Den kan sås på ${seasonNames(SE[x]||[0,1,2])}.${lv(C[x][5])}`;
 else if(t=='g')h=`Odla ${G[x][1].toLowerCase()} i växthuset.${bld('gh')}${lv(G[x][5])}`;
 else if(t=='a')h=`Samla in från ${PL[x]?PL[x][1]:'djuren'}. Tryck på djuret när det är klart.${S.an.some(a=>a.k==x)?'':` Köp ${A[x][1].toLowerCase()} i Butiken först.`}`;
 else if(t=='o')h=`Brygg ${O[x][1].toLowerCase()} i bryggeriet MicroOlsson. Det behövs ${O[x][2]} säd, som du får av vete (1 säd) och majs (4 säd).${bld('brew')}${lv(O[x][5])} Du har ${S.grain||0} säd.${x=='jul'?' Julöl säljs för dubbelt pris på vintern.':''}`;
 else if(KR[x])h=`Laga ${K[x][1].toLowerCase()} i gårdsköket av ${Object.keys(KR[x][0]).map(i=>KR[x][0][i]+' '+ingName(i)).join(' och ')}.${bld('kitchen')}${lv(KL[x])}`;
 else h={apple:'Plocka äpplen i fruktträdgården.',pear:'Plocka päron i fruktträdgården.',cherry:'Plocka körsbär i fruktträdgården.',honey:'Skörda honung i bikuporna.',fish:'Fiska vid fiskesjön.',vilt:'Jaga i skogen på hösten och vintern (nivå 7).',rondo:'Skörda Rondo-druvor i vinodlingen.',solaris:'Skörda Solaris-druvor i vinodlingen.',wine:'Vin kommer från Vingården i godset.'}[x]||'Den här varan tillverkas på gården.';
 return `${it[0]} <b>${it[1]}</b>: ${h}${have0}`}
