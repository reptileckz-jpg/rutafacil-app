/* 86 · venta cobrada y cancelada: no se le cobra dos veces al chofer (cancelación + caja faltante) */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{var hoy=iso(TODAY);S.faltantes=(S.faltantes||[]).filter(x=>x.ch!==77);S.faltantes.push({ch:77,m:450,fecha:hoy,desc:true,pend:true,can86:1,txt:'Cobró y canceló'});S.faltantes.push({ch:77,m:450,fecha:hoy,desc:true,pend:true,rec:1,txt:'Faltó 1 caja'});render();render();
 var L=S.faltantes.filter(x=>x.ch===77);return {tot:L.reduce((a,x)=>a+num(x.m),0),o:L[1].m86o}});
ok(r.tot===450&&r.o===450,'en total se le cobran $450 una sola vez',r);
r=await p.evaluate(()=>{var hoy=iso(TODAY);S.faltantes.push({ch:77,m:900,fecha:hoy,desc:true,pend:true,rec:1,txt:'Faltaron 2 cajas'});render();var L=S.faltantes.filter(x=>x.ch===77);return {tot:L.reduce((a,x)=>a+num(x.m),0)}});
ok(r.tot===1350,'otra caja faltante de verdad sí se cobra',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
