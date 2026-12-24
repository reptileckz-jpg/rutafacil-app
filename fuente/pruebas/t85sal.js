/* 85 · lo que va a salir: semana completa, sin dados de baja, con proveedores */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,400):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{var C=S.choferes.filter(c=>c.sz&&c.sz.tipo==='semana');var c=C[0],d=C[1];if(d)d.baja118=iso(new Date(TODAY.getTime()-864e5));var dp0=sum(provDeb(),x=>num(x.pen));
 var L=salirItems(7);var s=L.filter(x=>x.g==='Sueldos');return {c:s.filter(x=>x.t.indexOf(c.n)>-1).map(x=>[x.t,x.m]),w:num(c.sz.monto),bajaSale:d?s.some(x=>x.t.indexOf('Sueldo de '+d.n)===0):false,prov:L.filter(x=>x.g==='Proveedores').map(x=>x.m),dp0}});
ok(r.c.length&&r.c.every(x=>x[1]>=r.w),'el sueldo cuenta la semana completa',r);ok(!r.bajaSale,'el dado de baja no sale',r);ok(r.dp0>0.5?(r.prov.length===1&&Math.abs(r.prov[0]-r.dp0)<1):r.prov.length===0,'suma lo que se debe a proveedores',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
