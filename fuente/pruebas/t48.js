/* 48 · "La carga de la nube tardó más de 40 segundos": el tiempo se cuenta desde que empieza cada paso, no desde que se abrió la app
   (si tardaba en escribir su usuario y contraseña, al entrar salía el error de una vez) */
const {chromium}=require('playwright');let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.addInitScript(()=>{window.__pnTest=1;var rn=Date.now.bind(Date);window.__off=0;Date.now=function(){return rn()+window.__off}});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(900);const ev=(f,a)=>p.evaluate(f,a),W=ms=>p.waitForTimeout(ms);
await ev(()=>{window.__fallo=[];falloPantalla77=function(x){window.__fallo.push(String(x&&x.msg||x&&x.message||x))};window.NB=window.NB||{};NB.on=true;NB.listo=false;NB.est='auth'});await W(1500);
await ev(()=>{NB.est='login'});await W(1200);await ev(()=>{window.__off+=300000});await W(1500);
let r=await ev(()=>window.__fallo.length);ok(r===0,'5 minutos en la pantalla para entrar: no sale error',r);
await ev(()=>{NB.est='cargando'});await W(2000);r=await ev(()=>window.__fallo.length);ok(r===0,'al tocar Entrar y empezar a cargar: no sale el error de una vez',r);
await ev(()=>{window.__off+=45000});await W(1500);r=await ev(()=>window.__fallo);ok(r.length===1&&/40 segundos \(cargando\)/.test(r[0]),'si de verdad se queda cargando más de 40 segundos: sí avisa',r);
console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
