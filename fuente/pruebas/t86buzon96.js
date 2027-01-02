/* 96 · fallas reales de teléfono: comisión con venta posterior al registro de la nómina
   (arrastre se corrige una vez solo si la explicación cuadra al centavo), foto de regreso
   guardada en chSt del chofer actual permite enviar, y «Map not found for provided id.»
   no sale como falla (entra el respaldo Leaflet) */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);

/* 1) Comisión: semana ya registrada con el $20 doble y venta del sábado vuelta 3 ($10) posterior */
let r=await p.evaluate(()=>{S.role='admin';S.encOn=false;var ch=S.choferes.filter(c=>c.puesto==='chofer')[0];
 ch.sz={tipo:'base',base:1200,comC:10,comK:0,comViaje:0};ch.ing='';ch.baja118='';ch.faltas118=[];ch.vac118=[];ch.desc118=0;
 S.precio.R=450;
 var d=function(n){return iso(new Date(TODAY.getTime()-n*864e5))};
 var ini=d(14),hasta=d(8),rec=d(12),pag=d(10),ini2=d(7),fin2=d(1);
 function escenario(posterior,gano){
  var rec17=[{c:S.cli[0].id,R:1,M:0,V:1,total:450,pago:450,abono:0,folio107:'B-0236',_k:'rec96a'},
             {c:S.cli[1].id,R:1,M:0,V:1,total:450,pago:450,abono:0,folio107:'B-0236',_k:'rec96b'}];
  var pag19={id:'v96pag',c:S.cli[2].id,R:1,M:0,V:1,total:450,pago:450,abono:0,folio107:'B-0236',h:'11:20'};
  S.rutasHist=(S.rutasHist||[]).filter(x=>!(x&&+x.ch===+ch.id&&x.f>=ini&&x.f<=fin2));
  S.rutasHist.push({f:rec,ch:ch.id,log:rec17,enviado:true},{f:pag,ch:ch.id,log:[pag19],enviado:true});
  S.rutasHist.push({f:ini2,ch:ch.id,log:[{id:'v96sem',c:S.cli[2].id,R:24,M:0,V:24,total:10800,pago:10800,abono:160.2}],enviado:true});
  if(posterior){var v3={id:'v96v3',c:S.cli[2].id,R:1,M:0,V:1,total:450,pago:450,abono:0,folio107:'B-0300',h:'18:05'};
   S.rutasHist.push({f:fin2,ch:ch.id,n120:3,parcial120:1,log:[v3],enviado:true},
                    {f:fin2,ch:ch.id,log:[Object.assign({},v3)],enviado:true});}
  S.pagosSueldo=(S.pagosSueldo||[]).filter(x=>!(x&&+x.ch===+ch.id&&x.ini>=ini));
  S.pagosSueldo.push({ch:ch.id,f:hasta,ini:ini,fin:hasta,m:1500,det86:{gano:1500,bo:0,ad:0,fa:0,queda:0}});
  S.pagosSueldo.push({ch:ch.id,f:fin2,ini:ini2,fin:fin2,m:0,det86:{gano:gano,bo:0,ad:0,fa:1799,queda:335.44}});
  S.faltantes=(S.faltantes||[]).filter(x=>!(x&&+x.ch===+ch.id&&x.pend));
  S.faltantes.push({ch:ch.id,m:335.44,fecha:fin2,desc:true,pend:true,arrastre:true,txt:'Lo que faltó descontar'},
                   {ch:ch.id,m:10,fecha:iso(TODAY),desc:true,pend:true,txt:'Cobro'});
  ch.comPag86={ini:ini2,hasta:fin2,ids:['v96sem']};
  S.hist=(S.hist||[]).filter(x=>!/se le corrigió lo que quedó debiendo/.test(x.x||''));
 }
 var total=function(){return r2(sum(S.faltantes.filter(x=>x.pend),x=>x.m))};
 escenario(true,1463.56);
 var faltaAntes=comFalta86(ch).m,antes=total(),n1=corrArrastreB97();
 var arr=S.faltantes.filter(x=>x.arrastre)[0],pago=S.pagosSueldo[S.pagosSueldo.length-1];
 var despues=total(),faltaDespues=comFalta86(ch).m,n2=corrArrastreB97(),n92=corrArrastreB97();
 var conPost={faltaAntes:faltaAntes,antes:antes,n1:n1,arr:arr.m,gano:pago.det86.gano,queda:pago.det86.queda,
  despues:despues,faltaDespues:faltaDespues,n2:n2,n92:n92,posterior:pago.corr97&&pago.corr97.posterior,comP:pago.corr97&&pago.corr97.comP};
 escenario(false,1463.56);
 var n3=corrArrastreB97();arr=S.faltantes.filter(x=>x.arrastre)[0];pago=S.pagosSueldo[S.pagosSueldo.length-1];
 var sinPost={n:n3,arr:arr.m,gano:pago.det86.gano,despues:total(),posterior:pago.corr97&&pago.corr97.posterior};
 escenario(true,1458.56);
 var n4=corrArrastreB97();arr=S.faltantes.filter(x=>x.arrastre)[0];pago=S.pagosSueldo[S.pagosSueldo.length-1];
 var noCuadra={n:n4,arr:arr.m,gano:pago.det86.gano,despues:total(),corr:!!(pago.corr92||pago.corr97)};
 return {conPost:conPost,sinPost:sinPost,noCuadra:noCuadra}});
