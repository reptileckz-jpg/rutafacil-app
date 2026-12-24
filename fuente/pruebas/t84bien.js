/* 84 · bien comprado hoy sale de la caja (o del banco) */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));let n=0;p.on('dialog',d=>{n++;(n===2?d.accept():(n===1?d.accept():d.dismiss()))});await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(async()=>{S.role='admin';var c0=cajaEsp();S.bf2={tipo:'tel',plan:'Plan',n:'Celular nuevo',f:iso(TODAY),costo:'2500'};var bt=document.createElement('button');bt.dataset.act='bfsave';document.body.appendChild(bt);bt.click();await new Promise(r=>setTimeout(r,50));var d=r2(c0-cajaEsp()),nb=S.bienes.length;var u=document.createElement('button');u.dataset.act='undo';document.body.appendChild(u);u.click();await new Promise(r=>setTimeout(r,50));return {d,b:nb,du:r2(c0-cajaEsp()),bu:S.bienes.length}});
const r0u=r;ok(r.d===2500,'"de la caja": baja la caja',r);
r=await p.evaluate(()=>{var c0=cajaEsp();S.bf2={tipo:'tel',plan:'Plan',n:'Celular viejo',f:'2025-01-01',costo:'900'};var bt=document.createElement('button');bt.dataset.act='bfsave';document.body.appendChild(bt);bt.click();return {d:r2(c0-cajaEsp())}});
ok(r.d===0,'un bien que ya tenía (otra fecha) no mueve dinero ni pregunta',{r,n});
ok(r0u.du===0&&r0u.bu===r0u.b-1,'85 · Deshacer quita el bien y regresa el dinero',r0u);ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
