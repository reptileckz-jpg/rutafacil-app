/* 86 · transferencia que no llegó: puede quedar como deuda del cliente */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));let resp=true;p.on('dialog',d=>{(resp||!/Quién no pagó/.test(d.message()))?d.accept():d.dismiss()});await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const caso=async()=>p.evaluate(async()=>{S.role='admin';var c=S.cli[0],ch=S.choferes.filter(x=>x.puesto==='chofer')[0];var d0=num(c.cred),f0=S.faltantes.length;
 S.bancoMov=S.bancoMov||[];S.bancoMov.push({f:iso(TODAY),h:'10:00',m:225,t:'Transferencia',n:c.n+' · '+ch.n,pend79:1});var i=S.bancoMov.length-1;
 var bt=document.createElement('button');bt.dataset.act='tr79no';bt.dataset.i=i;document.body.appendChild(bt);bt.click();await new Promise(r=>setTimeout(r,80));bt.remove();
 return {x:S.bancoMov[i],ft:S.faltantes.slice(f0),dc:r2(num(c.cred)-d0),fal:S.faltantes.slice(f0).filter(x=>x.ch===ch.id).map(x=>x.m)}});
let r=await caso();ok(r.dc===225&&r.fal.length===0,'el cliente no pagó: deuda del cliente, sin faltante del chofer',r);
resp=false;r=await caso();ok(r.dc===0&&r.fal[0]===225,'se le cobra al chofer como antes',r);
r=await p.evaluate(()=>{var x=(S.bancoMov||[]).filter(z=>z.cli86)[0];if(!x)return null;var T=cuadreDia121(x.f);var x2=Object.assign({},x);var c1=T.contado;x.cli86=0;var T2=cuadreDia121(x.f);x.cli86=1;return {d:r2(T2.contado-c1),m:x.m}});
ok(r&&Math.abs(r.d-r.m)<0.01,'el Cuadre la pasa de contado a crédito',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
