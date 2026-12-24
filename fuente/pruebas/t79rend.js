/* 79 · un día con gasolina imposible (0.5 km/L) no cambia el rendimiento con el que se estiman los viajes */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const r=await p.evaluate(()=>{var v=S.veh[0];var a=rendInfo(v).rend;v.hist=(v.hist||[]).concat([{d:iso(TODAY),km:20,l:40}]);var b=rendInfo(v).rend;v.hist.push({d:iso(TODAY),km:100,l:10});var c=rendInfo(v).rend;return {a,b,c,n:v.hist.length}});
ok(Math.abs(r.a-r.b)<0.001,'el día de 0.5 km/L no cuenta para el rendimiento',r);
ok(r.c!==r.b,'un día normal sí cuenta',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
