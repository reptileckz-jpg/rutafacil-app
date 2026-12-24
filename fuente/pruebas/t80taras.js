/* 80 · contar las taras vacías corrige cuántas hay sin cambiar cuántas debería haber */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';S.pinOk[pinKey()]=true;S.popVisto={admin:iso(TODAY),cont:iso(TODAY)};S.precio.conf=iso(TODAY);S.modal=null;S.inv.vacias=4;var e0=cajasEsperadas(),t0=cajasDonde().tot;S.cj={tipo:'conteo',n:'',costo:'',fis:'12'};S.tab.admin='bodega';render();var bt=document.querySelector('[data-act="cjconteo"]');if(!bt){bt=document.createElement('button');bt.dataset.act='cjconteo';document.querySelector('main').appendChild(bt)}bt.click();return {e0,t0,v:S.inv.vacias}});
await p.waitForTimeout(100);
r=await p.evaluate((r)=>{var m=S.cajasMov[S.cajasMov.length-1];return Object.assign(r,{e1:cajasEsperadas(),t1:cajasDonde().tot,m})},r);
ok(r.v===12&&r.m&&r.m.n===8&&r.m.aj80===1,'el ajuste queda anotado (+8)',r);
ok(r.e1===r.e0,'lo que debería haber no cambia',r);
ok(r.t1===r.t0+8,'lo que hay sube 8: la diferencia baja 8',r);
r=await p.evaluate(()=>{S.cajasMov.push({t:'Ajuste por conteo',f:'2026-01-01',n:5});var a=cajasMovTot();S.cajasMov.pop();return {d:a-cajasMovTot()}});
ok(r.d===5,'los ajustes de antes (sin marca) se quedan como estaban',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
