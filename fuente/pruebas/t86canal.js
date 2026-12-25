/* 86 · Hoy por canal cuenta las dos vueltas */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{var f=iso(TODAY),ch=S.chofHoy;S.rutasHist=(S.rutasHist||[]).filter(e=>e.f!==f);S.rutasHist.push({f:f,ch:ch,parcial120:1,log:[{id:'p1',c:S.cli[0].id,R:1,total:540,pago:540}]});
 S.rutaDia80=f;S.log=[{id:'p2',c:S.cli[1].id,R:2,total:1080,pago:1080}];var L=log82Hoy();var L2=log82Hoy();return {n:L.length,t:L.reduce((a,x)=>a+x.total,0),n2:L2.length}});
ok(r.t===1620&&r.n===2&&r.n2===2,'las dos vueltas, sin repetir',r);ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
