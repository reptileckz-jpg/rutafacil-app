/* 57 · una copia vieja del chofer en S.chSt no pisa el día de ayer; se archiva con su fecha; gastos de hoy una sola vez */
const {chromium}=require('playwright');let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
(async()=>{const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:412,height:900}})).newPage();p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
await p.addInitScript(()=>{window.__pnTest=1;window.__hora93=9});await p.goto('file:///mnt/user-data/outputs/platanos-primera-vez.html');await p.waitForTimeout(800);
let r=await p.evaluate(()=>{var U=S.setup;U.veh=[{n:'Camioneta Uno',pl:'AAA1',plEdo:'Baja California',comb:'Gasolina',img:0,odo:1000}];U.per=[{n:'Danu',puesto:'chofer',tel:'1'}];
 U.cli=[{n:'C1',a:'x',tel:'1',dias:[0,1,2,3,4,5,6],cred:0,vac:0,ch:'0'}];U.prov=[];S.precio.R=275;S.precio.M=20;suAplicar();_pin.modo=null;S.role='admin';
 var D=+S.chofHoy,d=n=>iso(new Date(TODAY.getTime()-n*864e5)),hoy=d(0),ay=d(1),ant=d(2);
 /* raíz: chofer D con la ruta de AYER enviada (1 venta $520); chSt[D]: copia vieja de ANTEAYER, 2 ventas, sin cierre */
 S.rutaDia80=ay;S.salida.ok=true;S.log=[{c:S.cli[0].id,R:2,total:520,pago:520,id:'b'}];S.cierre.sent=true;S.cierre.res={efectivo:520};S.cierreReg={rec:520,f:null};
 var o=chNuevo(D);o.rutaDia80=ant;o.salida.ok=true;o.log=[{c:S.cli[0].id,R:3,total:780,id:'a1'},{c:S.cli[0].id,R:2,total:520,id:'a2'}];S.chSt={};S.chSt[D]=o;
 S.rutasHist=[{f:ant,ch:D,log:[{id:'a1'},{id:'a2'},{id:'a3'}],res:{efectivo:1300},enviado:true}];
 _nbDiaOk=true;cambioDeDia(ay);
 var H=S.rutasHist.filter(h=>+h.ch===D);
 return {ay:H.filter(h=>h.f===ay).map(h=>[(h.log||[]).length,!!h.res]),ant:H.filter(h=>h.f===ant).map(h=>[(h.log||[]).length,!!h.res]),chSt:!!(S.chSt||{})[D],f:FALLO77.n}});
ok(JSON.stringify(r.ay)==='[[1,true]]','el día de ayer queda con SU venta y su cierre (la copia vieja no lo pisa)',r);
ok(JSON.stringify(r.ant)==='[[3,true]]','el día de antes (ya con cierre) no se toca',r);
ok(!r.chSt,'la copia vieja del mismo chofer se quita de las guardadas',r);
r=await p.evaluate(()=>{var D=+S.chofHoy,d=n=>iso(new Date(TODAY.getTime()-n*864e5));
 /* copia vieja de hace 3 días que NO está en el historial: se archiva con SU fecha */
 var o=chNuevo(D);o.rutaDia80=d(3);o.salida.ok=true;o.log=[{c:S.cli[0].id,R:1,total:260,id:'z'}];S.chSt={};S.chSt[D]=o;S.rutaDia80=d(0);var hoy=d(0);
 _nbDiaOk=true;cambioDeDia(d(1));var H=S.rutasHist.filter(h=>+h.ch===D&&h.f===d(3));return {n:H.length,log:H[0]&&H[0].log.length,ay:S.rutasHist.filter(h=>+h.ch===D&&h.f===d(1)).length}});
ok(r.n===1&&r.log===1,'una copia vieja que no estaba guardada se archiva con su propia fecha',r);
r=await p.evaluate(()=>{var h=iso(TODAY);HIST.length=0;HIST.push({d:h,gt:999});HIST.push({d:iso(new Date(TODAY.getTime()-864e5)),gt:100});var a=gPer(iso(new Date(TODAY.getTime()-6*864e5))),g=gHoy();return {a,g}});
ok(Math.abs(r.a-(r.g+100))<0.01,'Gastos de la semana = hoy una sola vez + días anteriores',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
