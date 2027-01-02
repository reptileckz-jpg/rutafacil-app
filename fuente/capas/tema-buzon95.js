/* ===================== TEMA · Buzón 95: primera vez completa + colchón 2 semanas estricto (29 dic) =====================
   Auditoría arranque (setupHTML l7 + tema-config38): ya pedía negocio, bodega cajas/kg, vehículos,
   personal, clientes con deuda/vacías, proveedores con deuda, efectivo, precios y costos, en 8 pasos
   cortos con ayuda y guardado por celular. FALTABA pedir sin saturar: ubicación de la bodega para
   mapas, kilos/tara por caja aproximados, banco inicial, sueldo base y comisión del chofer.
   Esta capa los agrega como campos OPCIONALES con explicación y valor sugerido en el paso que toca,
   y los aplica al terminar (sueldo/comisión a los choferes dados de alta).
   Colchón (tema-arranque33): existía 2 semanas solo cajas de Bodega, macho siempre merma, deudas y
   efectivo exactos desde el día 1, banner en Bodega y aviso en Hoy los últimos 4 días. Huecos:
   - dependía de la fecha del teléfono: atrasar la fecha reabría el colchón;
   - registrarcnt/aj6 no revisaban rol: chofer/encargado podían ajustar;
   - al terminar no había cierre estricto enforced: ajustes sin motivo seguían pasando.
   Nuevo: fecha ancla = la mayor vista (no retrocede; un salto de más de 45 días se toma como fecha mala del
   teléfono y no cuenta), días restantes en Hoy todo el periodo y los ajustes de taras solo desde el rol de
   administrador. El motivo ya lo exigen las pantallas de siempre (contar bodega y Descuadres).
   (unión) Se quitó el bloqueo «escribe el motivo» de la 95: esos botones no siempre tienen dónde escribirlo y
   dejaba al dueño sin poder ajustar la caja; y el permiso del encargado sigue siendo el de buzon83/86.
   Los kilos por caja y el banco inicial que se piden ya se usan en las cuentas; la tara en kilos se quitó
   porque ninguna cuenta la usa.
   Va después de buzon94, antes de tema-quieto-fin.js. Nombres B95 / 95.
   ============================================================================================ */

/* ---------- fecha ancla anti-atraso ---------- */
function arr95Hoy(){
  var h='';try{h=iso(TODAY)}catch(e){h=new Date().toISOString().slice(0,10)}
  var ult='';
  try{ult=(S.arr33&&S.arr33.ult95)||localStorage.getItem('arr95ult')||''}catch(e){}
  try{if(ult&&ult>h&&(new Date(ult+'T12:00:00')-new Date(h+'T12:00:00'))/864e5<=45)h=ult}catch(e){} /* la fecha del teléfono se atrasó: manda la mayor vista */
  try{
    localStorage.setItem('arr95ult',h);
    if(S.arr33&&(!S.arr33.ult95||h>S.arr33.ult95))S.arr33.ult95=h;
  }catch(e){}
  return h;
}
function arr95Activo(){
  try{var a=S.arr33;if(!a||!a.ini||a.term)return false;
    var h=arr95Hoy();return h>=a.ini&&h<=a.fin}catch(e){return false}
}
function arr95Estricto(){
  try{var a=S.arr33;if(!a||!a.ini)return false;
    return !!a.term||arr95Hoy()>a.fin}catch(e){return false}
}
function arr95Quedan(){
  try{return Math.max(0,Math.round((new Date(S.arr33.fin+'T12:00:00')
    -new Date(arr95Hoy()+'T12:00:00'))/864e5)+1)}catch(e){return 0}
}
/* el motor viejo usa la fecha del teléfono: se le impone el ancla */
if(typeof arr33Activo==='function'){
  arr33Activo=function(){return arr95Activo()};
}
if(typeof arr33Quedan==='function'){
  arr33Quedan=function(){return arr95Quedan()};
}

