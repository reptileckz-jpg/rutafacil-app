/* 86 · 162 · al recibir el cierre, la vacía de una venta rápida que no regresó se pide (ya no dice "Todo cuadra" a secas) */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const r=await p.evaluate(()=>{S.role='admin';var ch=+S.chofHoy;S.rcv={p:3,E:''};var a=rcHTML();S.vacRap86=[{ch:ch,f:iso(TODAY),n:1}];var b=rcHTML();S.vacRap86=[{ch:ch+99,f:iso(TODAY),n:1}];var c=rcHTML();S.rcv=null;S.vacRap86=[];return {a:/vr86rc/.test(a),b:/Pídele 1 caja vacía/.test(b),c:/vr86rc/.test(c)}});
ok(!r.a&&r.b,'con una venta rápida sin vacía, recibir el cierre la pide',r);
ok(!r.c,'la de otro chofer no sale',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
