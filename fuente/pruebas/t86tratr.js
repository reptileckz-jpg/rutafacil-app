/* 86 · 175+182 · "No llegó" con folio: se le cobra al chofer; las que se quedaron sin cobrar se cobran una vez */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));let nd=0;p.on('dialog',d=>{(/Seguro/.test(d.message())?d.accept():d.dismiss())});await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(async()=>{S.role='admin';var ch=S.choferes.filter(z=>z.puesto==='chofer')[0];S.bancoMov=S.bancoMov||[];
 S.bancoMov.push({t:'Transferencia',m:450,n:S.cli[0].n+' · '+ch.n+' · folio …4827',folio86:'4827',f:iso(TODAY),pend79:'no',conf79:{f:'2020-01-01'}});var f0=S.faltantes.length;render();render();
 return {F:S.faltantes.slice(f0).map(f=>[f.ch,f.m]),ch:ch.id}});
ok(r.F.length===1&&r.F[0][0]===r.ch&&r.F[0][1]===450,'la que se quedó sin cobrar se le cobra una vez al chofer',r);
r=await p.evaluate(async()=>{var ch=S.choferes.filter(z=>z.puesto==='chofer')[0];S.bancoMov.push({t:'Transferencia',m:300,n:S.cli[0].n+' · folio …1111 · '+ch.n,folio86:'1111',f:iso(TODAY),pend79:1});var i=S.bancoMov.length-1;var f0=S.faltantes.length;
 render();var bt=document.createElement('button');bt.dataset.act='tr79no';bt.dataset.i=i;document.body.appendChild(bt);bt.click();await new Promise(r=>setTimeout(r,60));return {F:S.faltantes.slice(f0).map(f=>[f.ch,f.m]),ch:ch.id}});
ok(r.F.length===1&&r.F[0][1]===300,'"No llegó" → cobrárselo al chofer ya crea el faltante',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
