/* 86 · cobrar y cancelar: aviso URGENTE al dueño */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(async()=>{S.role='rep';var ch=S.choferes.filter(c=>c.puesto==='chofer')[0];S.chofHoy=ch.id;var c=S.cli[0];S.stops=[{c:c.id,done:true,logI:0}];S.log=[{c:c.id,R:1,M:0,total:420,pago:420,abono:0}];
 var t=document.createElement('textarea');t.id='cmot';t.value='me equivoqué de cliente';document.body.appendChild(t);var bt=document.createElement('button');bt.dataset.act='cancelent';bt.dataset.i='0';bt.dataset.ok='1';document.body.appendChild(bt);bt.click();await new Promise(r=>setTimeout(r,80));
 return S.avPrecio.filter(x=>typeof x==='string'&&/^URGENTE/.test(x)&&/después de cobrarle/.test(x)).length});
ok(r===1,'al cancelar una entrega cobrada se manda URGENTE una vez',r);
r=await p.evaluate(()=>{S.role='admin';S.encOn=false;var n0=(S.faltantes||[]).length;var bt=document.createElement('button');bt.dataset.act='rcabre';document.body.appendChild(bt);window.__dlgNo=1;bt.click();bt.remove();var F=(S.faltantes||[]).slice(n0);return {n:F.length,m:F[0]&&F[0].m,res:!!cancL()[0].res86}});
ok(r.res&&r.n===1&&r.m===420,'al recibir pregunta por la entrega cancelada con cobro; si no lo devolvió se le anota',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
