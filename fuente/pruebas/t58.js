/* 58 · el dueño guarda lo recibido de cada cierre y repara la ruta guardada si la pisa una copia vieja; el chofer ve "Buscando los datos de hoy" */
const {chromium}=require('playwright');let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
(async()=>{const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:412,height:900}})).newPage();p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
await p.addInitScript(()=>{window.__pnTest=1;window.__hora93=9});await p.goto('file:///mnt/user-data/outputs/platanos-primera-vez.html');await p.waitForTimeout(800);
let r=await p.evaluate(()=>{var U=S.setup;U.veh=[{n:'Camioneta Uno',pl:'AAA1',plEdo:'Baja California',comb:'Gasolina',img:0,odo:1000}];U.per=[{n:'Danu',puesto:'chofer',tel:'1'}];
 U.cli=[{n:'C1',a:'x',tel:'1',dias:[0,1,2,3,4,5,6],cred:0,vac:0,ch:'0'}];U.prov=[];S.precio.R=275;S.precio.M=20;suAplicar();_pin.modo=null;S.role='admin';
 var D=+S.chofHoy,hoy=iso(TODAY),ay=iso(new Date(TODAY.getTime()-864e5));REC58.m={};
 S.rutaDia80=ay;S.salida.ok=true;S.log=[{c:S.cli[0].id,R:2,total:520,pago:520,id:'b'}];S.cierre.sent=true;S.cierre.res={efectivo:520};S.cierreReg={rec:520,f:null,h:'18:00'};render();
 var m=rec58()[D+'|'+ay];
 /* cambio de día normal → queda en el historial con su cierre */
 _nbDiaOk=true;cambioDeDia(ay);var h=S.rutasHist.filter(x=>+x.ch===D&&x.f===ay)[0];var bien=!!(h&&h.cierreReg82);
 /* una copia vieja lo pisa (como pasaba por la nube) */
 h.log=[{id:'a1'},{id:'a2'}];h.res=null;h.enviado=false;delete h.cierreReg82;delete h.recep82;S.role='admin';render();
 var h2=S.rutasHist.filter(x=>+x.ch===D&&x.f===ay)[0];
 return {m:!!(m&&m.reg&&m.reg.rec===520&&m.log.length===1),bien,log:h2.log.length,rec:h2.cierreReg82&&h2.cierreReg82.rec,env:h2.enviado,hist:S.hist.some(x=>/había perdido su cierre/.test(x.x))}});
ok(r.m,'el dueño guarda lo recibido, el resumen y las ventas del cierre',r);
ok(r.bien,'el día pasa al historial con su cierre',r);
ok(r.log===1&&r.rec===520&&r.env,'si una copia vieja lo pisa, se regresan sus ventas y lo recibido',r);
ok(r.hist,'queda anotado en el historial',r);
r=await p.evaluate(()=>{var h=S.rutasHist.filter(x=>x.rep58)[0];var n=S.hist.length;render();render();return {n2:S.hist.length-n}});
ok(r.n2===0,'no se repara dos veces',r);
r=await p.evaluate(()=>{var D=+S.chofHoy,ay=iso(new Date(TODAY.getTime()-864e5));var h=S.rutasHist.filter(x=>+x.ch===D&&x.f===ay)[0];
 /* marca de atrasado puesta por la memoria (sin dinero): sí se repara */
 S.atras93=S.atras93||{};S.atras93[D+'|'+ay]={id:D,f:ay,hecho:1,ef:520};h.log=[{id:'q1'},{id:'q2'}];h.res=null;h.enviado=false;delete h.cierreReg82;render();var a=!!h.cierreReg82&&h.log.length===1;
 /* si su dinero sí entró por cierre atrasado (cierresPrev), no se suma otra vez */
 S.cierresPrev=(S.cierresPrev||[]).concat([{n:9,ch:D,f:ay,atras94:1,ef:520}]);h.log=[{id:'q1'}];delete h.cierreReg82;h.res=null;render();var b=!h.cierreReg82;
 S.cierresPrev.pop();return {a,b}});
ok(r.a,'con marca de atrasado de la memoria (sin dinero) sí se repara',r);
ok(r.b,'si el dinero ya entró por cierre atrasado, no se repara (no se cuenta doble)',r);
r=await p.evaluate(()=>{var ay=iso(new Date(TODAY.getTime()-864e5));S.role='rep';S.rutaDia80=ay;var on=NB.on,li=NB.listo,fr=NB.fresco56;NB.on=true;NB.listo=true;NB.fresco56=false;var h=ruta();NB.on=on;NB.listo=li;NB.fresco56=fr;S.role='admin';return /Buscando los datos de hoy/.test(h)&&!/JORNADA FINALIZADA/.test(h)});
ok(r,'el chofer, mientras llega la nube, ve "Buscando los datos de hoy…"',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
