// Mide el modo Realista. Uso: node pruebas/realismo.js estilos | niveles 0|1
const {need,abrir,correr}=require('./comun'),parte=process.argv[2]||'estilos';
correr(async()=>{const a=await abrir(),pc=(x,y)=>y?Math.round(100*x/y):0;
const base=async c=>{const p=await a.pag();await p.evaluate(c=>{Object.assign(tenis.cfg,{seen:true,level:c.lv,assist:c.as??1,me:0,rival:c.rv??1,sk:0,court:c.court||0,real:c.real})},c);if(await p.isVisible('#skipT'))await p.click('#skipT');await p.click('#goAI');await p.click('#next');await p.click('#play');return p};
if(parte==='estilos'){ // máquina contra máquina: todos contra todos, en las tres pistas
 const p=await base({lv:1,real:1});const fis=await p.evaluate(()=>{const s=tenis.s,q=s.P[0];return{real:tenis.real()}});need(fis.real,'modo Realista activo');await p.close();
 const pares=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)pares.push([i,j]);const g=Array(6).fill(0),n=Array(6).fill(0),tot={golpes:0,puntos:0,red:Array(6).fill(0),slice:0,min:1,media:0,mm:0},larg=[];
 const run=async([i,j])=>{const p=await base({lv:1,real:1,court:(i+j)%3});const r=await p.evaluate(([i,j])=>{const s=tenis.s,o={w:[0,0],n:0,r:[],min:1,sum:0,red:[0,0]};s.P[0].ai=true;s.P[0].id=i;s.P[1].id=j;s.P.forEach(p=>p.sk=-1);let ph='';const sub=[0,0];
   for(let k=0;k<120*1500;k++){tenis.tick(1/120);const s=tenis.s;if(s.hawk)tenis.hawkTest(null);if(s.phase==='serve'){s.M.games=[0,0];s.M.pts=s.M.pts.map(v=>v%2)}s.P.forEach((p,q)=>{if(p.net)sub[q]=1});
    if(s.phase==='point'&&ph!=='point'&&s.S.next==='award'){o.n++;o.w[s.S.win]++;o.r.push(s.S.rally);const e=Math.min(s.P[0].st,s.P[1].st);o.min=Math.min(o.min,e);o.sum+=e;sub.forEach((v,q)=>{o.red[q]+=v;sub[q]=0})}ph=s.phase}return o},[i,j]);await p.close();
   g[i]+=r.w[0];g[j]+=r.w[1];n[i]+=r.n;n[j]+=r.n;tot.red[i]+=r.red[0];tot.red[j]+=r.red[1];tot.min=Math.min(tot.min,r.min);tot.media+=r.sum;tot.mm+=r.n;larg.push(...r.r)};
 for(let i=0;i<15;i+=4)await Promise.all(pares.slice(i,i+4).map(run));larg.sort((x,y)=>x-y);
 console.log('puntos ganados %:',['Guille','Mario','María','Laura','Sergi','Miguel'].map((m,i)=>`${m} ${pc(g[i],n[i])} (red ${pc(tot.red[i],n[i])})`).join(' | '));
 console.log(`intercambio: mediana ${larg[larg.length>>1]}, p90 ${larg[Math.floor(larg.length*.9)]} | energía al acabar el punto: media ${(tot.media/tot.mm).toFixed(2)}, mínima ${tot.min.toFixed(2)} | ${tot.mm} puntos`);
 need(g.every((v,i)=>Math.abs(v/n[i]-.5)<.08),'ningún estilo gana o pierde por más de 8 puntos porcentuales');need(tot.red[5]/n[5]>.3&&tot.red[1]===0,'Miguel sube a la red y Mario no')}
else{const L=[],real=+process.argv[3]||0,tt={};for(const lv of[0,1,2])for(const rv of[1,2,3,4,5])L.push({lv,real,rv,court:rv%3});
 const run=async c=>{const p=await base(c);const r=await p.evaluate(()=>{const T=tenis,o={n:0,w:0,g:0,d:0,no:0,min:1};let ph='',w=0;T.s.P.forEach(p=>p.sk=-1);
   for(let i=0;i<120*1100;i++){T.tick(1/120);const s=T.s,S=s.S,q=s.P[0];if(s.hawk)T.hawkTest(null);if(s.phase==='serve'){s.M.games=[0,0];s.M.pts=s.M.pts.map(v=>v%2);if(S.server===0&&s.tm>.4)T.toss()}
    if(s.phase==='toss'&&S.server===0&&!S.sh&&s.tm>=.72)T.swipe({ang:(Math.random()-.5)*.4,pw:.6,bend:0});
    if(w&&S.hitter===0&&S.bounces>=1){o.d++;w=0}if(s.phase==='point'&&ph!=='point'){w=0;if(S.next==='award'){o.n++;if(S.win===0)o.w++;o.min=Math.min(o.min,q.st)}}ph=s.phase;
    if(s.phase==='rally'&&S.hitter===1&&!q.pend&&i%2===0){const b=T.closest(q,T.path(s.ball,90),false);if(b&&b.t/T.lev().ts<=.17&&b.d<2.5){T.swipe({ang:s.P[1].x>0?-.3:.3,pw:.7,bend:0});if(q.pend){o.g++;w=1}}}}return o});await p.close();
  const t=tt[c.lv]=tt[c.lv]||{n:0,w:0,min:1,r:[]};t.n+=r.n;t.w+=r.w;t.min=Math.min(t.min,r.min);t.r[c.rv-1]=pc(r.w,r.n)};
 for(let i=0;i<L.length;i+=3)await Promise.all(L.slice(i,i+3).map(run));
 const q=[0,1,2].map(l=>{const t=tt[l];console.log(['Fácil','Medio','Difícil'][l].padEnd(8),real?'Realista':'Sencillo',`| gana ${pc(t.w,t.n)} % de ${t.n} puntos | por rival (Mario, María, Laura, Sergi, Miguel): ${t.r.join(', ')} | energía mínima ${t.min.toFixed(2)}`);return t.w/t.n});need(q[2]<q[1]-.05&&q[2]<q[0]-.05,'«Difícil» cuesta más que los otros dos')}
await a.fin()});
