const {chromium}=require('playwright');
/* 79b · segunda vuelta: al empezar el segundo cierre no se mueve lo que ya se recibió del primero (bodega igual en los dos celulares) · (de t178nube) 78 · con DOS celulares y la nube: el dueño sale a repartir y el celular del chofer abre su día a la mitad: el dueño NO pierde sus clientes;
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
  window.__pull=async(primera,skip)=>{let L=JSON.parse(await window.__srvPull(nbP('d'),JSON.stringify(__visto)));if(skip)L=L.filter(x=>!new RegExp(skip).test(x.id));L.forEach(x=>__visto[x.p]=x.v);if(L.length){if(primera==='dia')nbPrimera(L.map(x=>({id:x.id,data:x.data})));else nbAplica(L.map(x=>({id:x.id,data:x.data})),!!primera);render()}return L.length}});
 await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
 await p.evaluate(rol=>{NB.on=true;NB.listo=true;NB.ad=__fakeAd;NB.fresco56=true;NB.perfil={rol:rol==='admin'?'admin':'chofer'};S.role=rol==='admin'?'admin':'rep';S.encOn=false;S.pinOk[pinKey()]=true;S.popVisto={admin:iso(TODAY)};localStorage.removeItem('salIni');render()},rol);return p};
const A=await cel('admin');
const B=await cel('rep');await B.evaluate(()=>{NB.perfil={rol:'chofer',chId:1}});await A.evaluate(()=>nbEmpuja());await B.evaluate(()=>__pull(true));
await B.evaluate(()=>{S.chofHoy=1;S.role='rep';S.rutaDia80=iso(TODAY);S.salida.ok=true;S.cierre.salioR=4;S.cierre.salioM=20;S.inv.reparto=4;S.inv.repartoKg=20;S.stops=S.cli.slice(0,2).map(c=>({c:c.id}));S.log=[];render();nbEmpuja()});
await A.evaluate(()=>__pull());
/* vende 3 cajas y 10 kg, regresa 1 caja, 10 kg y 5 vacías */
let r=await B.evaluate(()=>{S.log=[{c:S.stops[0].c,R:3,M:10,V:5,total:890,pago:890,abono:0,pr:260,pm:11,h:'10:00'}];S.stops[0].done=true;S.stops[1].done=true;S.inv.reparto=1;S.inv.repartoKg=10;S.cierre.gxConf=true;S.cierre.tankOk=true;S.salida.fotosFin=S.salida.fotosFin||{};FOTOS.concat([['odo','o']]).forEach(x=>{S.salida.fotosFin[x[0]]='x'});S.cierre.ev79={ok:true,h:'18:00'};S.cierre.fotoReg='x';S.cierre.odo=String(num(S.cierre.odoIni)+20);S.modal=null;
 var bt=document.createElement('button');bt.dataset.act='enviar';bt.dataset.ok='1';document.body.appendChild(bt);bt.click();bt.remove();render();nbEmpuja();return {sent:!!S.cierre.sent,res:S.cierre.res&&[S.cierre.res.reg,S.cierre.res.regK,S.cierre.res.V]}});
ok(r.sent,'el chofer manda su primer cierre',r);
await A.evaluate(()=>__pull());
const bod=()=>({mad:S.inv.maduras,kg:S.inv.kgMaduro,vac:S.inv.vacias});
const b0=await A.evaluate(()=>({mad:S.inv.maduras,kg:S.inv.kgMaduro,vac:S.inv.vacias}));
r=await A.evaluate(()=>{S.role='admin';S.tab.admin='cierreadm';chCambiar(1);render();var x=document.querySelector('[data-act="rcabre"]')||document.querySelector('[data-act="vercierre"]');if(x)x.click();return !!x});
await A.evaluate(()=>{var b=document.querySelector('[data-act="rctodo"]');if(b)b.click()});await A.waitForTimeout(150);
for(let k=0;k<4;k++){await A.evaluate(()=>{document.querySelectorAll('#rcov [data-act="eqest"][data-v="bien"]').forEach(b=>b.click());var b=document.querySelector('[data-act="rceqok"]')||document.querySelector('[data-act="rcsig"]');if(b)b.click()});await A.waitForTimeout(150)}
await A.evaluate(()=>{var b=document.querySelector('[data-act="rcfin"]');if(b)b.click();var s=document.querySelector('[data-act="rcfinsi"]');if(s)s.click()});await A.waitForTimeout(300);
await A.evaluate(()=>{render();nbEmpuja()});
const b1=await A.evaluate(()=>({mad:S.inv.maduras,kg:S.inv.kgMaduro,vac:S.inv.vacias,rec:!!S.cierreReg,recep:!!S.recep}));
ok(b1.rec&&b1.recep,'el dueño recibe el primer cierre y cuenta lo que regresó',{b0,b1});
await B.evaluate(()=>__pull(false,'~recep$'));await B.evaluate(()=>{render();nbEmpuja()});await A.evaluate(()=>__pull());
const b2=await B.evaluate(()=>({mad:S.inv.maduras,kg:S.inv.kgMaduro,vac:S.inv.vacias,reg:!!S.cierreReg,recep:!!S.recep}));
ok(b2.mad===b1.mad&&b2.kg===b1.kg&&b2.vac===b1.vac,'el celular del chofer ve la misma bodega',{b1,b2});
/* el chofer empieza su segundo cierre */
await B.evaluate(()=>{var bt=document.createElement('button');bt.dataset.act='seguir';bt.dataset.ok='1';document.body.appendChild(bt);bt.click();bt.remove()});await B.waitForTimeout(100);await B.evaluate(()=>{render();nbEmpuja()});
await A.evaluate(()=>__pull());await A.evaluate(()=>{render();nbEmpuja()});await B.evaluate(()=>__pull());await B.evaluate(()=>render());
const b3=await B.evaluate(()=>({mad:S.inv.maduras,kg:S.inv.kgMaduro,vac:S.inv.vacias,rep:S.inv.reparto,sal:S.cierre.salioR,recep:!!S.recep,log:S.log.length}));
const b3a=await A.evaluate(()=>({mad:S.inv.maduras,kg:S.inv.kgMaduro,vac:S.inv.vacias,recep:!!S.recep}));
ok(b3.mad===b1.mad&&b3.kg===b1.kg&&b3.vac===b1.vac&&b3a.mad===b1.mad&&b3a.vac===b1.vac,'al empezar el segundo cierre la bodega no cambia (ni en el chofer ni en el dueño)',{b1,b3,b3a});
ok(b3.rep===0&&!b3.recep&&b3.log===0,'el segundo cierre empieza limpio: sin cajas en el camión, sin recepción vieja',b3);
ok(!b3a.recep,'en el celular del dueño, la recepción del primer cierre no se queda pegada al segundo',b3a);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
