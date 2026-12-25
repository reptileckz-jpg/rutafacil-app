/* 86 · Estadísticas por semana */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.an.tipo='semana';S.an.dia=HIST[HIST.length-3].d;var n=filtroRows().length,h=filtroCtl();var rs=resumenHTML();return {n,b:/data-p="semana" aria-pressed="true"/.test(h),f:/Semana del/.test(h),rs:rs.length>100}});
ok(r.n>=1&&r.n<=7&&r.b&&r.f&&r.rs,'semana con hasta 7 días',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
