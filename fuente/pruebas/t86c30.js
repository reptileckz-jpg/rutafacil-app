/* 86 · Pendientes ya no esconde avisos urgentes distintos */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';S.avPrecio.push('URGENTE: Danu salió con 1 caja: la vuelta sale con pérdida (−$200).');S.avPrecio.push('URGENTE: Danu canceló la entrega de Doña Chela después de cobrarle $450 (motivo: ya no la quiso). Revisa que ese dinero llegue en su cierre.');render();
 var L=c30Items();var t=JSON.stringify(L);return {a:/pérdida/.test(t),b:/Doña Chela/.test(t)}});
ok(r.a&&r.b,'los dos urgentes salen en Pendientes',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
