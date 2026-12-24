/* 85 · abono de cliente por transferencia entra al banco, no a la caja */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(async()=>{S.role='admin';var c=S.cli.find(x=>x.cred>100);var c0=cajaEsp(),b0=bancoSaldo(),d0=c.cred;S.wz={k:'abc',d:{id:c.id,m:'100',forma85:'trans'},i:0};
 var bt=document.createElement('button');bt.dataset.act='wz55si';document.body.appendChild(bt);bt.click();await new Promise(r=>setTimeout(r,150));return {dc:r2(cajaEsp()-c0),db:r2(bancoSaldo()-b0),dd:r2(d0-c.cred),pasos:WZ.abc.pasos.map(p=>typeof p.q==='string'?p.q:'f')}});
ok(r.dd===100,'baja la deuda del cliente',r);ok(r.db===100&&r.dc===0,'entra al banco, no a la caja',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
