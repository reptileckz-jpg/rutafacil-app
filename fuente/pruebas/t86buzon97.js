/* 97 · buzon96 en teléfono no corrigió comisión (venta posterior B-0269 SIN hora) y PAGEERROR
   «Map not found for provided id.» seguía al entrar a Rutas: comisión sin hora solo con comprobación
   exacta (día fin, id, folio único, llaves fuera de comPag86.ids, suma al centavo; con hora > h88),
   sin marcar pagada e idempotente; folio repetido / ya en ids / suma distinta / sin id no tocan.
   Mapa: prototipo de GoogleMap envuelto, updateMapBounds por GMAPA_PL.onScroll con catch,
   ResizeObserver interno neutralizado solo en elementos de mapa, observador propio onResize/onDisplay,
   sin anotar falla y con respaldo; otros errores no se tapan. */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);

/* 1) Comisión: caso exacto del teléfono, venta del día fin sin hora */
let r=await p.evaluate(()=>{S.role='admin';S.encOn=false;var ch=S.choferes.filter(c=>c.puesto==='chofer')[0];
 ch.sz={tipo:'base',base:1200,comC:10,comK:0,comViaje:0};ch.ing='';ch.baja118='';ch.faltas118=[];ch.vac118=[];ch.desc118=0;
 S.precio.R=450;
 var d=function(n){return iso(new Date(TODAY.getTime()-n*864e5))};
 var ini=d(14),hasta=d(8),rec=d(12),pag=d(10),ini2=d(7),fin2=d(1),diaRep=d(4);
 function escenario(opts){
  opts=opts||{};
  var rec17=[{c:S.cli[0].id,R:1,M:0,V:1,total:450,pago:450,abono:0,folio107:'B-0236',_k:'rec97a'},
             {c:S.cli[1].id,R:1,M:0,V:1,total:450,pago:450,abono:0,folio107:'B-0236',_k:'rec97b'}];
  var pag19={id:'v97pag',c:S.cli[2].id,R:1,M:0,V:1,total:450,pago:450,abono:0,folio107:'B-0236',h:'11:20'};
  S.rutasHist=(S.rutasHist||[]).filter(x=>!(x&&+x.ch===+ch.id&&x.f>=ini&&x.f<=fin2));
  S.rutasHist.push({f:rec,ch:ch.id,log:rec17,enviado:true},{f:pag,ch:ch.id,log:[pag19],enviado:true});
  S.rutasHist.push({f:ini2,ch:ch.id,log:[{id:'v97sem',c:S.cli[2].id,R:opts.Rsem||24,M:0,V:24,total:10800,pago:10800,abono:160.2}],enviado:true});
  var v269={pnR:450,trans:0,pnM:0,Vr:1,total:450,tarj:0,V:1,cn:'Cliente',may:0,forma:'efe',M:0,tR:450,abono:0,pm:450,R:1,c:300002,folio107:'B-0269',pr:450,pago:450};
  if(!opts.sinId)v269.id='v97v269';else v269._k='rec97v269';
  if(opts.hora)v269.h=opts.hora;
  S.rutasHist.push({f:fin2,ch:ch.id,log:[v269],enviado:true},{f:fin2,ch:ch.id,log:[Object.assign({},v269)],enviado:true});
  if(opts.folioRepetido)S.rutasHist.push({f:diaRep,ch:ch.id,log:[{id:'v97rep',c:S.cli[2].id,R:1,M:0,V:1,total:450,pago:450,abono:0,folio107:'B-0269',h:'10:00'}],enviado:true});
  S.pagosSueldo=(S.pagosSueldo||[]).filter(x=>!(x&&+x.ch===+ch.id&&x.ini>=ini));
  S.pagosSueldo.push({ch:ch.id,f:hasta,ini:ini,fin:hasta,m:1500,det86:{gano:1500,bo:0,ad:0,fa:0,queda:0}});
  S.pagosSueldo.push({ch:ch.id,f:fin2,ini:ini2,fin:fin2,m:0,det86:{gano:opts.gano!=null?opts.gano:1463.56,bo:0,ad:0,fa:1799,queda:335.44}});
  S.faltantes=(S.faltantes||[]).filter(x=>!(x&&+x.ch===+ch.id&&x.pend));
  S.faltantes.push({ch:ch.id,m:335.44,fecha:fin2,desc:true,pend:true,arrastre:true,txt:'Lo que faltó descontar'},
                   {ch:ch.id,m:10,fecha:iso(TODAY),desc:true,pend:true,txt:'Cobro'});
  var ids=['v97sem'];for(var i=0;i<72;i++)ids.push('idSemana97_'+i);
  if(opts.folioRepetido)ids.push('v97rep');
  if(opts.yaEnIds)ids.push('v97v269');
  ch.comPag86={ini:ini2,hasta:fin2,ids:ids,f88:fin2,h88:'07:32'};
  S.hist=(S.hist||[]).filter(x=>!/se le corrigió lo que quedó debiendo/.test(x.x||''));
 }
 var total=function(){return r2(sum(S.faltantes.filter(x=>x.pend),x=>x.m))};
 function corre(opts){escenario(opts);var faltaAntes=comFalta86(ch).m,antes=total(),n1=corrArrastreB97();
  var arr=S.faltantes.filter(x=>x.arrastre)[0],pago=S.pagosSueldo[S.pagosSueldo.length-1];
  return {faltaAntes:faltaAntes,antes:antes,n1:n1,arr:arr.m,gano:pago.det86.gano,queda:pago.det86.queda,
   despues:total(),faltaDespues:comFalta86(ch).m,n2:corrArrastreB97(),n96:corrArrastreB97(),n92:corrArrastreB97(),
   posterior:pago.corr97&&pago.corr97.posterior,comP:pago.corr97&&pago.corr97.comP,sinHora:pago.corr97&&pago.corr97.sinHora,
   corr:!!(pago.corr92||pago.corr96||pago.corr97)}}
 return {exacto:corre({}),folioRep:corre({folioRepetido:true,Rsem:23}),yaIds:corre({yaEnIds:true}),
  suma:corre({gano:1458.56}),sinId:corre({sinId:true}),horaAntes:corre({hora:'07:00'}),horaDespues:corre({hora:'18:05'})}});
