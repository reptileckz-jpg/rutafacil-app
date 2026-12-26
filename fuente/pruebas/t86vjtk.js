/* 86 · 200 · el viaje propone el último tanque del vehículo */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const r=await p.evaluate(()=>{var vh=vehCarga();S.tank76={};S.tank76[String(vh.id)]={t:'1/4',f:iso(TODAY)};return [tk86(vh.id),tk86(99999)]});
ok(r[0]==='1/4','propone 1/4',r);ok(r[1]==='Lleno','sin dato sigue en Lleno',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
