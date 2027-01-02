/* ===================== TEMA · Buzón 94: tutorial GUIADO dentro de la app (29 dic) =====================
   Reemplaza/mejora el tutorial viejo (l7: 5 pasos dueño + 5 chofer, luego parches l30/l43/l63/
   l65/l81/tema-pantallas). Mismo lugar de lanzamiento: «Ver el tutorial otra vez» en Ajustes y
   «Aprende la app» en Más (data-act="tutver" -> tutIniciar), para no confundir ni duplicar.
   Qué estaba roto del viejo (auditoría en LEEME):
   - Dueño paso «Botón +» apuntaba a .fab: ya no hay elemento .fab en la app actual (el + de hoy
     es otro y buzon87 lo esconde en Precio de hoy) => globo al centro sin señalar nada.
   - «Menú» apuntaba a [data-act="menu"]: ya no se crea ese botón (Ajustes vive en Más).
   - «Finanzas/Mostrar» ya no se llama así (Números de hoy con ojito) y el texto quedó viejo.
   - Chofer no explicaba mapa de Google/respaldo, crédito/deuda de hoy, corregir, pedir
     corrección, foto de regreso/«No pude», comisión/nómina, cobro con motivo, encargado.
   - Sin botón Atrás, letra chica (15px), sin navegar solo a la pantalla de cada paso: si el
     elemento no estaba en Inicio/Ruta, el globo salía al centro sin hueco.
   Nuevo: recorrido completo por rol desde Google Maps, hueco iluminado sobre el botón real,
   burbuja grande, Atrás/Siguiente/Salir, «Paso X de Y», navega solo, salta pasos cuyo elemento
   no aparece (anotados en window.__tut94saltados), claro/oscuro con variables de la app,
   oferta una sola vez en primera entrada («Ahora no» grande), nunca mueve dinero ni guarda.
   Va después de buzon93, antes de tema-quieto-fin.js. Nombres B94 / 94.
   ============================================================================================ */

/* pasos: [selector, título, texto corto, pestaña] — el texto dice qué tocar, qué debe ver y
   qué hacer si se equivoca, en una frase. */
