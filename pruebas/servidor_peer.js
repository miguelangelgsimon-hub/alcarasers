// Servidor PeerJS local para las pruebas (npm i peer). Uso: node servidor_peer.js <puerto> <carpeta node_modules>
const {PeerServer}=require(require('path').join(process.argv[3],'peer'));PeerServer({port:+process.argv[2],path:'/',host:'127.0.0.1'},()=>console.log('listo'));
