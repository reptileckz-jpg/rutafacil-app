/* 86 · dos vueltas: el kilometraje esperado es el doble */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='rep';var e=kmEsp154().km;var c={odoIni:1000,odo:1000+Math.round(e*1.9)};var a=km154(c);S.stops.push({c:S.cli[0].id,v2:true});var b2=km154(c);S.stops.pop();return {e,a:a&&a.t,b:b2&&b2.t}});
ok(r.a==='mas'&&r.b==='','con 2 vueltas ya no es "de más"',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
