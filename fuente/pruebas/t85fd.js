/* 85 · pagar fijo con dinero del dueño y Regresar no deja dinero ni deuda */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(async()=>{S.role='admin';S.encOn=false;var c0=cajaEsp();S.aportes.push({t:'Ajuste',m:-c0,f:iso(TODAY)});var a0=S.aportes.length,g0=S.gastos.length;
 S.pendFalta={falta:850,ds:{act:'fijopag',i:'0'}};S.modal='falta';var x=document.createElement('button');x.dataset.act='faltdueno';document.body.appendChild(x);x.click();x.remove();
 await new Promise(r=>setTimeout(r,120));var conf=!!S.confirm;S.confirm=null;S.modal=null;render();await new Promise(r=>setTimeout(r,80));render();
 return {conf,ap:S.aportes.length-a0,g:S.gastos.length-g0,caja:r2(cajaEsp())}});
ok(r.ap===0&&r.g===0&&Math.abs(r.caja)<0.5,'al regresar no queda dinero ni deuda',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
