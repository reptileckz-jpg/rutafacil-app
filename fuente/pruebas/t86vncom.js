/* 86 · 172 · la venta que la app no guardó le da comisión al chofer en su semana */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const r=await p.evaluate(()=>{var c=S.choferes.filter(x=>x.puesto==='chofer'&&x.sz)[0];c.sz.tipo='base';c.sz.comModo='unidad';c.sz.comC='10';c.sz.comK='1';
 var a=szCalc(c);S.ventaNoReg86=[{ch:c.id,f:iso(TODAY),R:1,M:2,valor:500,t:123}];var b=szCalc(c);S.ventaNoReg86=[];return {a:a.com,b:b.com,cv:[a.cv,b.cv]}});
ok(Math.abs(r.b-r.a-12)<0.01,'1 caja y 2 kg suman $12 de comisión',r);
ok(r.cv[1]-r.cv[0]===1,'y la caja cuenta en la semana',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
