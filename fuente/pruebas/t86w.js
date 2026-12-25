/* 86 · cerrar la app con la subida a medias: la marca del envío dice si la suma ya llegó (ni se repite ni se pierde) */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
await p.evaluate(()=>{NB.on=true;NB.listo=true;NB.user={uid:'u1'};NB.perfil={rol:'admin'};NB.neg='x';NB.pend=0;S.diaNube=iso(TODAY);
 window.DB={};window.inc=n=>({__inc:n});
 NB.ad={inc:inc,del:()=>'__del',get:()=>Promise.resolve(null),set:function(path,obj){var id=path.split('/d/')[1];var d=DB[id]=DB[id]||{};
  ['k','r'].forEach(k=>{if(k in obj)d[k]=obj[k]});['e','o','c','w86'].forEach(s=>{if(!obj[s])return;d[s]=d[s]||{};Object.keys(obj[s]).forEach(k=>{var v=obj[s][k];if(v&&v.__inc!==undefined)d[s][k]=(+d[s][k]||0)+v.__inc;else if(v==='__del')delete d[s][k];else d[s][k]=v})});return Promise.resolve()}};
 NB.C={};S.cliCnt=S.cliCnt||{};S.cliCnt.zz86=0;nbEmpuja()});
await p.waitForTimeout(200);
const caso=async(llega)=>p.evaluate(async(llega)=>{
 /* abono de 1: baja el contador y se envía; se "cierra" antes o después de que llegue a la nube */
 var antes=JSON.parse(JSON.stringify(DB)),v0=S.cliCnt.zz86;S.cliCnt.zz86=v0-1;
 var realSet=NB.ad.set;var guard=null;NB.ad.set=function(){if(!guard)guard=JSON.parse(nbcTxt86());return realSet.apply(this,arguments)};
 nbEmpuja();await new Promise(r=>setTimeout(r,60));NB.ad.set=realSet;
 if(!llega){DB=antes}
 /* reabrir: lo que quedó guardado en el celular (estado y base) */
 var docs=Object.keys(DB).map(id=>({id:id,data:JSON.parse(JSON.stringify(DB[id]))}));
 NB.C={};NBC86.C0={u:'u1',dia:iso(TODAY),C:guard.C,P:guard.P,dev:guard.dev};NBC86.cargando=false;W86.P={};
 nbPrimera(docs);nbEmpuja();await new Promise(r=>setTimeout(r,60));
 return {local:S.cliCnt.zz86,nube:DB['s~cliCnt']&&DB['s~cliCnt'].c&&DB['s~cliCnt'].c.zz86,esp:v0-1}},llega);
let r=await caso(true);ok(r.local===r.esp&&r.nube===r.esp,'ya había llegado: no se cuenta dos veces',r);
r=await caso(false);ok(r.local===r.esp&&r.nube===r.esp,'no había llegado: se vuelve a subir una sola vez',r);
r=await caso(true);ok(r.local===r.esp&&r.nube===r.esp,'otra vez llegó',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
