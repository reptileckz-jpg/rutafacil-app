/* 82 · pago por día de un chofer: cuenta días con ruta, no el calendario */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{var c=S.choferes.filter(x=>x.puesto==='chofer')[0];c.sz={tipo:'dia',porDia:300};S.salida.ok=false;S.log=[];S.chofHoy=c.id;var k0=szCalc(c);
 S.rutasHist=(S.rutasHist||[]).filter(x=>+x.ch!==+c.id);var k1=szCalc(c);S.rutasHist.push({ch:c.id,f:k1.ini,log:[{R:1}]});var k2=szCalc(c);return {d1:k1.dias,p1:k1.pagar,d2:k2.dias,b2:k2.base}});
ok(r.d1===0&&r.p1===0,'sin rutas: 0 días y $0',r);ok(r.d2===1&&r.b2===300,'con una ruta: 1 día, $300',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