var TUT94={
 admin:[
  ['[data-vivo], .gm-style, .leaflet-container, [data-x="rut92s"], main .card','El mapa de Google','En Rutas el mapa chico es Google Maps con tráfico: pines de bodega, clientes y dónde va el chofer. Tócalo para verlo grande.','rutas'],
  ['[data-vivo], .leaflet-container, [data-x="rut92s"], main .card','Mapa de respaldo','Si el mapa se ve distinto es el respaldo sin internet: no hagas nada, al volver la señal Google regresa solo.','rutas'],
  ['[data-act="gpsir"], [data-x="rut92s"], main .card','Buscar y ordenar','«Buscar el lugar» ubica un cliente nuevo y «Ordenar con tráfico» acomoda las paradas. Si no hay internet, sigue el orden de la lista.','rutas'],
  ['nav.tabs','Tus secciones','Abajo cambias de sección: Inicio, Rutas, Clientes, Bodega, Cargas y Más. El «?» de arriba explica cada pantalla.','inicio'],
  ['[data-x="precio65"], .card.deco-pl, .card.pfix, main .card','Precio de hoy','Cada mañana confirma el precio y revisa «Ganas». Si te equivocas, tócalo otra vez y corrígelo antes de mandar la ruta.','inicio'],
  ['[data-x="hoy92"], main .card','Tu lista «Hoy»','Lo urgente va en rojo hasta arriba, atiende una tarjeta a la vez. Los avisos repetidos vienen agrupados con ×N.','inicio'],
  ['[data-x="hoy92"], main .card','¿Solo abonó?','La tarjeta trae la cuenta completa: debía, abonó, quedó debiendo hoy. Si pagó todo, esta tarjeta ya no sale.','inicio'],
  ['nav.tabs button[data-t="cargas"], nav.tabs','Cargas','Aquí registras la fruta que llegó: cajas, kilos y costo. Sin costo, la ganancia sale inflada y la app te avisa.','cargas'],
  ['nav.tabs button[data-t="bodega"], nav.tabs','Bodega y taras','Verdes, maduras y vacías, y dónde están las taras. Si faltan, primero cuenta físicamente: el ajuste se registra con motivo.','bodega'],
  ['[data-x="rut92s"], nav.tabs button[data-t="rutas"], main .card','Armar la ruta','Clientes, cajas por cliente y orden por chofer. Al mandar la ruta, al chofer le llega el aviso en su celular.','rutas'],
  ['[data-x="rut92s"], [data-x="hoy92"], main .card','Recibir la vuelta','Cuenta efectivo y cajas antes de confirmar: la app dice cuánto esperaba. Si el chofer no pudo tomar la foto, verás su motivo.','rutas'],
  ['nav.tabs button[data-t="clientes"], nav.tabs','Clientes y crédito','En la ficha ves cuánto debe hoy. Al abonar, la ventana dice «hoy debe $X y queda en $Y»: léela antes de tocar sí.','clientes'],
  ['[data-x="hoy92"], main .card','Correcciones del chofer','Una vuelta cerrada no se cambia desde su celular: te pide corrección con cliente, cajas y monto. Aprueba solo si estás seguro.','inicio'],
  ['nav.tabs button[data-t="mas"], nav.tabs','Nómina y comisión','En Más → Personal → Sueldos: base + comisión − faltantes = a pagar. Una venta ya pagada no se paga dos veces.','mas'],
  ['nav.tabs button[data-t="mas"], nav.tabs','Cobrar al chofer','Escribe siempre el motivo: sin motivo no se registra, y con motivo le llega el aviso y se le descuenta.','mas'],
  ['nav.tabs button[data-t="mas"], nav.tabs','Gastos, gasolina y banco','Gastos con foto del ticket, gasolina con odómetro y ¿quedó lleno?, y el banco dice el mes: «Pagar del banco (jun 15)».','mas'],
  ['[data-x="hoy92"], main .card','Encargado y avisos','Si dejas encargado, al terminar le llega el aviso al chofer. Los urgentes de dinero atiéndelos el mismo día.','inicio'],
  ['nav.tabs button[data-t="mas"], nav.tabs','Cuadre','Aquí ves tu ganancia del día, semana, mes o año: ventas menos fruta menos gastos. Es la misma cifra en Inicio, Cuadre y Estadísticas.','mas'],
  ['nav.tabs button[data-t="mas"], nav.tabs','Sugerencias','Cada sugerencia trae sus números: cliente que compra menos, deuda vieja, fruta que se pierde. Tú decides, nada se aplica solo.','mas'],
  ['nav.tabs button[data-t="mas"], nav.tabs','Modo oscuro y ayuda','En Más → Ajustes escoges Automático, Claro u Oscuro, y ahí mismo repites este tutorial guiado cuando quieras.','mas']
 ],
 rep:[
  ['[data-vivo], .gm-style, .leaflet-container, .card.next, main .card','El mapa de Google','En tu Ruta el mapa chico es Google Maps con tráfico y los pines de tus clientes y la bodega. Tócalo para verlo grande.','ruta'],
  ['[data-vivo], .leaflet-container, main .card','Mapa de respaldo','Si el mapa se ve distinto es el respaldo sin internet: sigue trabajando, al volver la señal Google regresa solo.','ruta'],
  ['[data-act="gpsir"], .card.next, main .card','Cómo llegar','Toca «Cómo llegar» cuando lo necesites: el mapa ya no se abre solo al cobrar ni te tapa la app.','ruta'],
  ['[data-act="iniciar"], [data-act="insprep"], .card.next, main .card','Empieza tu día','Revisa el vehículo, toma las fotos y empieza la ruta. Cuenta las cajas llenas antes de salir.','ruta'],
  ['nav.tabs','Tus secciones','Abajo están Ruta, Entrega, Gasto y Cierre. Arriba ves tu comisión de hoy: es lo que llevas ganado.','ruta'],
  ['nav.tabs button[data-t="entrega"], nav.tabs','Entregar y cobrar','Entrega, cuenta con el cliente y anota lo que de verdad te pagó: completo, abono o fiado. La app caza la diferencia.','entrega'],
  ['nav.tabs button[data-t="entrega"], nav.tabs','Crédito y deuda de hoy','Si pide fiado, la app dice cuánto debe hoy. Solo déjale fiado si la app lo permite o el patrón autoriza.','entrega'],
  ['nav.tabs button[data-t="entrega"], nav.tabs','Si te equivocas','Usa Corregir en esta vuelta; si tocas Cancelar, la entrega queda como estaba y no se pierde la venta.','entrega'],
  ['nav.tabs button[data-t="ruta"], nav.tabs','Pedir corrección','Una vuelta cerrada no se cambia: toca «Pedir corrección», escribe qué pasó y al patrón le llega el aviso. No lo pidas dos veces.','ruta'],
  ['[data-act="gxsheet"], nav.tabs button[data-t="ruta"], nav.tabs','Gasto y gasolina','Foto del ticket siempre; gasolina con odómetro y ¿quedó lleno? Si no puedes la foto, usa «No pude» con motivo.','ruta'],
  ['nav.tabs button[data-t="cierre"], nav.tabs','Foto de lo que regresas','Al cerrar toma la foto de lo que regresas. Si la cámara falla, «No pude tomarla» y el motivo: no te atores.','cierre'],
  ['nav.tabs button[data-t="cierre"], nav.tabs','Tu cierre','Cuenta efectivo y cajas contra «Debías entregar» y envía. Ya enviado no se cambia: si algo quedó mal, avísale al patrón.','cierre'],
  ['nav.tabs button[data-t="ruta"], nav.tabs','Otra vuelta','Si te mandan otra vuelta, cuenta las cajas y cierra igual: cada vuelta se cierra por separado.','ruta'],
  ['main .card, nav.tabs','Tu comisión y nómina','Comisión por caja y kilo cobrado; una venta ya pagada no se paga dos veces. Revisa tu desglose el día de pago.','ruta'],
  ['main .card, nav.tabs','Cobros y encargado','Si el patrón te cobra algo, el aviso trae el motivo. Cuando termina el encargado, te llega quién queda a cargo.','ruta'],
  ['nav.tabs','Sugerencias y modo oscuro','Las sugerencias son ayuda, no orden. En Ajustes escoges Claro u Oscuro y repites este tutorial cuando quieras.','ruta']
 ]};
