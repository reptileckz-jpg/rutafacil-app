/* 86 · cargó gasolina y la aguja no subió: aviso urgente al dueño */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='rep';var v=vehHoy();v.capL=80;S.cierre.tankIni='3/4';S.cierre.tank='3/4';S.recs=[{litros:25.5,total:600}];S.avPrecio=[];S.cierre.sent=true;render();var a=S.avPrecio.filter(x=>/cargó 25.5 litros/.test(x)).length;S.cierre.tank='Lleno';S.cierre.tq86s=0;S.avPrecio=[];render();return {a,b:S.avPrecio.filter(x=>/cargó/.test(x)).length}});
ok(r.a===1&&r.b===0,'aviso solo si la aguja no subió',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
