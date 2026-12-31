// Simulación rápida: % de saques y golpes dentro, y puntos ganados, por potencia, habilidad y pista. Uso: node pruebas/balance.js
const {abrir,correr}=require('./comun');correr(async()=>{const a=await abrir();
const run=async c=>{const p=await a.pag();await p.evaluate(c=>{Object.assign(tenis.cfg,{seen:true,level:c.lv,assist:2,me:0,sk:c.sk??6,court:c.court||0})},c);if(await p.isVisible('#skipT'))await p.click('#skipT');await p.click('#goAI');await p.click('#next');await p.click('#play');
 const r=await p.evaluate(c=>{const T=tenis,o={s:0,sd:0,g:0,d:0,red:0,f:0,w:0,n:0,h:0,vol:0};let w=null,ph='';T.s.P[1].sk=-1;if(c.sk===undefined)T.s.P[0].sk=-1;
  for(let i=0;i<120*1800;i++){T.tick(1/120);const s=T.s,S=s.S,q=s.P[0];if(s.hawk){o.h++;T.hawkTest(null)}
   if(s.phase==='serve'){s.M.games=[0,0];s.M.pts=s.M.pts.map(v=>v%2);if(S.server===0&&s.tm>.4)T.toss()}
   if(s.phase==='toss'&&S.server===0&&!S.sh&&s.tm>=.72){T.swipe({ang:0,pw:c.pw,bend:0});if(S.sh){o.s++;w='s'}}
   if(w&&s.phase==='rally'&&S.hitter===0&&S.bounces>=1){w==='s'?o.sd++:o.d++;w=null}
   if(s.phase==='point'&&ph!=='point'){if(w==='g'&&S.hitter===0)S.last&&S.last.m<0?o.f++:o.red++;w=null;if(S.next==='award'){o.n++;if(S.win===0)o.w++}}
   ph=s.phase;
   if(s.phase==='rally'&&S.hitter===1&&!q.pend&&i%2===0){const v=c.net&&Math.abs(q.y)<6.5,b=T.closest(q,T.path(s.ball,90),v),ts=T.lev().ts;if(b&&b.t/ts<=.17&&b.d<2.5){const dr=c.drop&&Math.random()<c.drop;T.swipe({ang:dr?0:(s.P[1].x>0?-.3:.3),pw:c.pw,bend:0,drop:dr});if(q.pend){o.g++;w='g';if(b.b<1)o.vol++}}}
   if(c.net&&s.phase==='rally'&&S.hitter===0&&!w&&S.rally>1)q.y+=6/120*(q.y<-3.5?1:0)}
  return o},c);await p.close();const pc=(x,y)=>y?Math.round(100*x/y)+'%':'-';
 console.log(JSON.stringify({...c,sk:c.sk===undefined?undefined:OP[c.sk]}).padEnd(48),`saques ${r.s} dentro ${pc(r.sd,r.s)} | golpes ${r.g} dentro ${pc(r.d,r.g)} red ${pc(r.red,r.g)} fuera ${pc(r.f,r.g)} voleas ${r.vol} | puntos ${r.n} ganados ${pc(r.w,r.n)} | halcón ${r.h}`)};
const OP=['Saque','Derecha','Revés','Voleas','Dejadas','Resto','Piernas','Efecto'],L=[];
for(const pw of[.45,.75,1])L.push({lv:2,pw});for(const court of[1,2])L.push({lv:2,pw:.75,court});for(let sk=0;sk<8;sk++)if(sk!==3&&sk!==4)L.push({lv:2,pw:.75,sk});
L.push({lv:2,pw:.75,drop:.3},{lv:2,pw:.75,drop:.3,sk:4},{lv:2,pw:.6,net:1},{lv:2,pw:.6,net:1,sk:3},{lv:0,pw:.75},{lv:1,pw:.75});
for(let i=0;i<L.length;i+=4)await Promise.all(L.slice(i,i+4).map(run));await a.fin()});
