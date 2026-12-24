/* 80 · la carga que trae un chofer: URGENTE al dueño y pendiente "Pesar la carga" hasta palomearla */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{var c=S.cargas[0];var ch=S.choferes.filter(z=>z.puesto==='chofer')[0];S.role='rep';S.chofHoy=ch.id;S.vws=[{quien:ch.id,k:'reg',cid:c.id,par:[]}];S.vw=S.vws[0];var o=window._vwA80b;window._vwA80b=function(){return true};S.avPrecio=[];vwAvanzar();window._vwA80b=o;return {p:c.pesar80,av:S.avPrecio.slice(-1)[0],id:c.id}});
ok(r.p&&/^URGENTE: Llegó la carga que trajo/.test(r.av||'')&&/Pésala/.test(r.av),'el chofer termina el viaje: URGENTE al dueño para pesarla',r);
r=await p.evaluate((id)=>{S.role='admin';var L=hoyTareas().filter(x=>x.k==='pz80'+id);return L[0]&&L[0].t},r.id);
ok(/Pesar la carga que trajo/.test(r||''),'en los pendientes del dueño: "Pesar la carga que trajo…"',r);
r=await p.evaluate(()=>{var id=S.cargas[0].id;var t=document.createElement('button');t.dataset.act='hoyok';t.dataset.k='pz80'+id;document.body.appendChild(t);t.click();t.remove();return {ok:!!S.cargas[0].pesar80.ok,n:hoyTareas().filter(x=>x.k==='pz80'+id).length}});
ok(r.ok&&r.n===0,'al palomearla deja de salir',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
