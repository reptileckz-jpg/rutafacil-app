/* 85 · en Inicio ya no quedan animaciones que se repiten sin fin (salvo las de "cargando") */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
await p.evaluate(()=>{S.role='admin';S.tab.admin='inicio';render()});await p.waitForTimeout(300);
let r=await p.evaluate(()=>document.getAnimations().filter(a=>a.effect.getComputedTiming().iterations===Infinity&&!/spin|load|gira|rot/i.test(a.animationName||'')).map(a=>a.animationName));
ok(r.length===0,'sin animaciones sin fin en Inicio',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