function tut94Pasos(k){return TUT94[k==='rep'?'rep':'admin']||[]}
function tut94Rol(){try{return S.role==='rep'?'rep':'admin'}catch(e){return 'admin'}}
function tut94Clave(){var u='';try{u=S.role==='rep'?('ch'+(S.chofHoy||'')):('ad'+(S.adminYo||''))}catch(e){}
  return 'tut94visto:'+tut94Rol()+':'+u}
function tut94Visto(){try{return !!localStorage.getItem(tut94Clave())}catch(e){return false}}
function tut94Marcar(){try{localStorage.setItem(tut94Clave(),'1')}catch(e){}
  try{S.tutVisto=S.tutVisto||{};S.tutVisto[tut94Rol()]=true}catch(e){}}
/* salta pasos cuyo elemento no aparece; devuelve índice válido o -1 si se acabó */
function tut94Salta(L,i,existe,dir){
  dir=dir||1;var saltados=[];
  while(i>=0&&i<L.length&&!existe(L[i])){saltados.push(L[i][1]);i+=dir}
  return{i:(i>=0&&i<L.length)?i:-1,saltados:saltados};
}
function tut94Existe(st){
  if(!st)return false;
  return String(st[0]||'').split(',').some(function(sel){
    try{var el=document.querySelector(sel.trim());
      return !!(el&&el.getBoundingClientRect&&el.getBoundingClientRect().height>0)}catch(e){return false}});
}

