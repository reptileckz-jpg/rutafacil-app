/* 79 · "Corregir" una entrega no la borra: si se corrige otra a la mitad o se vuelve a abrir la app, la entrega se deja como estaba */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const p=await b.newPage({viewport:{width:390,height:844}});await p.addInitScript(()=>{window.__pnTest=1;window.open=function(){return null}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);const ev=(f,a)=>p.evaluate(f,a),W=ms=>p.waitForTimeout(ms);
const entrega=async()=>{await ev(()=>{S.tab.rep='entrega';var i=curStop();var c=cl(S.stops[i].c);c.lat=c.lat||19.5;c.lng=c.lng||-96.9;c.foto=c.foto||'data:x';c.tel=c.tel||'2281112222';c.hCi='18:00';c.hAb='08:00';S.cur=i;resetDraft(c);S.d.V=0;S.d.M=0;S.d.R=2;S.d.mode='todo';render()});await W(150);
 await ev(()=>{document.querySelector('[data-act="entconf"]').click()});await W(200);await ev(()=>{var b=document.querySelector('[data-act="guardar"]');if(b)b.click()});await W(300);
 for(let i=0;i<3;i++){await ev(()=>{var b=[...document.querySelectorAll('[data-act="guardar"],[data-act="tknowa"],[data-act="wa72si"]')].filter(x=>x.getClientRects().length)[0];if(b)b.click()});await W(200)}};
await ev(()=>{S.popVisto={admin:iso(TODAY),cont:iso(TODAY)};S.precio.conf=iso(TODAY);S.inv.reparto=30;S.cierre.salioR=30;S.role='rep';S.chofHoy=1;S.pinOk[pinKey()]=true;_pin={v:'',modo:null};S.tutVisto={rep:true,admin:true};S.salida.ok=true;window.__wa72No=1});
const n0=0;
await ev(()=>{var A=S.cli[0],B=S.cli[1];var snap=c=>{var o={c:c.id,cli:{},d:{R:2,M:0,V:0}};CLIK.forEach(k=>o.cli[k]=JSON.parse(JSON.stringify(c[k]===undefined?null:c[k])));o.cli.dias=JSON.parse(JSON.stringify(c.dias||[]));return o};
 S.stops=[{c:A.id,done:true,logI:0},{c:B.id,done:true,logI:1}];S.log=[{c:A.id,R:2,M:0,V:0,total:700,pago:700,abono:0,pr:260,pm:18,h:'10:00'},{c:B.id,R:1,M:0,V:0,total:260,pago:260,abono:0,pr:260,pm:18,h:'10:30'}];S.entSnap={0:snap(A),1:snap(B)};S.tab.rep='ruta';render()});
let r=await ev(()=>({n:S.log.length,tot:sum(S.log,l=>l.total)}));
ok(r.n===n0+2,'dos entregas guardadas',r);
const tot0=r.tot;
/* corrige la primera y, a la mitad, corrige la segunda */
r=await ev(()=>{var A=S.stops.map((s,i)=>i).filter(i=>S.stops[i].done&&S.stops[i].logI!=null);entCorregir(A[A.length-2]);var x1=S.log.length;entCorregir(A[A.length-1]);return {x1,n:S.log.length,corr:!!S.corrigiendo}});
ok(r.corr&&r.n===n0+1,'empezar a corregir otra entrega deja la primera como estaba (solo falta la que se corrige)',r);
/* se cierra la app a la mitad de la corrección: al abrir, la entrega se deja como estaba */
r=await ev(()=>{COR79.arr=false;render();return {n:S.log.length,tot:sum(S.log,l=>l.total),corr:!!S.corrigiendo}});
ok(r.n===n0+2&&Math.abs(r.tot-tot0)<0.01&&!r.corr,'al volver a abrir la app, la venta que se estaba corrigiendo sigue (no se borra)',{r,tot0});
/* salir a otra pantalla en medio de la corrección */
r=await ev(()=>{var A=S.stops.map((s,i)=>i).filter(i=>S.stops[i].done&&S.stops[i].logI!=null);entCorregir(A[A.length-1]);var a=S.log.length;S.tab.rep='ruta';render();return {a,n:S.log.length,corr:!!S.corrigiendo}});
ok(r.a===n0+1&&r.n===n0+2&&!r.corr,'si se va de la entrega sin guardar, la entrega regresa',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
