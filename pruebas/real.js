// Web publicada: insignia real de Netlify, botones y apertura sin conexión. Uso: URL_REAL=<dirección> node pruebas/real.js [capturas]
const {need,abrir,correr}=require('./comun'),out=process.argv[2];correr(async()=>{for(const v of[0,1]){const a=await abrir(v?{w:390,h:844}:{}),p=await a.pag();await p.waitForTimeout(5000);
console.log(v?'vertical':'horizontal','insignia:',JSON.stringify(await p.evaluate(()=>{const e=document.getElementById('nl-badge-frame'),r=e&&e.getBoundingClientRect();return r?[r.left,r.top,r.width,r.height].map(Math.round):null})),'| elementos de Netlify:',await p.evaluate(()=>[...document.querySelectorAll('iframe,[id^=nl-]')].map(e=>e.tagName+'#'+e.id).join()));
if(out)await p.screenshot({path:`${out}/real_inicio${v}.png`});
await p.click('#skipT',{timeout:5000});await p.click('#goAI',{timeout:5000});await p.click('#me4',{timeout:5000});await p.click('#next',{timeout:5000});await p.click('#play',{timeout:5000});await p.waitForTimeout(700);if(out)await p.screenshot({path:`${out}/real_juego${v}.png`});
await p.click('#pause',{timeout:5000});need(await p.isVisible('#stop'),'menús y pausa accesibles');
if(!v){await p.evaluate(()=>navigator.serviceWorker.ready);await p.waitForTimeout(800);await p.reload();await a.ctx.setOffline(true);await p.reload();need(await p.evaluate(()=>!!window.tenis&&!!window.Peer),'abre sin conexión');await a.ctx.setOffline(false)}
await a.fin()}});
