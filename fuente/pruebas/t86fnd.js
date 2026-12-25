/* 86 · faltantes que no se descuentan se ven y se pueden descontar */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{var c=S.choferes.filter(x=>!x.baja&&x.sz&&x.sz.tipo!=='ninguno')[0];S.faltantes=S.faltantes||[];S.faltantes.push({ch:c.id,m:450,fecha:'2026-06-01',desc:false,pend:true,txt:'Caja mala'});var h=szDesg(c);var d=document.createElement('div');d.innerHTML=h;document.body.appendChild(d);var bt=d.querySelector('[data-act="fnd86"]');var fa0=szCalc(c).fa;bt&&bt.click();return {ve:/no se le descuentan/.test(h),bt:!!bt,fa:szCalc(c).fa-fa0}});
ok(r.ve&&r.bt&&r.fa===450,'se ve y al tocar se descuenta',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
