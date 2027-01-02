/* ===================== TEMA · Buzón 92: segunda corrida del juego de roles (29 dic) =====================
   1) (unión) La comisión que se sumaba dos veces y el arrastre: la cuenta buena es UNA, la de buzon86 (arreglo
      216, comFalta86), y la corrección de una nómina ya registrada es UNA, la de buzon97 (corrArrastreB97).
      Aquí solo quedan las utilidades que usa la 97 (llavesB92, recuperadaB92, logsFechaB92, dedupeB92, folioRepB92).
   2) Recepción vuelta 2 esperaba 0 llenas: el cierre guardado por la 1.0.135 traía esperado 0 y la recepción
      mostró «1 · la app esperaba 0 (+1)», aunque cierreRes() nuevo da regresa 1. Al recibir se recalcula el
      esperado desde los datos del cierre (salieron − vendió − cambios de esta vuelta, vía cierreRes con el arreglo 215 de buzon86)
      SIN reescribir el cierre guardado: rcDebe, recDifs y la tarjeta de recepción usan el recalculado y dicen que
      el guardado decía otro número. Si no se puede con certeza (lo vendido del log no coincide con el res guardado,
      falta lo que salió, o los cambios de la vuelta no se pueden ubicar), el recalculado se muestra como referencia
      y la diferencia se sigue contando contra el cierre guardado (unión: antes una caja faltante se quedaba sin anotar).
   3) Cierre vuelta 3 no enviado: la foto de lo que regresas era obligatoria sin salida «No pude tomarla» (las demás
      fotos sí la traen) y la cámara interna del Moto salió negra. Ahora esa foto también trae «No pude tomarla» con
      motivo (la misma ventana S.fotoNo/fnHTML de las demás), queda registrada en S.cierre.fotoRegNo92 {mot,h,f,ch},
      con aviso al dueño (avPrecio + historial) y visible al recibir (recepción y asistente). NO se inventa foto:
      fotoReg sigue en null; solo se levanta la guarda de envío (regAlgo) cuando hay motivo registrado. Si después
      sí toma la foto, el motivo se quita y queda en el historial.
   Va después de buzon91, antes de tema-quieto-fin.js. Nombres B92 / fotoRegNo92 / esp92.
   No borra registros ni mueve dinero.
   ============================================================================================ */

/* ---------- utilidades ---------- */
function llavesB92(l) {
  var K = [];
  if (!l) return K;
  if (l.id) K.push(String(l.id));
  if (l._k) K.push(String(l._k));
  if (l.folio107) K.push('f|' + l.folio107);
  K.push('k|' + l.c + '|' + (l.folio107 || '') + '|' + num(l.total) + '|' + (l.h || l.hora || l.t || ''));
  try { var k = lk86(l); if (k && K.indexOf(String(k)) < 0) K.push(String(k)); } catch (e) {}
  return K;
}
function recuperadaB92(l) { return !!(l && !l.id && l._k && !(l.h || l.hora)); }
function logsFechaB92(c, ini, hasta) {
  var L = [], hoy = iso(TODAY);
  (S.rutasHist || []).forEach(function (x) {
    if (x && +x.ch === +c.id && x.f >= ini && x.f <= hasta && (x.f !== hoy || x.parcial120)) {
      (x.log || []).forEach(function (l) { if (l) L.push({ l: l, f: x.f }); });
    }
  });
  if (hoy >= ini && hoy <= hasta) {
    var lg = null;
    try { lg = typeof nbRGet === 'function' ? nbRGet(c.id, 'log') : null; } catch (e) {}
    if (!lg && String(S.chofHoy) === String(c.id)) lg = S.log;
    (lg || []).forEach(function (l) { if (l) L.push({ l: l, f: hoy }); });
  }
  (S.ventaNoReg86 || []).forEach(function (x) {
    if (x && +x.ch === +c.id && x.f >= ini && x.f <= hasta && num(x.valor) > 0) {
      L.push({ l: { id: 'vnr86_' + x.t, c: x.c, R: num(x.R), M: num(x.M), total: num(x.valor), pago: num(x.valor), abono: 0, f: x.f }, f: x.f });
    }
  });
  return L;
}
/* la misma venta guardada dos veces (parcial + final, o copia recuperada) cuenta una vez */
function dedupeB92(todas) {
  var vistas = {}, out = [];
  todas.forEach(function (o) {
    if (!o || !o.l || o.l.anul) return;
    var K = llavesB92(o.l).filter(function (k) { return k.indexOf('f|') !== 0; }); /* el folio solo no identifica: se repite */
    if (K.some(function (k) { return vistas[k]; })) return;
    K.forEach(function (k) { vistas[k] = 1; });
    out.push(o);
  });
  return out;
}
function folioRepB92(o, todas, ya) {
  var l = o.l;
  if (!l || !l.folio107) return false;
  return todas.some(function (x) {
    if (!x || !x.l || x.l === l || x.l.folio107 !== l.folio107) return false;
    if (x.f === o.f && +x.l.c === +l.c) return false; /* la otra recuperada del mismo día no prueba nada */
    return llavesB92(x.l).some(function (k) { return ya && ya[k]; }) || !!x.l.id || !!(x.l.h || x.l.hora);
  });
}
function histB92(x) {
  S.hist = S.hist || [];
  S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: 'La app', x: x });
}

