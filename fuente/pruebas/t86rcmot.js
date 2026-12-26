/* 86 · 214 · al recibir, la gasolina que no cabía sale marcada en rojo */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const r=await p.evaluate(()=>{var v=vehHoy();v.capL=80;S.cierre=Object.assign(S.cierre||{},{tankIni:'Lleno',tank:'Lleno',odoIni:1000,odo:1010});S.gch=[];S.recs=[{litros:10,total:240,foto:'x'}];S.rcv=S.rcv||{};S.rcv.p=3;var h=rcHTML();return /No le cabían/.test(h)});
ok(r,'"No le cabían" junto al gasto');
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
