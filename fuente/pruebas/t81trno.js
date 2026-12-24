/* 81 · "No llegó" la transferencia: faltante del chofer por ese monto, una sola vez */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('dialog',d=>d.accept());p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
await p.evaluate(()=>{S.popVisto={admin:iso(TODAY),cont:iso(TODAY)};S.precio.conf=iso(TODAY);S.role='admin';S.pinOk[pinKey()]=true;S.tab.admin='inicio';S.modal=null;S.bancoMov=S.bancoMov||[];S.bancoMov.push({f:iso(TODAY),h:'11:00',m:700,t:'Transferencia',n:'El Jarocho · Danu'});render();window._f0=(S.faltantes||[]).length;document.querySelector('[data-act="tr79no"]').click()});
await p.waitForTimeout(80);
let r=await p.evaluate(()=>{var c=S.choferes.filter(z=>z.n==='Danu')[0];var f=S.faltantes.slice(window._f0);return {n:f.length,f:f[0],ch:c.id,av:(S.rutaAv[c.id]||[]).slice(-1)[0]}});
ok(r.n===1&&r.f.m===700&&r.f.ch===r.ch&&r.f.desc&&r.f.pend,'faltante de $700 al chofer',r);
ok(/faltante de \$700/.test(r.av||''),'se le avisa al chofer',r);
r=await p.evaluate(()=>{render();return S.faltantes.length-window._f0});
ok(r===1,'no se duplica',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
