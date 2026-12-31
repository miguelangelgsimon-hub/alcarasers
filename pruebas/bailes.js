// Bailes del ganador. Uso: node pruebas/bailes.js [capturas]
const {need,abrir,correr}=require('./comun'),out=process.argv[2];
correr(async()=>{const a=await abrir({w:667,h:360}),v=await abrir({w:360,h:667}),p=await a.pag(),V=await v.pag();for(const q of[p,V])await q.click('#skipT');
 const r=await p.evaluate(()=>{const b=tenis.PEOPLE.map(o=>o.b),mal=[];for(const n of b)for(let t=0;t<24;t+=.01){const D=tenis.BAILES[n](t),D2=tenis.BAILES[n](t+.01);
   for(const k of['hip','ch','hd','f1','f2','h1','h2'])if(!D[k]||D[k].length!==3||!D[k].every(Number.isFinite)||D[k][2]<.05||D[k][2]>2.1)mal.push(n+' '+k+' '+t.toFixed(2));else if(k!=='h1'&&Math.hypot(...D[k].map((x,i)=>x-D2[k][i]))>.12)mal.push(n+' salto '+k+' '+t.toFixed(2));
   const L=(x,y)=>Math.hypot(...x.map((q,i)=>q-y[i]));for(const[s,h]of[[1,'h1'],[-1,'h2']]){const l=L([D.ch[0]+s*.21,D.ch[1],D.ch[2]],D[h]);if(l>.68)mal.push(n+' brazo '+h+' '+l.toFixed(2))}
   for(const[s,f]of[[1,'f1'],[-1,'f2']]){const l=L([D.hip[0]+s*.1,D.hip[1],D.hip[2]-.04],D[f]);if(l>.93)mal.push(n+' pierna '+f+' '+l.toFixed(2))}}return{b,mal:[...new Set(mal.map(x=>x))]}});
 console.log(r.b.join(', '),r.mal.length?r.mal.length+' avisos: '+r.mal.filter((x,i)=>i%Math.ceil(r.mal.length/12)===0).join(' | '):'');need(new Set(r.b).size===6,'seis bailes distintos');
 if(out)for(let i=0;i<6;i++)for(let j=0;j<6;j++){await p.evaluate(([i,j])=>{document.querySelectorAll('.sheet').forEach(s=>s.hidden=true);const n={id:i};Object.defineProperty(n,'t',{get:()=>[.1,.45,.8,1.3,2.9,3.4][j],set(){}});document.getElementById('app').className='';tenis.fiesta(n);tenis.draw()},[i,j]);await p.screenshot({path:`${out}/b${i}${j}.png`,clip:{x:35,y:0,width:290,height:360}})}
 need(!r.mal.length,'posturas válidas y sin saltos en 24 s de cada baile');
 for(const[q,n]of[[p,'h'],[V,'v']])for(const g of[1,0]){await q.reload();await q.click('#goAI');await q.click('#next');await q.click('#play');await q.evaluate(g=>{const s=tenis.s;s.M.games=g?[2,0]:[0,2];s.M.pts=g?[3,0]:[0,3];s.S.next='award';s.S.win=g?0:1;tenis.finPunto()},g);await q.waitForTimeout(700);
  const f=await q.evaluate(()=>({id:tenis.fiesta()?.id,t:tenis.fiesta()?.t,w:tenis.s.P[tenis.s.M.over].id,tx:document.getElementById('stopT').textContent,n:tenis.PEOPLE.map(o=>o.n)}));need(f.id===f.w&&f.t>.2&&f.tx==='Gana '+f.n[f.id],`${n}: baila quien gana (${f.n[f.id]})`);if(out)await q.screenshot({path:`${out}/fin_${n}${g}.png`});
  await q.click(g?'#resume':'#quit');need(await q.evaluate(()=>tenis.fiesta()===null),'el baile acaba al '+(g?'jugar otra vez':'salir'))}
 await a.fin();await v.fin()});
