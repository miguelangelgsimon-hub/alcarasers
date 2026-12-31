// Marcador, tutorial completo (gestos programados) y ojo de halcón. Uso: node pruebas/reglas.js [carpeta de capturas]
const {need,abrir,correr}=require('./comun'),out=process.argv[2];correr(async()=>{const a=await abrir(),p=await a.pag(),foto=n=>out&&p.screenshot({path:`${out}/${n}.png`});
await p.waitForTimeout(900);await foto('primera');
const sc=await p.evaluate(()=>{const t=tenis,r={};const run=(f,seq)=>{t.cfg.fmt=f;t.newMatch();for(const c of seq)if(t.s.M.over===null)t.award(+c);return JSON.parse(JSON.stringify(t.s.M))};
 r.deuce=run(1,'00011100');r.short=run(0,'0'.repeat(12));r.s75=run(1,'00001111'.repeat(5)+'00000000');r.tb=run(1,'00001111'.repeat(6));r.tbw=run(1,'00001111'.repeat(6)+'010101010101000');r.bo3=run(2,'0'.repeat(24)+'1'.repeat(24)+'0'.repeat(24));t.cfg.fmt=0;return r});
need(sc.deuce.games[0]===1&&sc.short.over===0&&sc.s75.hist[0].join()==='7,5'&&sc.tb.tb&&sc.tbw.hist[0].join()==='7,6'&&sc.bo3.sets.join()==='2,1','marcador: iguales, corto, 7-5, desempate y tres sets');
await p.click('#doT');
const prog=[];for(let paso=0;paso<7;paso++){await p.waitForTimeout(350);await foto('tut'+paso);
 prog.push(await p.evaluate(async n=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),t0=performance.now();let g=0;
  while(tenis.s.T&&tenis.s.T.i===n&&performance.now()-t0<40000){const s=tenis.s,q=s.P[0],k=s.T.kind,h=tenis.PEOPLE[q.id].hand;
   if(k==='move'&&s.T.spot){q.x+=(s.T.spot[0]-q.x)*.1;q.y+=(s.T.spot[1]-q.y)*.1}
   if(k==='serve'){if(s.phase==='serve'&&s.tm>.4)tenis.toss();if(s.phase==='toss'&&s.tm>.68&&!s.S.sh){tenis.swipe({ang:0,pw:.4,bend:0});g++}}
   else if(s.phase==='rally'&&s.S.hitter===1&&!q.pend){const c=tenis.closest(q,tenis.path(s.ball,90),false);if(c&&c.t/tenis.lev().ts<.19&&c.d<2){tenis.swipe({ang:k==='aim'?(s.T.zone[0]<-1?-.45:.45):0,pw:.45,bend:k==='top'?-h*.7:k==='cut'?h*.7:0,drop:k==='drop'});g++}}
   await W(5)}return n+':'+g+' gestos'},paso))}
await p.waitForTimeout(300);need(await p.evaluate(()=>!tenis.s.T&&tenis.cfg.seen&&!document.getElementById('home').hidden),'tutorial completo de 7 pasos y vuelta al inicio');console.log(prog.join(' | '));
await foto('inicio');await p.click('#goAI');await foto('jugadores');await p.click('#next');await foto('pista');
const fit=await p.evaluate(()=>{const e=document.getElementById('s2');return e.scrollHeight<=e.clientHeight+1});need(fit,'la pantalla de pista y habilidad cabe sin desplazar');
for(const c of[1,2,0]){await p.click('#court'+c);await p.click('#sk'+(c+3));await p.click('#play');await p.waitForTimeout(700);await foto('pista'+c);
 need(await p.evaluate(c=>tenis.s.SF===tenis.COURTS[c]&&tenis.s.P[0].sk===c+3&&tenis.s.P[1].sk>=0,c),'pista '+c+' con una sola habilidad');
 if(c===2){ // ojo de halcón forzado: bote 14 mm fuera del fondo y luego 6 mm dentro de la lateral
  for(const [n,x,y]of[['fuera',1.2,11.885+.025+.014],['dentro',4.115+.025-.006,8]]){await p.evaluate(([x,y])=>{const m=tenis.margin(x,y,false,1),ph=[];for(let i=34;i>0;i--)ph.push([x-.02*i,y-.17*i,.0335+.045*i]);tenis.hawkTest({x,y,m,serve:false,box:1,path:ph,t:0,call:'Fuera',txt:'Punto'})},[x,y]);await p.waitForTimeout(700);await foto('halcon_vuelo_'+n);await p.waitForTimeout(2000);await foto('halcon_'+n);await p.waitForTimeout(1400)}
  need(await p.evaluate(()=>tenis.s.hawk===null),'el ojo de halcón termina solo')}
 await p.click('#pause');await p.click('#quit');await p.click('#goAI');await p.click('#next')}
await a.fin()});
