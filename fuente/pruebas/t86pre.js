/* 86 · cerrar el mayoreo sin guardar deja el precio confirmado de antes */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));let dl=[];p.on('dialog',d=>{dl.push(d.message());d.accept()});await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(async()=>{S.role='admin';S.precio.conf=null;S.precio.hist=[{f:'2026-10-20',R:420,M:20}];S.precio.R=280;S.may71={R:'',M:'',sig:'precioconf'};render();var x=document.querySelector('[data-act="may71x"]');x&&x.click();await new Promise(r=>setTimeout(r,80));return {R:S.precio.R,hay:!!x}});
ok(r.hay&&r.R===420&&dl.some(x=>/NO quedó fijo/.test(x)),'regresa a $420 y avisa',{r,dl});
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
