/* 82 · reabrir un cierre solo quita los gastos de ese cierre, no los de otros días ni otros choferes */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='rep';var ch=S.choferes.filter(c=>!esAdm(c))[0].id,ot=S.choferes.filter(c=>c.id!==ch)[0];S.chofHoy=ch;_seguirOk=true;
 S.cierreReg=null;S.cierre.sent=true;S.cierre.res={reg:0,regK:0,V:0,fuel:null};S.recs=[{total:300,tipo:'Magna',litros:12}];S.gch=[{m:120,tipo:'Ponchadura'}];
 var nm=chofN(ch)+' · ';S.gastos=S.gastos.filter(g=>!g.tmp);var n0=S.gastos.length;
 S.gastos.push({t:'Gasto de ruta',m:900,n:nm+'Ponchadura',tmp:1,f82:'2027-01-30'},{t:'Combustible de reparto',m:300,n:(ot?ot.n:'Otro')+' · Magna 12 L',tmp:1,f82:'2027-01-27'});
 S.gastos.push({t:'Combustible de reparto',m:300,n:nm+'Magna 12 L',tmp:1},{t:'Gasto de ruta',m:120,n:nm+'Ponchadura',tmp:1});
 var bt=document.createElement('button');bt.dataset.act='seguir';document.body.appendChild(bt);bt.click();return n0});
await p.waitForTimeout(100);
r=await p.evaluate(n0=>({n:S.gastos.length-n0,ms:S.gastos.filter(g=>g.tmp).map(g=>g.m).sort(),sent:S.cierre.sent}),r);
ok(!r.sent,'se reabrió el cierre',r);
ok(r.n===2&&r.ms.join()==='300,900','quedan el $900 de otro día y los $300 del otro chofer; se quitan solo los $300 y $120 de este cierre',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
