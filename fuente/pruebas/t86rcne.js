/* 86 · recibir el cierre enseña lo que no fue efectivo */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.log=[{c:S.cli[0].id,R:1,M:0,total:450,pago:450,trans:450,abono:0},{c:S.cli[1].id,R:1,M:0,total:450,pago:0,abono:200}];var h=rcNoEfe86();return {t:/Por transferencia: \$450/.test(h),f:/Fiado: \$450/.test(h),a:/Abonos a deudas: \$200/.test(h)}});
ok(r.t&&r.f&&r.a,'transferencia, fiado y abonos',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
