/* 80 · un pago a proveedor empezado otro día vuelve a empezar (no se queda en "Confirmar pago") */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const r=await p.evaluate(()=>{var pv=provNames()[0];var x=ppSt(pv);x.m='4040';x.o='todo';var hoy=ppSt(pv).m;x.d80='2000-01-01';var y=ppSt(pv);return {hoy,m:y.m,o:y.o||null,d:y.d80===iso(TODAY)}});
ok(r.hoy==='4040','el mismo día el pago sigue donde iba',r);
ok(r.m===''&&!r.o&&r.d,'otro día: empieza desde el principio',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
