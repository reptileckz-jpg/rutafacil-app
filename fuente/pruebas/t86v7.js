/* 86 · ruta del dueño: arOn al abrir (espera al rol de admin) y copia vieja que tapaba la ruta guardada */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{AO86.ya=false;var r0=S.role;S.role='rep';S.arOn=true;render();var a=S.arOn;S.role='admin';render();return {a,b:S.arOn}});
ok(r.a===true&&r.b===false,'con rol de chofer no se gasta; con rol de admin se apaga',r);
r=await p.evaluate(()=>{S.role='admin';S.arOn=false;var f=iso(TODAY);S.arSt={chofHoy:ADM85,rutaDia80:f,log:[],cierre:{sent:false},invR:3,salida:{ok:true},stops:[]};
 S.rutasHist=(S.rutasHist||[]).filter(e=>!(+e.ch===ADM85&&e.f===f));S.rutasHist.push({ch:ADM85,f:f,enviado:true,log:[{id:'d86',c:S.cli[0].id,R:1,total:450,pago:450}],res:{efectivo:450}});
 render();var T=cuadreDia121(f);var o=(T.ch||[]).filter(x=>+x.ch===ADM85)[0];return {arSt:S.arSt,venta:o&&o.venta}});
ok(r.arSt===null&&r.venta===450,'se quita la copia vieja y el Cuadre ve la venta del dueño',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
