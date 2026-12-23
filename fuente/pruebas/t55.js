/* 55 · cambio de día en el celular del dueño con la ruta de HOY del chofer ya en curso: no se archiva como "ayer" ni se reinicia;
   las rutas de ayer sí se archivan como siempre; el chofer no renueva su ruta antes de tener la nube */
const {chromium}=require('playwright');let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
(async()=>{const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:412,height:900}})).newPage();p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
await p.addInitScript(()=>{window.__pnTest=1;window.__hora93=9});await p.goto('file:///mnt/user-data/outputs/platanos-primera-vez.html');await p.waitForTimeout(800);
let r=await p.evaluate(()=>{var U=S.setup;U.veh=[{n:'Camioneta Uno',pl:'AAA1',plEdo:'Baja California',comb:'Gasolina',img:0,odo:1000},{n:'Camioneta Dos',pl:'BBB2',plEdo:'Baja California',comb:'Gasolina',img:0,odo:2000}];U.per=[{n:'Danu',puesto:'chofer',tel:'1'},{n:'Beto',puesto:'chofer',tel:'2'}];
 U.cli=[{n:'C1',a:'x',tel:'1',dias:[0,1,2,3,4,5,6],cred:0,vac:0,ch:'0'},{n:'C2',a:'y',tel:'2',dias:[0,1,2,3,4,5,6],cred:0,vac:0,ch:'1'}];U.prov=[];S.precio.R=275;S.precio.M=20;suAplicar();_pin.modo=null;S.role='admin';
 var hoy=iso(TODAY),ay=iso(new Date(TODAY.getTime()-864e5)),D=+S.chofHoy,B=S.choferes.filter(c=>esCh(c)&&+c.id!==D)[0].id;
 /* la ruta de hoy de Danu (raíz) ya salió y vendió; la de Beto es de AYER y la mandó */
 S.rutaDia80=hoy;S.salida.ok=true;S.salida.R=12;S.log=[{c:S.cli[0].id,R:2,M:0,pr:275,total:550,pago:550,abono:0,V:0,id:'h1'}];S.stops=[{c:S.cli[0].id,done:true,logI:0}];
 var o=chNuevo(+B);o.rutaDia80=ay;o.salida.ok=true;o.log=[{c:S.cli[1].id,R:3,M:0,pr:275,total:825,pago:825,abono:0,V:0,id:'a1'}];o.cierre.sent=true;o.cierre.res={efectivo:825};S.chSt={};S.chSt[B]=o;
 S.rutasHist=[{f:ay,ch:D,log:[{c:S.cli[0].id,R:4,total:1100,id:'y1'}],res:{efectivo:1100},enviado:true}];
 _nbDiaOk=true;cambioDeDia(ay);
 var hD=S.rutasHist.filter(h=>+h.ch===D&&h.f===ay);var hB=S.rutasHist.filter(h=>+h.ch===+B&&h.f===ay);
 return {root:{ch:S.chofHoy,dia:S.rutaDia80,ok:S.salida.ok,log:S.log.length,R:S.salida.R},hD:hD.map(h=>(h.log||[]).length),hB:hB.map(h=>(h.log||[]).length),B:S.chSt[B]?S.chSt[B].rutaDia80:null,f:FALLO77.n}});
ok(r.root.ch!=null&&r.root.dia&&r.root.ok&&r.root.log===1&&r.root.R===12,'la ruta de hoy del chofer (ya en curso) sigue igual: salida, carga y venta',r.root);
ok(JSON.stringify(r.hD)==='[1]','las ventas de ayer de ese chofer siguen completas (no se agrega un "ayer" vacío)',r.hD);
ok(JSON.stringify(r.hB)==='[1]','la ruta de AYER del otro chofer sí se archiva como siempre',r);
ok(r.f===0,'sin fallas',r.f);
r=await p.evaluate(()=>{var on=NB.on,li=NB.listo;NB.on=true;NB.listo=false;var a=rutaRenueva80(),c=cero7Aplica();NB.on=on;NB.listo=li;return {a,c}});
ok(r.a===false&&r.c===false,'sin los datos de la nube, el chofer todavía no renueva su ruta',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
