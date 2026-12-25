/* 86 · una ruta guardada con ventas que luego aparece vacía se recupera */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';var f=addD121(iso(TODAY),-3);S.rutasHist=(S.rutasHist||[]).filter(e=>!(+e.ch===2&&e.f===f));
 S.rutasHist.push({ch:2,f:f,enviado:true,recibido94:true,log:[{id:'v86rh',c:S.cli[0].id,R:1,total:450,pago:450}],res:{efectivo:450}});render();
 var e=S.rutasHist.filter(e=>+e.ch===2&&e.f===f)[0];Object.keys(e).forEach(k=>delete e[k]);Object.assign(e,{ch:2,f:f,log:[],invR:3});render();
 var e2=S.rutasHist.filter(e=>+e.ch===2&&e.f===f)[0];var T=cuadreDia121(f);var o=(T.ch||[]).filter(x=>+x.ch===2)[0];
 return {log:e2.log.length,env:!!e2.enviado,mal:!!e2.mal86v,venta:o&&o.venta}});
ok(r.log===1&&r.env&&r.mal&&r.venta===450,'se recupera la ruta buena y el Cuadre la ve',r);
r=await p.evaluate(()=>{var f=addD121(iso(TODAY),-3);var e=S.rutasHist.filter(e=>+e.ch===2&&e.f===f)[0];e.log[0].anul=true;render();render();return {n:S.rutasHist.filter(e=>+e.ch===2&&e.f===f).length,anul:e.log[0].anul}});
ok(r.n===1&&r.anul===true,'una venta anulada a propósito no se revive',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
