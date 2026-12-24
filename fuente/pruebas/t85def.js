/* 85 · vehículo de gasolina sin DEF */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.veh[0].def=true;var F=S.veh.find(v=>/Di/.test(v.comb));render();return {g:!!S.veh[0].def,d:!!(F&&F.def)}});
ok(!r.g&&r.d,'el de gasolina ya no usa DEF; el diésel sí',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
