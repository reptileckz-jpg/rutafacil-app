/* 81 · con transferencias: no sale "El efectivo del chofer no cuadra" y sí sale "más gastos que lo cobrado en efectivo" */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{var c=S.stops[0].c;S.log.push({c:c,R:0,M:0,V:0,total:700,pago:700,abono:0,trans:700,pr:260,pm:18,h:'10:00'});S.gch=S.gch||[];S.gch.push({t:'Otro',m:650,n:'x'});var R=cuentasRevisar();var x=R.filter(z=>z.n0==='Efectivo del chofer = cobrado − sus gastos'||z.n==='El efectivo del chofer no cuadra')[0];return {x:x&&{ok:x.ok,det:x.det}}});
ok(r.x&&r.x.ok,'"El efectivo del chofer" cuadra con una transferencia',r);
r=await p.evaluate(()=>{S.role='rep';S.chofHoy=1;S.cierre.sent=true;S.cierre.g79=0;S.avPrecio=[];u79Cierre();return S.avPrecio.filter(x=>/más gastos/.test(x))});
ok(r.length===1&&/\$0/.test(r[0]),'URGENTE: más gastos ($650) que lo cobrado en efectivo ($0)',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
