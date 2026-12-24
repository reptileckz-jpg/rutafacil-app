/* 85 · descuadre: faltante ya descontado sale como resuelto */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{var ch=S.choferes.filter(c=>c.puesto==='chofer')[0].id;S.faltantes.push({ch,m:77,fecha:iso(TODAY),desc:true,pend:false},{ch,m:88,fecha:iso(TODAY),desc:true,pend:true});
 var L=casos6().filter(c=>c.tipo==='F');var a=L.find(c=>c.x&&c.x.m===77),b2=L.find(c=>c.x&&c.x.m===88);return {a:a&&a.est,b:b2&&b2.est,n:casosAb6().length}});
ok(r.a==='res'&&r.b!=='res','el descontado sale resuelto; el pendiente sigue abierto',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
