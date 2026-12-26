/* 86 · 207 · avisos e historial nuevos guardan la fecha real */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const r=await p.evaluate(()=>{render();S.avPrecio.push('URGENTE: ('+fmtF(iso(TODAY))+') gasto con foto negra');S.hist.push({t:fmtF(iso(TODAY))+' 07:05',q:'x',x:'algo'});render();var a=S.avPrecio[S.avPrecio.length-1],h=S.hist[S.hist.length-1];return {a,h:h.t,f:h.f,d:fCorta91(iso(TODAY))}});
ok(r.a.indexOf(r.d)>0&&!/Hoy/.test(r.a),'el aviso lleva la fecha',r);
ok(r.h.indexOf(r.d)===0&&r.f,'el historial lleva la fecha',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
