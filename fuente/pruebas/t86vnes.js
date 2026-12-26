/* 86 · 163 · "se vendieron y la app no las guardó" cuenta igual en Estadísticas que en el Cuadre */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const r=await p.evaluate(()=>{var d=iso(TODAY);var f=function(){var h=hist82().filter(x=>x.d===d)[0]||{R:0,ing:0};var q=cuadreDia121(d);return {hR:h.R,hI:h.ing,cR:q.R,cV:q.venta,lR:(q.lin||[]).filter(y=>y.p==='R').reduce((a,y)=>a+num(y.q),0)}};var a=f();S.ventaNoReg86=[{ch:+S.chofHoy,f:d,R:2,M:0,valor:2*num(S.precio.R)}];var b=f();S.ventaNoReg86=[];return {a,b,pr:num(S.precio.R)}});
ok(r.b.hR-r.a.hR===2&&Math.round(r.b.hI-r.a.hI)===Math.round(2*r.pr),'Estadísticas suma las 2 cajas y su venta',r);
ok((r.b.hR-r.a.hR)===(r.b.cR-r.a.cR)&&Math.round(r.b.hI-r.a.hI)===Math.round(r.b.cV-r.a.cV),'Estadísticas y Cuadre suben lo mismo',r);
ok(r.b.lR-r.a.lR===2,'el desglose por producto del Cuadre también suma las 2 cajas',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
