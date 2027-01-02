/* 98 · Fotos de vehículo no se registraban (fotoTomada sin onerror = silencio; fotosViejas139
   borraba el «No pude» del regreso por ser el mismo SVG que en salida; una copia vieja podía
   pisar la foto recién tomada) y fotoReg vieja sin identidad seguía en el cierre nuevo.
   Mapa de Rutas con zoom continente por pin GPS lejano en el encuadre y hueco sobre el encabezado.
   Prueba: encuadre sin pin lejano, No pude sobrevive, foto de sesión sobrevive, foto vieja sí se
   borra, fotoReg sellada/restaurada/reemplazada/limpiada por vuelta y día, sin errores de página. */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);

let r=await p.evaluate(()=>{
 const out={};
 const sinFoto=mot=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg><text>Sin foto</text><text>'+mot+'</text></svg>');
 const fotoReal=n=>'data:image/jpeg;base64,'+'A'.repeat(4000)+n;
 /* encuadre */
 const ver={lat:BOD.lat+0.02,lng:BOD.lng+0.01},tij={lat:32.548,lng:-116.94};
 out.enc=B98.encuadre98([BOD,ver,tij]).length;
 out.encLejos=B98.encuadre98([tij]).length;
 /* fotosViejas139 */
 S.role='rep';S.chofHoy=S.choferes[0].id;S.cierre={sent:false,salioR:3,salioM:0,fotoReg:null};
 S.salida={fotos:{frente:sinFoto('cámara rota'),atras:fotoReal(1)},fotosFin:{frente:sinFoto('cámara rota'),atras:fotoReal(1),izq:fotoReal(2)},err:''};
 B98.guardia98();
 B98.REG98().veh['fotosFin.atras']={v:fotoReal(1),h:Date.now()};
 out.n139=fotosViejas139();
 out.noPude=S.salida.fotosFin.frente===sinFoto('cámara rota');
 out.sesion=S.salida.fotosFin.atras===fotoReal(1);
 /* foto vieja sin registro de sesión sí se borra */
 S.salida.fotos={frente:fotoReal(9)};S.salida.fotosFin={frente:fotoReal(9)};
 delete B98.REG98().veh['fotosFin.frente'];
 out.nVieja=fotosViejas139();out.viejaFuera=S.salida.fotosFin.frente===null;
 /* fotoReg: disparo en sesión se sella, pisada se restaura, nueva reemplaza */
 S.cierre={sent:false,salioR:3,salioM:0,fotoReg:null};S.chSt={};S.chSt[S.chofHoy]={cierre:{sent:false,salioR:3,salioM:0,fotoReg:null}};
 B98.guardia98();
 S.cierre.fotoReg=fotoReal(5);B98.guardia98();
 out.sellada=!!S.cierre.fotoReg98&&S.chSt[S.chofHoy].cierre.fotoReg===fotoReal(5);
 S.cierre.fotoReg=null;B98.guardia98();
 out.restaurada=S.cierre.fotoReg===fotoReal(5);
 S.cierre.fotoReg=fotoReal(6);B98.guardia98();
 out.reemplaza=S.cierre.fotoReg===fotoReal(6)&&S.chSt[S.chofHoy].cierre.fotoReg===fotoReal(6);
 /* otra vuelta: se limpia con motivo */
 (function(){var R=B98.REG98(),g=S.cierre,v=S.chSt;R.reg=null;R.regVisto=undefined;S.chSt={};S.cierre={sent:false,salioR:3,salioM:0,fotoReg:fotoReal(7)};B98.guardia98();out.ajena=S.cierre.fotoReg===fotoReal(7)&&!!S.cierre.fotoReg98;S.cierre=g;S.chSt=v;R.reg=null;B98.guardia98()})();
 /* cargar más en ruta cambia las cajas pero es el mismo cierre: la foto se queda */
 S.cierre.salioR=5;S.chSt[S.chofHoy].cierre.salioR=5;B98.guardia98();out.cargaMas=S.cierre.fotoReg===fotoReal(6);
 S.cierresPrev=(S.cierresPrev||[]).concat([{ch:S.chofHoy,f:S.rutaDia80||iso(TODAY),n:1}]);S.cierre.fotoRegNo92={mot:'x'};
 B98.guardia98();
 out.otraVuelta=S.cierre.fotoReg===null&&S.cierre.fotoRegNo92===null;
 return out;
});
ok(r.enc===2,'encuadre excluye pin lejano',r);
ok(r.encLejos===1,'encuadre todo lejos no vacía');
ok(r.noPude,'No pude de regreso sobrevive a fotosViejas139');
ok(r.sesion&&r.n139===0,'foto de sesión sobrevive, n=0');
ok(r.viejaFuera&&r.nVieja===1,'foto vieja repetida sí se borra (139 intacto)');
ok(r.ajena===true,'(unión) una foto sin sello de este cierre no se borra: se conserva y se sella',r.ajena);
ok(r.sellada,'fotoReg sellada y copiada a chSt');
ok(r.restaurada,'fotoReg restaurada tras pisada');
ok(r.reemplaza,'fotoReg nueva reemplaza en ambas copias');
ok(r.cargaMas,'(unión) cargar más en ruta no borra la foto de regreso');
ok(r.otraVuelta,'fotoReg de otra vuelta se limpia con motivo');
ok(!errs.length,'sin errores de página',errs);
console.log('\n'+nOK+' OK · '+nF+' FAIL');
await b.close();process.exit(nF?1:0)})().catch(e=>{console.error(e);process.exit(1)});
