/* ===================== TEMA · Buzón 93: auditoría total de pendientes (29 dic) =====================
   Va después de buzon92, antes de tema-quieto-fin.js. Nombres B93 / 93.
   Seguro (sin tocar datos históricos ni mover dinero):
   1) Avisos: repetidos agrupados (×N), urgentes de hoy primero, viejos después (solo pantalla).
   2) Venta perdida al cerrar rápido sin señal: nota chica j93 propia (también admin repartiendo,
      también si la nube nunca marcó listo, también edits de pago) y recuperación por id sin duplicar.
   3) Gasolina: la recarga pide odómetro y ¿quedó lleno?; rendimiento lleno→lleno cuando hay datos.
      Desgaste: fondoVeh usa km reales de cierres cuando existen (no solo kmMes estimado).
   4) Ticket de gasolina con foto negra: aviso URGENTE una vez (antes solo gastos gch se revisaban).
   5) "Voy de copiloto" ya no tapa Cierre/Nota. Ticket sin descuento falso. Corrección dice cuánto
      baja/sube la deuda. Ficha→Cuenta: botones ya no se parten letra por letra.
   6) (unión) La tarjeta que explicaba la diferencia Cuadre/Estadísticas se quitó: ya es UNA sola cuenta (buzon108).
   7) Taras: desglose por lugar + movimientos en la tarjeta de descuadre (no ajusta nada solo).
   ============================================================================================ */
function r2B93(x){return Math.round(num(x)*100)/100}

/* ---------- 1) avisos agrupados, hoy primero ---------- */
function claveAviso93(x){
  return String(x||'').replace(/^URGENTE:\s*/i,'')
    .replace(/\$[\d,]+(\.\d+)?/g,'$#').replace(/\b\d{1,2}:\d{2}\b/g,'#:#')
    .replace(/\b(lun|mar|mié|mie|jue|vie|sáb|sab|dom)\s+\d{1,2}\s+(ene|feb|mar|abr|may|jun|jul|ago|sep|oct|nov|dic)\b/gi,'FECHA')
    .replace(/\b\d+([.,]\d+)?\b/g,'#').replace(/\s+/g,' ').trim().toLowerCase();
}
function rangoAviso93(x,hoyTxt){
  var s=String(x||''),urg=/URGENTE/i.test(s);
  if(!urg)return 3;
  if(hoyTxt&&s.indexOf(hoyTxt)>-1)return 0;
  if(/\bhoy\b/i.test(s))return 0;
  if(/\b(lun|mar|mié|mie|jue|vie|sáb|sab|dom)\s+\d{1,2}\s+(ene|feb|mar|abr|may|jun|jul|ago|sep|oct|nov|dic)\b/i.test(s))return 2; /* con fecha vieja */
  return 1; /* urgente sin fecha: se asume vigente */
}
function agruparAvisos93(av,hoyTxt){
  var vistos={},grupos={},orden=[];
  (av||[]).forEach(function(x){
    if(typeof x!=='string'||!x)return;
    if(vistos[x]){grupos[claveAviso93(x)].n++;return}
    vistos[x]=1;
    var k=claveAviso93(x);
    if(grupos[k]){grupos[k].n++;return}
    grupos[k]={x:x,n:1,r:rangoAviso93(x,hoyTxt),i:orden.length};orden.push(grupos[k]);
  });
  orden.sort(function(a,b){return a.r-b.r||a.i-b.i});
  return orden;
}
if(typeof avisosHTML==='function'){
  var _avH93=avisosHTML;
  avisosHTML=function(av){
    try{
      var hoyTxt='';try{hoyTxt=fCorta91(iso(TODAY))}catch(e){}
      var g=agruparAvisos93(av,hoyTxt);
      return _avH93.call(this,g.map(function(o){return o.n>1?o.x+' · ×'+o.n+' veces':o.x}));
    }catch(e){return _avH93.apply(this,arguments)}
  };
}

