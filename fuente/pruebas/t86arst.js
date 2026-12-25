/* 86 · el dueño de regreso como admin: su ruta buena es arSt (con venta y enviada), no la copia suelta */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';S.arOn=false;var hoy=iso(TODAY);S.chofHoy=ADM85;S.log=[];S.cierre={sent:false};
 S.arSt={chofHoy:ADM85,rutaDia80:hoy,log:[{id:'av86',c:S.cli[0].id,R:1,total:450,pago:450}],cierre:{sent:true,res:{efectivo:450}},salida:{ok:true},stops:[]};
 var rv=rutaViva120(ADM85);return {es:rv===S.arSt}});
ok(r.es,'rutaViva120 da la ruta del celular del dueño (con su venta)',r);
r=await p.evaluate(()=>{S.role='admin';S.arOn=true;render();return {on:S.arOn}});
ok(r.on===false,'con rol de administrador, arOn se apaga al dibujar',r);
r=await p.evaluate(()=>{S.role='admin';S.arOn=false;var hoy=iso(TODAY);S.chofHoy=ADM85;S.rutaDia80=hoy;S.log=[{id:'av86',c:S.cli[0].id,R:1,total:450,pago:450}];S.cierre=Object.assign({},S.cierre||{},{sent:false});
 S.arSt={chofHoy:ADM85,rutaDia80:hoy,log:[{id:'av86',c:S.cli[0].id,R:1,total:450,pago:450}],cierre:{sent:true,res:{efectivo:450}},salida:{ok:true},stops:[]};render();return {sent:!!(S.cierre&&S.cierre.sent),log:(S.log||[]).length,dup:(S.rutaDup86||[]).length}});
ok(r.sent&&r.log===1,'al ver la ruta del dueño se carga la copia con su cierre mandado',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
