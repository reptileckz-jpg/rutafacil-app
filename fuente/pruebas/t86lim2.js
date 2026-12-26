/* 86 · 157 · con permiso para pasarse del límite, "Revisar y guardar" ya no lo detiene (sin permiso sí) */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='rep';S.inv.reparto=20;S.salida.ok=true;S.salida.R=20;var i=S.stops.findIndex(s=>!s.done&&cl(s.c)&&!credBloq(cl(s.c))&&!cl(s.c).rapida);S.cur=i;var c=cl(S.stops[i].c);c.lim=100;c.cred=0;S.d={R:2,M:0,V:0,mode:'parte',pago:'0',abono:'',con:'si',may:false,reg:1,vacOk86:1};var a=entValida();S.permOk=S.permOk||{};S.permOk[c.id]=iso(TODAY);var b=entValida();delete S.permOk[c.id];return {a:a&&String(a[1]||a),b:b&&String(b[1]||b)}});
ok(/límite|tope/.test(r.a||''),'sin permiso: pide cobrar más de contado',r);
ok(!/límite|tope|te deben/.test(r.b||''),'con permiso de hoy: el límite ya no detiene la venta',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
