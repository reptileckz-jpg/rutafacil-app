/* 86 · 171 · salir con pérdida pide permiso al dueño; con su "sí" sale; sin respuesta, a los 10 minutos */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1;window.__pp86Test=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='rep';var ch=S.choferes.filter(c=>c.puesto==='chofer')[0];S.chofHoy=ch.id;S.salida.ok=false;S.salida.R=1;S.salida.M=0;S.inv.reparto=0;S.inv.repartoKg=0;S.vehHoy=S.veh[0].id;S.stops=S.cli.slice(0,3).map(c=>({c:c.id,done:false}));S.log=[];S.perdPide86=[];window.salFalta124=function(){return ''};S.inspR={ok:true,veh:String(S.vehHoy)};
 var v=perd86();var bt=document.createElement('button');bt.dataset.act='iniciar';document.body.appendChild(bt);window.__bt=bt;for(var i=0;i<3&&!S.perdPide86.length;i++){S.modal=null;bt.click()}var t0=S.toast;
 return {t0,gana:v&&v.gana,ok:S.salida.ok,n:S.perdPide86.length,urg:(S.avPrecio||[]).some(a=>/quiere salir con 1 caja/.test(a)),modal:!!S.modal}});
ok(r.gana<0&&r.ok===false&&r.n===1&&r.urg,'al tocar Iniciar no sale y se le pregunta al dueño',r);
r=await p.evaluate(()=>{S.modal=null;__bt.click();return {ok:S.salida.ok,n:S.perdPide86.length,t:S.toast}});
ok(!r.ok&&r.n===1&&/Esperando/.test(r.t||''),'sin respuesta todavía: sigue esperando',r);
r=await p.evaluate(async()=>{S.role='admin';S.tab.admin='inicio';render();var card=!!document.querySelector('[data-x="pp86"]');document.querySelector('[data-act="pp86ok"]').click();await new Promise(r=>setTimeout(r,20));var est=S.perdPide86[0].est;
 S.role='rep';var dataset0=__bt.dataset.perd86;delete __bt.dataset.perd86;__bt.click();await new Promise(r=>setTimeout(r,60));return {card,est,usado:S.perdPide86[0].usado}});
ok(r.card&&r.est==='ok'&&r.usado==='ok','el dueño dice "Sí, que salga" y el chofer ya puede iniciar',r);
r=await p.evaluate(()=>{S.perdPide86=[];S.salida.ok=false;delete __bt.dataset.perd86;__bt.click();var q=S.perdPide86[0];q.t-=11*60000;S.modal=null;delete __bt.dataset.perd86;__bt.click();return {usado:q.usado,urg:(S.avPrecio||[]).some(a=>/sin tu respuesta/.test(a))}});
ok(r.usado==='tarde'&&r.urg,'a los 10 minutos sin respuesta puede salir y al dueño le llega',r);
r=await p.evaluate(()=>{S.perdPide86=[];S.salida.ok=false;delete __bt.dataset.perd86;__bt.click();S.perdPide86[0].est='no';S.modal=null;__bt.click();return {ok:S.salida.ok,t:S.toast}});
ok(!r.ok&&/cargues más/.test(r.t||''),'si el dueño dice que no, no sale',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
