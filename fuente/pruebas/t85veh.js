/* 85 · baja de vehículo con confirmación y reactivar */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(async()=>{S.role='admin';S.encOn=false;var v=S.veh[S.veh.length-1];S.vbaja=v.id;var bt=document.createElement('button');bt.dataset.act='vbaja';bt.dataset.id=v.id;document.body.appendChild(bt);bt.click();await new Promise(r=>setTimeout(r,60));
 var baja=!!v.baja;S.tab.admin='vehiculos';render();var card=!!document.querySelector('[data-x="vbaja85"] [data-act="vreact85"]');document.querySelector('[data-act="vreact85"]').click();return {baja,card,despues:!!v.baja}});
ok(r.baja&&r.card,'se da de baja y sale en "Dados de baja"',r);ok(!r.despues,'Reactivar lo regresa',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
