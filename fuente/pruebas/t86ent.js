/* 86 · la entrega no propone más de lo que trae */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='rep';S.salida.ok=true;S.inv.reparto=3;S.inv.repartoKg=0;var c=S.cli[0];c.ped={R:4,M:30};resetDraft(c);var a=[S.d.R,S.d.M];S.inv.reparto=10;S.inv.repartoKg=50;resetDraft(c);return {a,b2:[S.d.R,S.d.M]}});
ok(r.a[0]===3&&r.a[1]===0,'trae 3 cajas y nada de macho: propone 3 y 0',r);ok(r.b2[0]===4&&r.b2[1]===30,'si alcanza, propone lo que pidió',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
