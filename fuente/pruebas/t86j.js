/* 86 · sin señal, cerrar a 0.5 s: la nota chica (j86) recupera la venta que no alcanzó a guardarse */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='rep';S.chofHoy=S.choferes.filter(x=>x.puesto==='chofer')[0].id;var c=S.cli[0];var d0=num(c.cred);
 S.log=[{id:'v1',c:c.id,R:1,total:450,pago:450}];render();localStorage.setItem('g86t',String(Date.now()-5000));J86.g0=Date.now()-5000;
 S.log=S.log.concat([{id:'v2',c:c.id,R:1,total:450,pago:0,abono:0}]);c.cred=d0+450;render();
 /* "se cerró": lo guardado completo no tenía v2 */
 S.log=S.log.slice(0,1);c.cred=d0;J86.ya=false;render();
 return {n:S.log.length,cred:num(cl(c.id).cred),esp:d0+450,h:S.hist.slice(-1)[0].x}});
ok(r.n===2&&r.cred===r.esp,'se recupera la venta y la deuda del cliente',r);
r=await p.evaluate(()=>{localStorage.setItem('g86t',String(Date.now()+5000));J86.g0=Date.now()+5000;S.log=S.log.slice(0,1);J86.ya=false;render();return {n:S.log.length}});
ok(r.n===1,'si lo guardado completo es más nuevo, no se toca',r);
r=await p.evaluate(()=>{S.role='admin';J86.ya=false;localStorage.setItem('g86t','0');var n=S.log.length;render();return {n:S.log.length,n0:n}});
ok(r.n===r.n0,'en el celular del dueño no hace nada',r);
r=await p.evaluate(()=>{S.role='rep';var c=S.cli[0];J86.g0=Date.now()-5000;S.log=[{id:'w1',c:c.id,R:1,total:450,pago:450},{id:'w2',c:c.id,R:1,total:450,pago:450}];J86.ya=true;J86.sig='';j86Escribe();
 /* abre otra vez: lo guardado completo solo tenía w1 y antes de leer la nota se dibuja la pantalla */
 S.log=S.log.slice(0,1);J86.ya=false;J86.sig='';var o=J86.idbOk;J86.idbOk=false;render();J86.idbOk=o;var antes=JSON.parse(localStorage.getItem('j86')).log.length;render();return {antes,n:S.log.length}});
ok(r.antes===2&&r.n===2,'dibujar antes de leer la nota ya no la borra, y la venta se recupera',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