ok(r.exacto.faltaAntes===10&&r.exacto.antes===345.44,'antes: B-0269 sin hora es «comisión que faltó» $10; faltante $345.44',r.exacto);
ok(r.exacto.n1===1&&r.exacto.arr===355.44&&r.exacto.gano===1443.56&&r.exacto.queda===355.44&&r.exacto.despues===365.44,
  'sin hora: arrastre $335.44 → $355.44, ganado $1,443.56, faltante $365.44',r.exacto);
ok(r.exacto.posterior===10&&r.exacto.comP===253.56&&r.exacto.sinHora===true&&r.exacto.faltaDespues===10,
  'posterior $10 sin hora excluida de la comprobación (comP $253.56) y sigue faltando, no marcada pagada',r.exacto);
ok(r.exacto.n2===0&&r.exacto.n96===0&&r.exacto.n92===0,'correr la corrección varias veces no duplica',r.exacto);
ok(r.folioRep.n1===0&&r.folioRep.arr===335.44&&!r.folioRep.corr,'folio B-0269 repetido en la semana: no toca',r.folioRep);
ok(r.yaIds.n1===0&&r.yaIds.arr===335.44&&!r.yaIds.corr,'llaves ya en comPag86.ids: no toca',r.yaIds);
ok(r.suma.n1===0&&r.suma.arr===335.44&&!r.suma.corr,'suma distinta, no cuadra al centavo: no toca',r.suma);
ok(r.sinId.n1===0&&r.sinId.arr===335.44&&!r.sinId.corr,'venta sin id (recuperada): no toca',r.sinId);
ok(r.horaAntes.n1===0&&r.horaAntes.arr===335.44,'con hora 07:00 ≤ h88 07:32: no toca',r.horaAntes);
ok(r.horaDespues.n1===1&&r.horaDespues.arr===355.44&&r.horaDespues.sinHora===false,'con hora 18:05 > h88: sigue corrigiendo',r.horaDespues);

