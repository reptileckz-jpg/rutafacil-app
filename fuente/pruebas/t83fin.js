/* 83 · el finiquito resta lo que debe el empleado */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{var c=S.choferes.filter(x=>x.puesto==='chofer')[0];c.baja118=iso(TODAY);c.finiq118=null;S.faltantes=S.faltantes.filter(x=>x.ch!==c.id);S.adelantos=S.adelantos.filter(x=>x.ch!==c.id);
 var a=finiq118(c);var k=szCalc(c);var sem=a.sem;S.faltantes.push({ch:c.id,m:r2(k.br+300),fecha:iso(TODAY),desc:true,pend:true});var b=finiq118(c);return {a:a.tot,b:b.tot,d:b.deu83,sem:sem}});
ok(Math.abs(r.d-300)<0.01&&Math.abs(r.b-(r.a-r.sem-300))<0.02,'resta los $300 que debe además de su semana',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
