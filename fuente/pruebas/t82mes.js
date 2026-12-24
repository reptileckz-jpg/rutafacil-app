/* 82 · "Cerrar el mes" cuenta también los gastos con fecha f82 */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';var prev=iso(new Date(TODAY.getFullYear(),TODAY.getMonth()-1,10));var n0=S.gastos.filter(g=>mesDe(g.f||g.f82)===prev.slice(0,7)).length;
 S.gastos.push({t:'Sueldos',m:100,n:'x',f82:prev},{t:'Otro',m:50,n:'y',f:prev});var h=mesCardHTML();return {n:n0+2,h:h.replace(/<[^>]+>/g,' ')}});
ok(new RegExp(': '+r.n+' gastos').test(r.h),'cuenta los dos (con f y con f82)',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
