/* 86 · Estadísticas: abonos en bodega y gastos fijos de los días del periodo */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{var hoy=iso(TODAY);S.cobros=(S.cobros||[]).concat([{f:hoy,c:S.cli[0].id,m:230,n:'x'}]);var L=hist82();var row=L.filter(x=>x.d===hoy)[0];S.an=S.an||{};S.an.tipo='mes';S.an.mes=hoy.slice(0,7);var h=resumenHTML();return {ab:row&&row.ab,dias:(/Gastos fijos de (\d+) días/.exec(h)||[])[1],hoyD:+hoy.slice(8,10),cv:/Costo de la fruta vendida/.test(h)}});
ok(r.ab>=230,'el abono en bodega entra a Estadísticas',r);
ok(+r.dias===r.hoyD&&r.cv,'gastos fijos de los días del mes hasta hoy y nombre nuevo',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
