// Exactitud del bote: compara el motor (120 pasos/s) con la misma física a 7.680 pasos/s, y comprueba el fallo dentro/fuera
const {need,abrir,correr}=require('./comun');correr(async()=>{const a=await abrir(),p=await a.pag();
const r=await p.evaluate(()=>{const T=tenis,K=T.K,e=[],mal=[];let cerca=0;
 for(let i=0;i<3000;i++){const az=(Math.random()-.5)*.5,v=12+Math.random()*32,el=(Math.random()*20-2)*Math.PI/180,m=()=>({x:0,y:-12,z:1+(i%5)*.35,vx:Math.sin(az)*Math.cos(el)*v,vy:Math.cos(az)*Math.cos(el)*v,vz:Math.sin(el)*v+2,sp:(i%7)/3.5-1,ss:(i%3-1)*.5});
  const go=n=>{const b=m();for(let k=0;k<120*6*n;k++){const x=T.step(b,K.DT/n);if(x==='bounce')return b.b;if(x)return null}return null};
  const A=go(1),B=go(64);if(!A||!B)continue;const d=Math.hypot(A.x-B.x,A.y-B.y)*1000;e.push(d);
  const ma=T.margin(A.x,A.y,false,1),mb=T.margin(B.x,B.y,false,1);if(Math.abs(mb)<.15)cerca++;if((ma>=0)!==(mb>=0))mal.push(+(mb*1000).toFixed(2))}
 e.sort((x,y)=>x-y);const M=T.margin,c=[ // x, y, saque, cuadro, dentro
  [0,K.L,0,1,1],[0,K.L+.0249,0,1,1],[0,K.L+.0251,0,1,0],[K.W+.0249,5,0,1,1],[-K.W-.0251,5,0,1,0],[2,K.SB+.0249,1,1,1],[2,K.SB+.0251,1,1,0],[-.049,5,1,1,1],[-.051,5,1,1,0],[.049,5,1,-1,1],[K.W+.02,K.L+.02,0,1,0],[K.W+.017,K.L+.017,0,1,1]];
 return{n:e.length,mediana:e[e.length>>1],p99:e[Math.floor(e.length*.99)],max:e.at(-1),mal,cerca,reglas:c.map(q=>(M(q[0],q[1],!!q[2],q[3])>=0)===!!q[4])}});
console.log(JSON.stringify(r));need(r.n>1500,'muestra de botes suficiente');need(r.max<2,'error máximo del punto de bote por debajo de 2 mm');need(r.reglas.every(Boolean),'12 casos límite de línea, esquina y cuadro de saque');
await a.fin()});