ok(r.conPost.faltaAntes===10&&r.conPost.antes===345.44,'antes: venta sábado vuelta 3 es «comisión que faltó» $10; faltante $345.44',r.conPost);
ok(r.conPost.n1===1&&r.conPost.arr===355.44&&r.conPost.gano===1443.56&&r.conPost.queda===355.44&&r.conPost.despues===365.44,
  'con venta posterior: arrastre $335.44 → $355.44, ganado $1,443.56, faltante $365.44',r.conPost);
ok(r.conPost.posterior===10&&r.conPost.comP===253.56&&r.conPost.faltaDespues===10,
  'posterior $10 excluida de la comprobación (comP $253.56) y sigue faltando para la semana siguiente',r.conPost);
ok(r.conPost.n2===0&&r.conPost.n92===0,'correr 96 y 92 otra vez no duplica',r.conPost);
ok(r.sinPost.n===1&&r.sinPost.arr===355.44&&r.sinPost.gano===1443.56&&r.sinPost.despues===365.44&&r.sinPost.posterior===0,
  'sin venta posterior sigue corrigiendo igual',r.sinPost);
ok(r.noCuadra.n===0&&r.noCuadra.arr===335.44&&r.noCuadra.gano===1458.56&&r.noCuadra.despues===345.44&&!r.noCuadra.corr,
  'si no cuadra al centavo no toca dinero ni marcas',r.noCuadra);

/* 2) Foto de regreso en chSt del chofer actual */
r=await p.evaluate(()=>{var ch=S.choferes.filter(c=>c.puesto==='chofer')[0],hoy=iso(TODAY);
 S.role='rep';S.chofHoy=ch.id;S.rutaDia80=hoy;
 var foto='data:image/jpeg;base64,'+new Array(70331-22).join('A');
 S.cierre={sent:false,gxConf:true,salioR:2,salioM:0,fotoReg:null,res:null};
 S.log=[{c:S.cli[0].id,R:1,M:0,V:1,total:450,pago:450,abono:0}];
 S.cambios=[];S.rutasHist=[];S.recep=null;S.fotoNo=null;
 S.chSt={};S.chSt[ch.id]={rutaDia80:hoy,cierre:{sent:false,salioR:2,salioM:0,fotoReg:foto}};
 var puede=confMsg({act:'enviar'})!==null,sincronizada=S.cierre.fotoReg===foto;
 S.cierre={sent:false,gxConf:true,salioR:2,salioM:0,fotoReg:null,fotoRegNo92:null,res:null};
 S.chSt[ch.id]={rutaDia80:hoy,cierre:{sent:false,salioR:2,salioM:0,fotoReg:null}};
 var bloqueado=confMsg({act:'enviar'})===null&&!S.cierre.fotoReg;
 S.chSt[ch.id].cierre.fotoRegNo92={mot:'No prende la cámara',h:'18:30',f:hoy,ch:ch.id};
 var conMotivo=confMsg({act:'enviar'})!==null&&S.cierre.fotoReg===null&&!!S.cierre.fotoRegNo92;
 S.cierre={sent:false,gxConf:true,salioR:3,salioM:0,fotoReg:null,fotoRegNo92:null,res:null};
 S.chSt[ch.id]={rutaDia80:hoy,cierre:{sent:true,salioR:2,salioM:0,fotoReg:foto}};
 var noResucita=confMsg({act:'enviar'})===null&&!S.cierre.fotoReg;
 return {fotoLen:foto.length,puede:puede,sincronizada:sincronizada,bloqueado:bloqueado,conMotivo:conMotivo,noResucita:noResucita}});
ok(r.puede&&r.sincronizada,'foto en chSt del chofer actual se sincroniza a S.cierre y permite enviar',r);
ok(r.bloqueado,'sin foto y sin motivo el envío sigue bloqueado (no se inventa foto)',r);
ok(r.conMotivo,'motivo «No pude» en chSt también se sincroniza y deja enviar',r);
ok(r.noResucita,'foto de un cierre anterior ya enviado no se resucita',r);

/* 3) Mapa: «Map not found for provided id.» no es falla; otros errores no se tapan */
r=await p.evaluate(async()=>{var probs0=(S.probs||[]).length;
 var m=envuelveMapaB96({destroy:()=>Promise.reject(new Error('Map not found for provided id.')),
  addMarkers:()=>Promise.reject(new Error('Map not found for provided id.')),
  setCamera:()=>Promise.reject(new Error('otro error de mapa'))});
 var d=await m.destroy(),mk=await m.addMarkers([]);
 apErr('error interno','promesa: Map not found for provided id.');
 var probsTras=(S.probs||[]).length,otro=null;
 try{await m.setCamera({})}catch(e){otro=e.message}
 return {d:d===undefined,mk:Array.isArray(mk)&&mk.length===0,probs0:probs0,probsTras:probsTras,otro:otro}});
ok(r.d&&r.mk,'destroy/addMarkers de mapa inexistente se atrapan sin falla',r);
ok(r.probsTras===r.probs0,'ese mensaje exacto no se anota en Problemas',r);
ok(r.otro==='otro error de mapa','otros errores de mapa no se tapan',r);

ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