var TUT94E=null; /* {k,i,prev} */
function tut94Cerrar(){
  var o=typeof document!=='undefined'&&document.getElementById('tut94ov');
  if(o)o.remove();
  var o2=typeof document!=='undefined'&&document.getElementById('tut94oferta');
  if(o2)o2.remove();
}
function tut94Salir(){
  var prev=TUT94E&&TUT94E.prev;TUT94E=null;tut94Cerrar();
  try{if(prev&&S.tab)S.tab[S.role]=prev}catch(e){}
  try{render()}catch(e){}
}
function tut94Ir(i,dir){
  if(!TUT94E)return;
  var L=tut94Pasos(TUT94E.k);
  /* navega sola a la pantalla del paso antes de iluminar */
  var destino=L[Math.max(0,Math.min(i,L.length-1))];
  try{
    if(destino&&destino[3]&&S.tab&&S.tab[S.role]!==destino[3]){
      S.tab[S.role]=destino[3];S.aj=false;S.menu=false;S.sheet=false;S.gxSheet=false;
      render();
    }
  }catch(e){}
  var r=tut94Salta(L,i,tut94Existe,dir||1);
  if(r.saltados.length){
    try{window.__tut94saltados=(window.__tut94saltados||[]).concat(r.saltados)}catch(e){}
  }
  if(r.i<0){tut94Salir();return}
  /* si el paso válido está en otra pantalla, navega y vuelve a buscar */
  var st=L[r.i];
  try{
    if(st[3]&&S.tab&&S.tab[S.role]!==st[3]){
      S.tab[S.role]=st[3];render();
      if(!tut94Existe(st)){tut94Ir(r.i+(dir||1),dir);return}
    }
  }catch(e){}
  TUT94E.i=r.i;
  tut94Dibuja();
}
function tut94Dibuja(){
  if(!TUT94E||typeof document==='undefined')return;
  tut94Cerrar();
  var L=tut94Pasos(TUT94E.k),st=L[TUT94E.i];if(!st){tut94Salir();return}
  var el=null;
  String(st[0]).split(',').some(function(sel){
    try{var x=document.querySelector(sel.trim());
      if(x&&x.getBoundingClientRect().height>0){el=x;return true}}catch(e){}
    return false});
  if(el&&el.scrollIntoView){try{el.scrollIntoView({block:'center'})}catch(e){}}
  var r=el?el.getBoundingClientRect()
    :{left:innerWidth/2-40,top:innerHeight/2-40,width:80,height:80,bottom:innerHeight/2+40};
  var pad=8,arriba=r.top>innerHeight*0.52;
  var o=document.createElement('div');o.id='tut94ov';
  o.setAttribute('role','dialog');o.setAttribute('aria-label','Tutorial guiado');
  o.style.cssText='position:fixed;inset:0;z-index:210;background:transparent';
  var bubTop=arriba?'top:16px':'top:'+Math.min(innerHeight-240,r.bottom+16)+'px';
  o.innerHTML=
    '<div style="position:absolute;border-radius:18px;box-shadow:0 0 0 9999px rgba(0,0,0,.66);'
    +'outline:3px solid var(--accent,#2E7D32);transition:all .3s ease;pointer-events:none;'
    +'left:'+(r.left-pad)+'px;top:'+(r.top-pad)+'px;width:'+(r.width+pad*2)+'px;height:'+(r.height+pad*2)+'px"></div>'
    +'<div style="position:absolute;left:16px;right:16px;'+bubTop+';max-width:440px;margin:0 auto;'
    +'background:var(--surface);color:var(--fg);border-radius:20px;padding:18px;'
    +'box-shadow:0 14px 34px rgba(0,0,0,.35)">'
    +'<div style="font-size:15px;opacity:.75">Paso '+(TUT94E.i+1)+' de '+L.length+'</div>'
    +'<b style="font-size:22px;display:block;margin-top:2px">'+esc(st[1])+'</b>'
    +'<div style="font-size:19px;line-height:1.35;margin-top:6px">'+esc(st[2])+'</div>'
    +'<div style="display:flex;gap:8px;margin-top:16px">'
    +'<button class="btn sec" style="flex:1;min-height:56px;font-size:18px" data-tut94="atras"'
    +(TUT94E.i===0?' disabled':'')+'>Atrás</button>'
    +'<button class="btn sec" style="flex:1;min-height:56px;font-size:18px" data-tut94="salir">Salir</button>'
    +'<button class="btn" style="flex:1.4;min-height:56px;font-size:18px" data-tut94="sig">'
    +(TUT94E.i<L.length-1?'Siguiente':'Listo')+'</button>'
    +'</div></div>';
  document.body.appendChild(o);
}
function tut94Iniciar(k){
  k=k==='rep'?'rep':'admin';
  tut94Marcar();
  var prev=null;try{prev=S.tab&&S.tab[S.role]}catch(e){}
  try{S.tut=null}catch(e){} /* que el viejo no pelee */
  TUT94E={k:k,i:0,prev:prev};
  tut94Ir(0,1);
}
/* mismo lanzamiento de siempre: tutver -> tutIniciar(rol) ahora abre el guiado nuevo.
   Los recorridos cortos de novedades (d:, n:, ar90) siguen por su lado y no se duplican:
   si uno está activo, el guiado no se ofrece encima. */
