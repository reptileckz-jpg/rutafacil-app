/* 86 · el chofer ve su último pago con faltas y descuentos */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{var c=S.choferes.filter(c=>c.puesto==='chofer')[0];var hoy=iso(TODAY);c.faltas118=[addD121(hoy,-2),addD121(hoy,-3)];S.pagosSueldo=(S.pagosSueldo||[]).filter(z=>+z.ch!==+c.id);S.pagosSueldo.push({ch:c.id,f:addD121(hoy,-7),m:100,n:'antes'});S.faltantes=(S.faltantes||[]);S.faltantes.push({ch:c.id,m:99.99,fecha:addD121(hoy,-9),desc:true,pend:false,txt:'viejo'});S.pagosSueldo.push({ch:c.id,f:hoy,m:314.44,n:'Semana al hoy'});S.faltantes=S.faltantes||[];S.faltantes.push({ch:c.id,m:335.56,fecha:addD121(hoy,-5),desc:true,pend:false,txt:'entregó de menos'});
 S.role='rep';S.chofHoy=c.id;S.tab.rep='ruta';render();var el=document.querySelector('[data-x="pago86"]');return el&&el.textContent});
ok(r&&/Te pagaron \$314\.44/.test(r)&&/Faltas marcadas: 2/.test(r)&&/335\.56/.test(r)&&!/99\.99/.test(r),'sale el pago con faltas y descuento',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
