const {chromium}=require('playwright');
/* 79 · el dueño sale a repartir mientras su celular tiene abierta la ruta del chofer: al chofer no se le reinicia la salida ni se le borra la venta que hace mientras · (de t178nube) 78 · con DOS celulares y la nube: el dueño sale a repartir y el celular del chofer abre su día a la mitad: el dueño NO pierde sus clientes;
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
const B=await cel('rep');await B.evaluate(()=>{NB.perfil={rol:'chofer',chId:1}});await A.evaluate(()=>nbEmpuja());await B.evaluate(()=>__pull(true));
/* el chofer sale con 4 clientes */
await B.evaluate(()=>{S.chofHoy=1;S.role='rep';S.rutaDia80=iso(TODAY);S.salida.ok=true;S.salida.R=12;S.inv.reparto=12;S.stops=S.cli.slice(0,4).map(c=>({c:c.id}));S.log=[];render();nbEmpuja()});
await A.evaluate(()=>__pull());
let r=await A.evaluate(()=>{S.chofHoy=1;render();return {ch:S.chofHoy,sal:!!(S.salida&&S.salida.ok),n:S.stops.length}});
ok(r.ch===1&&r.sal&&r.n===4,'el celular del dueño tiene abierta la ruta del chofer (salió, 4 clientes)',r);
/* el dueño entra a su ruta */
await A.evaluate(()=>{S.admRep85=iso(TODAY);S.arStops=[S.cli[2].id,S.cli[3].id];var bt=document.createElement('button');bt.dataset.act='arentrar';bt.dataset.ok='1';document.body.appendChild(bt);bt.click();bt.remove();render();nbEmpuja()});
await B.evaluate(()=>__pull());
r=await B.evaluate(()=>({sal:!!S.salida.ok,R:S.inv.reparto,n:S.stops.length}));
ok(r.sal&&r.R===12,'al chofer NO se le reinicia la salida cuando el dueño entra a su ruta',r);
/* el chofer vende mientras el dueño reparte */
await B.evaluate(()=>{S.log.push({c:S.stops[0].c,R:2,M:10,total:630,pago:630,abono:0,pr:260,pm:11,h:'07:37'});S.stops[0].done=true;S.inv.reparto=10;render();nbEmpuja()});
await A.evaluate(()=>__pull());await A.evaluate(()=>{render();nbEmpuja()});await B.evaluate(()=>__pull());
r=await B.evaluate(()=>({sal:!!S.salida.ok,log:S.log.length}));
ok(r.sal&&r.log===1,'el chofer sigue con su salida y su venta mientras el dueño reparte',r);
/* el dueño regresa a administrador */
r=await A.evaluate(()=>{arSalir();render();nbEmpuja();return {ch:S.chofHoy,log:(S.log||[]).length,sal:!!(S.salida&&S.salida.ok)}});
ok(r.ch===1&&r.log===1&&r.sal,'al volver a administrador, el dueño ve la ruta del chofer al día (con su venta de $630)',r);
await B.evaluate(()=>__pull());await B.evaluate(()=>render());
r=await B.evaluate(()=>({log:S.log.length,sal:!!S.salida.ok,R:S.inv.reparto}));
ok(r.log===1&&r.sal&&r.R===10,'y en el celular del chofer la venta sigue (no se borró)',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
