/* 82 · comprar el 31: el primer pago queda el último día del mes siguiente */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{var v=S.veh[0];v.cred={tasa:14,mens:12160,pagados:0,fin:445000,primer:iso(new Date(2027,1,31,12)),dia:31,plazo:48};render();return v.cred.primer});
ok(r==='2027-02-28','el primer pago queda el 28 de febrero',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
