/* 80 · un viaje solo de macho no inventa cajas vacías; con roatán no lleva más vacías de las que hay en la bodega */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';S.inv.vacias=12;vwNuevo(Object.keys(S.provs||{})[0]);var v=S.vw;v.par=[vwPar('M')];v.vacias=320;render();return {vac:v.vacias,caj:vwCajPars(v).length}});
ok(r.caj===0&&r.vac===0,'viaje solo de macho: 0 vacías (no 320)',r);
r=await p.evaluate(()=>{var v=S.vw;v.par=[vwPar('R')];v.vacias=320;render();return {vac:v.vacias}});
ok(r.vac===12,'viaje con roatán: no más vacías de las 12 que hay',r);
r=await p.evaluate(()=>{var v=S.vw;v.started=true;v.vacias=50;render();return {vac:v.vacias}});
ok(r.vac===50,'un viaje que ya salió no se toca',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
