/* 86 · 175 · el folio va antes del nombre del chofer; los guardados se acomodan */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const r=await p.evaluate(()=>{S.role='admin';S.bancoMov=S.bancoMov||[];S.bancoMov.push({t:'Transferencia',m:450,n:'El Jarocho · Danu · folio …aaaa',folio86:'aaaa',pend79:1});render();var x=S.bancoMov[S.bancoMov.length-1];var q=x.n.split(' · ');return {n:x.n,ch:q[q.length-1]}});
ok(r.ch==='Danu'&&/folio …aaaa/.test(r.n),'el último pedazo vuelve a ser el chofer',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
