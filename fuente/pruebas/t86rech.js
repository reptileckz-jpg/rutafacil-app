/* 86 · al recibir el cierre se puede no aceptar un gasto */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.gch=[{tipo:'Otro',m:350,nota:'refacción',h:'10:00'}];S.recs=[];S.rcv=S.rcv||{};S.rcv.p=3;var h=rcHTML();var d=document.createElement('div');d.innerHTML=h;document.body.appendChild(d);var bt=d.querySelector('[data-act="rcgx86no"]');var n=(S.faltantes||[]).length;if(bt)bt.click();var f=(S.faltantes||[]).slice(n);return {hay:!!bt,f:f.map(x=>x.m+' '+x.txt),h2:/No aceptado/.test(rcHTML())}});
ok(r.hay&&r.f.length===1&&/350/.test(r.f[0])&&r.h2,'gasto no aceptado queda como faltante',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
