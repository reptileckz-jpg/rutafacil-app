/* 82 · el cierre del chofer (vista del dueño) no suma los gastos de todo el negocio */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';S.gastos.push({t:'Renta',m:20000,n:'x',f:iso(TODAY)});S.gch=[{m:120,tipo:'Comida'}];S.recs=[{total:300,tipo:'Magna',litros:12}];S.cierre.res=cierreRes();var n=S.gastos.length;
 var d=document.createElement('div');d.innerHTML=cierreAdm();var t=d.innerText||d.textContent;var m=/Gastos\s*\$([\d,\.]+)/.exec(t.replace(/\s+/g,' '));return {g:m&&m[1],n:n,n2:S.gastos.length}});
ok(r.g==='420','Gastos = $420 (lo del chofer), no la renta',r);ok(r.n===r.n2,'no cambia los gastos guardados',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