/* ---------- quién puede ajustar ---------- */
function arr95PuedeAjustar(){
  try{return S.role==='admin'}catch(e){return false}
}
var ARR95_ACTS={aj6:1,desc6aj:1,cajaaj86:1,registrarcnt:1};
function arr95Bloqueo(act){
  return ARR95_ACTS[act]&&!arr95PuedeAjustar()?'Los ajustes de bodega y caja los hace el administrador. Avísale para que lo cuente contigo.':'';
}
document.addEventListener('click',function(e){
  var b=e.target&&e.target.closest&&e.target.closest('[data-act]');if(!b)return;
  var msg=arr95Bloqueo(b.dataset.act);if(!msg)return;
  e.preventDefault();e.stopImmediatePropagation();toast(msg);
},true);
/* kilos por caja: mientras no haya una carga pesada se usa lo que puso el dueño (si no puso nada, 20 kg como siempre) */
var _kgC95=vlKgCaja;
vlKgCaja=function(){
  var hay=(S.cargas||[]).some(function(x){return x&&x.cajas>0&&x.kgR>0&&x.est==='Recibida'}),k=num(S.cfg&&S.cfg.kgCaja95);
  return !hay&&k>0?k:_kgC95.apply(this,arguments);
};
/* días restantes visibles en Hoy durante todo el colchón, no solo los últimos 4 */
if(typeof hoyTareas==='function'){
  var _hT95=hoyTareas;
  hoyTareas=function(){
    var L=_hT95.apply(this,arguments);
    try{
      if(S.role==='admin'&&!S.encOn&&arr95Activo()
        &&!L.some(function(x){return x.k==='arr33q'||x.k==='arr95q'})){
        var q=arr95Quedan();
        L.push({k:'arr95q',ok:false,go:'bodega',
          t:'🟡 Periodo de arranque: te quedan '+q+' días para ajustar kilos y taras contando la bodega. '
            +'Después todo queda cerrado: solo correcciones con motivo.'});
      }
    }catch(e){}
    return L;
  };
}

