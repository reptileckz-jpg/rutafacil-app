/* 86 · el día del viaje de carga no es falta */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{var c=S.choferes.filter(x=>!x.baja&&x.id!==ADM85)[0];var f=iso(new Date(TODAY.getTime()-2*864e5));var a=encHoy86(c.id,f);S.vjHist.unshift({f:f,quien:c.n,cajas:40});return {f,antes:!a,despues:!encHoy86(c.id,f)}});
ok(r.sin||(r.antes&&!r.despues),'el día del viaje ya no sale como falta',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