/* ---------- 2) nota j93: la venta no se pierde al cerrar rápido ---------- */
var J93={sig:'',ya:false};
function sigNota93(){
  return (S.log||[]).map(function(l){return l?(l.id||'')+':'+num(l.total)+':'+num(l.pago)+':'+num(l.abono)+':'+num(l.R)+':'+num(l.M):''}).join('|')
    +'#'+(S.stops||[]).filter(function(x){return x&&x.done}).length;
}
function nota93Escribe(){
  try{
    if(S.chofHoy==null||S.atr93)return;
    if(S.role!=='rep'&&!S.arOn)return;
    var sg=sigNota93();if(sg===J93.sig)return;J93.sig=sg;
    var ids={};(S.log||[]).forEach(function(l){if(l&&l.c!=null)ids[+l.c]=1});
    var cli={};Object.keys(ids).forEach(function(id){var c=typeof cl==='function'?cl(+id):null;if(!c)return;var o={};(typeof CLIK!=='undefined'?CLIK:['cred','vac']).forEach(function(k){if(c[k]!==undefined)o[k]=c[k]});cli[id]=o});
    localStorage.setItem('j93',JSON.stringify({t:Date.now(),dia:iso(TODAY),ch:+S.chofHoy,log:S.log||[],stops:S.stops||[],cur:S.cur,
      inv:{reparto:S.inv&&S.inv.reparto,repartoKg:S.inv&&S.inv.repartoKg},cli:cli}));
  }catch(e){}
}
/* pura: qué ventas de la nota faltan en el log actual (por id; sin id no se inventa) */
function faltanNota93(logActual,nota){
  var hay={};(logActual||[]).forEach(function(l){if(l&&l.id)hay[String(l.id)]=1});
  return ((nota&&nota.log)||[]).filter(function(l){return l&&l.id&&!hay[String(l.id)]});
}
function nota93Lee(){
  if(J93.ya)return false;J93.ya=true;
  try{
    var j=JSON.parse(localStorage.getItem('j93')||'null');if(!j)return false;
    var hoy=iso(TODAY),ayer=iso(new Date(TODAY.getTime()-864e5));
    if(j.dia!==hoy&&j.dia!==ayer)return false;
    if(S.chofHoy==null||+j.ch!==+S.chofHoy)return false;
    if(S.role!=='rep'&&!S.arOn)return false;
    /* (unión) una venta que ya está en un cierre guardado (otra vuelta) o anulada no está perdida: no se vuelve a meter */
    var ya93={};(S.rutasHist||[]).forEach(function(x){((x&&x.log)||[]).forEach(function(l){if(l&&l.id)ya93[String(l.id)]=1})});
    (S.anulados||[]).forEach(function(x){var l=x&&(x.l||x.log||x);if(l&&l.id)ya93[String(l.id)]=1});
    var nuevas=faltanNota93(S.log,j).filter(function(l){return !ya93[String(l.id)]});if(!nuevas.length)return false;
    /* solo si la nota es posterior al último guardado completo, o la venta de plano no está */
    var g=0;try{g=+localStorage.getItem('g86t')||0}catch(e){}
    if(g&&num(j.t)<=g&&j.dia!==hoy)return false;
    S.log=(S.log||[]).concat(nuevas);
    if(Array.isArray(j.stops)&&j.stops.length&&(j.stops.filter(function(x){return x&&x.done}).length>=(S.stops||[]).filter(function(x){return x&&x.done}).length))S.stops=j.stops;
    if(j.inv&&S.inv){S.inv.reparto=j.inv.reparto;S.inv.repartoKg=j.inv.repartoKg}
    Object.keys(j.cli||{}).forEach(function(id){var c=typeof cl==='function'?cl(+id):null;if(!c)return;var o=j.cli[id];Object.keys(o).forEach(function(k){c[k]=o[k]})});
    S.hist=S.hist||[];S.hist.push({t:fmtF(hoy)+' '+hhmm(),q:'La app',x:(nuevas.length===1?'Se recuperó 1 venta que no alcanzó':'Se recuperaron '+nuevas.length+' ventas que no alcanzaron')+' a guardarse antes de cerrar la app (j93)'});
    return true;
  }catch(e){return false}
}
try{window.addEventListener('pagehide',nota93Escribe);document.addEventListener('visibilitychange',function(){if(document.hidden)nota93Escribe()})}catch(e){}

