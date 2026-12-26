/* 86 · 213 · al regresar de vacaciones se pide cuánto regresó el encargado */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';var ch=S.choferes[1].id;S.vacPlan={adm:S.adminYo,desde:iso(TODAY),hasta:iso(TODAY),ch:ch,efe:500,p:{cierres:true}};S.vac=S.vac||{};S.vac[S.adminYo]=true;vacTermina(false);render();
 return {campo:!!document.getElementById('vac86d'),c0:cajaEsp(),f0:S.faltantes.length}});
ok(r.campo,'pregunta cuánto regresó',r);
const r2=await p.evaluate(()=>{document.getElementById('vac86d').value='400';document.querySelector('[data-act="vac86ok"]').click();return {c:cajaEsp(),f:S.faltantes.slice(-1)[0]}});
ok(Math.abs(r.c0-r2.c-100)<0.01&&r2.f&&r2.f.m===100,'faltan $100: la caja baja 100 y se le anotan al encargado',r2);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