/* 2) Mapa: rechazo exacto atrapado en la raíz, sin anotar falla; otros errores no se tapan */
r=await p.evaluate(async()=>{var probs0=(S.probs||[]).length,EX='Map not found for provided id.';
 var el=document.createElement('capacitor-google-map');el.style.width='100px';el.style.height='100px';document.body.appendChild(el);
 var cbMapa=0,cbDiv=0;
 new ResizeObserver(function(){cbMapa++}).observe(el);
 var div=document.createElement('div');div.style.width='50px';div.style.height='50px';document.body.appendChild(div);
 new ResizeObserver(function(){cbDiv++}).observe(div);
 await new Promise(function(res){setTimeout(res,80)});
 var plCalls=[];
 window.GMAPA_PL={destroy:function(){plCalls.push('destroy');return Promise.reject(new Error(EX))},
  onScroll:function(){plCalls.push('onScroll');return Promise.reject(new Error(EX))},
  onResize:function(){plCalls.push('onResize');return Promise.reject(new Error(EX))},
  onDisplay:function(){plCalls.push('onDisplay');return Promise.reject(new Error(EX))},
  enableTouch:function(){return Promise.reject(new Error(EX))},disableTouch:function(){return Promise.resolve()}};
 function Mapa97(id,element){this.id=id;this.element=element}
 Mapa97.create=function(o){return Promise.resolve(new Mapa97(o.id,o.element))};
 Mapa97.prototype.destroy=function(){return Promise.reject(new Error(EX))};
 Mapa97.prototype.enableTrafficLayer=function(){return Promise.reject(new Error(EX))};
 Mapa97.prototype.addMarkers=function(){return Promise.reject(new Error(EX))};
 Mapa97.prototype.setCamera=function(){return Promise.reject(new Error('otro error de mapa'))};
 Mapa97.prototype.updateMapBounds=function(){window.__origBounds97=(window.__origBounds97||0)+1;Promise.reject(new Error(EX))};
 window.GMAPA=Mapa97;instalaMapaB97();
 var m=await GMAPA.create({id:'gm97',element:el});
 var temprano=new Mapa97('gm97b',el);
 var t=await temprano.enableTrafficLayer(true),dd=await temprano.destroy(),mk=await m.addMarkers([]);
 var ub=await m.updateMapBounds();
 var onR=await GMAPA_PL.onResize({id:'gm97',mapBounds:{}}),onD=await GMAPA_PL.onDisplay({id:'gm97',mapBounds:{}});
 apErr('error interno','promesa: '+EX);
 var probsTras=(S.probs||[]).length,otro=null;
 try{await m.setCamera({})}catch(e){otro=e.message}
 await new Promise(function(res){setTimeout(res,30)});
 return {cbMapa:cbMapa,cbDiv:cbDiv,t:t===undefined,dd:dd===undefined,mk:Array.isArray(mk)&&mk.length===0,
  ub:ub===undefined,origBounds:window.__origBounds97||0,plCalls:plCalls,
  onR:onR===undefined,onD:onD===undefined,probs0:probs0,probsTras:probsTras,otro:otro}});
ok(r.cbMapa===0&&r.cbDiv>0,'ResizeObserver interno neutralizado solo en elemento de mapa; en un div pasa normal',r);
ok(r.t&&r.dd&&r.mk,'enableTrafficLayer/destroy tempranos y addMarkers con mapa inexistente: atrapados en prototipo',r);
ok(r.ub&&r.origBounds===0&&r.plCalls.indexOf('onScroll')>-1,'updateMapBounds por GMAPA_PL.onScroll con catch; el original suelto nunca corre',r);
ok(r.onR&&r.onD&&r.plCalls.indexOf('onResize')>-1&&r.plCalls.indexOf('onDisplay')>-1,'GMAPA_PL.onResize/onDisplay con ese mensaje: atrapados',r);
ok(r.probsTras===r.probs0,'ese mensaje exacto no se anota en Problemas',r);
ok(r.otro==='otro error de mapa','otros errores de mapa no se tapan',r);

ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
