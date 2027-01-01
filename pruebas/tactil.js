// Toques reales con el móvil en horizontal o en vertical (escena girada). Uso: node pruebas/tactil.js <h|v> [capturas]
const {need,abrir,correr}=require('./comun'),v=process.argv[2]==='v',out=process.argv[3];correr(async()=>{const a=await abrir(v?{w:390,h:844}:{}),p=await a.pag();const m=(x,y)=>v?[390-y,x]:[x,y];
if(out)await p.waitForTimeout(700),await p.screenshot({path:`${out}/gira_${process.argv[2]}.png`});
await p.click('#skipT');await p.click('#goAI');await p.click('#me4');await p.click('#next');await p.click('#play');need(await p.evaluate(()=>tenis.cfg.thumb===0&&tenis.s.P[0].id===4),'los menús responden; zurdo golpea con el pulgar izquierdo');
const c=await p.context().newCDPSession(p),T=(type,...pts)=>c.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(q=>{const[x,y]=m(q[0],q[1]);return{x,y,id:q[2]}})});
// joystick primero: la pista se deja en fase de resto para poder moverse
await p.evaluate(()=>{tenis.cfg.assist=0;tenis.s.S.server=1;tenis.s.S.wait=99;tenis.s.P[0].x=0});const x0=0,mide=async real=>{await p.evaluate(real=>{tenis.cfg.real=real;Object.assign(tenis.s.P[0],{x:0,vx:0,vy:0})},real);await T('touchStart',[700,290,1]);await T('touchMove',[620,290,1]);await p.waitForTimeout(700);const x=await p.evaluate(()=>tenis.s.P[0].x);await T('touchEnd');await p.waitForTimeout(300);return x},xs=await mide(0),x1=await mide(1);console.log('en 0,7 s: Sencillo',xs.toFixed(2),'m, Realista',x1.toFixed(2),'m');need(xs<-.8&&xs<x1,'en Realista cuesta más arrancar');need(x1<x0-.8,'el joystick desplaza al jugador hacia la izquierda de la escena');
await p.evaluate(()=>{tenis.cfg.assist=1;tenis.s.S.server=0});
let hits=0,srv=0,t0=Date.now();
while(Date.now()-t0<32000){const s=await p.evaluate(()=>{const x=tenis.s,q=x.P[0];let c=null;if(x.phase==='rally'&&x.S.hitter===1&&!q.pend)c=tenis.closest(q,tenis.path(x.ball,200),false);return{ph:x.phase,sv:x.S.server,t:x.tm,c:c&&{t:c.t/tenis.lev().ts,d:c.d}}});
 const fl=async n=>{for(let i=1;i<=5;i++){await T('touchMove',[180+n*i/5,320-100*i/5,2]);await p.waitForTimeout(12)}await T('touchEnd')};
 if(s.ph==='serve'&&s.sv===0&&s.t>.5){await T('touchStart',[180,320,2]);await p.waitForFunction(()=>tenis.s.tm>.5||tenis.s.phase!=='toss');await fl(0);await p.waitForTimeout(250);if(await p.evaluate(()=>tenis.s.phase==='rally'))srv++;if(srv===1&&out)await p.screenshot({path:`${out}/juego_${process.argv[2]}.png`})}
 else if(s.c&&s.c.t<.32&&s.c.d<2.4){await T('touchStart',[180,320,2]);await fl(20);await p.waitForTimeout(250);if(await p.evaluate(()=>tenis.s.S.hitter===0))hits++}else await p.waitForTimeout(12)}
console.log('saques',srv,'golpes',hits);need(srv>0&&hits>0,'saque y golpeo con el dedo');await a.fin()});
