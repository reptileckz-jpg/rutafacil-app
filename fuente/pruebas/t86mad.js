/* 86 · maduración: clima, método y temperatura máxima cuentan */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.lotes=[];S.lf=S.lf||{};S.lf.clima='Soleado';S.lf.met='Carburo';var a=estFor('R',24);S.lf.clima='Frío';var b2=estFor('R',24);S.lf.met='Sin carburo';var c=estFor('R',24);var d=estFor('R',60),e=estFor('R',45);return {a,b:b2,c,d,e}});
ok(r.a<r.b&&r.b<r.c&&r.d===r.e,'clima y método cambian las horas; 60 °C = 45 °C',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
