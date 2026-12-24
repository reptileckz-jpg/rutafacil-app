/* 85 · "Morosos" incluye al que hoy debe y ya se pasó de su plazo, aunque antes pagara rápido */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{var c=S.cli.find(x=>x.cred>0);c.tag='Paga rápido';c.credDesde=iso(new Date(TODAY.getTime()-30*864e5));c.prom91=null;var g=S.cliF;S.cliF='morosos';var L=cliLista();S.cliF=g;return {e:est91(c),en:L.indexOf(c)>-1}});
ok(r.e!=='ve'&&r.en,'el que debe con plazo vencido sale en Morosos',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
