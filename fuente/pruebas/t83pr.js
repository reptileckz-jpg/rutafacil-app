/* 83 · el chofer ve su préstamo y le llega aviso */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{var c=S.choferes.filter(x=>x.puesto==='chofer')[0];S.role='admin';S.encOn=false;S.rutaAv={};S.prest39=[{id:1,ch:c.id,m:600,f:iso(TODAY),forma:'sueldo',n:2,cuota:300,abonos:[]}];render();
 var av=(S.rutaAv[c.id]||[]).slice();S.role='rep';S.chofHoy=c.id;S.pinOk[pinKey()]=true;S.tab.rep='ruta';render();var e=document.querySelector('[data-x="pr83"]');return {av:av,t:e?e.innerText:''}});
ok(r.av.length===1&&/600/.test(r.av[0]),'le llega aviso del préstamo',r.av);
ok(/debes \$600/.test(r.t)&&/300 por semana/.test(r.t),'en su Ruta ve cuánto debe',r.t);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
