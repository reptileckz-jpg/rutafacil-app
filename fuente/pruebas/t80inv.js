/* 80 · Inicio suma la fruta en reparto de todos los choferes, sin cambiar el inventario */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const r=await p.evaluate(()=>{S.role='admin';S.pinOk[pinKey()]=true;S.popVisto={admin:iso(TODAY),cont:iso(TODAY)};S.precio.conf=iso(TODAY);S.tab.admin='inicio';S.modal=null;S.inv.reparto=6;S.inv.repartoKg=30;S.chSt=S.chSt||{};S.chSt[99]={invR:2,invM:10};render();var e=document.querySelector('[data-x="inv65"]');var t=e?e.innerText:'';return {t:t.replace(/\s+/g,' ').slice(0,300),inv:S.inv.reparto,kg:S.inv.repartoKg}});
ok(/Reparto 8/.test(r.t),'Inicio: Reparto 8 (6 de uno + 2 del otro)',r.t);
ok(r.inv===6&&r.kg===30,'el inventario de la ruta en pantalla no cambia',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
