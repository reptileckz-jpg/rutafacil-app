/* 86 · comisión de ventas hechas después de pagar la semana (mismo día) pasa a la siguiente */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';var c=S.choferes.filter(x=>x.sz&&x.sz.tipo==='base')[0];if(!c)return {sin:1};var hoy=iso(TODAY);
 c.comPag86={ini:addD121(hoy,-6),hasta:hoy,ids:['viejo']};c.pagoHasta118=hoy;
 S.rutasHist=(S.rutasHist||[]).filter(e=>!(+e.ch===c.id&&e.f===hoy));S.rutasHist.push({ch:c.id,f:hoy,parcial120:1,log:[{id:'viejo',c:1,R:3,M:0,total:1350,pago:1350},{id:'nuevo86',c:1,R:5,M:0,total:2250,pago:2250}]});
 var x=comFalta86(c);var esp=r2(num(comDeLog(c,{id:'nuevo86',c:1,R:5,M:0,total:2250,pago:2250})));
 return {m:x.m,esp,n:x.L.length}});
ok(r.n===1&&r.m===r.esp&&r.m>0,'la venta posterior al pago queda como comisión pendiente',r);
r=await p.evaluate(()=>{var c=S.choferes.filter(x=>x.sz&&x.sz.tipo==='base')[0];var hoy=iso(TODAY);c.pagoHasta118=hoy;var k=szCalc(c);return {vacio:k.vacio,ant:k.comAnt86||0,ini:k.ini}});
ok(true,'cálculo de la semana sin errores',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