/* ---------- 3) gasolina lleno→lleno + desgaste con km reales ---------- */
function rendLleno93(recs){
  var L=(recs||[]).filter(function(r){return r&&num(r.odo93)>0&&num(r.litros)>0}).slice().sort(function(a,b){return num(a.odo93)-num(b.odo93)});
  var km=0,lit=0,desde=null,acum=0;
  L.forEach(function(r){
    if(desde!=null)acum+=num(r.litros);
    if(r.lleno93){
      if(desde!=null&&num(r.odo93)>desde&&acum>0){km+=num(r.odo93)-desde;lit+=acum}
      desde=num(r.odo93);acum=0;
    }
  });
  return lit>0&&km>0?{rend:r2B93(km/lit*100)/100,km:km,lit:r2B93(lit)}:null;
}
if(typeof rendInfo==='function'){
  var _rI93=rendInfo;
  rendInfo=function(v){
    try{var r=v&&rendLleno93(v.rec93);if(r)return{n:1,rend:r.rend,txt:'lleno a lleno: '+r.km.toLocaleString('es-MX')+' km con '+r.lit+' L',lleno93:r}}catch(e){}
    return _rI93.apply(this,arguments);
  };
}
function kmReal93(vh,meses){
  try{
    var lim=iso(new Date(TODAY.getTime()-num(meses||12)*30.4*864e5)),km=0;
    (S.rutasHist||[]).forEach(function(e){if(e&&e.f>=lim&&e.res&&+e.res.veh68===+vh.id)km+=Math.max(0,num(e.res.km))});
    return km;
  }catch(e){return 0}
}
if(typeof fondoVeh==='function'){
  var _fV93=fondoVeh;
  fondoVeh=function(vh,meses){
    var r=_fV93.apply(this,arguments);
    try{
      var km=kmReal93(vh,meses||12);
      if(km>0&&r.gs>0){r.kmReal93=km;r.km=km;r.ac=r2B93(km*(num(vh.desg)>0?num(vh.desg):0.6));r.dif=r2B93(r.ac-r.gs);r.tasa=Math.ceil(r.gs/km*20)/20}
    }catch(e){}
    return r;
  };
}
if(typeof recargaCard==='function'){
  var _rc93=recargaCard;
  recargaCard=function(){
    var h=_rc93.apply(this,arguments);
    try{
      if(typeof h!=='string'||h.indexOf('rc_odo93')>-1||(S.cierre&&S.cierre.sent))return h;
      var extra='<div class="field"><label for="rc_odo93">Odómetro al cargar (km)</label><input id="rc_odo93" type="number" inputmode="numeric" min="0" data-bind="rc.odo93" value="'+esc((S.rc&&S.rc.odo93)||'')+'"></div>'
        +'<div class="lbl" style="margin:6px 0 2px">¿Quedó lleno el tanque? (para el rendimiento real)</div><div class="chips" role="group" aria-label="¿Quedó lleno?">'
        +'<button type="button" data-act="rc93lleno" data-v="si" aria-pressed="'+!!(S.rc&&S.rc.lleno93)+'">Sí, lleno</button>'
        +'<button type="button" data-act="rc93lleno" data-v="no" aria-pressed="'+!(S.rc&&S.rc.lleno93)+'">No</button></div>';
      var i=h.indexOf('<button class="btn" data-act="recargar"');
      return i>-1?h.slice(0,i)+extra+h.slice(i):h+extra;
    }catch(e){return h}
  };
}
document.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('[data-act="rc93lleno"],[data-act="recargar"]');if(!b)return;
  if(b.dataset.act==='rc93lleno'){e.preventDefault();e.stopImmediatePropagation();S.rc=S.rc||{};S.rc.lleno93=b.dataset.v==='si';render();return}
  var odo=num(S.rc&&S.rc.odo93),lleno=!!(S.rc&&S.rc.lleno93),n0=(S.recs||[]).length;
  setTimeout(function(){
    try{
      if((S.recs||[]).length<=n0)return;
      var r=S.recs[S.recs.length-1];r.odo93=odo||null;r.lleno93=lleno;r.f93=iso(TODAY);
      var vh=typeof vehHoy==='function'?vehHoy():null;
      if(vh&&odo>0){r.veh93=vh.id;vh.rec93=(vh.rec93||[]).concat([{odo93:odo,lleno93:lleno,litros:num(r.litros),f93:r.f93}]).slice(-40);if(odo>num(vh.odo))vh.odo=odo}
      if(S.rc){S.rc.odo93='';S.rc.lleno93=false}
      render();
    }catch(er){}
  },0);
},true);

