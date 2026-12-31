// Carpeta web: insignia de Netlify, manifiesto y juego sin conexión. Uso: node pruebas/web.js
const {need,abrir,correr}=require('./comun');correr(async()=>{for(const v of[0,1]){const a=await abrir(v?{w:390,h:844,web:1}:{web:1}),p=await a.pag();
await p.evaluate(()=>{const d=document.createElement('div');d.id='nl-badge-frame';d.style.cssText='position:fixed;right:0;bottom:0;width:150px;height:46px;z-index:99;background:#fff';document.body.append(d)});await p.waitForTimeout(300);
await p.click('#skipT');await p.click('#goAI');await p.click('#me4');await p.click('#next',{timeout:4000});await p.click('#play',{timeout:4000});await p.waitForTimeout(400);if(process.argv[2])await p.screenshot({path:`${process.argv[2]}/insignia${v}.png`});
await p.click('#pause',{timeout:4000});need(await p.isVisible('#stop'),(v?'vertical':'horizontal')+': la insignia no tapa los botones');
if(!v){await p.evaluate(()=>navigator.serviceWorker.ready);await p.waitForTimeout(500);await p.reload();await a.ctx.setOffline(true);await p.reload();need(await p.evaluate(()=>!!window.tenis&&!!window.Peer),'abre sin conexión');await a.ctx.setOffline(false)}
await a.fin()}});
