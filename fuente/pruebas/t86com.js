/* 86 · la comisión de un abono no cambia cuando cambia el precio de hoy */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{var c={sz:{tipo:'base',base:1200,comC:10,comK:1}};S.precio.R=280;var l={R:1,M:0,total:280,pago:280,abono:100,pr:280};var a=comDeLog(c,l);S.precio.R=450;var b2=comDeLog(c,l);
 var l2={R:0,M:0,total:0,pago:0,abono:100,prR86:280};var x=comDeLog(c,l2);S.precio.R=600;var y=comDeLog(c,l2);return {a,b2,x,y}});
ok(r.a===r.b2,'con venta: la comisión no cambia al subir el precio',r);ok(r.x===r.y&&r.x===3.57,'solo abono: queda fija con el precio de ese día',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