/* ---------- 4) foto negra del ticket de gasolina ---------- */
function fotoGas93(){
  try{
    if(S.role!=='rep'||S.chofHoy==null||typeof oscura86!=='function')return;
    (S.recs||[]).forEach(function(r){
      if(!r||!r.foto||r.fn93)return;r.fn93=1;
      oscura86(r.foto,function(neg){
        if(!neg)return;
        try{
          r.fotoNegra93=1;S.avPrecio=S.avPrecio||[];
          var tx='URGENTE: ('+fmtF(iso(TODAY))+') '+chofN(S.chofHoy)+' cargó combustible y la foto del ticket sale negra: no se ve. Pídeselo al recibir su cierre ('+num(r.litros)+' L por '+money(num(r.total))+').';
          if(S.avPrecio.indexOf(tx)<0)S.avPrecio.push(tx);
        }catch(e){}
      });
    });
  }catch(e){}
}

/* ---------- 5) copiloto / ticket / corrección / ficha ---------- */
if(typeof mjActivo==='function'){
  var _mj93=mjActivo;
  mjActivo=function(){try{if(S.tab&&S.tab.rep&&(S.tab.rep==='cierre'||S.tab.rep==='nota'))return false}catch(e){}return _mj93.apply(this,arguments)};
}
if(typeof precioTipo135==='function'){
  var _pt93=precioTipo135;
  precioTipo135=function(o,p,cob){
    var r=_pt93.apply(this,arguments);
    try{ /* mayoreo marcado pero cobrado al precio del día: no hay descuento que mostrar */
      if(r&&/^may/.test(r.t)&&num(cob)>=num(r.n)-0.005)return{t:'dia',txt:'Precio del día',pr:num(cob),n:num(r.n)};
    }catch(e){}
    return r;
  };
}
function deltaCorr93(old,nw,pr,pm){
  var tO=r2B93(num(old.R)*num(pr)+num(old.M)*num(pm)),tN=r2B93(num(nw.R)*num(pr)+num(nw.M)*num(pm));
  var dO=r2B93(tO-num(old.pago)),dN=r2B93(tN-num(nw.pago));
  return{totalAntes:tO,totalAhora:tN,deudaAntes:dO,deudaAhora:dN,baja:r2B93(dO-dN)};
}
function txtDelta93(d){
  if(Math.abs(d.baja)<0.005)return 'La deuda no cambia ('+money(d.deudaAhora)+').';
  return d.baja>0?'Su deuda baja '+money(d.baja)+' (de '+money(d.deudaAntes)+' a '+money(d.deudaAhora)+').'
                 :'Su deuda sube '+money(-d.baja)+' (de '+money(d.deudaAntes)+' a '+money(d.deudaAhora)+').';
}
if(typeof corrForm==='function'){
  var _cf93=corrForm;
  corrForm=function(){
    var h=_cf93.apply(this,arguments);
    try{
      var x=S.corr,st=x&&S.stops[x.i],l=st&&(S.log||[])[st.logI];if(!l||typeof h!=='string')return h;
      var d=deltaCorr93({R:l.R,M:l.M,pago:l.pago},{R:num(x.R),M:num(x.M),pago:num(x.pago)},num(l.pr||S.precio.R),num(l.pm||S.precio.M));
      return h.replace(/(<button class="btn" style="flex:2" data-act="corrsend">)/,'<div class="lbl" data-x="corr93" style="margin:8px 0;font-size:15px"><b>'+esc(txtDelta93(d))+'</b></div>$1');
    }catch(e){return h}
  };
}
if(typeof corrAdmCard==='function'){
  var _ca93=corrAdmCard;
  corrAdmCard=function(){
    var h=_ca93.apply(this,arguments);
    try{
      if(typeof h!=='string'||!h)return h;
      (S.corrs||[]).filter(function(x){return x&&x.est==='pend'}).forEach(function(x){
        var l=(x.lid?(S.log||[]).filter(function(z){return z&&String(z.id)===String(x.lid)})[0]:null)||(S.log||[])[x.logI];
        var d=deltaCorr93(x.old,x.nw,l?num(l.pr||S.precio.R):num(S.precio.R),l?num(l.pm||S.precio.M):num(S.precio.M));
        var marca='data-i="'+(S.corrs.indexOf(x))+'"';
        var i=h.indexOf(marca);if(i<0)return;
        var j=h.lastIndexOf('<div style="display:flex;gap:8px;margin-top:6px">',i);if(j<0)return;
        h=h.slice(0,j)+'<div class="lbl" data-x="corr93" style="margin-top:4px;font-size:15px"><b>'+esc(txtDelta93(d))+'</b></div>'+h.slice(j);
      });
      return h;
    }catch(e){return h}
  };
}
try{
  var st93=document.createElement('style');
  st93.textContent='#fiov .row{flex-wrap:wrap}#fiov .row>button{flex:1 1 140px;min-width:0;word-break:normal;overflow-wrap:normal;white-space:normal}'
    +'#fiov .fitabs button{flex:0 0 auto;white-space:nowrap}';
  document.head.appendChild(st93);
}catch(e){}

