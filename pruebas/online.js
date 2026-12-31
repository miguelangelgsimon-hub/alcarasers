// Dos móviles en una sala simulada con retardo. Uso: node pruebas/online.js <retardo ms> [segundos] [capturas]
// Con WEB=nube usa el servidor público de PeerJS. Con WEB=<puerto> prueba la carpeta web con conexión WebRTC real y un servidor PeerJS local en ese puerto (sin retardo añadido)
const {need,abrir,correr}=require('./comun'),[lat,secs,out]=[+process.argv[2]||80,+process.argv[3]||50,process.argv[4]];
const falso=lat=>{const id=Math.random().toString(36).slice(2),nap=f=>setTimeout(f,lat+Math.random()*lat*.4);
 window.claude={use:async n=>n!=='room'?null:{join:async name=>{const ch=new BroadcastChannel(name),ot=new Map(),cb=[];let me={},t=null,q=null;
  const send=()=>{if(t)return;t=setTimeout(()=>{t=null;const m=JSON.stringify(me);if(m.length>4096)throw new Error('presencia > 4 KiB');nap(()=>ch.postMessage({id,p:JSON.parse(m)}))},33)};
  const fire=()=>{if(q)return;q=requestAnimationFrame(()=>{q=null;const l=[{peer:id,sameTab:true,presence:me},...[...ot].map(([peer,presence])=>({peer,sameTab:false,presence}))];cb.forEach(f=>f({peers:l}))})};
  ch.onmessage=e=>{const m=e.data;if(m.hi){send();return}if(m.bye){ot.delete(m.id);return fire()}ot.set(m.id,m.p);fire()};ch.postMessage({hi:1});
  return{name,presence:async o=>{for(const k in o)o[k]===null?delete me[k]:me[k]=o[k];send();fire()},onPeers:f=>{cb.push(f);fire();return()=>cb.splice(cb.indexOf(f),1)},leave:async()=>{ch.postMessage({bye:1,id});ch.close()}}}}}};
correr(async()=>{const web=process.env.WEB==='nube'?'nube':+process.env.WEB,a=await abrir({web:!!web}),ini=web==='nube'?'0':web?`window.PEER_CONF={host:'127.0.0.1',port:${web},path:'/',secure:false,config:{iceServers:[]}}`:'('+falso+')('+lat+')';const A=await a.pag(ini),B=await a.pag(ini);
for(const[p,me,sk,c]of[[A,0,1,1],[B,4,7,0]]){await p.click('#skipT');await p.evaluate(([me,sk,c])=>{Object.assign(tenis.cfg,{me,sk,court:c,fmt:0,assist:2,rival:me?0:1})},[me,sk,c]);await p.click('#goNet')}
await A.click('#onNew');await A.click('#next');await A.click('#play');await B.click('#onJoin');
await A.waitForFunction(()=>/^\d{4}$/.test(document.getElementById('code').textContent));const code=await A.textContent('#code');
if(web){for(const d of code==='1111'?'2222':'1111')await B.click('#key'+d);await B.waitForFunction(()=>/no hay ningún/.test(document.getElementById('jMsg').textContent),null,{timeout:12000});need(/no hay ningún partido abierto/.test(await B.textContent('#jMsg')),'avisa si el código no existe');for(let i=0;i<4;i++)await B.click('#keyBorrar')}
for(const d of code)await B.click('#key'+d);await B.waitForSelector('#jn:not([hidden])',{timeout:12000});need(/Hierba/.test(await B.textContent('#jnSub'))&&await B.isDisabled('#jme0'),'quien se une ve la pista del creador y no puede elegir su jugador');need(await A.isHidden('#netGo'),'el creador no puede empezar hasta que el otro elija');await B.click('#jnGo');await A.waitForSelector('#netGo:not([hidden])',{timeout:8000});await B.waitForTimeout(500);if(out){await A.screenshot({path:out+'/net_crea.png'});await B.screenshot({path:out+'/net_une.png'})}
await A.click('#netGo');await B.waitForFunction(()=>tenis.s.N,null,{timeout:5000});need(true,'los dos entran con el código '+code);
need(await B.evaluate(()=>tenis.s.SF===tenis.COURTS[1]&&tenis.s.P[1].id===0&&tenis.s.P[1].sk===1),'misma pista, perfil y habilidad del rival');
const bot=async([secs])=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),t0=performance.now(),log={};let g=0,lost=0;
 while(performance.now()-t0<secs*1000&&tenis.s.M.over===null){const s=tenis.s,q=s.P[0],S=s.S;if(s.N.lost)lost++;
  if(s.phase==='point'&&!log[S.pid])log[S.pid]=[S.next,S.win,S.rally,S.last?+S.last.x.toFixed(4):null,S.last?+S.last.m.toFixed(4):null];
  if(s.phase==='serve'&&S.server===0&&s.tm>.5)tenis.toss();
  if(s.phase==='toss'&&S.server===0&&!S.sh&&s.tm>.7){tenis.swipe({ang:0,pw:.55,bend:0});g++}
  if(s.phase==='rally'&&S.hitter===1&&!q.pend){const c=tenis.closest(q,tenis.path(s.ball,90),false);if(c&&c.t/tenis.lev().ts<.19&&c.d<2.4){tenis.swipe({ang:(Math.random()-.5)*1.1,pw:.6+Math.random()*.4,bend:0});g++}}
  await W(5)}
 const s=tenis.s;return{log,g,lost,rtt:Math.round(s.N.rtt),M:JSON.parse(JSON.stringify(s.M)),pid:s.S.pid}};
