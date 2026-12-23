/* 60 · sin señal, el chofer puede salir con más cajas de las que su celular cree que hay (confirma, se descuenta completo y se avisa); con señal no */
const {chromium}=require('playwright');let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
(async()=>{const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:412,height:900}})).newPage();p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
await p.addInitScript(()=>{window.__pnTest=1;window.__hora93=9});await p.goto('file:///mnt/user-data/outputs/platanos-primera-vez.html');await p.waitForTimeout(800);
const prep=()=>p.evaluate(()=>{if(S.setup&&!S.setup.fin){var U=S.setup;U.veh=[{n:'Camioneta Uno',pl:'AAA1',plEdo:'Baja California',comb:'Gasolina',img:0,odo:1000}];U.per=[{n:'Danu',puesto:'chofer',tel:'1'}];
 U.cli=[{n:'C1',a:'x',tel:'1',dias:[0,1,2,3,4,5,6],cred:0,vac:0,ch:'0'}];U.prov=[];S.precio.R=275;S.precio.M=20;suAplicar();_pin.modo=null}
 S.tutVisto={rep:true,admin:true};S.modal=null;var D=S.choferes.filter(c=>esCh(c)&&!esAdm(c))[0];S.role='rep';S.chofHoy=+D.id;arLoad(chNuevo(+D.id));S.pinOk[pinKey()]=true;S.pinOk['c:'+D.id]=true;S.bienv={};S.bienv[S.chofHoy]=true;S.tab.rep='ruta';
 var sl=S.salida;FOTOS.forEach(f=>sl.fotos[f[0]]='x');if(S.vehHoy==null)S.vehHoy=S.veh[0].id;S.inspR={ok:true,veh:String(S.vehHoy)};S.cierre.odoIni=1000;sl.odoOk=true;sl.tankOk=true;sl.fotos.gas='x';sl.R=4;sl.M=0;S.inv.maduras=1;S.inv.kgMaduro=0;S.avPrecio=[];render();S.inspR.ok=true;S.inspR.wait=false});
const ini=()=>p.evaluate(()=>{var b=document.createElement('button');b.dataset.act='iniciar';document.body.appendChild(b);b.click();b.remove();return new Promise(r=>setTimeout(()=>r({ok:S.salida.ok,inv:S.inv.maduras,rep:S.inv.reparto,err:S.salida.err,av:S.avPrecio.filter(x=>/SIN SEÑAL/.test(x)).length}),80))});
await prep();
let r=await ini();
ok(!r.ok&&r.inv===1&&r.av===0,'con señal no deja salir con más de lo que hay',r);
await p.evaluate(()=>{S.salida.err='';NB.fresco56='sinRed'});
r=await ini();
ok(!r.ok&&r.av===0,'sin señal, el primer toque pide confirmar',r);
r=await ini();
ok(r.ok&&r.inv===-3&&r.rep===4&&r.av===1,'al confirmar, sale con 4: el inventario se descuenta completo y se le avisa al dueño',r);
r=await p.evaluate(()=>salFalta124(5));
ok(r==null||!/^Solo hay/.test(r),'el paso de carga no se traba por "Solo hay" sin señal',r);
await p.evaluate(()=>{NB.fresco56=undefined});
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