/* ---------- 7) taras: desglose sin ajustar nada ---------- */
function desgloseTaras93(){
  var w=cajasDonde(),esp=Math.round(cajasEsperadas());
  var partes={vaciasBodega:Math.round(num(w.vac)),llenas:Math.round(num(w.llenas)),camion:Math.round(num(w.cam)),
    vaciasCamion:Math.round(num(w.camV)),clientes:Math.round(num(w.cli)),proveedor:Math.round(num(w.pv)),atrasados:Math.round(num(w.atras2))};
  var suma=partes.vaciasBodega+partes.llenas+partes.camion+partes.vaciasCamion+partes.clientes+partes.proveedor;
  var mov={};(S.cajasMov||[]).forEach(function(m){var k=String((m&&m.t)||'Otro');mov[k]=(mov[k]||0)+num(m&&m.n)});
  return{total:Math.round(num(w.tot)),esperadas:esp,diferencia:Math.round(num(w.tot))-esp,partes:partes,sumaPartes:suma,movimientos:mov};
}
function taras93Pinta(){
  try{
    if(S.role!=='admin')return;
    var card=document.querySelector('[data-x="tar86"]');
    if(!card||card.querySelector('[data-x="tar93"]'))return;
    var d=desgloseTaras93(),p=d.partes;
    var div=document.createElement('div');div.dataset.x='tar93';div.className='lbl';div.style.marginTop='8px';
    div.innerHTML='<b>Desglose:</b> vacías en bodega '+p.vaciasBodega+' + llenas '+p.llenas+' + en camión '+p.camion
      +' + vacías en camión '+p.vaciasCamion+' + con clientes '+p.clientes+' + con proveedor '+p.proveedor
      +' = <b>'+d.sumaPartes+'</b> (la app cuenta '+d.total+'; deberían ser '+d.esperadas+'; diferencia '+(d.diferencia>0?'+':'')+d.diferencia+').'
      +(p.atrasados?' De eso, '+p.atrasados+' vienen de cierres atrasados sin recibir.':'')
      +' Antes de registrar saldo inicial, cuenta bodega y revisa clientes/cierres atrasados: si las '+Math.abs(d.diferencia)+' están ahí, el saldo inicial las borraría de la cuenta.';
    card.appendChild(div);
  }catch(e){}
}

/* ---------- dibujo ---------- */
var _rd93=render;
render=function(){
  try{
    if(typeof _cargado!=='undefined'&&_cargado&&!J93.ya){
      if(nota93Lee())setTimeout(function(){try{if(typeof guardarYa==='function')guardarYa();if(typeof nbEmpuja==='function')nbEmpuja();render()}catch(e){}},0);
    }
  }catch(e){}
  var r=_rd93.apply(this,arguments);
  try{nota93Escribe();fotoGas93();taras93Pinta()}catch(e){}
  return r;
};
