/* 85 · préstamo al negocio: entra a la caja, el abono sale y no acepta de más */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
const R=['Tío Beto','1000'];p.on('dialog',d=>{if(d.type()==='prompt')d.accept(R.shift());else d.accept()});await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';S.encOn=false;S.tab.admin='vehiculos';render();var c0=cajaEsp(),n0=(S.prestamos||[]).length;document.querySelector('[data-act="prnew85"]').click();render();document.querySelector('[data-act="pr85c"]').click();var c1=cajaEsp(),i=S.prestamos.length-1;render();
 var inp=document.getElementById('pra'+i);inp.value='5000';document.querySelector('[data-act="prab"][data-i="'+i+'"]').click();var na=S.prestamos[i].abonos.length;
 render();inp=document.getElementById('pra'+i);inp.value='400';document.querySelector('[data-act="prab"][data-i="'+i+'"]').click();render();document.querySelector('[data-act="pr85c"]').click();return {sube:r2(c1-c0),na,ab:S.prestamos[i].abonos.length,c2:r2(cajaEsp()-c1),n:S.prestamos.length-n0}});
ok(r.n===1&&r.sube===1000,'el préstamo entra a la caja',r);ok(r.na===0,'no acepta un abono de más',r);ok(r.ab===1&&r.c2===-400,'el abono sale de la caja',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
