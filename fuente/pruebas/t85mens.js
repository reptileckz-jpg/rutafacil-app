/* 85 · mensualidad: pregunta caja o banco */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';S.encOn=false;var v=S.veh.find(x=>x.cred);if(!v){v=S.veh[0];v.cred={mens:3300,pagados:0,plazo:24,monto:60000,ini:iso(TODAY)}}var c0=cajaEsp(),b0=bancoSaldo(),p0=num(v.cred.pagados);
 var bt=document.createElement('button');bt.dataset.act='credpag';bt.dataset.id=v.id;bt.dataset.ok='1';document.body.appendChild(bt);bt.click();var modal=!!document.querySelector('[data-act="pay85b"]')||!!(S.modal);render();
 document.querySelector('[data-act="pay85b"]').click();return {modal,pag:num(v.cred.pagados)-p0,dc:r2(cajaEsp()-c0),db:r2(bancoSaldo()-b0),m:num(v.cred.mens)}});
ok(r.modal,'pregunta de dónde sale',r);ok(r.pag===1&&r.dc===0&&Math.abs(r.db+r.m)<0.5,'del banco: baja el banco, no la caja',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
