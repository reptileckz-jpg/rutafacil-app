/* 86 · 204 · vuelta 2: una parada no apunta a la venta de otro cliente */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const r=await p.evaluate(()=>{S.role='rep';var a=S.cli[0].id,b2=S.cli[1].id;S.stops=[{c:a,done:true,logI:0},{c:b2,done:true,logI:0}];S.log=[{c:b2,R:2,total:900}];logI86();return S.stops.map(s=>s.logI)});
ok(r[0]===null&&r[1]===0,'la parada de la vuelta 1 ya no apunta a la venta de la vuelta 2',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