if(out)setTimeout(()=>A.screenshot({path:out+'/net_juego.png'}).catch(()=>{}),9000);
const[x,y]=await Promise.all([A.evaluate(bot,[secs]),B.evaluate(bot,[secs])]);let com=0,dif=[];
for(const k in x.log)if(y.log[k]){com++;const u=x.log[k],v=y.log[k];if(u[0]!==v[0]||(u[0]==='award'&&u[1]!==1-v[1])||(u[4]!==null&&(Math.abs(u[4]-v[4])>1e-3||Math.abs(u[3]+v[3])>1e-3)))dif.push([k,u,v])}
console.log(`retardo ${lat} ms por sentido | rtt medido ${x.rtt}/${y.rtt} | puntos y faltas comunes ${com} | gestos ${x.g}/${y.g} | marcador A ${JSON.stringify(x.M.games)}${JSON.stringify(x.M.pts)} B ${JSON.stringify(y.M.games)}${JSON.stringify(y.M.pts)} | cortes ${x.lost}/${y.lost}`);
need(com>=4&&!dif.length,'mismo resultado y mismo bote en los dos móviles '+JSON.stringify(dif.slice(0,2)));need(Math.abs(x.pid-y.pid)<=1,'los dos van por el mismo punto');need(x.lost+y.lost===0,'sin cortes');
// revancha: se fuerza el final en los dos y el creador vuelve a empezar
await Promise.all([A,B].map((p,i)=>p.evaluate(i=>{const s=tenis.s;s.M.games=i?[0,2]:[2,0];s.M.pts=i?[0,3]:[3,0];s.S.next='award';s.S.win=i;tenis.hawkTest(null);s.setP=0;window.__fin=1},i)));
const viejo=await A.evaluate(()=>tenis.s.S.pid);await Promise.all([A,B].map((p,i)=>p.waitForFunction(()=>tenis.s.M.over!==null,null,{timeout:1}).catch(()=>p.evaluate(i=>{tenis.s.S.next='award';tenis.s.S.win=i;tenis.finPunto()},i))));
await A.waitForTimeout(400);await A.click('#resume');await B.waitForFunction(v=>tenis.s.M.over===null&&Math.abs(tenis.s.S.pid-v)>500,viejo,{timeout:6000});
const[x2,y2]=await Promise.all([A.evaluate(bot,[14]),B.evaluate(bot,[14])]);need(Object.keys(x2.log).length>=1&&Math.abs(x2.pid-y2.pid)<=1&&x2.pid>viejo+500||x2.pid<viejo-500,'la revancha arranca limpia en los dos');
await B.close();await A.waitForFunction(()=>tenis.s.N.lost,null,{timeout:6000});need(true,'avisa si el rival se desconecta');await a.fin()});