/* ---------- primera vez: lo que faltaba, opcional y explicado ---------- */
function arr95Campo(bind,label,val,ph,ayuda){
  return '<div class="field"><label>'+label+'</label>'
    +'<input type="number" inputmode="decimal" min="0" step="any" data-bind="'+bind+'" value="'
    +esc(val==null?'':val)+'" placeholder="'+esc(ph||'')+'">'
    +(ayuda?'<div class="lbl">'+ayuda+'</div>':'')+'</div>';
}
if(typeof setupHTML==='function'){
  var _su95=setupHTML;
  setupHTML=function(){
    var h=_su95.apply(this,arguments);
    try{
      if(!h||h.indexOf('id="setov"')<0||!S.setup||S.setup.fin)return h;
      var p=num(S.setup.p),cfg=S.cfg||(S.cfg={});
      var extra='';
      if(p===1&&h.indexOf('arr95bod')<0){
        extra='<div class="card" data-x="arr95bod"><b>Para los mapas y las cuentas</b>'
          +'<div class="lbl">Todo esto es aproximado y opcional: tienes 2 semanas de colchón para '
          +'ajustarlo contando. Puedes seguir y ponerlo después en Ajustes.</div>'
          +arr95Campo('cfg.kgCaja95','Kilos aproximados por caja de roatán',cfg.kgCaja95,'ej. 18',
            'Sirve para pasar cajas a kilos sin pesar cada una.')
          +'<div class="lbl">📍 La ubicación de la bodega se pone en Ajustes → Ubicación de la bodega '
          +'(o al terminar, en el mapa). Sin ella los mapas y kilómetros salen del punto de inicio.</div></div>';
      }
      if(p===6&&h.indexOf('arr95din')<0){
        extra='<div class="card" data-x="arr95din"><b>Banco y sueldos (opcional)</b>'
          +'<div class="lbl">Si no lo sabes ahorita, déjalo vacío y lo pones después en Ajustes. '
          +'Nada de esto te detiene para empezar a operar.</div>'
          +arr95Campo('cfg.bancoIni95','Dinero en el banco ahorita $',cfg.bancoIni95,'ej. 5000',
            'Para que el Cuadre empiece cuadrado: caja + banco.')
          +arr95Campo('cfg.sueldoBase95','Sueldo base semanal del chofer $',cfg.sueldoBase95,'ej. 1200',
            'Se aplica a los choferes que diste de alta; cada quien se puede ajustar después.')
          +arr95Campo('cfg.comCaja95','Comisión por caja cobrada $',cfg.comCaja95,'ej. 10','')
          +arr95Campo('cfg.comKilo95','Comisión por kilo cobrado $',cfg.comKilo95,'ej. 0.50','')
          +'</div>';
      }
      if(extra){
        var i=h.lastIndexOf('<div class="wz-nav">');
        h=i>-1?h.slice(0,i)+extra+h.slice(i):h+extra;
      }
      /* guardar y seguir después, dicho en claro */
      if(h.indexOf('arr95guardar')<0){
        h=h.replace(/(<div class="wz-hd">(?:<i[^>]*><\/i>)*<\/div>)/,
          '$1<div class="lbl" data-x="arr95guardar">Lo que escribas se guarda solo en este celular: '
          +'puedes cerrar y seguir después donde ibas.</div>');
      }
    }catch(e){}
    return h;
  };
}
/* al terminar: sueldo/comisión a los choferes dados de alta, solo si se escribieron */
if(typeof suAplicar==='function'){
  var _suA95=suAplicar;
  suAplicar=function(){
    var r=_suA95.apply(this,arguments);
    try{
      var bi=r2(num((S.cfg||{}).bancoIni95));
      if(bi>0&&!(S.bancoMov||[]).length){
        S.bancoMov=[{f:iso(TODAY),h:hhmm(),m:bi,t:'Saldo inicial del banco',n:quien()}];
        S.hist.push({t:fmtF(iso(TODAY))+' '+hhmm(),q:quien(),x:'Primera vez: en el banco había '+money(bi)});
      }
      var cfg=S.cfg||{},base=num(cfg.sueldoBase95),cc=num(cfg.comCaja95),ck=num(cfg.comKilo95);
      if(base>0||cc>0||ck>0){
        (S.choferes||[]).forEach(function(ch){
          if(!ch||ch.puesto!=='chofer')return;
          ch.sz=ch.sz||{};
          /* si no se le ha puesto sueldo de otra forma, queda «base + comisión» para que estos números sí cuenten */
          if(ch.sz.tipo!=='base'&&!num(ch.sz.monto)&&!num(ch.sz.porDia))ch.sz.tipo='base';
          if(base>0&&!num(ch.sz.base))ch.sz.base=base;
          if(cc>0&&!num(ch.sz.comC))ch.sz.comC=cc;
          if(ck>0&&!num(ch.sz.comK))ch.sz.comK=ck;
        });
        S.hist=S.hist||[];S.hist.push({t:fmtF(arr95Hoy())+' '+hhmm(),q:quien(),
          x:'Primera vez: sueldo base '+money(base)+' y comisión '+money(cc)+'/caja, '+money(ck)+'/kilo a los choferes'});
      }
    }catch(e){}
    return r;
  };
}
/* el tutorial guiado explica el colchón y el cierre estricto */
try{
  if(typeof TUT94!=='undefined'&&TUT94.admin
    &&!TUT94.admin.some(function(x){return /colchón/i.test(x[1])})){
    var iB=TUT94.admin.findIndex(function(x){return /Bodega y taras/.test(x[1])});
    TUT94.admin.splice(iB>-1?iB+1:9,0,
      ['nav.tabs button[data-t="bodega"], nav.tabs','Tus 2 semanas de colchón',
       'Al empezar tienes 2 semanas para ajustar kilos y taras contando la bodega, sin que sea merma. '
       +'Después todo queda cerrado: solo correcciones con motivo y quedan en el historial.','bodega']);
  }
}catch(e){}