/* ---------- 2) recepción: esperado recalculado, sin reescribir el cierre guardado ---------- */
function esperadoB92() {
  try {
    var c = S.cierre, res = c && c.res;
    if (!c || !res || typeof cierreRes !== 'function') return null;
    var rn = cierreRes();
    if (!rn || !isFinite(num(rn.reg))) return null;
    var guard = { reg: num(res.reg), regK: num(res.regK), V: num(res.V), cbR: num(res.cbR), cbM: num(res.cbM) };
    var calc = { reg: num(rn.reg), regK: num(rn.regK), V: num(rn.V), cbR: num(rn.cbR), cbM: num(rn.cbM) };
    var salioOk = c.salioR != null && c.salioR !== '' && isFinite(num(c.salioR));
    if (res.R == null || !(num(c.salioR) > 0 || num(c.salioM) > 0)) salioOk = false; /* (unión) cierre guardado sin sus datos: no hay certeza */
    var vendioOk = num(rn.R) === num(res.R) && Math.abs(num(rn.M) - num(res.M)) < 0.005;
    var cambiosOk = true;
    if (calc.cbR !== guard.cbR || Math.abs(calc.cbM - guard.cbM) > 0.005) {
      var dia = S.rutaDia80 || iso(TODAY);
      var parciales = (S.rutasHist || []).filter(function (x) { return x && x.parcial120 && x.f === dia && +x.ch === +S.chofHoy; });
      var cambiosHoy = (S.cambios || []).filter(function (x) { return x && (!x.f66 || x.f66 === dia) && (x.ch66 == null || +x.ch66 === +S.chofHoy); });
      cambiosOk = parciales.length > 0 || !cambiosHoy.length || cambiosHoy.every(function (x) { return x.vPrev86 != null; });
    }
    return {
      cierto: !!(salioOk && vendioOk && cambiosOk),
      calc: calc, guard: guard,
      difiere: calc.reg !== guard.reg || Math.abs(calc.regK - guard.regK) > 0.005 || calc.V !== guard.V
    };
  } catch (e) { return null; }
}
function notaEspB92(e) {
  if (!e || !e.difiere) return '';
  if (e.cierto) {
    return '<div class="lbl" style="margin-top:6px">El cierre guardado decía que regresaban ' + Math.max(0, e.guard.reg) + ' cajas llenas; recalculado con lo que salió, lo vendido y los cambios de esta vuelta son <b>' + Math.max(0, e.calc.reg) + '</b>. No se reescribió el cierre guardado.</div>';
  }
  return '<div class="lbl" style="margin-top:6px">Recalculado de referencia: <b>' + Math.max(0, e.calc.reg) + '</b> cajas llenas (el cierre guardado decía ' + Math.max(0, e.guard.reg) + '). No se pudo confirmar con certeza, así que la diferencia se marca contra el cierre guardado: cuenta lo que llegó.</div>';
}
if (typeof rcDebe === 'function') {
  var _rcDebeB92 = rcDebe;
  rcDebe = function () {
    var D = _rcDebeB92.apply(this, arguments), e = esperadoB92();
    if (e && e.cierto) { /* (unión) sin certeza manda el cierre guardado: con el recalculado dudoso se dejaba de anotar una caja faltante */
      D.R = Math.max(0, e.calc.reg); D.M = Math.max(0, e.calc.regK); D.V = e.calc.V; D.esp92 = e;
    }
    if (D && e && !e.cierto && e.difiere) D.esp92 = e;
    return D;
  };
}
if (typeof recDifs === 'function') {
  var _recDifsB92 = recDifs;
  recDifs = function (r, c) {
    var e = (S.cierre && r === S.cierre.res) ? esperadoB92() : null;
    if (e && e.cierto) { /* (unión) sin certeza manda el cierre guardado: con el recalculado dudoso se dejaba de anotar una caja faltante */
      return { dR: Math.round(c.R) - Math.max(0, e.calc.reg), dM: r2(c.M - Math.max(0, e.calc.regK)), dV: Math.round(c.V) - e.calc.V };
    }
    return _recDifsB92.apply(this, arguments);
  };
}
if (typeof recAplicar === 'function') {
  var _recApB92 = recAplicar;
  recAplicar = function (c, modo) {
    var e = esperadoB92(), r = _recApB92.apply(this, arguments);
    try { if (S.recep && e) S.recep.esp92 = { reg: e.calc.reg, regK: e.calc.regK, V: e.calc.V, guardReg: e.guard.reg, cierto: e.cierto }; } catch (er) {}
    return r;
  };
}
if (typeof abrirModal === 'function') {
  var _abMB92 = abrirModal;
  abrirModal = function (t, m, b) {
    try {
      if (typeof m === 'string' && /^Faltan /.test(String(t))) {
        var e = esperadoB92();
        if (e && e.cierto && e.difiere) {
          m = m.replace(/debían regresar <b>[^<]*<\/b>/, 'debían regresar <b>' + Math.max(0, e.calc.reg) + ' cajas, ' + Math.max(0, e.calc.regK) + ' kg y ' + e.calc.V + ' vacías</b>');
        }
      }
    } catch (er) {}
    return _abMB92.apply(this, arguments.length ? [t, m, b] : arguments);
  };
}

