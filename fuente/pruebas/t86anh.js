/* 86 · 166 · Estadísticas abre en el mes y año de hoy cada vez que se entra (aunque antes se haya visto otro mes) */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const r=await p.evaluate(()=>{S.role='admin';S.tab.admin='inicio';render();S.an=S.an||{};S.an.mes='2026-02';S.an.anio='2025';S.an.dia='2026-02-01';S.tab.admin='estadisticas';render();var h=iso(TODAY);return {mes:S.an.mes,anio:S.an.anio,dia:S.an.dia,h}});const _x=0;
ok(r.mes===r.h.slice(0,7)&&r.anio===r.h.slice(0,4),'al entrar, el mes y el año son los de hoy',r);
ok(await p.evaluate(x=>x.dia>=addD118(x.h,-7),r),'el día no se queda en febrero',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
