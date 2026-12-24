/* 81 · cierre con efectivo negativo: el chofer ve "No entregas dinero hoy" y entrega = lo negativo */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.log=[];S.gch=[{t:'Otro',m:650,n:'x'}];S.cierre.entrega='650';var h=efPasoHTML();var d=document.createElement('div');d.innerHTML=h;return {t:d.innerText.replace(/\s+/g,' '),inp:!!d.querySelector('#efent'),e:efEntrega(),ef:cierreRes().efectivo}});
ok(/No entregas dinero hoy/.test(r.t)&&/\$650/.test(r.t)&&!r.inp,'dice que no entrega y que le regresan $650, sin casilla',r);
ok(r.e===r.ef&&r.e<0,'lo que entrega es el negativo (el admin se lo regresa)',r);
r=await p.evaluate(()=>{S.gch=[];S.log=[{c:S.stops[0].c,R:1,M:0,V:0,total:260,pago:260,abono:0,pr:260,pm:18}];S.cierre.entrega='';var d=document.createElement('div');d.innerHTML=efPasoHTML();return {inp:!!d.querySelector('#efent'),e:efEntrega()}});
ok(r.inp&&r.e===260,'con efectivo positivo sigue igual',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
