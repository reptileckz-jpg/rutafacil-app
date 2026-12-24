/* 82 · una multa pagada por el negocio sí baja la ganancia del Cuadre; el taller no */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{var d=iso(TODAY);var a=cuadreDia121(d).op;S.gastos.push({t:'Vehículo: Multa',m:500,n:'x',f:d});var b=cuadreDia121(d).op;S.gastos.push({t:'Vehículo: Taller',m:300,n:'y',f:d});var c=cuadreDia121(d).op;return {a:a,b:b,c:c}});
ok(Math.abs(r.b-r.a-500)<0.01&&Math.abs(r.c-r.b)<0.01,'la multa suma $500 a gastos de operación; el taller no',r);
r=await p.evaluate(()=>({m:MANT121.test('Vehículo: Multa'),t:MANT121.test('Vehículo: Taller')}));
ok(!r.m&&r.t,'multa ya no es mantenimiento; taller sí',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
