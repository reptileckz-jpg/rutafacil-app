/* 86 · 215 · vuelta 2 no vuelve a restar el cambio por fruta mala de la vuelta 1; corrForm vacío no tumba */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const r=await p.evaluate(()=>{S.role='rep';render();var dia=S.rutaDia80||iso(TODAY);S.cambios=[{R:1,M:0,f66:dia,ch66:S.chofHoy,c:S.cli[0].id}];var a=cierreRes().reg;
 S.cierresPrev=(S.cierresPrev||[]).concat([{n:1}]);render();S.log=[{c:S.cli[1].id,R:1,M:0,V:0,total:450,pago:450,abono:0}];S.cierre.salioR=2;var b2=cierreRes();
 S.corr={};var ok2=true;try{corrForm()}catch(e){ok2=false}return {cb:b2.cbR,reg:b2.reg,ok2,corr:S.corr}});
ok(r.cb===0,'el cambio de la vuelta 1 ya no cuenta en la vuelta 2',r);
ok(r.ok2&&r.corr===null,'Corregir vacío no tumba la app',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
