/* 84 · servicio con costo sale de la caja */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(async()=>{S.role='admin';var v=S.veh[0];var c0=cajaEsp();S.mf={vid:v.id,tipo:'Llantas',km:String(v.odo),costo:'14000',chk:{}};
 var bt=document.createElement('button');bt.dataset.act='mfsave';document.body.appendChild(bt);bt.click();await new Promise(r=>setTimeout(r,120));return {d:r2(c0-cajaEsp()),srv:(v.serv||[]).length,g:S.gastos.filter(g=>g.srv84).length}});
ok(r.d===14000&&r.g===1&&r.srv>0,'sale $14,000 de la caja y queda en la ficha',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
