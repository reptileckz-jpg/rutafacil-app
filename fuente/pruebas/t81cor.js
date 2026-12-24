/* 81 · Corregir + la nube trae la ruta sin la venta (como al cerrar la app a la fuerza): la venta regresa */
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
let r=await ev(()=>{localStorage.removeItem('pn_cor81_1');var i=S.stops.findIndex(s=>s.done&&s.logI===0);entCorregir(i);return {n:S.log.length,b:!!localStorage.getItem('pn_cor81_1')}});
ok(r.n===1&&r.b,'al corregir se guarda una copia fuera de los datos',r);
/* lo que llega de la nube ya no trae la corrección pendiente: la venta no está y no se está corrigiendo */
r=await ev(()=>{S.corrigiendo=null;S.tab.rep='ruta';render();return {n:S.log.length,tot:sum(S.log,l=>l.total),done:S.stops.filter(s=>s.done).length,b:!!localStorage.getItem('pn_cor81_1'),h:S.hist[S.hist.length-1].x}});
ok(r.n===2&&r.tot===960&&r.done===2,'la venta regresa con su dinero y la parada hecha',r);
ok(!r.b&&/Se regresó la venta/.test(r.h),'se borra la copia y queda en el historial',r);
r=await ev(()=>{render();return S.log.length});
ok(r===2,'no se duplica',r);
/* corrección guardada normalmente: la copia se borra y no regresa nada */
r=await ev(()=>{var i=S.stops.findIndex(s=>s.done&&+s.c===+S.log[1].c);entCorregir(i);var l=S.corrigiendo.l;S.log.push(Object.assign({},l,{total:300}));S.stops[i].done=true;S.stops[i].logI=S.log.length-1;S.corrigiendo=null;render();return {n:S.log.length,b:!!localStorage.getItem('pn_cor81_1')}});
ok(r.n===2&&!r.b,'si la corrección se guarda, no se regresa la vieja',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
