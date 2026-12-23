/* 56 · el cambio de día espera los datos de la nube (no la caché); el chofer espera (o 30 s sin señal); el dueño recuerda los cierres recibidos el mismo día; borrar datos de prueba limpia cierres */
const {chromium}=require('playwright');let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
(async()=>{const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:412,height:900}})).newPage();p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
await p.addInitScript(()=>{window.__pnTest=1;window.__hora93=9});await p.goto('file:///mnt/user-data/outputs/platanos-primera-vez.html');await p.waitForTimeout(800);
let r=await p.evaluate(()=>{var U=S.setup;U.veh=[{n:'Camioneta Uno',pl:'AAA1',plEdo:'Baja California',comb:'Gasolina',img:0,odo:1000}];U.per=[{n:'Danu',puesto:'chofer',tel:'1'}];
 U.cli=[{n:'C1',a:'x',tel:'1',dias:[0,1,2,3,4,5,6],cred:0,vac:0,ch:'0'}];U.prov=[];S.precio.R=275;S.precio.M=20;suAplicar();_pin.modo=null;S.role='admin';
 var hoy=iso(TODAY),ay=iso(new Date(TODAY.getTime()-864e5));
 /* simula la nube: on, con caché primero */
 var cbs=[],llam=0;NB.on=true;NB.listo=false;NB.ad={watch:function(path,cb){cbs.push(cb);return function(){}}};var _cd=_cdd56;
 window.__cdd=0;var o=cambioDeDia;
 nbEmpezarSync=nbEmpezarSync; /* envuelto */
 NB.ad._w56=0;var wr=NB.ad;NB.perfil=NB.perfil||{rol:'admin'};try{nbEmpezarSync.call(null)}catch(e){} /* parchea watch; el de l28 espera _cargado */
 return {w:!!wr._w56}});
ok(r.w,'la escucha de la nube queda envuelta',r);
await p.waitForTimeout(600);
r=await p.evaluate(()=>{var hoy=iso(TODAY),ay=iso(new Date(TODAY.getTime()-864e5));
 /* el dueño: lo guardado en el celular dice que la nube iba en ayer */
 S.diaNube=ay;S.rutaDia80=ay;S.salida.ok=true;S.log=[{c:S.cli[0].id,R:1,total:275,pago:275,id:'x'}];var n0=(S.rutasHist||[]).length;
 _nbDiaOk=true;NB.fresco56=false;NB.listo=true;cambioDeDia(ay);var dif=(S.rutasHist||[]).length-n0;
 var a={pend:NB.dia56,dif:dif,log:S.log.length};
 /* llega la nube de verdad: ya iba en hoy (otro celular hizo el cambio) → no se repite */
 S.diaNube=hoy;nb56Fresco(true);a.trasNube=(S.rutasHist||[]).length-n0;a.log2=S.log.length;
 /* segunda vez: la nube sigue en ayer → ahora sí cambia el día */
 NB.fresco56=false;S.diaNube=ay;_nbDiaOk=true;cambioDeDia(ay);nb56Fresco(true);a.cambio=(S.rutasHist||[]).length-n0;a.dia=S.diaNube===hoy;
 return a});
ok(r.pend&&r.dif===0&&r.log===1,'con datos de la caché el cambio de día espera (no archiva nada todavía)',r);
ok(r.trasNube===0&&r.log2===1,'si la nube ya trae el día de hoy, no se repite el cambio de día',r);
ok(r.cambio===1&&r.dia,'si la nube sigue en ayer, al llegar sí se hace el cambio de día',r);
r=await p.evaluate(()=>{NB.fresco56=false;NB.listo=true;var a=nb55Espera();nb56Fresco('sinRed');var b=nb55Espera();NB.fresco56=true;var c=nb55Espera();return {a,b,c,pend:NB.dia56}});
ok(r.a===true&&r.b===false&&r.c===false,'el chofer espera a la nube; sin señal sigue a los 30 s',r);
r=await p.evaluate(()=>{NB.on=false;var hoy=iso(TODAY);REC54.m={};S.role='admin';S.rutaDia80=hoy;S.cierre.sent=true;S.cierre.res={efectivo:500};S.cierreReg={rec:500,f:null,h:'10:00'};render();
 var k=(+S.chofHoy)+'|'+hoy,m=!!rec54()[k];S.atras93=S.atras93||{};S.atras93[k]={id:+S.chofHoy,f:hoy,why:'cierre'};render();var e=S.atras93[k];
 return {m,hecho:!!e.hecho}});
ok(r.m,'el dueño recuerda el cierre que recibió el mismo día',r);
ok(r.hecho,'si ese cierre "revive" como atrasado, se marca recibido otra vez',r);
r=await p.evaluate(()=>{S.cierresPrev=[{n:1,ch:4,f:'x',atras94:1}];borrarPrueba();return {a:Object.keys(S.atras93||{}).length,c:(S.cierresPrev||[]).length,m:Object.keys(rec54()).length}});
ok(r.a===0&&r.c===0&&r.m===0,'borrar datos de prueba también quita cierres guardados y la memoria',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
