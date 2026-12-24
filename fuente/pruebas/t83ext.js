/* 83 · "Cargó más en bodega" solo de ese chofer */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{var ch=S.choferes.filter(c=>c.puesto==='chofer');S.role='admin';S.extras=[{R:2,M:0,ch83:ch[0].id,f83:iso(TODAY)},{R:2,M:10,ch83:ch[1].id,f83:iso(TODAY)}];S.chofHoy=ch[0].id;S.cierre.res=cierreRes();
 var d=document.createElement('div');d.innerHTML=cierreAdm();var t=(d.textContent||'').replace(/\s+/g,' ');var m=/Cargó más en bodega\s*([^·]*·[^k]*kg)/.exec(t);return {m:m&&m[1],n:S.extras.length}});
ok(r.m&&/^2 cajas · 0 kg/.test(r.m.trim())&&r.n===2,'solo enseña sus 2 cajas y no cambia la lista',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
