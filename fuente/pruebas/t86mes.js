/* 86 · "¿Seguro?" encima del paso a paso; meses viejos sin cerrar */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';wzAbre('mes');render();wzSeguro('prueba',function(){},'Sí');render();var d=document.querySelector('[role="dialog"]');var e=d&&d.getBoundingClientRect();var top=e?document.elementFromPoint(e.left+e.width/2,e.top+e.height/2):null;return {wz:!!document.getElementById('wzov'),encima:!!(top&&top.closest('[role="dialog"]'))}});
ok(r.wz&&r.encima,'el ¿Seguro? sale encima del paso a paso',r);
r=await p.evaluate(()=>{S.modal=null;try{wzCierra()}catch(e){}var y=TODAY.getFullYear(),m=TODAY.getMonth();var old=iso(new Date(y,m-4,10));S.gastos.push({f:old,c:'Prueba',m:10});S.mesCerr=[];var h=mesCardHTML();return {h:/Meses de antes sin cerrar/.test(h),b:(h.match(/data-act="mescierra"/g)||[]).length}});
ok(r.h&&r.b>=2,'lista meses viejos con su botón',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
