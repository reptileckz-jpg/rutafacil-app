/* 86 · 165 · maduración no deja meter un lote con 50 °C */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const r=await p.evaluate(()=>{S.role='admin';S.inv.verdes=Math.max(10,S.inv.verdes);var n0=S.lotes.length;S.lf.prod='R';S.lf.q='2';S.lf.temp='50';var bt=document.createElement('button');bt.dataset.act='addlote';document.body.appendChild(bt);bt.click();var a=S.lotes.length-n0;S.lf.prod='R';S.lf.q='2';S.lf.temp='30';bt.click();var c=S.lotes.length-n0;return {a,c,t:S.lotes[S.lotes.length-1].temp}});
ok(r.a===0,'con 50 °C no se mete el lote',r);
ok(r.c===1&&r.t===30,'con 30 °C sí',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
