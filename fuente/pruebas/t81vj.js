/* 81 · un viaje de carga asignado: el primer "Iniciar reparto" avisa, el segundo deja salir */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='rep';S.chofHoy=1;S.vws=[{quien:1,asignado:true,started:false,k:'listo',par:[]}];var t=document.createElement('button');t.dataset.act='iniciar';t.id='x81';
var hits=[];var h=function(e){if(e.target===t)hits.push(chofViajePend(1))};t.addEventListener('click',h);
t.click();t.click();t.removeEventListener('click',h);return {hits,fuera:chofViajePend(1)}});
await p.waitForTimeout(50);const err=await p.evaluate(()=>S.salida.err);
ok(r.hits[0]===true&&/Tienes un viaje de carga asignado/.test(err||''),'primer toque: avisa del viaje',{r,err});
ok(r.hits[1]===false,'segundo toque: el viaje ya no lo detiene',r);
ok(r.fuera===true,'fuera del botón el viaje sigue pendiente',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
