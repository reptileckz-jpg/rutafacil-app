/* 86 · cierre de caja con faltante: ajustar a lo contado */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let e0=await p.evaluate(()=>{S.role='admin';var e=cajaEsp();S.cajaCnt=String(r2(e-50));var d=document.createElement('button');d.dataset.act='cajacierre';document.body.appendChild(d);d.click();return e});
await p.waitForTimeout(200);
let cf=await p.evaluate(()=>{var c=JSON.stringify(S.confirm||null);var d=document.createElement('button');d.dataset.act='confok';document.body.appendChild(d);d.click();return c});console.log('confirm',cf&&cf.slice(0,200));
await p.waitForTimeout(300);
let r=await p.evaluate(()=>({m:S.modal&&S.modal.t,b:S.modal&&JSON.stringify(S.modal.b)}));
ok(/Faltan \$50/.test(r.m||''),'pregunta qué pasó',r);
await p.evaluate(()=>{var d=document.createElement('button');d.dataset.act='cajaaj86';document.body.appendChild(d);d.click()});
let e1=await p.evaluate(()=>cajaEsp());
ok(Math.abs(e1-(e0-50))<0.01,'la caja queda en lo contado',{e0,e1});
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
