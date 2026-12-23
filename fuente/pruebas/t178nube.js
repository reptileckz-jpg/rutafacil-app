const {chromium}=require('playwright');
/* 78 · con DOS celulares y la nube: el dueño sale a repartir y el celular del chofer abre su día a la mitad: el dueño NO pierde sus clientes;
   al terminar su ruta, su cierre queda en la nube y lo recibe (el efectivo entra a la caja). Harness de t124nube. */
(async()=>{const b=await chromium.launch();let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const errs=[];
const DB={},VER={};let seq=0;
function merge(dst,src){for(const k of Object.keys(src)){const v=src[k];if(v&&typeof v==='object'&&v.__del){delete dst[k];continue}
 if(v&&typeof v==='object'&&'__inc' in v){dst[k]=(typeof dst[k]==='number'?dst[k]:0)+v.__inc;continue}
 if(v&&typeof v==='object'&&!Array.isArray(v)){if(!dst[k]||typeof dst[k]!=='object')dst[k]={};merge(dst[k],v);continue}dst[k]=v}}
const srvSet=(p,js,m)=>{const o=JSON.parse(js);if(!m||!DB[p])DB[p]={};merge(DB[p],o);VER[p]=++seq;return true};
const srvPull=(pref,visto)=>{visto=JSON.parse(visto);const out=[];for(const p of Object.keys(DB)){if(!p.startsWith(pref+'/'))continue;if(visto[p]===VER[p])continue;out.push({p,id:p.slice(pref.length+1),data:JSON.parse(JSON.stringify(DB[p])),v:VER[p]})}return JSON.stringify(out)};
const cel=async(rol)=>{const p=await b.newPage({viewport:{width:400,height:860}});p.on('pageerror',e=>errs.push(rol+': '+e.message));p.on('dialog',d=>d.accept());
 await p.exposeFunction('__srvSet',srvSet);await p.exposeFunction('__srvPull',srvPull);
 await p.addInitScript(()=>{window.__pnTest=1;if(window.__hora93==null)window.__hora93=12;window.__nbFast=1;window.__visto={};
  window.__fakeAd={set:(p,o,m)=>window.__srvSet(p,JSON.stringify(o),!!m),del:()=>({__del:1}),inc:n=>({__inc:n}),watch:()=>()=>{},get:()=>Promise.resolve(null),borrar:()=>Promise.resolve(),rango:()=>Promise.resolve([])};
  window.__pull=async(primera)=>{const L=JSON.parse(await window.__srvPull(nbP('d'),JSON.stringify(__visto)));L.forEach(x=>__visto[x.p]=x.v);if(L.length){if(primera==='dia')nbPrimera(L.map(x=>({id:x.id,data:x.data})));else nbAplica(L.map(x=>({id:x.id,data:x.data})),!!primera);render()}return L.length}});
 await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
 await p.evaluate(rol=>{NB.on=true;NB.listo=true;NB.ad=__fakeAd;NB.fresco56=true;NB.perfil={rol:rol==='admin'?'admin':'chofer'};S.role=rol==='admin'?'admin':'rep';S.encOn=false;S.pinOk[pinKey()]=true;S.popVisto={admin:iso(TODAY)};localStorage.removeItem('salIni');render()},rol);return p};
const A=await cel('admin');
/* el chofer ya tenía todo de ayer en su celular */
const B=await cel('rep');await B.evaluate(()=>{NB.perfil={rol:'chofer',chId:1}});await A.evaluate(()=>nbEmpuja());await B.evaluate(()=>__pull(true));
/* el dueño hoy reparte: se lleva 4 clientes y entra a su ruta */
let r=await A.evaluate(()=>{S.admRep85=iso(TODAY);var ids=S.cli.slice(0,4).map(c=>c.id);S.arStops=ids;S.chofHoy=1;
 var bt=document.createElement('button');bt.dataset.act='arentrar';bt.dataset.ok='1';document.body.appendChild(bt);bt.click();bt.remove();
 S.stops=ids.map(c=>({c:c}));S.rutaDia80=S.rutaDia80||null;render();nbEmpuja();return {on:S.arOn,ch:S.chofHoy,n:S.stops.length,dia:S.rutaDia80}});
ok(r.on&&r.ch===2&&r.n===4,'el dueño entra a su ruta con 4 clientes',r);
/* el celular del chofer abre su día: lo de ayer, luego la nube (cambio de día) */
await B.evaluate(()=>{var ay=iso(new Date(TODAY.getTime()-864e5));S.diaNube=ay;S.rutaDia80=ay;Object.keys(S.chSt||{}).forEach(k=>{if(S.chSt[k])S.chSt[k].rutaDia80=ay})});
await B.evaluate(()=>__pull('dia'));await B.waitForTimeout(200);await B.evaluate(()=>{render();nbEmpuja()});await B.waitForTimeout(200);
/* el dueño sigue con su salida y le llega lo de la nube */
await A.evaluate(()=>{S.salida.odoOk=true;nbEmpuja()});await A.evaluate(()=>__pull());await B.evaluate(()=>__pull());await B.evaluate(()=>{render();nbEmpuja()});await A.evaluate(()=>__pull());
r=await A.evaluate(()=>({on:S.arOn,ch:S.chofHoy,n:(S.stops||[]).length,nube:null}));
const nube=Object.keys(DB).filter(k=>/r~2~stops$/.test(k)).map(k=>Object.keys((DB[k].e||{})).length+Object.keys((DB[k].o||{})).length);
ok(r.on&&r.n===4,'el dueño sigue con sus 4 clientes después de que el chofer abrió su día',{r,nube});
/* el dueño vende y termina su ruta */
r=await A.evaluate(()=>{S.log=[{c:S.stops[0].c,R:2,M:0,total:520,pago:520,abono:0,pr:260,pm:18,h:'10:00'}];S.stops[0].done=true;S.salida.ok=true;S.cierre.gxConf=true;S.cierre.tankOk=true;S.salida.fotosFin=S.salida.fotosFin||{};FOTOS.forEach(x=>{S.salida.fotosFin[x[0]]='x'});S.cierre.ev79={ok:true,h:'18:00'};S.cierre.fotoReg='x';FOTOS.concat([['odo','o']]).forEach(x=>{S.salida.fotosFin[x[0]]='x'});S.cierre.odo=String(num(S.cierre.odoIni)+20);S.modal=null;
 var bt=document.createElement('button');bt.dataset.act='enviar';bt.dataset.ok='1';document.body.appendChild(bt);bt.click();bt.remove();render();nbEmpuja();return {sent:!!S.cierre.sent,ef:S.cierre.res&&S.cierre.res.efectivo}});
ok(r.sent&&r.ef===520,'el dueño terminó su ruta: entrega $520',r);
await A.evaluate(()=>{arSalir();render();nbEmpuja()});await B.evaluate(()=>__pull());await B.evaluate(()=>{render();nbEmpuja()});await A.evaluate(()=>__pull());await A.evaluate(()=>{render();nbEmpuja()});
r=await A.evaluate(()=>{var c=nbRGet(2,'cierre')||{},l=nbRGet(2,'log')||[];return {sent:!!c.sent,log:l.length,rutas:document.body.innerText.slice(0,0)}});
ok(r.sent&&r.log===1,'después de "Volver a administrador" su cierre (con su venta) sigue en la ruta del dueño',r);
const enNube=Object.keys(DB).filter(k=>/r~2~log$/.test(k)).map(k=>JSON.stringify(DB[k]).length);
ok(enNube.length&&enNube[0]>40,'y en la nube',enNube);
r=await A.evaluate(()=>{S.role='admin';S.tab.admin='inicio';render();return document.querySelector('main').innerText.replace(/\s+/g,' ')});
ok(/Ricardo Nieto[^.]{0,60}(cierre|Recibir)|Recibe tu cierre|tu cierre/i.test(r),'en Inicio le avisa que falta recibir su propio cierre',r.slice(0,600));
r=await A.evaluate(()=>{S.tab.admin='rutas';render();return document.querySelector('main').innerText.replace(/\s+/g,' ')});
ok(/Ricardo Nieto/.test(r)&&!/Ricardo Nieto[^·]{0,30}no ha salido/.test(r),'en Rutas sale su ruta (no "no ha salido")',r.slice(0,600));
/* el dueño recibe su propio cierre en Rutas (como el de un chofer) y el efectivo entra a la caja */
let c0=await A.evaluate(()=>cajaEsp());
r=await A.evaluate(()=>{S.role='admin';S.tab.admin='cierreadm';chCambiar(2);render();var x=document.querySelector('[data-act="rcabre"]')||document.querySelector('[data-act="vercierre"]');var t=document.querySelector('main').innerText;if(x)x.click();return {hay:!!x,t:t.slice(0,300)}});
ok(r.hay,'en Rutas sale su cierre para recibirlo',r);
await A.evaluate(()=>{var b=document.querySelector('[data-act="rctodo"]');if(b)b.click()});await A.waitForTimeout(150);
for(let k=0;k<4;k++){await A.evaluate(()=>{document.querySelectorAll('#rcov [data-act="eqest"][data-v="bien"]').forEach(b=>b.click());var b=document.querySelector('[data-act="rceqok"]')||document.querySelector('[data-act="rcsig"]');if(b)b.click()});await A.waitForTimeout(150)}
await A.evaluate(()=>{var b=document.querySelector('[data-act="rcfin"]');if(b)b.click();var s=document.querySelector('[data-act="rcfinsi"]');if(s)s.click()});await A.waitForTimeout(300);
r=await A.evaluate(c0=>({rec:!!S.cierreReg,d:cajaEsp()-c0,t:((document.getElementById('rcov')||{}).innerText||'').slice(0,200)}),c0);
ok(r.rec&&Math.abs(r.d-520)<0.5,'al recibirlo, la caja sube $520',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
