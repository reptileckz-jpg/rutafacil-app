/* 86 · remate con más kg que el lote */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';S.madL=[{p:'M',q:60,f:iso(TODAY)}];S.inv.kgMaduro=Math.max(60,num(S.inv.kgMaduro));S.lt53={k:0,op:'remate',q:60,kg:90,pr:5};var a=lt53Valida();S.lt53.kg=60;var b2=lt53Valida();return {a,b2}});
ok(/no pueden ser más/.test(r.a),'90 kg de un lote de 60: no deja',r);ok(r.b2==='','60 kg sí',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
