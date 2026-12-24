/* 85 · borrar datos de prueba: la baja se queda, los fijos quedan sin pagar, los meses se abren */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(async()=>{S.role='admin';var c=S.choferes.filter(x=>x.puesto==='chofer')[0];c.baja118=iso(TODAY);c.finiq118=iso(TODAY);S.fijos[0].pag=iso(TODAY);S.mesCerr=['2026-09'];borrarPrueba();await new Promise(r=>setTimeout(r,300));
 return {b:c.baja118,f:c.finiq118,pag:S.fijos.filter(f=>f.pag).length,mc:S.mesCerr.length}});
ok(!!r.b&&!!r.f,'la baja y el finiquito se quedan',r);ok(r.pag===0&&r.mc===0,'gastos fijos sin pagar y meses abiertos',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
