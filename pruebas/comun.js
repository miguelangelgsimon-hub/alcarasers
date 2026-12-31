// Con URL_REAL=<dirección> las pruebas se hacen contra la web publicada
const {chromium}=require('playwright'),path=require('path'),http=require('http'),fs=require('fs');
exports.need=(c,m)=>{if(!c)throw new Error('FALLO: '+m);console.log('ok  '+m)};
exports.abrir=async(op={})=>{const srv=http.createServer(async(q,r)=>{if(q.url.startsWith('/.netlify/functions/torneo')&&op.fn){let b='';for await(const c of q)b+=c;const x=await op.fn(new Request('http://x'+q.url,{method:q.method,...(q.method==='POST'?{body:b}:{})}));r.statusCode=x.status;r.setHeader('content-type','application/json');return r.end(await x.text())}const n=op.web?path.basename(q.url.split('?')[0])||'index.html':'index.html',f=path.resolve(__dirname,op.web?'../web':'..',n);if(!fs.existsSync(f)){r.statusCode=404;return r.end()}r.setHeader('content-type',{'.html':'text/html; charset=utf-8','.js':'text/javascript','.png':'image/png'}[path.extname(n)]||'application/json');r.end(fs.readFileSync(f))}).listen(0);
 const br=await chromium.launch(),ctx=await br.newContext({viewport:{width:op.w||844,height:op.h||390},hasTouch:true,isMobile:true});const errs=[];
 const pag=async(ini)=>{const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));if(ini)await p.addInitScript(ini);await p.goto(process.env.URL_REAL||'http://localhost:'+srv.address().port);await p.waitForFunction(()=>window.tenis&&tenis.s.P);return p};
 return{pag,errs,ctx,fin:async()=>{exports.need(!errs.length,'sin errores de JavaScript '+[...new Set(errs)].slice(0,4).join(' | '));await br.close();srv.close()}}};
// Función de torneos con el servidor local de Netlify Blobs
exports.funcion=async()=>{if(process.env.URL_REAL){const m=await import('../netlify/functions/torneo.mjs');return{...m,parar(){},fn:async q=>fetch(new URL('.netlify/functions/torneo'+new URL(q.url).search,process.env.URL_REAL),{method:q.method,...(q.method==='POST'?{body:await q.text()}:{})})}}
 const {BlobsServer}=await import('@netlify/blobs/server'),{setEnvironmentContext}=await import('@netlify/blobs'),os=require('os');
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'torneo-')),s=new BlobsServer({directory:dir,token:'x',address:'127.0.0.1'});
 // El simulador no escribe de forma atómica (el servicio real sí): se le pone un turno
 let turno=Promise.resolve();const put=s.put.bind(s);s.put=r=>turno=turno.then(()=>put(r));const{port}=await s.start(),u=`http://127.0.0.1:${port}`;
 setEnvironmentContext({edgeURL:u,uncachedEdgeURL:u,siteID:'s',token:'x'});const m=await import('../netlify/functions/torneo.mjs');return{...m,fn:m.default,parar:()=>s.stop()}};
exports.correr=f=>f().catch(e=>{console.error(e.message.slice(0,900));process.exit(1)});