if(typeof tutIniciar==='function'){
  var _tI94=tutIniciar;
  tutIniciar=function(k){
    /* en las pruebas automáticas no sale solo, igual que el de siempre */
    if((k==='admin'||k==='rep')&&!(window.__pnTest&&!window.__tut94si)&&!window.__tut94no){tut94Iniciar(k);return}
    return _tI94.apply(this,arguments);
  };
}
/* texto del botón de siempre, más claro (mismo lugar) */
if(typeof ajHTML==='function'){
  var _aj94=ajHTML;
  ajHTML=function(){
    var h=_aj94.apply(this,arguments);
    try{return String(h).replace('Ver el tutorial otra vez','Ver tutorial guiado')}catch(e){return h}
  };
}
/* oferta una sola vez en primera entrada, sin obligar */
function tut94Oferta(){
  if(typeof document==='undefined'||TUT94E)return false;
  try{
    if(window.__pnTest||typeof REAL==='undefined'||!REAL)return false;
    if(S.role!=='admin'&&S.role!=='rep')return false;
    if(S.encOn||S.tut||S.modal||S.aj||S.menu)return false;
    if(typeof _pin!=='undefined'&&_pin&&_pin.modo)return false;
    if(document.getElementById('tut94oferta')||document.getElementById('tutov'))return false;
    if(document.getElementById('setov')||document.getElementById('nbov'))return false;
    if(tut94Visto())return false;
  }catch(e){return false}
  var o=document.createElement('div');o.id='tut94oferta';
  o.setAttribute('role','dialog');o.setAttribute('aria-label','Tutorial guiado');
  o.style.cssText='position:fixed;inset:0;z-index:210;background:rgba(0,0,0,.55);'
    +'display:flex;align-items:center;justify-content:center;padding:16px';
  o.innerHTML='<div style="background:var(--surface);color:var(--fg);border-radius:20px;'
    +'padding:20px;max-width:440px;width:100%">'
    +'<b style="font-size:23px;display:block">¿Te enseño la app?</b>'
    +'<div style="font-size:19px;line-height:1.35;margin-top:8px">Un recorrido corto por encima de '
    +'los botones, empezando por el mapa de Google. No se mueve nada de tus cuentas.</div>'
    +'<button class="btn" style="width:100%;min-height:60px;font-size:20px;margin-top:16px" '
    +'data-tut94="ver">Ver tutorial guiado</button>'
    +'<button class="btn sec" style="width:100%;min-height:60px;font-size:20px;margin-top:10px" '
    +'data-tut94="ahorano">Ahora no</button></div>';
  document.body.appendChild(o);
  /* que el tutorial viejo no arranque solo encima de la oferta */
  try{S.tutVisto=S.tutVisto||{};S.tutVisto[tut94Rol()]=true}catch(e){}
  return true;
}
if(typeof document!=='undefined'&&document.addEventListener){
  document.addEventListener('click',function(e){
    var b=e.target&&e.target.closest&&e.target.closest('[data-tut94]');
    if(!b)return;
    e.stopImmediatePropagation();e.preventDefault();
    var a=b.dataset.tut94;
    if(a==='ver'){tut94Cerrar();tut94Iniciar(tut94Rol());return}
    if(a==='ahorano'){tut94Marcar();tut94Cerrar();return}
    if(!TUT94E)return;
    if(a==='salir'){tut94Salir();return}
    if(a==='sig'){tut94Ir(TUT94E.i+1,1);return}
    if(a==='atras'){tut94Ir(TUT94E.i-1,-1);return}
  },true);
  window.addEventListener('resize',function(){if(TUT94E)tut94Dibuja()});
}
if(typeof render==='function'){
  var _r94=render;
  render=function(){
    var r=_r94.apply(this,arguments);
    try{
      if(TUT94E){setTimeout(function(){if(TUT94E)tut94Dibuja()},60)}
      else setTimeout(tut94Oferta,900);
    }catch(e){}
    return r;
  };
}
