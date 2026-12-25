/* 86 · la ruta del dueño no se pierde si la app se cerró a media ruta, ni se pisa al cambiar de chofer */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const clk=(a)=>p.evaluate(a=>{var bt=document.createElement('button');bt.dataset.act=a;document.body.appendChild(bt);bt.click();bt.remove()},a);
/* la app se cerró a media ruta: la ruta viva quedó suelta en modo administrador */
let r=await p.evaluate(()=>{S.role='admin';S.arOn=false;S.arSt=null;S.chSt=S.chSt||{};delete S.chSt[ADM85];S.chofHoy=ADM85;S.rutaDia80=iso(TODAY);S.salida.ok=true;S.inv.reparto=3;S.stops=[{c:S.cli[0].id,done:false}];S.log=[];return 1});
await clk('arentrar');await p.waitForTimeout(80);
r=await p.evaluate(()=>({on:S.arOn,ok:S.salida&&S.salida.ok,rep:S.inv.reparto,st:(S.stops||[]).length}));
ok(r.on&&r.ok&&r.rep===3&&r.st===1,'"Mi ruta de hoy" sigue la ruta que ya traía (salida hecha, 3 cajas)',r);
/* cambiar de chofer no pisa un cierre mandado */
r=await p.evaluate(()=>{S.arOn=false;S.role='admin';var hoy=iso(TODAY);var buena={rutaDia80:hoy,salida:{ok:true},cierre:{sent:true,res:{}},log:[{c:S.cli[0].id,R:1,total:450,pago:450}],stops:[]};S.chSt[ADM85]=buena;S.arSt=buena;
 S.chofHoy=ADM85;S.cierre={};S.log=[];S.salida={ok:false,fotos:{}};S.rutaDia80=hoy;var otro=S.choferes.filter(c=>+c.id!==+ADM85)[0].id;chCambiar(otro);var c=S.chSt[ADM85];return {sent:!!(c&&c.cierre&&c.cierre.sent),n:(c.log||[]).length,dup:(S.rutaDup86||[]).length}});
ok(r.sent&&r.n===1&&r.dup>=1,'al tocar a otro chofer, la ruta del dueño con su cierre se conserva',r);
r=await p.evaluate(()=>{S.arOn=false;S.role='admin';S.chofHoy=ADM85;var hoy=iso(TODAY);S.chSt[ADM85]={rutaDia80:hoy,salida:{ok:true},cierre:{},log:[],stops:[{c:S.cli[0].id}],vehHoy:1,invR:0,invM:0};S.arSt=S.chSt[ADM85];S.rutaDia80=hoy;S.salida={ok:true};S.cierre={};S.log=[];S.vehHoy=2;S.inv.reparto=3;S.stops=[{c:S.cli[0].id,done:false}];return 1});
await clk('arentrar');await p.waitForTimeout(80);r=await p.evaluate(()=>({v:S.vehHoy,rep:S.inv.reparto}));
ok(+r.v===2&&r.rep===3,'al reabrir sigue el vehículo y la mercancía que traía (no la copia vieja)',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
