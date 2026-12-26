/* 86 · 203 · ventas sin id: su comisión pagada no vuelve a salir como "comisión que faltó" */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const r=await p.evaluate(()=>{var c={sz:{tipo:'base'},comPag86:{ini:'2027-08-15',hasta:'2027-08-21',ids:[]}};var L=[{c:1,folio107:'B-0236',total:450,h:'10:00'},{id:'x1',c:2,total:450}];
 window.logsPer118=()=>L;window.comDeLog=()=>10;c.comPag86.ids=L.map(lk86);var a=comFalta86(c).m;c.comPag86.ids=[];var b2=comFalta86(c).m;return [a,b2]});
ok(r[0]===0&&r[1]===20,'ya pagadas (aunque no tengan id) no se vuelven a pagar',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
