/* 86 · 216 · recuperadas de días anteriores sin número ya no se vuelven a pagar */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const r=await p.evaluate(()=>{var c={id:77,sz:{tipo:'base'},comPag86:{ini:'2027-08-15',hasta:'2027-08-21',ids:['a1']}};var l1={c:1,total:450},l2={id:'a1',c:2,total:450},l3={c:3,total:450};
 S.rutasHist=[{ch:77,f:'2027-08-17',log:[l1,l2]},{ch:77,f:'2027-08-21',log:[l3]}];window.logsPer118=()=>[l1,l2,l3];window.comDeLog=()=>10;return comFalta86(c).m});
ok(r===10,'solo cuenta la del último día (vendida después del pago)',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
