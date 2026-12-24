/* 84 · gasto fijo del banco; seguro con costo pregunta caja o banco */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));let resp=[];p.on('dialog',d=>{var v=resp.shift();v?d.accept():d.dismiss()});await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
resp=[true];let r=await p.evaluate(()=>{S.role='admin';S.encOn=false;var i=S.fijos.findIndex(f=>f.pag!==iso(TODAY));var b0=bancoSaldo(),c0=cajaEsp(),m=num(S.fijos[i].m);var bt=document.createElement('button');bt.dataset.act='fijopag84b';bt.dataset.i=i;document.body.appendChild(bt);bt.click();return {m,db:r2(b0-bancoSaldo()),dc:r2(c0-cajaEsp()),pag:S.fijos[i].pag===iso(TODAY)}});
ok(r.pag&&Math.abs(r.db-r.m)<0.01&&Math.abs(r.dc)<0.01,'gasto fijo pagado del banco: baja el banco, no la caja',r);
resp=[false,true];r=await p.evaluate(async()=>{var v=S.veh[0];S.vb={vid:v.id,tipo:'Seguro',fecha:iso(TODAY),costo:'9600',nota:'Póliza anual',ch:'',seg:false};var b0=bancoSaldo(),c0=cajaEsp();var bt=document.createElement('button');bt.dataset.act='vbsave';document.body.appendChild(bt);bt.click();await new Promise(r=>setTimeout(r,120));return {db:r2(b0-bancoSaldo()),dc:r2(c0-cajaEsp())}});
ok(r.db===9600&&r.dc===0,'seguro: "del banco" baja el banco',r);
resp=[true];r=await p.evaluate(async()=>{var v=S.veh[0];S.vb={vid:v.id,tipo:'Seguro',fecha:iso(TODAY),costo:'500',nota:'Endoso',ch:'',seg:false};var c0=cajaEsp();var bt=document.createElement('button');bt.dataset.act='vbsave';document.body.appendChild(bt);bt.click();await new Promise(r=>setTimeout(r,120));return {dc:r2(c0-cajaEsp())}});
ok(r.dc===500,'seguro: "de la caja" baja la caja',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
