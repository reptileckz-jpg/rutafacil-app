/* 86 · gasto fijo atrasado varios meses: dice cuántos se deben y paga uno a la vez */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message+' '+String(e.stack).slice(0,600)));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';var d=new Date(TODAY.getTime());d.setMonth(d.getMonth()-4);S.fijos=[{n:'Renta prueba',m:1500,frec:'mensual',dia:TODAY.getDate()===1?2:1,pag:iso(d)}];var f=S.fijos[0];return {n:fijoAtras86(f).length}});
ok(r.n>=3,'cuenta los meses atrasados',r);
r=await p.evaluate(async()=>{var f=S.fijos[0],n0=fijoAtras86(f).length,g0=S.gastos.length;var bt=document.createElement('button');bt.dataset.act='fijopag';bt.dataset.i='0';document.body.appendChild(bt);bt.click();await new Promise(r=>setTimeout(r,300));
 if(S.confirm){var o=document.querySelector('[data-act="confok"]');if(o){o.click();await new Promise(r=>setTimeout(r,300))}}
 if(S.modal){var bs=document.querySelectorAll('.modal [data-act], [data-act^="fp"]');}
 return {n0,n1:fijoAtras86(f).length,g:S.gastos.slice(g0).map(x=>x.n+' '+x.m)}});
ok(r.n1===r.n0-1&&r.g.length===1,'paga solo uno y los demás siguen',r);
r=await p.evaluate(async()=>{var f=S.fijos[0],n0=fijoAtras86(f).length,g0=S.gastos.length;var bt=document.createElement('button');bt.dataset.act='fijopag84b';bt.dataset.i='0';document.body.appendChild(bt);bt.click();await new Promise(r=>setTimeout(r,200));
 return {n0,n1:fijoAtras86(f).length,g:S.gastos.slice(g0).map(x=>x.n+' '+x.m)}});
ok(r.n1===r.n0-1&&r.g.length===1&&/\(/.test(r.g[0]),'"Pagar del banco" también paga solo el más viejo y dice de qué mes',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