/* ---------- 3) foto de lo que regresas: «No pude tomarla» con motivo, sin inventar foto ---------- */
function avisoFotoB92() {
  var c = S.cierre, x = c && c.fotoRegNo92;
  if (!x || c.fotoReg) return '';
  return '<div class="card alert" data-x="fotono92" style="padding:10px 12px;margin-top:8px"><b>⚠️ No tomó la foto de lo que regresa</b><div style="font-size:14px">Motivo: ' + esc(x.mot || '') + (x.h ? ' · ' + esc(x.h) : '') + '. Se le avisó al administrador; no hay foto inventada.</div></div>';
}
if (typeof regAlgo === 'function') {
  var _regAlgoB92 = regAlgo;
  regAlgo = function (r) {
    /* solo levanta la guarda de envío cuando hay motivo registrado; fotoReg sigue en null */
    if (S.cierre && S.cierre.fotoRegNo92 && !S.cierre.fotoReg) return false;
    return _regAlgoB92.apply(this, arguments);
  };
}
window.addEventListener('click', function (e) {
  var b = e.target && e.target.closest && e.target.closest('[data-act="fotono92"],[data-act="fnsave"]');
  if (!b) return;
  if (b.dataset.act === 'fotono92') {
    e.preventDefault(); e.stopImmediatePropagation();
    S.fotoNo = { reg92: 1, l: 'Foto de lo que regresas', m: '', t: '' };
    render(); return;
  }
  /* fnsave de la foto de regreso: se intercepta antes que l32 para no guardar una foto inventada */
  var x = S.fotoNo;
  if (!x || !x.reg92) return;
  e.preventDefault(); e.stopImmediatePropagation();
  var mot = x.m === 'Otro' ? String(x.t || '').trim() : x.m;
  if (!mot) { x.err = 'Escoge o escribe el motivo'; render(); return; }
  var nom = typeof chofN === 'function' ? chofN(S.chofHoy) : 'El chofer';
  S.cierre = S.cierre || {};
  S.cierre.fotoRegNo92 = { mot: mot, h: hhmm(), f: iso(TODAY), ch: +S.chofHoy };
  (S.avPrecio = S.avPrecio || []).push(nom + ' no tomó la foto "Foto de lo que regresas": ' + mot);
  histB92(nom + ' no pudo tomar la foto de lo que regresa: ' + mot + '. El cierre se puede enviar sin foto; queda el aviso para el administrador.');
  S.fotoNo = null;
  toast('Queda anotado: sin foto de lo que regresas (' + mot + ')');
  render();
}, true);
if (typeof cierre === 'function') {
  var _cierreB92 = cierre;
  cierre = function () {
    var h = _cierreB92.apply(this, arguments), c = S.cierre;
    try {
      if (!c || c.sent || typeof h !== 'string') return h;
      if (c.fotoRegNo92 && !c.fotoReg) {
        /* regAlgo ya no dibuja el bloque de la foto: se muestra el aviso y la opción de tomarla de todos modos */
        var blk = '<div style="border-top:1px solid var(--line);margin-top:8px;padding:10px 0 6px"><b>Foto de lo que regresas</b>'
          + '<div class="lbl">No pudiste tomarla: <b>' + esc(c.fotoRegNo92.mot || '') + '</b>. Queda anotado para el administrador y el cierre se puede enviar así.</div>'
          + '<label for="regF" class="btn sec sm" id="regFb" style="display:flex;align-items:center;justify-content:center;cursor:pointer;margin-top:8px">📷 Mejor sí la tomo</label>'
          + '<input id="regF" type="file" accept="image/*" capture="environment" data-regf="1" style="position:absolute;opacity:0;width:1px;height:1px;pointer-events:none"></div>';
        return h.replace(/(Cajas vacías recibidas<\/span><b>-?[\d.]+<\/b><\/div>)(<\/div>)/, '$1' + blk + '$2');
      }
      if (!c.fotoReg && h.indexOf('data-regf="1"') > -1 && h.indexOf('fotono92') < 0) {
        return h.replace(/(data-regf="1"[^>]*>)(<\/div>)/, '$1<button class="fotono" data-act="fotono92">No pude tomarla</button>$2');
      }
    } catch (er) {}
    return h;
  };
}
if (typeof recepCard === 'function') {
  var _recepB92 = recepCard;
  recepCard = function (r) {
    var e = esperadoB92(), rr = r;
    if (e && (e.cierto || e.difiere) && r) {
      rr = {}; Object.keys(r).forEach(function (k) { rr[k] = r[k]; });
      rr.reg = e.calc.reg; rr.regK = e.calc.regK; rr.V = e.calc.V;
    }
    var h = _recepB92.call(this, rr);
    try {
      var extra = notaEspB92(e) + avisoFotoB92();
      if (extra && typeof h === 'string') h = h.replace(/<\/div>$/, extra + '</div>');
    } catch (er) {}
    return h;
  };
}
if (typeof rcHTML === 'function') {
  var _rcHB92 = rcHTML;
  rcHTML = function () {
    var h = _rcHB92.apply(this, arguments);
    try {
      if (S.rcv && S.rcv.p > 1) return h; /* la nota va en «lo que debe regresar» y «lo que llegó», no en cada paso */
      var extra = notaEspB92(esperadoB92()) + avisoFotoB92();
      if (extra && typeof h === 'string' && h) {
        var i = h.indexOf('<div style="margin-top:auto');
        h = i > -1 ? h.slice(0, i) + extra + h.slice(i) : h + extra;
      }
    } catch (er) {}
    return h;
  };
}

/* ---------- dibujo: foto que sí se tomó después ---------- */
var _rdB92 = render;
render = function () {
  try {
    var c = S.cierre;
    if (c && c.fotoReg && c.fotoRegNo92) {
      var nom = typeof chofN === 'function' ? chofN(S.chofHoy) : 'El chofer';
      delete c.fotoRegNo92;
      histB92(nom + ' sí tomó la foto de lo que regresa; se quitó el aviso de que no pudo.');
    }
  } catch (e) {}
  return _rdB92.apply(this, arguments);
};
