// Con URL_REAL=<dirección> las pruebas se hacen contra la web publicada
const {chromium}=require('playwright'),path=require('path'),http=require('http'),fs=require('fs');
exports.need=(c,m)=>{if(!c)throw new Error('FALLO: '+m);console.log('ok  '+m)};
exports.abrir=async(op={})=>{const srv=http.createServer((q,r)=>{const n=op.web?path.basename(q.url.split('?')[0])||'index.html':'index.html',f=path.resolve(__dirname,op.web?'../web':'..',n);if(!fs.existsSync(f)){r.statusCode=404;return r.end()}r.setHeader('content-type',{'.html':'text/html; charset=utf-8','.js':'text/javascript','.png':'image/png'}[path.extname(n)]||'application/json');r.end(fs.readFileSync(f))}).listen(0);
 const br=await chromium.launch(),ctx=await br.newContext({viewport:{width:op.w||844,height:op.h||390},hasTouch:true,isMobile:true});const errs=[];
 const pag=async(ini)=>{const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));if(ini)await p.addInitScript(ini);await p.goto(process.env.URL_REAL||'http://localhost:'+srv.address().port);await p.waitForFunction(()=>window.tenis&&tenis.s.P);return p};
 return{pag,errs,ctx,fin:async()=>{exports.need(!errs.length,'sin errores de JavaScript '+[...new Set(errs)].slice(0,4).join(' | '));await br.close();srv.close()}}};
exports.correr=f=>f().catch(e=>{console.error(e.message.slice(0,900));process.exit(1)});
