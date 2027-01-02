/* ===================== 86 · Pendientes del bloque 86 (24 dic) =====================
   1) Finiquito con más de una semana debida (1522 #2): si ya tiene fecha de baja y no se le ha pagado el finiquito, su periodo de pago va
      desde el día después de lo último pagado hasta el día de la baja (antes se cortaba en el sábado anterior y solo contaba una semana). */
var _per86 = periodo118;
periodo118 = function (c) {
  var P = _per86.apply(this, arguments);
  try { var hoy = iso(TODAY); if (c && fechaOk118(c.baja118) && c.baja118 <= hoy && !c.finiq118 && P.ini <= c.baja118) { P.fin = c.baja118; P.hasta = c.baja118; } } catch (e) {}
  return P;
};


/* 3) Remate (1552): ya no acepta más kilos de los que tiene el lote (macho: los kg que se rematan; roatán: hasta ~30 kg por caja). */
var _lv86 = lt53Valida;
lt53Valida = function () {
  var r = _lv86.apply(this, arguments); if (r) return r;
  try { var t = S.lt53, x = lt53Lote(); if (t && x && (t.op === 'remate' || t.sub === 'bodega')) { var R = x.p === 'R', q = num(t.q), kg = num(t.kg), max = R ? q * 30 : q;
    if (kg > max + 0.001) return R ? 'Son ' + n65(q) + ' cajas: no pueden ser ' + n65(kg) + ' kg (máximo ~' + n65(max) + ' kg)' : 'Rematas ' + n65(q) + ' kg: los kilos vendidos no pueden ser más (' + n65(kg) + ' kg)'; } } catch (e) {}
  return '';
};

/* 4) Las revisiones "una vez al día" corrían al abrir, antes de que bajaran los datos de la nube; la nube las pisaba y ya no se repetían
      (1736 #2, 1748 #1, 1806 #1). Ahora se revisan otra vez cada pocos segundos, y cada una sabe si ya hizo su trabajo:
      - el cierre del dueño sin recibir sale en Rutas (aunque la marca del día ya estuviera puesta);
      - el descuento de taras se vuelve a anotar si el cliente quedó marcado pero el descuento no está en los faltantes.
      El dueño que reparte no tiene sueldo: a él no se le descuentan taras. */
var T86 = 0;
function rev86() {
  if (S.role !== 'admin' || S.encOn) return;
  try { if (typeof atr85 === 'function') atr85(); } catch (e) {}
  try {
    var hoy = iso(TODAY), F = S.faltantes || [], re = false;
    (S.cli || []).forEach(function (c) {
      if (!c || !c.tarDesc72 || c.tarDesc72 !== c.vacDesde) return;
      if (+c.chofer === +ADM85) return;
      var ya = F.some(function (x) { return x && x.tar72 === c.id && (x.fecha || '') >= (c.vacDesde || ''); });
      if (!ya) { c.tarDesc72 = null; re = true; }
    });
    if (re) { S.tarRev72 = null; tarBuro72(); }
  } catch (e) {}
}
var _rdR86 = render;
render = function () { var r = _rdR86.apply(this, arguments); if (Date.now() - T86 > 3000) { T86 = Date.now(); var n = (S.hist || []).length, a = JSON.stringify(Object.keys(S.atras93 || {})); try { rev86(); } catch (e) {} if ((S.hist || []).length !== n || JSON.stringify(Object.keys(S.atras93 || {})) !== a) setTimeout(function () { try { render(); } catch (e) {} }, 0); } return r; };
var _tb86 = tarBuro72;
tarBuro72 = function () {
  var M = [];
  try { (S.cli || []).forEach(function (c) { if (c && +c.chofer === +ADM85 && c.tarDesc72 !== c.vacDesde) { M.push(c); c.tarDesc72 = c.vacDesde; } }); } catch (e) {}
  try { return _tb86.apply(this, arguments); } finally { M.forEach(function (c) { c.tarDesc72 = c.tarDesc72; }); }
};

/* 5) Anular (1736 #1, 1756 #1):
      - una mensualidad de vehículo también regresa el crédito (1 pagada menos);
      - un gasto fijo pagado hoy regresa a "por pagar".
   Se reconoce la mensualidad por la marca vid86 (se pone al pagarla) o por el nombre del vehículo. */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="credpag"]'); if (!b || b.dataset.ok !== '1') return;
  var n0 = (S.gastos || []).length, id = +b.dataset.id;
  setTimeout(function () { try { (S.gastos || []).slice(n0).forEach(function (g) { if (g && /Mensualidad/.test(g.t || '')) { g.vid86 = id; g.f = g.f || iso(TODAY); } }); } catch (er) {} }, 0);
}, true);
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="fijopag"]'); if (!b) return;
  var n0 = (S.gastos || []).length, i = +b.dataset.i, f0 = (S.fijos || [])[i], prev = f0 ? (f0.pag || null) : null;
  setTimeout(function () { try { var fx = (S.fijos || [])[i]; if (fx) fx.pagAnt86 = prev; (S.gastos || []).slice(n0).forEach(function (g) { if (g && fx && g.n === fx.n && /Gasto fijo|Retiro del dueño/.test(g.t || '')) { g.fijo86 = fx.n; g.fijoAnt86 = fx.pagAnt86 || null; } }); } catch (er) {} }, 0);
}, true);
var _aH86 = anularHaz;
anularHaz = function () {
  var f = S.anF, it = f && f.tipo === 'g' ? S.gastos[f.i] : null, fx = null, ant = null;
  try { if (it && it.fijo86) { fx = (S.fijos || []).filter(function (x) { return x && x.n === it.fijo86; })[0]; } } catch (e) {}
  var r = _aH86.apply(this, arguments);
  try {
    if (r !== false && it && S.gastos.indexOf(it) < 0) {
      if (/Mensualidad/.test(it.t || '')) {
        var v = it.vid86 != null ? vehById(+it.vid86) : (S.veh || []).filter(function (x) { return x && x.n === it.n && x.cred; })[0];
        if (v && v.cred && num(v.cred.pagados) > 0 && !it.anul86) { it.anul86 = 1; v.cred.pagados = num(v.cred.pagados) - 1; toast('Se anuló: ' + v.n + ' vuelve a deber esa mensualidad'); }
      }
      try { var dd = it.f || it.f82; if (dd && S.resDia && S.resDia[dd] && dd !== iso(TODAY) && typeof corte122 === 'function' && dd >= corte122()) delete S.resDia[dd]; } catch (er) {} /* el resumen de ese día se vuelve a calcular (1909 #2) */
      if (fx && fx.pag && (!it.f || fx.pag === it.f)) { fx.pag = it.fijoAnt86 || null; toast('Se anuló: ' + fx.n + ' vuelve a estar por pagar'); }
      render();
    }
  } catch (e) {}
  return r;
};

/* 6) Avisos de sueldos atrasados viejos (1736 #6): los que guardó la versión anterior en la lista de avisos se quitan; ahora se calculan al momento. */
var _rdV86 = render;
render = function () { try { if (S.avPrecio && S.avPrecio.length) { var n = S.avPrecio.length; S.avPrecio = S.avPrecio.filter(function (a) { return !(typeof a === 'string' && /de sueldo a .*no se le paga desde/.test(a)); }); } } catch (e) {} return _rdV86.apply(this, arguments); };

/* 7) Encargado (1756 #2, #3, #4):
      - sin permiso de pagos: no ve los sueldos en "Lo que va a salir", ni "Quitar"/"Ya lo pagué" de los gastos fijos;
      - en Inicio no ve el neto, la ganancia ni el costo de la fruta. */
var _rdE86 = render;
render = function () {
  var r = _rdE86.apply(this, arguments);
  try {
    if (S.role === 'admin' && typeof enc83 === 'function' && enc83()) {
      var m = document.querySelector('main'); if (!m) return r; var pag = encP83('pagos');
      if (!pag) {
        m.querySelectorAll('[data-act="fijodel"],[data-act="fijodespagar"],[data-act="fijopag"],[data-act="fijopag84b"]').forEach(function (b) { b.style.display = 'none'; });
        m.querySelectorAll('[data-act="salirgo"]').forEach(function (b) { if (/sueldo|aguinaldo|finiquito|nómina/i.test(b.textContent || '')) b.style.display = 'none'; });
        m.querySelectorAll('.row').forEach(function (x) { if (/^\s*(Sueldos?|Nómina|Aguinaldo)/i.test(x.textContent || '') && !x.querySelector('button')) x.style.display = 'none'; });
      }
      if (S.tab && S.tab.admin === 'inicio') m.querySelectorAll('.card,.row,.kpi,[data-x]').forEach(function (x) {
        if (x.closest('[data-x="atr93c"]')) return;
        if (/\bNeto\b|Ganancia|ganancia del día|ganaste|Costo de la fruta|cuesta la fruta|costó la fruta/i.test(x.textContent || '') && (x.textContent || '').length < 400) x.style.display = 'none';
      });
    }
  } catch (e) {}
  return r;
};

/* 8) Textos que no caben (1736, 1748): ninguna palabra se parte dentro de un botón; si una fila de botones no cabe, los botones bajan
      a otro renglón. El letrero de "Deshacer" usa casi todo el ancho. Botones − y + más grandes. */
(function () { try { var st = document.createElement('style'); st.id = 'css86'; st.textContent = [
  'main button,.modal button,#wzov button{-webkit-hyphens:manual!important;hyphens:manual!important;overflow-wrap:normal;word-break:normal}',
  'main button:not(.bento-card):not(.row){min-width:min-content}',
  'main [data-act="gsopen"]{font-size:10px!important;padding-left:2px!important;padding-right:2px!important;letter-spacing:-.2px}',
  'main [data-act="gsopen"] span,main [data-act="gsopen"] small{font-size:inherit}',
  'main .row:has(> button:not(.row)),main .row:has(> .btn){flex-wrap:wrap;row-gap:6px}',
  '#toast,.toast{max-width:min(92vw,560px)!important;min-width:min(80vw,320px)}',
  'main .step > button{min-width:48px;min-height:48px}'
].join('\n'); document.head.appendChild(st); } catch (e) {} })();

/* 9) Al entregar ya no propone más fruta de la que trae el camión (1748 #2). Lo que pidió el cliente sigue como propuesta si sí alcanza. */
var _rD86 = resetDraft;
resetDraft = function (c) {
  var r = _rD86.apply(this, arguments);
  try { if (S.role === 'rep' && S.salida && S.salida.ok && S.d) { var R = Math.max(0, num(S.inv.reparto)), M = Math.max(0, num(S.inv.repartoKg)); var was = S._d0 != null && S._d0 === JSON.stringify(S.d); if (num(S.d.R) > R) S.d.R = R; if (M > 0 && num(S.d.M) > M) S.d.M = M; if (was) S._d0 = JSON.stringify(S.d); } } catch (e) {}
  return r;
};

/* 10) URGENTE (1815, 1834, 1854): la ruta del dueño no salía para recibir al tocar "Volver a administrador" cuando, ya como administrador,
       la app traía "chofHoy" = el dueño: se leía una copia vieja en lugar de su ruta guardada. Ahora, en modo administrador, la ruta del
       dueño siempre se lee y se guarda en su ruta guardada. Y al cambiar de día se archiva con la fecha de esa ruta, no con la del último
       día abierto (1826 #1, 1834 #3). */
function adm86(id) { return S.role === 'admin' && !S.arOn && !S.atr93 && +id === +ADM85 && +S.chofHoy === +ADM85 && typeof ADM85 !== 'undefined'; }
function adm86Pack() { S.chSt = S.chSt || {}; var o = S.chSt[ADM85] || S.arSt; if (!o) return null; if (!S.chSt[ADM85]) S.chSt[ADM85] = o; return o; }
var _nbG86 = nbRGet;
nbRGet = function (id, k) { try { if (adm86(id)) { var o = adm86Pack(); if (o) return o[k]; } } catch (e) {} return _nbG86.apply(this, arguments); };
var _nbS86 = nbRSet;
nbRSet = function (id, k, v) { try { if (adm86(id)) { var o = adm86Pack(); if (o) { o[k] = v; if (S.arSt && S.arSt !== o) S.arSt[k] = v; return; } } } catch (e) {} return _nbS86.apply(this, arguments); };
var _cdd86 = cambioDeDia;
cambioDeDia = function () {
  var dia = null, n0 = (S.rutasHist || []).length;
  try { var o = (S.chSt || {})[ADM85] || S.arSt; dia = o && o.rutaDia80 || null; } catch (e) {}
  var r = _cdd86.apply(this, arguments);
  try { if (dia) (S.rutasHist || []).slice(n0).forEach(function (e) { if (e && +e.ch === +ADM85 && e.f && dia !== e.f && fechaOk118(dia)) { e.f86 = e.f; e.f = dia; } }); } catch (e) {}
  return r;
};

/* 11) Adelantos (1823 #1, #2; 1839 #2):
       - el adelanto y su gasto quedan ligados; si se anula el gasto, el adelanto ya no se le descuenta al empleado;
       - si la caja no alcanza, pregunta si fue por transferencia (o no se da). */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="adelanto"]'); if (!b || S.role !== 'admin' || b.dataset.ok !== '1') return;
  var ae = document.getElementById('adl_' + b.dataset.id), m = num(ae && ae.value); if (!(m > 0)) return;
  var ban = false;
  if (cajaEsp() < m - 0.5) {
    ban = confirm('En la caja solo hay ' + money(cajaEsp()) + ' y el adelanto es de ' + money(m) + '.\n\nAceptar = se lo das por transferencia (sale del banco, hay ' + money(bancoSaldo()) + ')\nCancelar = no darlo ahorita');
    if (!ban) { e.preventDefault(); e.stopImmediatePropagation(); toast('No se dio el adelanto'); return; }
  }
  var nA = (S.adelantos || []).length, nG = (S.gastos || []).length;
  setTimeout(function () { try { var a = (S.adelantos || [])[nA], g = (S.gastos || []).slice(nG).filter(function (x) { return x && /^Adelanto a /.test(x.n || ''); })[0];
    if (a && g) { var k = 'ad86_' + Date.now(); a.k86 = k; g.ad86 = k; g.f = g.f || iso(TODAY); if (ban) { g.pago = 'Transferencia'; g.caja = false; g.bm84 = r2(num(g.m)); bm84Push(-num(g.m), 'Adelanto por transferencia', g.n + ' · ' + quien()); } render(); } } catch (er) {} }, 0);
}, true);
var _aH86b = anularHaz;
anularHaz = function () {
  var f = S.anF, it = f && f.tipo === 'g' ? S.gastos[f.i] : null;
  var r = _aH86b.apply(this, arguments);
  try {
    if (r !== false && it && S.gastos.indexOf(it) < 0 && /^Adelanto a /.test(it.n || '')) {
      var A = S.adelantos || [], a = it.ad86 ? A.filter(function (x) { return x && x.k86 === it.ad86; })[0] : null;
      if (!a) { var nom = (it.n || '').replace(/^Adelanto a /, ''), c = (S.choferes || []).filter(function (x) { return x && x.n === nom; })[0]; a = c ? A.filter(function (x) { return x && +x.ch === +c.id && x.pend && Math.abs(num(x.m) - num(it.m)) < 0.01 && !x.anul86; }).slice(-1)[0] : null; }
      if (a && a.pend) { a.pend = false; a.anul86 = iso(TODAY); toast('Se anuló el adelanto: ya no se le descuenta'); render(); }
    }
  } catch (e) {}
  return r;
};

/* 12) Otra vuelta (1945 chofer #1, dueño #1): si el camión ya trae fruta, "Antes de salir" lo dice arriba de las cajas,
       el campo dice "Cajas que SUBES de más" y se queda en 0. Así ya no se escribe dos veces la misma caja. */
function ot86() { try { return S.role === 'rep' && S.salida && !S.salida.ok && (num(S.inv.reparto) > 0 || num(S.inv.repartoKg) > 0); } catch (e) { return false; } }
var _rdO86 = render;
render = function () {
  var r = _rdO86.apply(this, arguments);
  try {
    if (!ot86()) return r;
    var inp = document.getElementById('salR'); if (!inp) return r;
    var st = inp.closest('.field') || inp.parentElement; if (!st) return r;
    ['salR', 'salM'].forEach(function (id) { var lb = document.querySelector('label[for="' + id + '"]'); if (lb && /que cargas/.test(lb.textContent)) lb.textContent = lb.textContent.replace('que cargas', 'que SUBES de más'); });
    try { if (salPaso124() === SAL_K124.fin) { var rs = document.querySelector('main .card.good'); if (rs && !rs.dataset.ot86) { rs.dataset.ot86 = 1; Array.prototype.forEach.call(rs.querySelectorAll('.row'), function (rw) { var t = rw.children[0] && rw.children[0].textContent || ''; var v = rw.children[rw.children.length - 1]; if (/Cajas de roatán/.test(t) && v) v.textContent = (num(S.inv.reparto) + num(S.salida.R)) + ' (ya traías ' + Math.round(num(S.inv.reparto)) + ')'; if (/Kilos de macho/.test(t) && v) v.textContent = r2(num(S.inv.repartoKg) + num(S.salida.M)) + ' (ya traías ' + r2(num(S.inv.repartoKg)) + ')'; }); } } } catch (e2) {}
    if (!document.getElementById('ot86')) {
      var d = document.createElement('div'); d.id = 'ot86'; d.className = 'card'; d.style.cssText = 'background:#fff7e0;border:1px solid #e0b040;padding:10px;margin:6px 0;font-weight:600';
      d.textContent = '🚚 Ya llevas ' + Math.round(num(S.inv.reparto)) + ' caja' + (Math.round(num(S.inv.reparto)) === 1 ? '' : 's') + ' y ' + r2(num(S.inv.repartoKg)) + ' kg en el camión (los subiste en "Iniciar otra vuelta"). Escribe abajo solo lo que subes de MÁS; si no subes nada, deja 0.';
      st.parentElement.insertBefore(d, st);
    }
  } catch (e) {}
  return r;
};

/* 13) Encargado (2012 chofer y dueño): lo que no le toca.
   - Contar bodega: no puede anotar "Se echó a perder (merma)" (solo el administrador baja fruta por merma).
   - Clientes: sin "Autorizar fiados" no cambia el límite de crédito; sin "Fijar el precio" no da mayoreo para siempre.
   - Descuadres: no puede resolver un caso suyo.
   - Lo que sí hace y mueve dinero, fruta, precios o crédito le llega al dueño como aviso. */
function encYo86(ch) { try { return enc83() && S.enc && ch != null && +ch === +S.enc.ch; } catch (e) { return false; } }
function encAv86(x) { try { S.avPrecio = S.avPrecio || []; S.avPrecio.push(chofN(+S.enc.ch) + ' (encargado) ' + x); } catch (e) {} }
window.addEventListener('click', function (e) {
  if (typeof enc83 !== 'function' || !enc83()) return;
  var b = e.target.closest && e.target.closest('[data-act]'); if (!b) return; var a = b.dataset.act;
  if (a === 'registrarcnt') { var m = S.cnt82 && S.cnt82.mot; if (m && /merma/.test(m)) { e.preventDefault(); e.stopImmediatePropagation(); toast('La merma solo la anota el administrador. Si la fruta se echó a perder, apártala y avísale.'); return; } }
  if (a === 'climay' && !encP83('precio')) { e.preventDefault(); e.stopImmediatePropagation(); toast('El precio de mayoreo solo lo da el administrador.'); return; }
  if (a === 'climay') { var c0 = cl(+b.dataset.id); setTimeout(function () { try { encAv86((c0.mayoreo ? 'le dio precio de mayoreo para siempre a ' : 'le quitó el mayoreo a ') + c0.n + '.'); } catch (er) {} }, 0); }
  if (a === 'cesave') {
    var cy = cl(S.cliEdit), e9 = S.ce || {};
    var lb86 = cy ? (typeof limBase === 'function' ? limBase(cy) : num(cy.lim)) : 0; /* 211 (dueño 106 #1, chofer 0541 #4) se compara con la excepción del dueño, no con el límite rebajado */
    if (cy && num(e9.lim) !== num(lb86)) {
      if (!encP83('fiar')) { e9.lim = String(lb86); e.preventDefault(); e.stopImmediatePropagation(); toast('El límite de crédito solo lo cambia el administrador. No se guardó.'); render(); return; }
      var l0 = num(lb86), l1 = num(e9.lim); setTimeout(function () { encAv86('cambió el límite de crédito de ' + cy.n + ': ' + money(l0) + ' → ' + money(l1) + '.'); }, 0);
    }
  }
  if (a === 'desc6ok' || a === 'desc6aj') {
    var k = b.dataset.k || S.caso6k, cs = null; try { cs = casos6().filter(function (x) { return x.k === k; })[0]; } catch (er) {}
    var ch = cs && cs.x ? (cs.x.ch != null ? cs.x.ch : cs.x.quien) : null;
    if (ch != null && encYo86(ch)) { e.preventDefault(); e.stopImmediatePropagation(); toast('Este caso es tuyo: lo resuelve el administrador.'); return; }
    if (a === 'desc6ok') setTimeout(function () { encAv86('marcó como resuelto: ' + (cs ? cs.tit : k) + '.'); }, 0);
  }
}, true);
/* también en el input: el límite no se escribe si no tiene permiso */
var _rdC86 = render;
render = function () {
  var r = _rdC86.apply(this, arguments);
  try {
    if (!enc83()) return r;
    if (!encP83('fiar')) document.querySelectorAll('input[data-bind="ce.lim"]').forEach(function (i) { i.disabled = true; i.title = 'Solo el administrador'; });
    /* Gastos → anulados: el encargado no ve los sueldos */
    if (!encP83('pagos')) document.querySelectorAll('main .row, main li, main .an-it').forEach(function (x) { if (/Sueldos|Adelanto a |Aguinaldo|Finiquito|Préstamo/.test(x.textContent) && /anulad|No se hizo|tachad/i.test((x.closest('details,.card')||x).textContent)) x.style.display = 'none'; });
    /* Precio de hoy: el encargado no ve el costo ni la ganancia */
    document.querySelectorAll('main .card, main .bento-card').forEach(function (c) { if (/cuesta \$|Ganas \$/.test(c.textContent) && /Precio de hoy|precio del día/i.test(c.textContent)) c.querySelectorAll('div,span,small').forEach(function (z) { if (!z.children.length && /cuesta \$|Ganas \$|% de ganancia/.test(z.textContent)) z.style.display = 'none'; }); });
  } catch (e) {}
  return r;
};

/* 14) "Ya apareció ✓" (1954 #3): pregunta si se le quita el descuento al chofer; si dice que sí, ya no se le descuenta. */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="desc6ok"]'); if (!b || S.role !== 'admin' || (typeof enc83 === 'function' && enc83())) return;
  var k = b.dataset.k || S.caso6k, cs = null; try { cs = casos6().filter(function (x) { return x.k === k; })[0]; } catch (er) {} if (!cs || !cs.x) return;
  var x = cs.x, F = S.faltantes || [], L = [];
  if (cs.tipo === 'F') L = [x];
  else if (cs.tipo === 'K') L = F.filter(function (f) { return f && f.fecha === x.fecha && f.desc && !f.multa && (x.ch == null || +f.ch === +x.ch) && (!(num(x.valor) > 0) || Math.abs(num(f.m) - num(x.valor)) < 1); });
  L = L.filter(function (f) { return f && f.desc && f.pend; });
  if (!L.length) return;
  var tot = r2(sum(L, function (f) { return num(f.m); })), nom = chofN(+L[0].ch);
  setTimeout(function () {
    try {
      if (!confirm('¿Le quitamos el descuento de ' + money(tot) + ' a ' + nom + '?\n\nAceptar = ya no se le descuenta\nCancelar = se le sigue descontando')) return;
      L.forEach(function (f) { f.desc = false; f.quit86 = iso(TODAY); });
      S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: 'Le quitó el descuento de ' + money(tot) + ' a ' + nom + ' (ya apareció)' });
      toast('Listo: a ' + nom + ' ya no se le descuentan ' + money(tot)); render();
    } catch (er) {}
  }, 0);
}, true);

/* 15) Corregir un gasto (2012 dueño #1): ya no pierde su fecha, si salió o no de la caja, ni de qué chofer era. Antes "Gasto corregido"
       lo reemplazaba completo con la fecha de hoy y "salió de la caja": un gasto de ruta ya recibido se restaba dos veces.
       El encargado no corrige gastos ya guardados (igual que no los anula). */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="gsave"]'); if (!b) return;
  var gs = S.gsheet; if (!gs || gs.i == null) return;
  if (typeof enc83 === 'function' && enc83()) { e.preventDefault(); e.stopImmediatePropagation(); toast('El encargado no corrige gastos ya guardados. Avísale al administrador.'); return; }
  var i = +gs.i, old = S.gastos[i]; if (!old) return; var o = JSON.parse(JSON.stringify(old));
  setTimeout(function () {
    try {
      var nw = S.gastos[i]; if (!nw || nw === old) return;
      Object.keys(o).forEach(function (k) { if (!(k in nw) || ['f', 'f82', 'h', 'q', 'ch', 'veh', 'vid86', 'fijo86', 'fijoAnt86', 'ad86', 'sz85', 'bm84'].indexOf(k) >= 0) { if (k === 'veh' && nw.veh != null) return; nw[k] = o[k]; } });
      if (o.caja === false && (nw.pago || '') === (o.pago || '')) nw.caja = false;
      if (o.caja !== false && nw.caja !== false && o.pago && nw.pago === o.pago) nw.caja = o.caja;
      nw.corr86 = (o.corr86 || []).concat([{ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), m0: num(o.m), m1: num(nw.m) }]);
      render();
    } catch (er) { console.error('86 gsave', er); }
  }, 0);
}, true);

/* 16) (1954 #1) Al cambiar de día, una ruta con cierre mandado o con ventas nunca se vacía sin quedar archivada:
       si después del cambio de día no está en el historial de rutas, se archiva con su fecha. */
var _cdd86b = cambioDeDia;
cambioDeDia = function () {
  var cand = [];
  try {
    var C = S.chSt || {};
    Object.keys(C).forEach(function (id) { var o = C[id]; if (o && o.rutaDia80 && ((o.cierre && o.cierre.sent) || (o.log || []).length)) cand.push({ id: +id, f: o.rutaDia80, o: JSON.parse(JSON.stringify(o)) }); });
    if (S.arSt && S.arSt.rutaDia80 && !cand.some(function (x) { return x.id === +ADM85 && x.f === S.arSt.rutaDia80; }) && ((S.arSt.cierre && S.arSt.cierre.sent) || (S.arSt.log || []).length)) cand.push({ id: +ADM85, f: S.arSt.rutaDia80, o: JSON.parse(JSON.stringify(S.arSt)) });
  } catch (e) { cand = []; }
  var r = _cdd86b.apply(this, arguments);
  try {
    var hoy = iso(TODAY), RH = S.rutasHist = S.rutasHist || [];
    cand.forEach(function (x) {
      if (x.f >= hoy) return;
      var vivo = (S.chSt || {})[x.id]; if (vivo && vivo.rutaDia80 === x.f && ((vivo.log || []).length || (vivo.cierre && vivo.cierre.sent))) return; /* sigue igual */
      if (RH.some(function (e) { return e && +e.ch === x.id && (e.f === x.f || (firma86(e.log) && firma86(e.log) === firma86(x.o.log))); })) return;
      var o = x.o, env = !!(o.cierre && o.cierre.sent);
      RH.push({ f: x.f, ch: x.id, log: o.log || [], res: o.cierre && o.cierre.res || null, enviado: env, corte120: o.cierre && o.cierre.corte || null, fotos121: (typeof fotosRuta121 === 'function' ? fotosRuta121(o) : null), rescate86: 1 });
      S.hist.push({ t: fmtF(hoy) + ' ' + hhmm(), q: 'La app', x: 'Se guardó la ruta del ' + fmtF(x.f) + ' de ' + chofN(x.id) + ' que se iba a perder al cambiar de día' + (env ? ' (su cierre sale para recibir)' : '') });
    });
  } catch (e) { console.error('86 cdd', e); }
  return r;
};

/* 17) Adelantos (1954 #4, #5):
       - si tampoco alcanza el banco, no deja darlo por transferencia;
       - una vez: los adelantos que se anularon antes de esta versión ya no se descuentan. */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="adelanto"]'); if (!b || S.role !== 'admin' || b.dataset.ok !== '1') return;
  var ae = document.getElementById('adl_' + b.dataset.id), m = num(ae && ae.value); if (!(m > 0)) return;
  if (cajaEsp() < m - 0.5 && bancoSaldo() < m - 0.5) { e.preventDefault(); e.stopImmediatePropagation(); toast('No alcanza: en la caja hay ' + money(cajaEsp()) + ' y en el banco ' + money(bancoSaldo()) + '. No se dio el adelanto.'); }
}, true);
function adMig86() {
  try {
    if (S.adMig86 || S.role !== 'admin') return; S.adMig86 = iso(TODAY);
    var A = S.adelantos || [], n = 0;
    (S.anulados || []).forEach(function (r) {
      var it = r && r.item; if (!it || r.tipo !== 'g' || !/^Adelanto a /.test(it.n || '') || r.adMig86) return;
      var nom = it.n.replace(/^Adelanto a /, ''), c = (S.choferes || []).filter(function (x) { return x && x.n === nom; })[0]; if (!c) return;
      var a = A.filter(function (x) { return x && +x.ch === +c.id && x.pend && !x.anul86 && Math.abs(num(x.m) - num(it.m)) < 0.01; })[0];
      if (a) { a.pend = false; a.anul86 = r.f || iso(TODAY); r.adMig86 = 1; n++; }
    });
    if (n) S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: 'La app', x: 'Ya no se descuentan ' + n + ' adelanto' + (n === 1 ? '' : 's') + ' que se habían anulado' });
  } catch (e) {}
}
var _rdM86 = render;
render = function () { adMig86(); return _rdM86.apply(this, arguments); };

/* 18) Cobrar y cancelar la entrega (1954 #2, 1958 #2, 2012 dueño #7): si ya había cobrado, al dueño le llega URGENTE, con el dinero que
       tiene que traer de regreso. */
/* (el aviso viejo ya no se transforma: se manda uno solo, abajo) */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="cancelent"]'); if (!b) return;
  var n0 = cancL().length;
  setTimeout(function () {
    try {
      cancL().slice(n0).forEach(function (x) {
        if (!(num(x.cobro) > 0)) return;
        S.avPrecio.push('URGENTE: ' + chofN(x.ch) + ' canceló (' + fCorta91(iso(TODAY)) + ' ' + hhmm() + ') la entrega de ' + x.n + ' después de cobrarle ' + money(num(x.cobro)) + ' (motivo: ' + x.mot + '). Revisa que ese dinero llegue en su cierre.');
      });
      render();
    } catch (er) {}
  }, 20);
}, true);

/* 19) "Llegaste con … · Abrir su entrega" (1958 #3, 1945 chofer #4): abre la entrega de ESE cliente (por su id, no por su lugar en
       la lista) y la tarjeta se quita en cuanto ya se le entregó. */
function mjK86(x) { try { if (!x || !x.c) return -1; for (var k = 0; k < S.stops.length; k++) { if (S.stops[k] && +S.stops[k].c === +x.c.id && !S.stops[k].done) return k; } } catch (e) {} return -1; }
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="mjent"]'); if (!b) return;
  var x = S.mjLlega; if (!x) return; var k = mjK86(x);
  if (k < 0) { e.preventDefault(); e.stopImmediatePropagation(); S.mjLlega = null; toast('A ' + x.c.n + ' ya le entregaste'); render(); return; }
  x.k = k;
}, true);
var _mjL86 = mjLlegaHTML;
mjLlegaHTML = function () { try { if (S.mjLlega && mjK86(S.mjLlega) < 0) { S.mjLlega = null; return ''; } } catch (e) {} return _mjL86.apply(this, arguments); };

/* 20) Salir a perder (1954, 1958 #1, 1945 chofer #2): el cálculo de la vuelta se hace ANTES de iniciar, con lo que va a cargar.
       Si sale con pérdida: en "Revisa antes de salir" se le dice al chofer cuántas cajas hacen falta, al tocar Iniciar se le pregunta,
       y si sale así, al dueño le llega URGENTE. */
function perd86(R) {
  try {
    if (S.role !== 'rep' || !S.salida || S.salida.ok) return null;
    var sl = S.salida, o = { ok: sl.ok }, inv0 = num(S.inv.reparto);
    sl.ok = true; S.inv.reparto = inv0 + (R == null ? num(sl.R) : R);
    var v = null; try { v = viaje160(S.chofHoy); } catch (e) {}
    sl.ok = o.ok; S.inv.reparto = inv0;
    return v && v.malo ? v : null;
  } catch (e) { return null; }
}
function perdTxt86(v) { return v.min == null ? 'Hoy cada caja deja ' + money(v.deja) + ': con este precio se pierde dinero en cada venta.' : 'Con ' + v.cajas + ' caja' + (v.cajas === 1 ? '' : 's') + ' esta vuelta no sale (para no perder hacen falta ' + v.min + ' cajas; para ganar algo, ' + v.minG + ').'; }
var _rdP86 = render;
render = function () {
  var r = _rdP86.apply(this, arguments);
  try {
    if (S.role !== 'rep' || !S.salida || S.salida.ok || typeof salPaso124 !== 'function' || salPaso124() !== SAL_K124.fin) return r;
    var v = perd86(); if (!v || document.getElementById('perd86')) return r;
    var c = document.querySelector('main .card.good'); if (!c) return r;
    var d = document.createElement('div'); d.id = 'perd86'; d.className = 'card alert'; d.style.margin = '8px 0'; d.innerHTML = '<b>⚠️ ' + perdTit86(v) + '</b><div style="margin-top:4px">' + esc(perdTxt86(v)) + ' Si sales así, al administrador le llega un aviso.</div>';
    c.after(d);
  } catch (e) {}
  return r;
};
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="iniciar"]'); if (!b || S.role !== 'rep' || !S.salida || S.salida.ok) return;
  var v = perd86();
  try { if (v && v.gana < 0 && typeof perdPer86 === 'function' && (!window.__pnTest || window.__pp86Test)) { var pp = perdPer86(v); if (pp === 'bloq') { e.preventDefault(); e.stopImmediatePropagation(); return; } if (pp) b.dataset.perd86 = '1'; } } catch (er) {}
  if (v && !b.dataset.perd86) { if (!confirm('⚠️ ' + perdTit86(v) + '.\n\n' + perdTxt86(v) + '\n\nAceptar = salgo así (le llega aviso al administrador)\nCancelar = cargo más')) { e.preventDefault(); e.stopImmediatePropagation(); return; } }
  setTimeout(function () {
    try {
      if (!S.salida.ok || !v || S.salida.perd86) return; S.salida.perd86 = 1;
      if (b.dataset.perd86) { render(); return; } /* 205 (dueño 102 #4, chofer 0315 #4) ya hubo aviso del permiso: no se repite */
      S.avPrecio.push('URGENTE: ' + chofN(S.chofHoy) + ' salió (' + fCorta91(iso(TODAY)) + ') con ' + v.cajas + ' caja' + (v.cajas === 1 ? '' : 's') + (v.kg ? ' y ' + n65(v.kg) + ' kg' : '') + ': ' + (v.gana < 0 ? 'la vuelta sale con pérdida (' + money(v.gana) + '). ' : 'la vuelta casi no deja ganancia (solo ' + money(v.gana) + '). ') + (v.min == null ? 'El precio de hoy (' + money(v.pv) + ') no cubre lo que cuesta la caja (' + money(v.cc) + ').' : (v.gana < 0 ? 'Para no perder hacían falta ' + v.min + ' cajas.' : 'Para ganar algo hacían falta ' + v.minG + ' cajas.')));
      render();
    } catch (er) {}
  }, 30);
}, true);

/* 21) URGENTE (2037 #1, 2214 #3): la caja subía sola a los 60 días. El cierre atrasado que ya quedó en el resumen de su día se volvía a poner
       desde la memoria del celular (rec54) y se contaba dos veces. Ahora:
       - no se repone un cierre de un día que ya está resumido;
       - los que ya se repusieron de más se quitan de la caja (se guardan aparte, en S.dup86, con la bitácora). */
function resum86(f) { try { return (S.cierresPrev || []).some(function (c) { return c && c.arr122 && c.fa === f; }) || (typeof hasta122 === 'function' && hasta122() && f <= hasta122()); } catch (e) { return false; } }
var _r54R86 = rec54Revisa;
rec54Revisa = function () {
  try {
    var M = rec54(), cam = false;
    Object.keys(M).forEach(function (k) { var m = M[k]; if (m && m.cp && m.cp.f && resum86(m.cp.f)) { m.cpRes86 = m.cp.f; m.cp = null; cam = true; } });
    if (cam) rec54Guarda();
    var P = S.cierresPrev || [], dup = P.filter(function (c) { return c && c.rest54 && !c.arr122 && c.f && (S.cierresPrev || []).some(function (z) { return z && z.arr122 && z.fa === c.f; }); });
    if (dup.length) {
      S.dup86 = (S.dup86 || []).concat(dup.map(function (c) { return Object.assign({ quit86: iso(TODAY) }, c); }));
      S.cierresPrev = P.filter(function (c) { return dup.indexOf(c) < 0; });
      var t = r2(sum(dup, function (c) { return num(c.rec); }));
      S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: 'La app', x: 'Se quitaron ' + money(t) + ' que la caja contaba dos veces (' + dup.length + ' cierre' + (dup.length === 1 ? '' : 's') + ' atrasado' + (dup.length === 1 ? '' : 's') + ' que ya estaba' + (dup.length === 1 ? '' : 'n') + ' en el resumen de su día)' });
    }
  } catch (e) {}
  return _r54R86.apply(this, arguments);
};

/* 22) URGENTE (2214 #1, 2218): si la app se cerró a media ruta del dueño, su ruta viva quedaba "suelta" (chofHoy = dueño, en modo
       administrador). "Mi ruta de hoy" abría una en blanco y, al cambiar de chofer, la ruta suelta pisaba la buena con su cierre.
       Ahora:
       - al entrar a su ruta se usa la que ya trae (la guardada o la suelta), nunca una en blanco si hay una de hoy;
       - cambiar de chofer o volver a administrador nunca reemplaza una ruta con cierre mandado o con más ventas por una sin ellos:
         se queda la buena y la otra se guarda aparte (S.rutaDup86) con aviso. */
function ventas86(o) { return o ? (o.log || []).filter(function (l) { return l && !l.anul; }).length : 0; }
function mejor86(a, b) { /* ¿a es mejor que b? */
  if (!a) return false; if (!b) return true;
  var hoy = iso(TODAY);
  if ((a.rutaDia80 || '') !== (b.rutaDia80 || '')) return false;
  var as = !!(a.cierre && a.cierre.sent), bs = !!(b.cierre && b.cierre.sent);
  if (as && !bs) return true; if (bs && !as) return false;
  /* solo una ruta en blanco (sin ventas ni salida) cuenta como peor: cancelar o anular ventas es legítimo */
  return ventas86(a) > 0 && ventas86(b) === 0 && !(b.salida && b.salida.ok && (b.log || []).length);
}
function guardaDup86(o, id, por) { try { S.rutaDup86 = (S.rutaDup86 || []).concat([{ f: iso(TODAY), h: hhmm(), ch: +id, por: por, o: JSON.parse(JSON.stringify(o)) }]).slice(-20); } catch (e) {} }
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="arentrar"]'); if (!b || S.arOn || S.role !== 'admin') return;
  try {
    var hoy = iso(TODAY); S.chSt = S.chSt || {};
    if (+S.chofHoy === +ADM85) {
      var suelta = arPack(); suelta.rutaDia80 = S.rutaDia80 || suelta.rutaDia80;
      var g = S.arSt || S.chSt[ADM85];
      var ok = suelta && (suelta.rutaDia80 || hoy) === hoy && ((suelta.salida && suelta.salida.ok) || ventas86(suelta));
      /* 34 (2331 #1-2): con las mismas ventas y las dos con salida, se queda la suelta (la que se estaba usando) si la guardada trae otro vehículo o la camioneta vacía */
      var empate = g && g.rutaDia80 === hoy && !(g.cierre && g.cierre.sent) && !(suelta.cierre && suelta.cierre.sent) && ventas86(g) === ventas86(suelta) && g.salida && g.salida.ok && suelta.salida && suelta.salida.ok
        && ((suelta.vehHoy != null && +g.vehHoy !== +suelta.vehHoy) || (num(g.invR) + num(g.invM) === 0 && num(suelta.invR) + num(suelta.invM) > 0));
      if (ok && (!g || g.rutaDia80 !== hoy || empate || mejor86(suelta, g) || (!(g.salida && g.salida.ok) && !ventas86(g)))) { if (g && g.rutaDia80 === hoy && (ventas86(g) || (g.cierre && g.cierre.sent))) guardaDup86(g, ADM85, 'entrar'); S.arSt = suelta; S.chSt[ADM85] = suelta; }
    }
    if (!S.arSt && S.chSt[ADM85] && S.chSt[ADM85].rutaDia80 === hoy) S.arSt = S.chSt[ADM85];
  } catch (er) {}
}, true);
var _chC86 = chCambiar;
chCambiar = function (id) {
  var prev = S.chofHoy, old = prev != null && S.chSt ? S.chSt[prev] : null, pk = null;
  try { if (prev != null && +id !== +prev) { pk = arPack(); if (S.rutaDia80) pk.rutaDia80 = S.rutaDia80; } } catch (e) {}
  var r = _chC86.apply(this, arguments);
  try {
    if (old && pk && mejor86(old, pk)) {
      S.chSt[prev] = old; if (+prev === +ADM85 && S.arSt === pk) S.arSt = old;
      guardaDup86(pk, prev, 'cambiar');
      S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: 'La app', x: 'Se conservó la ruta de ' + chofN(+prev) + ' con ' + ((old.cierre && old.cierre.sent) ? 'su cierre mandado' : ventas86(old) + ' ventas') + ' (una copia vieja la iba a reemplazar)' });
    }
  } catch (e) {}
  return r;
};
var _arS86 = arSalir;
arSalir = function () {
  var old = S.arSt || (S.chSt || {})[ADM85] || null; try { old = old ? JSON.parse(JSON.stringify(old)) : null; } catch (e) {}
  var r = _arS86.apply(this, arguments);
  try {
    var nw = S.arSt;
    if (old && nw && mejor86(old, nw)) { guardaDup86(nw, ADM85, 'salir'); S.arSt = old; S.chSt = S.chSt || {}; S.chSt[ADM85] = old; S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: 'La app', x: 'Se conservó tu ruta con ' + ((old.cierre && old.cierre.sent) ? 'tu cierre mandado' : ventas86(old) + ' ventas') }); }
  } catch (e) {}
  return r;
};

/* 23) (2023 #4, 2036 #3, 2041 #3, 2214 #2) La comisión de un abono ya ganada cambiaba sola al cambiar el precio de hoy. Ahora se calcula con
       el precio de esa entrega (el que traía ese día) y se queda fija. */
function comPctDe86(c, l) {
  var z = c && c.sz; if (!z || z.tipo !== 'base') return 0;
  if (comModo(c) === 'pct') return num(z.comP) / 100;
  var pR = num(l && l.prR86) || num(l && l.pr) || (l && num(l.R) > 0 && num(l.total) > 0 ? num(l.total) / num(l.R) : 0) || num(S.precio.R);
  var pM = num(l && l.prM86) || num(S.precio.M);
  if (num(z.comC) > 0 && pR > 0) return num(z.comC) / pR; if (num(z.comK) > 0 && pM > 0) return num(z.comK) / pM; return 0;
}
comDeLog = function (c, l) {
  var z = c.sz, f = num(l.total) > 0 ? Math.min(1, num(l.pago) / num(l.total)) : 0;
  var v = comModo(c) === 'pct' ? num(l.pago) * num(z.comP) / 100 : (num(l.R) * num(z.comC) + num(l.M) * num(z.comK)) * f;
  return r2(v * comMitad(l) + num(l.abono) * comPctDe86(c, l));
};
/* las entregas nuevas guardan el precio del día */
var _rdPr86 = render;
render = function () {
  try {
    var tg = function (L) { (L || []).forEach(function (l) { if (l && l.prR86 == null && num(l.abono) > 0) { l.prR86 = num(l.pr) || num(S.precio.R); l.prM86 = num(S.precio.M); } }); };
    tg(S.log);
    if (!_rdPr86.t || Date.now() - _rdPr86.t > 5000) { _rdPr86.t = Date.now(); var C = S.chSt || {}; Object.keys(C).forEach(function (k) { tg(C[k] && C[k].log); }); if (S.arSt) tg(S.arSt.log); (S.rutasHist || []).forEach(function (e) { tg(e && e.log); }); }
  } catch (e) {}
  return _rdPr86.apply(this, arguments);
};

/* 24) (2037 #3, 2036 #1, 2041 #4) Anular un gasto de ruta que el chofer pagó con lo que cobró: antes la caja no cambiaba y nadie debía la
       diferencia (gasolina inventada). Ahora pregunta si se le cobra al chofer y, si sí, se le anota el faltante. */
var _aH86c = anularHaz;
anularHaz = function () {
  var f = S.anF, it = f && f.tipo === 'g' ? S.gastos[f.i] : null;
  var r = _aH86c.apply(this, arguments);
  try {
    if (r === false || !it || S.gastos.indexOf(it) >= 0) return r;
    if (!/^(Gasto de ruta|Combustible de reparto)$/.test(it.t || '') || it.caja !== false || !(num(it.m) > 0)) return r;
    var nom0 = String(it.n || '').split(' · ')[0], c0 = (S.choferes || []).filter(function (x) { return x && x.n === nom0; })[0];
    if (it.tmp && c0 && (!it.f || it.f === iso(TODAY))) { var ci0 = nbRGet(c0.id, 'cierre'); if (!(ci0 && ci0.sent)) return r; } /* otro día: ya se cerró */ /* 31 (2348 #1): un gasto de la ruta de hoy cuenta si ya mandó su cierre */
    var nom = String(it.n || '').split(' · ')[0], c = (S.choferes || []).filter(function (x) { return x && x.n === nom; })[0]; if (!c) return r;
    if (confirm('Este gasto (' + money(num(it.m)) + ') ' + c.n + ' lo pagó con lo que cobró.\n\nSi no se hizo, ese dinero lo tiene él.\nAceptar = se le anota como faltante\nCancelar = no se le cobra')) {
      S.faltantes = S.faltantes || []; S.faltantes.push({ ch: +c.id, m: r2(num(it.m)), fecha: iso(TODAY), desc: true, pend: true, txt: 'Gasto anulado: ' + (it.n || it.t), gAn86: 1 });
      S.avPrecio.push('URGENTE: Se le anotó a ' + c.n + ' un faltante de ' + money(num(it.m)) + ' por un gasto que no se hizo.');
      S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: 'Le anotó a ' + c.n + ' un faltante de ' + money(num(it.m)) + ' (gasto anulado: ' + (it.n || it.t) + ')' });
      toast('Se le anotó a ' + c.n + ' el faltante de ' + money(num(it.m))); render();
    }
  } catch (e) {}
  return r;
};
/* los avisos que ya se guardaron con "URGENTE · " pasan a "URGENTE: " (un solo formato) */
var _rdUF86 = render;
render = function () { try { var A = S.avPrecio || []; for (var i = 0; i < A.length; i++) if (typeof A[i] === 'string' && A[i].indexOf('URGENTE · ') === 0) A[i] = 'URGENTE: ' + A[i].slice(10); } catch (e) {} return _rdUF86.apply(this, arguments); };

/* 25) (2253 #1, 2247 #1) Cobrar, cancelar y quedarse el dinero: al recibir el cierre, la app pregunta por cada entrega cancelada que ya
       estaba cobrada si el chofer le devolvió el dinero al cliente. Si no, se le anota el faltante. */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="rcabre"]'); if (!b || S.role !== 'admin') return;
  try {
    var ch = +S.chofHoy, L = cancL().filter(function (x) { return x && +x.ch === ch && num(x.cobro) > 0 && !x.res86 && x.f >= addD121(iso(TODAY), -1); }); /* 36 (2348 #7): solo las de hoy o ayer */
    L.forEach(function (x) {
      var dev = confirm('Al recibir: ' + chofN(ch) + ' canceló (' + fCorta91(x.f) + ') la entrega de ' + x.n + ' después de cobrarle ' + money(num(x.cobro)) + ' (motivo: ' + x.mot + ').\n\n¿Le devolvió ese dinero al cliente?\nAceptar = sí, se lo devolvió\nCancelar = no, se le cobra a ' + chofN(ch));
      x.res86 = { dev: dev, f: iso(TODAY), q: quien() };
      if (!dev) { S.faltantes = S.faltantes || []; S.faltantes.push({ ch: ch, m: r2(num(x.cobro)), fecha: iso(TODAY), desc: true, pend: true, txt: 'Cobró y canceló la entrega de ' + x.n, can86: 1 }); S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: 'Le anotó a ' + chofN(ch) + ' ' + money(num(x.cobro)) + ': cobró y canceló la entrega de ' + x.n }); toast('Se le anotaron ' + money(num(x.cobro)) + ' a ' + chofN(ch)); }
      else S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: chofN(ch) + ' sí le devolvió ' + money(num(x.cobro)) + ' a ' + x.n });
    });
  } catch (er) {}
}, true);

/* 26) (2251 #1-2, 2041 #1, 2214 #4) El chofer ve su último pago: cuánto, cuándo, faltas marcadas y descuentos. Y un aviso cuando le
       marcan una falta. */
function pagoCard86() {
  try {
    if (S.role !== 'rep' || S.chofHoy == null) return '';
    var ch = +S.chofHoy, hoy = iso(TODAY), lim = addD121(hoy, -7);
    var P = (S.pagosSueldo || []).filter(function (x) { return x && +x.ch === ch && x.f >= lim; }); if (!P.length) return '';
    var x = P[P.length - 1]; if (S.pagoVisto86 && S.pagoVisto86 === (x.f + '|' + x.m)) return '';
    var c = (S.choferes || []).filter(function (z) { return +z.id === ch; })[0] || {};
    var ini = addD121(x.f, -6), fa = (c.faltas118 || []).filter(function (s) { return s >= ini && s <= x.f; });
    var ant = (S.pagosSueldo || []).filter(function (z) { return z && z !== x && +z.ch === ch && z.f < x.f; }).map(function (z) { return z.f; }).sort().pop();
    var desde = ant ? addD121(ant, 1) : addD121(x.f, -14); /* 33 (2350): solo lo que se descontó en este pago */
    var ds = (S.faltantes || []).filter(function (f) { return f && +f.ch === ch && f.desc && !f.pend && f.fecha >= desde && f.fecha <= x.f; });
    var h = '<div class="card" data-x="pago86" style="border-left:4px solid #16a34a"><b>💵 Te pagaron ' + money(num(x.m)) + '</b><div class="lbl">' + esc(fmtF(x.f)) + ' · ' + esc(x.n || 'Sueldo') + '</div>';
    if (fa.length) h += '<div style="margin-top:6px">Faltas marcadas: <b>' + fa.length + '</b> (' + fa.map(function (s) { return fCorta91(s); }).join(', ') + ')</div>';
    if (ds.length) h += '<div style="margin-top:4px">Se te descontó: ' + ds.map(function (f) { return money(num(f.m)) + ' · ' + esc(f.txt || f.mot || 'faltante') + ' (' + fCorta91(f.fecha) + ')'; }).join('<br>') + '</div>';
    h += '<div class="lbl" style="margin-top:6px">¿Algo no está bien? Díselo al administrador.</div><button class="btn sec" style="margin-top:6px" data-act="pago86ok" data-k="' + esc(x.f + '|' + x.m) + '">Ya lo vi</button></div>';
    return h;
  } catch (e) { return ''; }
}
var _rdPg86 = render;
render = function () {
  var r = _rdPg86.apply(this, arguments);
  try {
    if (S.role !== 'rep' || document.querySelector('[data-x="pago86"]') || !S.tab || S.tab.rep !== 'ruta') return r; /* 37 (0014 #6): solo en Ruta */
    var h = pagoCard86(); if (!h) return r; var m = document.querySelector('main'); if (!m) return r;
    var w = document.createElement('div'); w.innerHTML = h; var first = m.querySelector('.card'); if (first) first.after(w.firstElementChild); else m.prepend(w.firstElementChild);
  } catch (e) {}
  return r;
};

/* 27) (2253 #3, 2247 #4) "Ya apareció ✓" de cajas o kilos que faltaron: pregunta si se regresan a la bodega. */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="desc6ok"]'); if (!b || S.role !== 'admin' || (typeof enc83 === 'function' && enc83())) return;
  var k = b.dataset.k || S.caso6k, cs = null; try { cs = casos6().filter(function (x) { return x.k === k; })[0]; } catch (er) {} if (!cs || !cs.x || cs.x.bod86) return;
  var x = cs.x, R = 0, M = 0;
  if (cs.tipo === 'K') { R = Math.round(num(x.R)); M = r2(num(x.M)); }
  else if (cs.tipo === 'F' && x.rec && /^Faltó al regresar/.test(x.txt || '')) { var t = x.txt, mr = /(\d+) caja(s)? (llena|de roat)/i.exec(t), mm = /([\d.]+) ?kg/i.exec(t); R = mr ? +mr[1] : 0; M = mm ? r2(+mm[1]) : 0; } /* 86 (0032 #3): también la caja que faltó en un cierre */
  else return;
  if (!(R > 0 || M > 0)) return;
  setTimeout(function () {
    try {
      var q = [R > 0 ? R + ' caja' + (R === 1 ? '' : 's') : '', M > 0 ? M + ' kg' : ''].filter(Boolean).join(' y ');
      if (!confirm('¿Regresamos a la bodega ' + q + ' que aparecieron?\n\nAceptar = sí, ya están en la bodega\nCancelar = no')) return;
      S.inv.maduras = num(S.inv.maduras) + R; S.inv.kgMaduro = r2(num(S.inv.kgMaduro) + M); x.bod86 = iso(TODAY);
      S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: 'Regresaron a la bodega ' + q + ' que habían faltado (ya aparecieron)' });
      toast('Listo: ' + q + ' de regreso en la bodega'); render();
    } catch (er) {}
  }, 10);
}, true);

/* 28) (2253 #2, 2247 #3, 2251 #3) Pagar la semana: si el chofer no tuvo ruta algún día de trabajo y no está marcado como falta ni vacaciones,
       antes de pagar pregunta si faltó. Si sí, se marcan las faltas y el pago ya sale con ellas. */
function sinRuta86(c, ini, fin) {
  var L = []; try {
    var RH = S.rutasHist || [], hoy = iso(TODAY);
    for (var s = ini, i = 0; s <= fin && i < 40; s = addD118(s, 1), i++) {
      if (s > hoy || !activo118(c, s) || dOf(s).getDay() === descDe118(c, s) || marca118(c, s)) continue;
      var tuvo = RH.some(function (e) { return e && +e.ch === +c.id && e.f === s && ((e.log || []).length || e.enviado); });
      if (!tuvo && s === hoy) { var sa = nbRGet(c.id, 'salida'); tuvo = !!(sa && sa.ok); }
      if (!tuvo) L.push(s);
    }
  } catch (e) {} return L;
}
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="pagarsz"]'); if (!b || S.role !== 'admin' || b.dataset.ok === '1' || b.dataset.sr86) return;
  try {
    var c = chById118(b.dataset.id); if (!c || c.puesto !== 'chofer' || !c.sz || !/^(semana|base)$/.test(c.sz.tipo)) return;
    var P = periodo118(c), L = sinRuta86(c, P.ini, P.hasta); if (!L.length) return;
    var txt = L.map(function (s) { return fCorta91(s); }).join(', ');
    if (confirm(c.n + ' no tuvo ruta: ' + txt + '.\n\n¿Faltó esos días?\nAceptar = sí, se marcan como faltas (se descuentan)\nCancelar = no, se le pagan completos')) {
      c.faltas118 = (c.faltas118 || []).concat(L.filter(function (s) { return (c.faltas118 || []).indexOf(s) < 0; }));
      S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: 'Marcó faltas a ' + c.n + ': ' + txt });
    } else S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: 'Le pagó completos a ' + c.n + ' los días sin ruta: ' + txt });
    b.dataset.sr86 = '1';
  } catch (er) {}
}, true);

/* 29) URGENTE (2257): una ruta guardada dos veces (una con fecha equivocada y otra rescatada) contaba su dinero dos veces.
       - el cambio de día corrige la fecha si es distinta (antes solo si era posterior);
       - el rescate no guarda una ruta si ya hay otra con las mismas ventas;
       - reparación: si ya quedó repetida, se deja una sola, con la fecha de la ruta, y la otra se guarda aparte (S.dup86). */
function firma86(L) { try { var a = (L || []).filter(function (l) { return l && !l.anul; }).map(function (l) { return l.id ? String(l.id) : null; }); return a.length && a.indexOf(null) < 0 ? a.join(';') : ''; /* 30 · por id de venta (2341): ventas iguales de días distintos ya no se confunden */ } catch (e) { return ''; } }
function dupRH86() {
  try {
    if (S.role !== 'admin' || S.atr93) return false;
    var RH = S.rutasHist || [], quita = [], cam = false;
    RH.forEach(function (r) {
      if (!r || !r.rescate86 || quita.indexOf(r) >= 0) return; var fr = firma86(r.log); if (!fr) return;
      var o = RH.filter(function (e) { return e && e !== r && +e.ch === +r.ch && quita.indexOf(e) < 0 && firma86(e.log) === fr; })[0]; if (!o) return;
      if (o.f !== r.f) { o.f86 = o.f86 || o.f; o.f = r.f; }
      if (!o.cierreReg82 && r.cierreReg82) { o.cierreReg82 = r.cierreReg82; if (r.recep82 && !o.recep82) o.recep82 = r.recep82; }
      quita.push(r);
    });
    if (quita.length) {
      S.dup86 = (S.dup86 || []).concat(quita.map(function (r) { return { rh86: r, quit86: iso(TODAY) }; }));
      S.rutasHist = RH.filter(function (e) { return quita.indexOf(e) < 0; });
      S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: 'La app', x: 'Se quitó una ruta guardada dos veces (' + quita.map(function (r) { return chofN(+r.ch) + ' del ' + fCorta91(r.f); }).join(', ') + '): su dinero ya no se cuenta doble' });
      cam = true;
    }
    return cam;
  } catch (e) { return false; }
}
var _rdD86 = render;
render = function () { try { if (dupRH86() && typeof nbEmpuja === 'function') setTimeout(nbEmpuja, 0); } catch (e) {} return _rdD86.apply(this, arguments); };

/* 30b) (2341) Reparación de la reparación: con la firma por id, se regresan las rutas que se movieron de fecha por error
        y la ruta del día correcto se pone en su fecha. Una sola vez. S.dup86 sin repetidos. */
/* las reparaciones de una vez esperan a que el negocio ya esté cargado (de la nube, si hay nube) */
function listo86() { try { if (typeof NB !== 'undefined' && NB.on && !NB.listo) return false; return !!(S.rutasHist && S.rutasHist.length); } catch (e) { return false; } }
function rep86b() {
  try {
    if (S.role !== 'admin' || S.rep86b2 || !listo86()) return false; S.rep86b2 = iso(TODAY);
    var RH = S.rutasHist || [], D = S.dup86 || [], cam = [];
    var vis = []; S.dup86 = D.filter(function (d) { var k = d && d.rh86 ? JSON.stringify([d.rh86.ch, d.rh86.f, firma86(d.rh86.log)]) : JSON.stringify(d); if (vis.indexOf(k) >= 0) return false; vis.push(k); return true; });
    RH.forEach(function (e) {
      if (!e || !e.f86) return;
      var d = S.dup86.filter(function (x) { return x && x.rh86 && +x.rh86.ch === +e.ch && x.rh86.f === e.f; })[0];
      if (d && firma86(d.rh86.log) && firma86(d.rh86.log) !== firma86(e.log)) { cam.push(chofN(+e.ch) + ': ' + fCorta91(e.f) + ' → ' + fCorta91(e.f86)); e.f = e.f86; delete e.f86; }
    });
    S.dup86.forEach(function (d) {
      if (!d || !d.rh86) return; var fr = firma86(d.rh86.log); if (!fr) return;
      var e = RH.filter(function (x) { return x && +x.ch === +d.rh86.ch && x.f !== d.rh86.f && firma86(x.log) === fr; })[0];
      if (e && !RH.some(function (x) { return x && x !== e && +x.ch === +e.ch && x.f === d.rh86.f && firma86(x.log) === fr; })) { cam.push(chofN(+e.ch) + ': ' + fCorta91(e.f) + ' → ' + fCorta91(d.rh86.f)); e.f86 = e.f; e.f = d.rh86.f; }
    });
    if (cam.length) S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: 'La app', x: 'Se corrigió la fecha de rutas guardadas: ' + cam.join('; ') });
    return !!cam.length;
  } catch (e) { return false; }
}
var _rdRb86 = render;
render = function () { try { if (rep86b() && typeof nbEmpuja === 'function') setTimeout(nbEmpuja, 0); } catch (e) {} return _rdRb86.apply(this, arguments); };

/* 32) (2317 #1-4, 2319 #1-5) Encargado:
       - no recibe la fruta de su propio cierre ni anota merma directa en "Fruta que ya no sirve" (la manda para que la apruebe el dueño);
       - cada gasto, pago a proveedor o merma que registre le llega al dueño como URGENTE. */
window.addEventListener('click', function (e) {
  if (typeof enc83 !== 'function' || !enc83()) return;
  var b = e.target.closest && e.target.closest('[data-act]'); if (!b) return; var a = b.dataset.act;
  if (a === 'recep' && encYo86(S.chofHoy)) { e.preventDefault(); e.stopImmediatePropagation(); toast('Tu propio cierre (también la fruta) lo recibe el administrador.'); encAv86('intentó recibir la fruta de su propio cierre.'); render(); return; }
  if (a === 'tfok') { e.preventDefault(); e.stopImmediatePropagation(); toast('La merma solo la anota el administrador. Mándale foto de la fruta para que la apruebe.'); return; }
}, true);
var ENC86 = null;
/* solo cuenta lo que se agrega en este celular mientras es encargado (no lo que llega de la nube) */
function encPush86(k) { var A = S[k]; if (!Array.isArray(A) || A.push86) return; Object.defineProperty(A, 'push86', { value: 1, enumerable: false }); Object.defineProperty(A, 'push', { value: function () { try { var ev = window.event; if (typeof enc83 === 'function' && enc83() && ev && /^(click|change|submit|keydown|pointerup|touchend)$/.test(ev.type)) for (var j = 0; j < arguments.length; j++) if (arguments[j] && typeof arguments[j] === 'object') arguments[j].enc86 = 1; } catch (e) {} return Array.prototype.push.apply(this, arguments); }, enumerable: false, writable: true, configurable: true }); }
var _rdEn86 = render;
render = function () {
  try {
    if (typeof enc83 === 'function' && enc83() && S.enc) {
      var nom = chofN(+S.enc.ch);
      ['gastos', 'pagosProv', 'mermas'].forEach(encPush86);
      (S.gastos || []).forEach(function (g) { if (g && g.enc86 && !g.encAv86) { g.encAv86 = 1; S.avPrecio.push('URGENTE: ' + nom + ' (encargado) registró un gasto: ' + (g.t || '') + (g.n ? ' · ' + g.n : '') + ' ' + money(num(g.m)) + (g.foto || g.ft ? '' : ' (sin foto)') + '. Revisa que sea real.'); } });
      (S.pagosProv || []).forEach(function (g) { if (g && g.enc86 && !g.encAv86) { g.encAv86 = 1; g.q86 = g.q86 || nom + ' (encargado)'; S.avPrecio.push('URGENTE: ' + nom + ' (encargado) le pagó ' + money(num(g.m)) + ' a un proveedor. Revisa que sea real.'); } });
      (S.mermas || []).forEach(function (g) { if (g && g.enc86 && !g.encAv86) { g.encAv86 = 1; S.avPrecio.push('URGENTE: ' + nom + ' (encargado) anotó merma: ' + (g.tipo || '') + ' ' + money(num(g.valor)) + '. Revisa que sea real.'); } });
    }
  } catch (e) {}
  return _rdEn86.apply(this, arguments);
};

/* 35) (2345 #3, 2348 #3-4) El odómetro real es menor que el último que tiene la app (porque antes se anotó mal):
       se pregunta "¿el tablero de verdad marca X?". Si sí, ese vehículo se corrige a ese número, el dueño recibe un aviso URGENTE
       y la app ya no lo regresa al número equivocado. */
var _uo86 = ultOdo89;
ultOdo89 = function (vid) {
  var r = _uo86.apply(this, arguments);
  try {
    var F = (S.odoFix86 || {})[+vid]; if (!F || r > num(F.mal) + 0.5) return r;
    var v = vehById(+vid), m = Math.max(num(F.v), v ? num(v.odo) : 0);
    var mira = function (o) { if (o && +o.vehHoy === +vid && o.cierre) { if (o.cierre.sent && num(o.cierre.odo) < num(F.mal) - 0.5) m = Math.max(m, num(o.cierre.odo)); } };
    mira(S); Object.keys(S.chSt || {}).forEach(function (id) { mira(S.chSt[id]); });
    return m;
  } catch (e) { return r; }
};
document.addEventListener('change', function (e) {
  var t = e.target; if (!t || !t.dataset) return; var b = t.dataset.bind || ''; if (!/^(cierre\.odoIni|vw\.odoIni|salida\.odoIni)$/.test(b)) return;
  var vid = /^vw/.test(b) ? (S.vw && S.vw.veh) : S.vehHoy; if (vid == null) return;
  var L = ultOdo89(vid), v = num(t.value); if (!(v > 0 && L && v < L - 0.5)) return;
  setTimeout(function () {
    try {
      var vh = vehById(+vid), nom = vh ? vh.n : 'el vehículo';
      if (!confirm('El último odómetro de ' + nom + ' fue ' + Math.round(L).toLocaleString('es-MX') + ' km y escribiste ' + Math.round(v).toLocaleString('es-MX') + ' km.\n\n¿El tablero de verdad marca ' + Math.round(v).toLocaleString('es-MX') + '?\nAceptar = sí, es el correcto (se le avisa al administrador)\nCancelar = no, me equivoqué')) return;
      S.odoFix86 = S.odoFix86 || {}; S.odoFix86[+vid] = { v: v, mal: L, f: iso(TODAY), q: quien() };
      if (vh) { vh.odo86 = vh.odo86 || num(vh.odo); vh.odo = v; }
      if (/^vw/.test(b)) { S.vw.odoIni = String(v); } else { S.cierre.odoIni = v; if (num(S.cierre.odo) > v + 2000 || num(S.cierre.odo) < v) S.cierre.odo = v; }
      S.avPrecio.push('URGENTE: ' + quien() + ' corrigió el odómetro de ' + nom + ': la app tenía ' + Math.round(L).toLocaleString('es-MX') + ' km y el tablero marca ' + Math.round(v).toLocaleString('es-MX') + ' km. Revisa que sea correcto.');
      S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: 'Corrigió el odómetro de ' + nom + ' de ' + Math.round(L) + ' a ' + Math.round(v) + ' km' });
      toast('Listo: odómetro ' + Math.round(v).toLocaleString('es-MX') + ' km'); render();
    } catch (er) {}
  }, 30);
}, true);
try { ['odoFix86'].forEach(function (k) { if (NB_SH.indexOf(k) < 0) NB_SH.push(k); }); } catch (e) {}

document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-act="pago86ok"]'); if (!b) return; e.stopImmediatePropagation(); S.pagoVisto86 = b.dataset.k; render(); }, true);

/* 38) (0159 #1-4, 0155 #1-2) Encargado, segunda vuelta:
       - solo se marca lo que el encargado mete con un toque (lo que llega de la nube ya no); se limpian las marcas y avisos falsos;
       - sus pagos a proveedor (dentro de la carga) llegan como URGENTE;
       - el tope de pagos cuenta todo lo que pagó en el día;
       - "Registrar como merma" (tirar) tampoco lo puede hacer. */
function encLimpia86() {
  try {
    if (S.encLimp86b || !listo86()) return; S.encLimp86b = iso(TODAY);
    var quita = [];
    ['gastos', 'mermas'].forEach(function (k) { (S[k] || []).forEach(function (g) { if (g && g.enc86) { var fe = g.f || g.fecha || ''; if (!(S.enc && S.enc.desde && fe >= S.enc.desde && fe === iso(TODAY))) { delete g.enc86; delete g.encAv86; quita.push(g); } } }); });
    if (!quita.length) return;
    var n0 = (S.avPrecio || []).length;
    S.avPrecio = (S.avPrecio || []).filter(function (a) { return !(typeof a === 'string' && /^URGENTE: .* \(encargado\) (registró un gasto|anotó merma):/.test(a) && quita.some(function (g) { return a.indexOf(money(num(g.m != null ? g.m : g.valor))) > -1; })); });
    S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: 'La app', x: 'Se quitó la marca de encargado a ' + quita.length + ' registro' + (quita.length === 1 ? '' : 's') + ' que no hizo él, con sus avisos falsos' });
  } catch (e) {}
}
function encPagHoy86() { var t = 0, hoy = iso(TODAY); try { (S.cargas || []).forEach(function (c) { (c && c.pagos || []).forEach(function (p) { if (p && p.f === hoy && /\(encargado\)/.test(p.q || '') && num(p.m) > 0) t += num(p.m); }); }); (S.gastos || []).forEach(function (g) { if (g && g.enc86 && (g.f || hoy) === hoy) t += num(g.m); }); } catch (e) {} return r2(t); }
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="pagook"],[data-act="gsave"],[data-act="tirar"]'); if (!b || typeof enc83 !== 'function' || !enc83()) return;
  var a = b.dataset.act;
  if (a === 'tirar') { e.stopImmediatePropagation(); e.preventDefault(); toast('La merma solo la anota el administrador. Mándale foto de la fruta para que la apruebe.'); return; }
  var n, m; if (a === 'pagook') { n = decodeURIComponent(b.dataset.n || ''); m = num(b.dataset.m); } else { var g = S.gsheet; if (!g || g.i != null) return; n = 'Gasto: ' + g.tipo; m = num(g.monto); }
  var lim = encLim(), hoy = encPagHoy86(); if (!(m > 0) || hoy + m <= lim + 0.5 || pagoAprobado(n, m)) return;
  e.stopImmediatePropagation(); S.modal = null; S.pagoPide = S.pagoPide || [];
  if (!S.pagoPide.some(function (x) { return x.f === iso(TODAY) && x.n === n && x.est === 'pend'; })) { S.pagoPide.push({ id: Date.now(), f: iso(TODAY), h: hhmm(), n: n, m: m, q: chofN(S.chofHoy), est: 'pend' }); S.avPrecio.push('URGENTE: el encargado (' + chofN(S.chofHoy) + ') quiere pagar ' + money(m) + ' · ' + n + ' (hoy ya pagó ' + money(hoy) + '). Autorízalo en Inicio.'); }
  toast('Hoy ya pagaste ' + money(hoy) + '. Arriba de ' + money(lim) + ' en el día necesitas el OK del administrador. Ya le avisamos.'); render();
}, true);
var _rdEp86 = render;
render = function () {
  try {
    encLimpia86();
    var nom0 = S.enc && S.enc.ch != null ? chofN(+S.enc.ch) : '';
    (S.cargas || []).forEach(function (c) { (c && c.pagos || []).forEach(function (p) { if (p && !p.encAv86 && /\(encargado\)/.test(p.q || '') && num(p.m) > 0 && p.f >= addD121(iso(TODAY), -2)) { p.encAv86 = 1; S.avPrecio.push('URGENTE: ' + (p.q || nom0) + ' le pagó ' + money(num(p.m)) + ' a ' + (p.prov || c.prov || 'un proveedor') + ' (' + fCorta91(p.f) + ', ' + (p.forma || '') + '). Revisa que sea real.'); } }); });
  } catch (e) {}
  return _rdEp86.apply(this, arguments);
};

/* 39) (0159 #5) Anular un gasto de caja que hizo el encargado: la caja sube, pero ese dinero lo trae él. Pregunta si ya lo regresó. */
var _aH86d = anularHaz;
anularHaz = function () {
  var f = S.anF, it = f && f.tipo === 'g' ? S.gastos[f.i] : null;
  var r = _aH86d.apply(this, arguments);
  try {
    if (r === false || !it || S.gastos.indexOf(it) >= 0 || !it.enc86 || it.caja === false || !(num(it.m) > 0) || !S.enc || S.enc.ch == null) return r;
    var ch = +S.enc.ch, nom = chofN(ch);
    if (!confirm('Este gasto (' + money(num(it.m)) + ') lo registró ' + nom + ' como encargado y salió de la caja.\n\n¿Ya te regresó ese dinero?\nAceptar = sí, ya está en la caja\nCancelar = no, se le anota como faltante')) {
      S.faltantes = S.faltantes || []; S.faltantes.push({ ch: ch, m: r2(num(it.m)), fecha: iso(TODAY), desc: true, pend: true, txt: 'Gasto anulado (encargado): ' + (it.n || it.t), gAn86: 1 });
      S.gastos.push({ t: 'Faltante de caja', m: r2(num(it.m)), n: 'Lo trae ' + nom + ' (gasto anulado: ' + (it.n || it.t) + ')', f: iso(TODAY), h: hhmm(), q: quien(), fal86: 1 }); /* la caja no sube con dinero que no está; se recupera al descontárselo */
      S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: 'Le anotó a ' + nom + ' ' + money(num(it.m)) + ': gasto anulado que hizo como encargado' });
      toast('Se le anotaron ' + money(num(it.m)) + ' a ' + nom); render();
    }
  } catch (e) {}
  return r;
};

/* 40) URGENTE (0244, 0247, 0256): una segunda vuelta que nadie recibió se daba por recibida sola al cambiar de día, con las ventas y el dinero
       de la primera. Lo recibido se recordaba por chofer y día, sin distinguir la vuelta.
       - rec58 solo regresa un cierre a la misma ruta (mismas ventas); si esa ruta ya está guardada aparte, no la copia a otra;
       - rec54 solo regresa la marca de recibido al mismo cierre (mismas ventas, o mismo dinero en los viejos);
       - reparación: la vuelta que quedó con las ventas de otra recupera las suyas (del cierre atrasado guardado) y vuelve a pendientes. */
var _r58R86 = rec58Repara;
rec58Repara = function () {
  var tmp = [];
  try {
    var M = rec58(), RH = S.rutasHist || [];
    RH.forEach(function (h) {
      if (!h || h.parcial120 || h.recibido94 || h.cierreReg82) return; var m = M[(+h.ch) + '|' + h.f]; if (!m) return;
      var fm = firma86(m.log), fh = firma86(h.log);
      var otra = fm && RH.some(function (x) { return x && x !== h && +x.ch === +h.ch && x.f === h.f && firma86(x.log) === fm; });
      var at = (S.atras93 || {})[(+h.ch) + '|' + h.f], fa = at && !at.hecho && at.pack ? firma86(at.pack.log) : '';
      if ((fh && fh !== fm && h.enviado && h.res) || otra || (fa && fa !== fm)) { h.parcial120 = 'tmp86'; tmp.push(h); }
    });
  } catch (e) {}
  try { return _r58R86.apply(this, arguments); } finally { tmp.forEach(function (h) { if (h.parcial120 === 'tmp86') delete h.parcial120; }); }
};
var _aS86 = atrasSale93;
atrasSale93 = function (recibido) {
  var k = S.atr93 && S.atr93.k, e0 = k && (S.atras93 || {})[k], fr = e0 && e0.pack ? firma86(e0.pack.log) : '';
  var r = _aS86.apply(this, arguments);
  try { if (recibido && k && rec54()[k]) { rec54()[k].fr = fr; rec54()[k].ef86 = e0 ? num(e0.ef) : null; rec54Guarda(); } } catch (er) {}
  return r;
};
var _r54V86 = rec54Revisa;
rec54Revisa = function () {
  var M = rec54(), A = S.atras93 || {}, fuera = {};
  try {
    Object.keys(M).forEach(function (k) {
      var e = A[k], m = M[k]; if (!e || !m || e.hecho) return;
      var fe = e.pack ? firma86(e.pack.log) : '';
      var otro = !fe ? false : m.fr ? (m.fr !== fe) : (m.cp && fe && Math.abs(num(m.cp.rec) - num(e.ef)) > 0.5);
      if (otro) { fuera[k] = m; delete M[k]; }
    });
  } catch (er) {}
  try { return _r54V86.apply(this, arguments); } finally { Object.keys(fuera).forEach(function (k) { M[k] = fuera[k]; }); }
};
function rep86c() {
  try {
    if (S.role !== 'admin' || S.atr93 || S.rep86d || !listo86()) return false; S.rep86d = iso(TODAY);
    var RH = S.rutasHist || [], A = S.atras93 || {}, cam = [];
    RH.forEach(function (h) {
      if (!h || !h.rep58) return; var fh = firma86(h.log); if (!fh) return;
      var m58 = rec58()[(+h.ch) + '|' + h.f];
      var gem = RH.some(function (x) { return x && x !== h && +x.ch === +h.ch && x.f === h.f && firma86(x.log) === fh; }) || (m58 && firma86(m58.log) === fh); if (!gem) return;
      var e = A[(+h.ch) + '|' + h.f], P = e && e.pack, fp = P ? firma86(P.log) : ''; if (!fp || fp === fh) return;
      h.mal86 = { log: h.log, res: h.res, reg: h.cierreReg82, recep: h.recep82 };
      h.log = JSON.parse(JSON.stringify(P.log || [])); h.res = P.cierre && P.cierre.res ? JSON.parse(JSON.stringify(P.cierre.res)) : h.res;
      delete h.cierreReg82; delete h.recep82; delete h.rep58; e.hecho = 0; delete e.rec;
      try { var M = rec54(); if (M[(+h.ch) + '|' + h.f]) { delete M[(+h.ch) + '|' + h.f]; rec54Guarda(); } } catch (er) {}
      cam.push(chofN(+h.ch) + ' del ' + fCorta91(h.f) + ' (' + money(num(e.ef)) + ')');
    });
    if (cam.length) { S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: 'La app', x: 'Se regresó a pendientes la segunda vuelta que se había dado por recibida sola: ' + cam.join(', ') + '. Recíbela en Inicio.' }); avUno86('URGENTE: falta recibir la segunda vuelta de ' + cam.join(', ') + ' (la app la había dado por recibida sola).'); }
    return !!cam.length;
  } catch (e) { return false; }
}
var _rdRc86 = render;
render = function () { try { if (rep86c() && typeof nbEmpuja === 'function') setTimeout(nbEmpuja, 0); } catch (e) {} return _rdRc86.apply(this, arguments); };

/* 41) URGENTE (0357, 0358, 0407): la marca de "recibido hoy" (rec56) no decía qué cierre se recibió; al cambiar de día marcaba como recibida
       la segunda vuelta (sin quién) y ya no salía para recibir. Ahora la marca guarda las ventas, y una marca vieja sin ventas solo vale si
       ese mismo cierre (mismas ventas) quedó recibido en el historial. La vuelta que quedó así vuelve a pendientes. */
function recFirma86(id, f) {
  var o = (S.chofHoy != null && +id === +S.chofHoy && !S.arOn && S.rutaDia80 === f) ? { log: S.log } : (S.chSt || {})[id];
  return o && (!o.rutaDia80 || o.rutaDia80 === f) ? firma86(o.log) : '';
}
var _rA56b86 = rec56Anota;
rec56Anota = function () {
  var M = rec54(), ant = {}; Object.keys(M).forEach(function (k) { ant[k] = 1; });
  var r = _rA56b86.apply(this, arguments);
  try { var c = false; Object.keys(M).forEach(function (k) { if (ant[k] || !M[k] || !M[k].dia56 || M[k].fr != null) return; var p = k.split('|'); M[k].fr = recFirma86(+p[0], p[1]); c = true; }); if (c) rec54Guarda(); } catch (e) {}
  return r;
};
function recEsOtro86(k, e, m) {
  if (!e || !m) return false; var fe = e.pack ? firma86(e.pack.log) : ''; if (!fe) return false;
  if (m.fr) return m.fr !== fe;
  if (m.dia56 || !m.cp) return !(S.rutasHist || []).some(function (h) { return h && +h.ch === +e.id && h.f === e.f && (h.cierreReg82 || h.recibido94) && firma86(h.log) === fe; });
  return false;
}
var _r54W86 = rec54Revisa;
rec54Revisa = function () {
  var M = rec54(), A = S.atras93 || {}, fuera = {};
  try { Object.keys(M).forEach(function (k) { var e = A[k]; if (e && !e.hecho && recEsOtro86(k, e, M[k])) { fuera[k] = M[k]; delete M[k]; } }); } catch (er) {}
  try { return _r54W86.apply(this, arguments); } finally { Object.keys(fuera).forEach(function (k) { M[k] = fuera[k]; }); }
};
var _aA86 = atrasAbre93;
atrasAbre93 = function (k) {
  var M = rec54(), e = (S.atras93 || {})[k], m = M[k], fuera = false;
  try { if (m && e && !e.hecho && recEsOtro86(k, e, m)) { delete M[k]; fuera = true; } } catch (er) {}
  try { return _aA86.apply(this, arguments); } finally { if (fuera) M[k] = m; }
};
function rep86e() {
  try {
    if (S.role !== 'admin' || S.atr93 || S.rep86e || !listo86()) return false; S.rep86e = iso(TODAY);
    var A = S.atras93 || {}, M = rec54(), cam = [];
    Object.keys(A).forEach(function (k) {
      var e = A[k]; if (!e || !e.hecho || !e.rec || e.rec.q) return;
      var m = M[k]; if (!m || (!m.dia56 && m.fr == null && m.cp)) return;
      if (!recEsOtro86(k, e, m) || !reabrible86(e)) return;
      e.hecho = 0; e.mal86 = e.rec; delete e.rec; cam.push(chofN(+e.id) + ' del ' + fCorta91(e.f) + ' (' + money(num(e.ef)) + ')');
    });
    if (cam.length) { S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: 'La app', x: 'Volvió a pendientes un cierre que la app había marcado como recibido sin que nadie lo recibiera: ' + cam.join(', ') + '. Recíbelo en Inicio.' }); avUno86('URGENTE: falta recibir el cierre de ' + cam.join(', ') + ' (la app lo había marcado como recibido sola).'); }
    return !!cam.length;
  } catch (er) { return false; }
}
var _rdRe86 = render;
render = function () { try { if (rep86e() && typeof nbEmpuja === 'function') setTimeout(nbEmpuja, 0); } catch (e) {} return _rdRe86.apply(this, arguments); };

/* 42) (0347 #2) "Hoy por canal" en Estadísticas también cuenta la primera vuelta ya recibida (parcial120), sin repetir ventas */
var _l82H86 = log82Hoy;
log82Hoy = function () {
  var L = _l82H86.apply(this, arguments) || [];
  try {
    var f = iso(TODAY), ids = {}; L.forEach(function (x) { if (x && x.id) ids[x.id] = 1; });
    (S.rutasHist || []).forEach(function (e) { if (e && e.f === f && e.parcial120) (e.log || []).forEach(function (x) { if (x && (!x.id || !ids[x.id])) { L = L.concat([x]); if (x.id) ids[x.id] = 1; } }); });
  } catch (er) {}
  return L;
};

/* 43) (0347 #1) Estadísticas contaba el abono a capital de un vehículo como gasto de operación ($305,000 en el año); el Cuadre no.
       Ahora los dos lo dejan fuera (es pago de deuda, no gasto). */
var _gC86 = gCat82;
gCat82 = function (g) { try { if (/abono a capital/i.test(String(g && g.t || '') + ' ' + String(g && g.n || ''))) return null; } catch (e) {} return _gC86.apply(this, arguments); };

/* 44) (0451 chofer #1, 0455 #3) El aviso de "salir a perder" no contaba los kilos de macho y decía "pérdida" aunque la vuelta sí ganaba
       poquito. Ahora suma lo que dejan los kilos y separa "sale con pérdida" (menos de $0) de "casi no deja ganancia" ($0 a $100). */
var _v160K86 = viaje160;
viaje160 = function (id) {
  var x = _v160K86.apply(this, arguments); if (!x) return x;
  try {
    var kg = 0;
    if (+id === +S.chofHoy && S.role === 'rep') kg = num(S.inv && S.inv.repartoKg);
    else { var r = (S.chSt || {})[id]; if (+id === +S.chofHoy) { try { r = arPack(); } catch (e) {} } kg = num(r && r.invM); }
    if (!(kg > 0)) return x;
    var c = (S.choferes || []).filter(function (z) { return +z.id === +id; })[0], pm = num(S.precio && S.precio.M), com = 0;
    try { if (c && c.sz && c.sz.tipo === 'base') com = num(comDeLog(c, { R: 0, M: 1, total: pm, pago: pm, abono: 0, pm: pm })); } catch (e) {}
    var dk = r2(pm - costoKgMAct() - com); x.kg = kg; x.dejaKg = dk;
    x.gana = r2(x.gana + kg * dk);
    if (x.deja > 0) { var base = x.vuelta + x.fijo - kg * dk; x.min = Math.max(0, Math.ceil(base / x.deja)); x.minG = Math.max(0, Math.ceil((base + GANA160) / x.deja)); }
    x.malo = x.gana < GANA160;
  } catch (e) {}
  return x;
};
var _pd86K = perd86;
perd86 = function (R) {
  var k0 = S.inv ? S.inv.repartoKg : 0, cambia = S.role === 'rep' && S.salida && !S.salida.ok;
  try { if (cambia) S.inv.repartoKg = num(k0) + num(S.salida.M); } catch (e) {}
  try { return _pd86K.apply(this, arguments); } finally { if (cambia) S.inv.repartoKg = k0; }
};
function perdTit86(v) { return v && v.gana < 0 ? 'Esta salida deja pérdida' : 'Esta salida casi no deja ganancia'; }
var _pT86K = perdTxt86;
perdTxt86 = function (v) {
  if (!v || v.min == null) return _pT86K.apply(this, arguments);
  var q = v.cajas + ' caja' + (v.cajas === 1 ? '' : 's') + (v.kg ? ' y ' + n65(v.kg) + ' kg' : '');
  return 'Con ' + q + ' esta vuelta ' + (v.gana < 0 ? 'pierde ~' + money(-v.gana) : 'solo deja ~' + money(v.gana)) + ' (para no perder hacen falta ' + v.min + ' cajas; para ganar algo, ' + v.minG + ').';
};

/* 45) URGENTE (0457): la reparación rep86e regresó a pendientes un cierre viejo que sí se había recibido (día ya resumido, sin ventas
       guardadas). Ahora solo reabre si en el historial está esa misma ruta (mismas ventas) sin recibir y el día no está resumido. Los que
       reabrió así vuelven a recibidos (si todavía no se recibieron otra vez); si ya se recibieron dos veces, aviso URGENTE para revisar. */
function diaResumido86(f) { try { var h = typeof hasta122 === 'function' ? hasta122() : null; if (h && f <= h && S.resDia && S.resDia[f]) return true; } catch (e) {} return (S.rutasHist || []).some(function (x) { return x && x.f === f && x.arr122; }); }
function reabrible86(e) {
  if (!e || diaResumido86(e.f)) return false; var fe = e.pack ? firma86(e.pack.log) : ''; if (!fe) return false;
  return (S.rutasHist || []).some(function (h) { return h && +h.ch === +e.id && h.f === e.f && !h.cierreReg82 && !h.recibido94 && firma86(h.log) === fe; });
}
function avUno86(t) { S.avPrecio = S.avPrecio || []; if (S.avPrecio.indexOf(t) < 0) S.avPrecio.push(t); }
function rep86f() {
  try {
    if (S.role !== 'admin' || S.atr93 || S.rep86f || !listo86()) return false; S.rep86f = iso(TODAY);
    var A = S.atras93 || {}, back = [], dos = [];
    Object.keys(A).forEach(function (k) {
      var e = A[k]; if (!e || !e.mal86 || reabrible86(e)) return;
      if (!e.hecho) { e.hecho = 1; e.rec = e.mal86; back.push(chofN(+e.id) + ' del ' + fCorta91(e.f)); }
      else if (e.rec && e.rec.q && diaResumido86(e.f)) dos.push(chofN(+e.id) + ' del ' + fCorta91(e.f) + ' (' + money(num(e.ef)) + ')');
    });
    if (back.length) { S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: 'La app', x: 'Se regresó a recibido el cierre de ' + back.join(', ') + ': ya estaba recibido y la app lo había reabierto por error.' }); S.avPrecio = (S.avPrecio || []).filter(function (a) { return !(typeof a === 'string' && /^URGENTE: falta recibir el cierre de /.test(a) && back.some(function (b) { return a.indexOf(b) > -1; })); }); }
    if (dos.length) avUno86('URGENTE: revisa la caja: el cierre de ' + dos.join(', ') + ' pudo recibirse dos veces (la app lo reabrió por error). Si lo recibiste otra vez, anota un retiro por ese monto.');
    return !!(back.length || dos.length);
  } catch (er) { return false; }
}
var _rdRf86 = render;
render = function () { try { if (rep86f() && typeof nbEmpuja === 'function') setTimeout(nbEmpuja, 0); } catch (e) {} return _rdRf86.apply(this, arguments); };

/* 46) (0422 chofer #1, 0422 dueño #2) HUECO · el encargado descontaba fruta con "Ya no está → No sé" sin permiso ni foto.
       Ahora, si no es el administrador, se manda a aprobar como la merma ("Se tiró"). */
var _lt53A86 = lt53Aplica;
lt53Aplica = function () {
  var t = S.lt53, adm = S.role === 'admin' && !S.encOn;
  if (!adm && t && t.op === 'noesta' && t.sub === 'nose') {
    try {
      var x = lt53Lote(), R = x.p === 'R', q = num(t.q), costo = R ? q * costoCajaAct() : q * costoKgMAct(), nom = R ? q + ' cajas de roatán' : q + ' kg de macho';
      S.tiradas.push({ R: R ? q : 0, M: R ? 0 : q, mot: 'Lote pasado de tiempo: ya no está (no se sabe qué pasó)', foto: null, quien: quien(), valor: costo, est: 'pend' });
      S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: 'Mandó a aprobar: ya no están ' + nom + ' de un lote pasado de tiempo' });
      avUno86('URGENTE: ' + quien() + ' dice que ya no están ' + nom + ' de un lote pasado de tiempo (no sabe qué pasó). Apruébalo o recházalo en Bodega.');
    } catch (e) {}
    return 'Enviado al administrador para aprobar';
  }
  return _lt53A86.apply(this, arguments);
};
var _ovW70b86 = ovW70;
ovW70 = function (id, tit, h) {
  try { if (id === 'lt53ov' && !(S.role === 'admin' && !S.encOn) && typeof h === 'string') h = h.replace('. Se descuentan del inventario y queda en el historial.', '. Se manda al administrador para aprobar.'); } catch (e) {}
  var a = Array.prototype.slice.call(arguments); a[2] = h; return _ovW70b86.apply(this, a);
};

/* 47) (0511 dueño #1) Estadísticas: los días ya resumidos guardaban su fila con el abono a capital como gasto. Se corrige la fila con los
       gastos de ese día (una vez por fila). */
function cap86Fila(d, h) {
  if (!h || h.cap86) return false; var t = 0;
  (S.gastos || []).forEach(function (g) { if (g && !g.anul && fGasto122(g) === d && /abono a capital/i.test(String(g.t || '') + ' ' + String(g.n || ''))) t += num(g.m); });
  h.cap86 = 1; t = Math.round(t); if (!(t > 0)) return true;
  var q = Math.min(t, num(h.gm)); h.gm = Math.round(num(h.gm) - q); h.gt = Math.round(num(h.gt) - q); return true;
}
var _h82C86 = hist82;
hist82 = function () {
  try { var R = S.resDia || {}, c = false; Object.keys(R).forEach(function (d) { if (R[d] && R[d].h && cap86Fila(d, R[d].h)) c = true; }); } catch (e) {}
  return _h82C86.apply(this, arguments);
};

/* 48) (0545 #1) Si la app se cerraba a media ruta del dueño, S.arOn se quedaba prendido con el rol de administrador; los arreglos que
       recuperan su ruta no corrían y "Mi ruta de hoy" cargaba la copia vieja (sin cajas y con otro vehículo). Al abrir, se apaga. */
var _rdAo86 = render, AO86 = { ya: false };
render = function () {
  try { if (!AO86.ya && (typeof NB === 'undefined' || !NB.on || NB.listo) && S.role === 'admin') { AO86.ya = true; if (S.arOn) { S.arOn = false; S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: 'La app', x: 'La app se cerró a media ruta del administrador: se recupera su ruta al tocar "Mi ruta de hoy"' }); } } } catch (e) {}
  return _rdAo86.apply(this, arguments);
};

/* 49) (0601 #3, 0603 #1) Cuando el dueño baja el kilometraje de un vehículo en Vehículos (porque se anotó mal), la app ya no le sugiere al
       chofer el número equivocado de las copias de la ruta: se toma como corrección. */
var _rdOd86 = render;
render = function () {
  try {
    if (S.role === 'admin' && !S.arOn) (S.veh || []).forEach(function (v) {
      if (!v) return; var o = num(v.odo);
      if (v._odoS86 != null && o > 0 && o < num(v._odoS86) - 0.5) {
        var mal = Math.max(num(v._odoS86), num(_uo86(v.id)));
        S.odoFix86 = S.odoFix86 || {}; S.odoFix86[v.id] = { v: o, mal: mal, f: iso(TODAY), q: quien() };
        S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: 'Corrigió el kilometraje de ' + (v.n || 'un vehículo') + ': de ' + Math.round(mal).toLocaleString('es-MX') + ' a ' + Math.round(o).toLocaleString('es-MX') + ' km' });
      }
      v._odoS86 = o;
    });
  } catch (e) {}
  return _rdOd86.apply(this, arguments);
};

/* 50) (0601 #4, 0603 #3) El aviso de pérdida ya no se contradice: si con esas cajas se pierde, "para no perder" pide al menos una más;
       si ya no se pierde pero deja poco, dice cuántas hacen falta para ganar algo. */
var _v160M86 = viaje160;
viaje160 = function () {
  var x = _v160M86.apply(this, arguments);
  try { if (x && x.min != null) { if (x.gana < 0 && x.min <= x.cajas) x.min = x.cajas + 1; if (x.gana < GANA160 && x.minG <= x.cajas) x.minG = x.cajas + 1; if (x.minG < x.min) x.minG = x.min; } } catch (e) {}
  return x;
};
var _pT86M = perdTxt86;
perdTxt86 = function (v) {
  if (!v || v.min == null || v.gana < 0) return _pT86M.apply(this, arguments);
  var q = v.cajas + ' caja' + (v.cajas === 1 ? '' : 's') + (v.kg ? ' y ' + n65(v.kg) + ' kg' : '');
  return 'Con ' + q + ' ya no pierdes, pero esta vuelta solo deja ~' + money(v.gana) + '. Para ganar algo hacen falta ' + v.minG + ' cajas.';
};

/* 51) (0601 #1-2, 1322) Límite de crédito: el recorte del buró ya no se guarda como si fuera el límite que puso el dueño, y "Perdonar"
       se respeta mientras el cliente no deba más que cuando se le perdonó. Al guardar un límite se explica cuánto puede fiar hoy. */
var _bS86 = buroSync;
buroSync = function () {
  var pend = [];
  try { (S.cli || []).forEach(function (c) { if (c && c._limS != null && c.lim !== c._limS && c.lim !== '' && c.lim != null) pend.push([c, c.lim]); }); } catch (e) {}
  var r = _bS86.apply(this, arguments);
  try {
    (S.cli || []).forEach(function (c) {
      if (!c) return; var b = c.buro, P = b && b.perd86;
      if (P) { if (num(c.cred) > num(P.cred) + 0.5 || !(num(c.cred) > 0.5)) delete b.perd86; else if (b.n > 0) { b.n = 0; b.ok = 0; b.porque = ''; c.lim = limEf(c); } }
      c._limS = c.lim;
    });
    pend.forEach(function (x) { x[0].lim = x[1]; });
  } catch (e) {}
  return r;
};
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="buroreset"]'); if (!b) return;
  try { var c = (S.cli || []).filter(function (x) { return +x.id === +b.dataset.id; })[0]; if (c) { var bb = buroDe(c); bb.perd86 = { f: iso(TODAY), cred: num(c.cred) }; } } catch (er) {}
}, true);
var LIM86 = { c: null };
window.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-act="crlimset"]'); LIM86.c = b ? +b.dataset.id : null; }, true);
var _toast86L = toast;
toast = function (m) {
  try {
    if (LIM86.c != null && /^Límite guardado: /.test(String(m))) {
      var c = (S.cli || []).filter(function (x) { return +x.id === +LIM86.c; })[0]; LIM86.c = null;
      if (c && buroDe(c).n > 0) m = 'Límite guardado: ' + money(limBase(c)) + '. Como está en ' + BURO[buroDe(c).n][1] + ', hoy puede fiar hasta ' + money(limEf(c)) + '.';
    }
  } catch (e) {}
  var a = Array.prototype.slice.call(arguments); a[0] = m; return _toast86L.apply(this, a);
};

/* 52) (0545 #3, 0601 #5, 0603 #2) HUECO · la segunda vuelta no revisaba si salía a perder: viaje160 se salta las rutas que ya tienen
       ventas. Al tocar "Iniciar otra vuelta" se calcula solo con lo que lleva en el camión y los clientes que faltan; si pierde o deja
       poco, se le pregunta al chofer y al dueño le llega URGENTE. */
function perdV2_86() {
  if (S.role !== 'rep' || !S.salida || !S.salida.ok) return null;
  var L = S.log, St = S.stops, sv = S.sv || [], Ci = S.cierre;
  try {
    if (Ci && Ci.sent) S.cierre = Object.assign({}, Ci, { sent: false });
    S.log = []; S.stops = (St || []).filter(function (s) { return s && !s.done; }).concat(sv.map(function (id) { return { c: id }; }));
    return viaje160(S.chofHoy);
  } catch (e) { return null; } finally { S.log = L; S.stops = St; S.cierre = Ci; }
}
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="sviniciar"]'); if (!b) return;
  var v = null; try { v = perdV2_86(); } catch (er) {}
  if (!v || !v.malo) return;
  if (!confirm('⚠️ ' + perdTit86(v) + ' (otra vuelta).\n\n' + perdTxt86(v) + '\n\nAceptar = salgo así (le llega aviso al administrador)\nCancelar = cargo más')) { e.preventDefault(); e.stopImmediatePropagation(); return; }
  try {
    avUno86('URGENTE: ' + chofN(S.chofHoy) + ' salió a otra vuelta (' + fCorta91(iso(TODAY)) + ' ' + hhmm() + ') con ' + v.cajas + ' caja' + (v.cajas === 1 ? '' : 's') + (v.kg ? ' y ' + n65(v.kg) + ' kg' : '') + ': ' + (v.gana < 0 ? 'sale con pérdida (' + money(v.gana) + ').' : 'casi no deja ganancia (solo ' + money(v.gana) + ').') + (v.min != null ? ' Para ' + (v.gana < 0 ? 'no perder hacían falta ' + v.min : 'ganar algo hacían falta ' + v.minG) + ' cajas.' : ''));
  } catch (er) {}
}, true);

/* 53) URGENTE (0629 #1, 0647 chofer y dueño): con señal, si la app se cerraba 1 a 3 segundos después de guardar, se perdía la venta o el
       abono se descontaba dos veces o ninguna. Causa: al abrir, "la nube manda" y reemplazaba todo lo del celular, aunque el celular tuviera
       cambios que todavía no subía; y lo del celular se guardaba hasta 0.7 s después.
       Ahora:
       - el celular guarda junto (en un solo paso) sus datos y "lo último que sabe de la nube" (NB.C), justo después de cada envío;
       - al abrir el mismo día, junta la nube con lo del celular igual que mientras trabaja: lo que el celular cambió y no estaba en la
         nube se queda (y se vuelve a subir); los contadores (deudas, inventario) suman solo la diferencia que la nube no tiene;
       - guarda más rápido (0.25 s). */
var NBC86 = { k: 'NBC86', ult: '', C0: null, cargando: !!(typeof PN_GUARDA !== 'undefined' && PN_GUARDA), prim: false };
if (NBC86.cargando) { try { idbGet(NBC86.k, function (t) { try { NBC86.C0 = t ? JSON.parse(t) : null; } catch (e) { NBC86.C0 = null; } NBC86.cargando = false; }); } catch (e) { NBC86.cargando = false; } }
function nbcTxt86() { try { if (typeof NB === 'undefined' || !NB.on || !NB.listo || !NB.user) return null; return JSON.stringify({ u: NB.user.uid, dia: iso(TODAY), C: NB.C, P: (typeof W86 !== 'undefined' ? W86.P : {}), dev: (typeof W86 !== 'undefined' ? W86.dev : '') }); } catch (e) { return null; } }
var _gY86 = guardarYa;
guardarYa = function () {
  if (window._noGuardar77) return;
  if (typeof PN_GUARDA === 'undefined' || !PN_GUARDA || !_cargado) return _gY86.apply(this, arguments);
  try {
    var t0 = Date.now(), t = estadoTxt(), c = nbcTxt86(); _gUlt = t; if (c != null) NBC86.ult = c;
    idbAbrir(function (db) { if (!db) return; try { var tx = db.transaction('kv', 'readwrite'), st = tx.objectStore('kv'); st.put(t, 'S'); if (c != null) st.put(c, NBC86.k); tx.oncomplete = function () { try { localStorage.setItem('g86t', String(t0)); } catch (e) {} }; } catch (e) { console.error('guardar', e); } });
  } catch (e) { console.error('guardar', e); }
};
guardarLuego = function () { if (typeof PN_GUARDA === 'undefined' || !PN_GUARDA || !_cargado) return; clearTimeout(_gT); _gT = setTimeout(function () { guardarYa(); }, 250); };
/* 56) (0808 #1) Todavía fallaba si la app se cerraba con la subida a medias: el celular no sabía si la suma (deuda, inventario) ya
       había llegado a la nube, y a veces la repetía o la daba por hecha. Ahora cada envío lleva una marca del celular (w86.<celular> =
       número de envío) en el mismo documento. Antes de enviar se guarda junto "lo que había antes" y "lo que queda después"; al abrir
       se lee la marca que tiene la nube: si ya llegó, se toma "después"; si no, "antes", y se vuelve a subir solo la diferencia. */
var W86 = { dev: '', n: 0, P: {}, en: null };
try { W86.dev = localStorage.getItem('dev86') || ''; if (!W86.dev) { W86.dev = 'd' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); localStorage.setItem('dev86', W86.dev); } W86.n = +localStorage.getItem('dev86n') || 0; } catch (e) { W86.dev = 'd' + Math.random().toString(36).slice(2, 9); }
var _nbW86 = nbW;
function save86(cb) {
  /* guarda estado + base + marcas en un solo paso y SOLO después deja salir los envíos */
  var hecho = false, fin = function () { if (!hecho) { hecho = true; cb(); } };
  try {
    if (typeof PN_GUARDA === 'undefined' || !PN_GUARDA || !_cargado || window._noGuardar77) return fin();
    var t0 = Date.now(), t = estadoTxt(), c = nbcTxt86(); _gUlt = t;
    idbAbrir(function (db) { if (!db) return fin(); try { var tx = db.transaction('kv', 'readwrite'), st = tx.objectStore('kv'); st.put(t, 'S'); if (c != null) st.put(c, NBC86.k); tx.oncomplete = function () { try { localStorage.setItem('g86t', String(t0)); } catch (e) {} fin(); }; tx.onerror = fin; tx.onabort = fin; } catch (e) { fin(); } });
    setTimeout(fin, 1500);
  } catch (e) { fin(); }
}
nbW = function (path, obj, merge) {
  var self = this, args = arguments;
  try {
    var m = W86.en && obj && typeof path === 'string' ? /\/d\/([^/]+)$/.exec(path) : null;
    if (m && W86.en[m[1]]) {
      var id = m[1], q = ++W86.n; try { localStorage.setItem('dev86n', String(W86.n)); } catch (e) {}
      obj.w86 = {}; obj.w86[W86.dev] = q;
      (W86.P[id] = W86.P[id] || []).push({ s: q, a: W86.en[id], d: NB.C[id] });
      var pr = new Promise(function (res, rej) { W86.cola.push(function () { var p2 = _nbW86.apply(self, args); if (p2 && p2.then) p2.then(res, rej); else res(); }); });
      pr.then(function () { var L = W86.P[id] || []; W86.P[id] = L.filter(function (x) { return x.s > q; }); if (!W86.P[id].length) delete W86.P[id]; }, function () {});
      return pr;
    }
  } catch (e) {}
  return _nbW86.apply(this, arguments);
};
W86.cola = [];
var _nbE86 = nbEmpuja;
nbEmpuja = function () {
  var r, C0 = {};
  try { if (NB.on && NB.listo) { Object.keys(NB.C || {}).forEach(function (k) { C0[k] = NB.C[k]; }); W86.en = {}; nbUnidades().forEach(function (u) { W86.en[u.id] = C0[u.id] || {}; }); } } catch (e) {}
  W86.cola = [];
  try { r = _nbE86.apply(this, arguments); } finally { W86.en = null; }
  var cola = W86.cola; W86.cola = [];
  if (cola.length) save86(function () { cola.forEach(function (f) { try { f(); } catch (e) { console.error('nube', e); } }); });
  else { try { if (NB.on && NB.listo) guardarYa(); } catch (e) {} }
  return r;
};
function w86Base(docs) {
  /* para cada envío pendiente de la vez pasada: si la marca de la nube ya lo tiene, la base es "después"; si no, "antes" */
  var M = {}; (docs || []).forEach(function (x) { if (x && !x.removed && x.data) M[x.id] = num(x.data.w86 && x.data.w86[W86.dev]); });
  Object.keys(W86.P || {}).forEach(function (id) {
    var L = (W86.P[id] || []).slice().sort(function (a, b) { return a.s - b.s; }), mk = M[id] || 0, C = null;
    L.forEach(function (x) { if (x.s <= mk) C = x.d; });
    if (C == null && L.length && L[0].s > mk) C = L[0].a;
    if (C != null) NB.C[id] = C;
  });
  W86.P = {};
}
var _nbA86 = nbAplica;
nbAplica = function (docs, primera) { if (primera && NBC86.prim) primera = false; return _nbA86.call(this, docs, primera); };
var _nbP86 = nbPrimera;
nbPrimera = function (docs) {
  if (NBC86.cargando) { var a = arguments, self = this; setTimeout(function () { nbPrimera.apply(self, a); }, 60); return; }
  var c0 = NBC86.C0; NBC86.C0 = null;
  try { if (c0 && c0.C && NB.user && c0.u === NB.user.uid && c0.dia === iso(TODAY) && S.diaNube === iso(TODAY) && (docs || []).some(function (x) { return !x.removed; })) { NB.C = c0.C; if (c0.P && c0.dev === W86.dev) { W86.P = c0.P; w86Base(docs); } NBC86.prim = true; } } catch (e) {}
  try { return _nbP86.apply(this, arguments); } finally { NBC86.prim = false; }
};

/* 54) (0629 #2-3) "Extra $" con signo menos se guardaba como bono POSITIVO (le subía el pago). Ahora un monto negativo se toma como
       cobro al chofer: pregunta y lo anota como descuento de su sueldo (faltante), con el concepto. Así el dueño puede cobrarle algo. */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="bono"]'); if (!b) return;
  var id = +b.dataset.id, inp = document.getElementById('bn_' + id), cm = document.getElementById('bm_' + id), raw = inp ? String(inp.value || '') : '', v = parseFloat(raw);
  if (!(v < 0) && !/^\s*-/.test(raw)) return;
  e.preventDefault(); e.stopImmediatePropagation();
  var c = (S.choferes || []).filter(function (x) { return +x.id === id; })[0]; if (!c) return; var m = r2(Math.abs(num(v)));
  if (!(m > 0)) { toast('Escribe el monto'); return; }
  var con = cm && String(cm.value || '').trim() || 'Cobro del administrador';
  if (!confirm('¿Descontarle ' + money(m) + ' a ' + c.n + ' de su sueldo?\n\nMotivo: ' + con + '\n\n(Con signo menos no es bono: es un cobro.)')) return;
  S.faltantes.push({ ch: c.id, m: m, fecha: iso(TODAY), desc: true, pend: true, txt: con, cobro86: 1 });
  S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: 'Le cobró ' + money(m) + ' a ' + c.n + ' (se descuenta de su sueldo): ' + con });
  if (inp) inp.value = ''; if (cm) cm.value = '';
  toast('Se le descuentan ' + money(m) + ' a ' + c.n + ' de su sueldo'); render();
}, true);

/* 55) (0716 #1) El arreglo 48 se gastaba en el primer dibujo (con el rol todavía de chofer). Ahora espera a la nube y al rol de
       administrador, y además revisa al tocar "Mi ruta de hoy".
   (0716 #2) La copia vieja de la ruta del dueño (0 ventas, sin enviar) tapaba la ruta buena ya guardada del mismo día: el Cuadre decía
       vendido $0 y Rutas "todavía no manda su cierre". Si el historial ya tiene la ruta final de ese día con sus ventas, la copia se quita. */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="arentrar"]'); if (!b) return;
  try { if (S.role === 'admin' && S.arOn) S.arOn = false; } catch (er) {}
}, true);
function fantasma86() {
  if (S.role !== 'admin' || S.arOn || S.atr93) return false; var cam = false;
  try {
    rutaIds120().forEach(function (id) {
      var r = rutaViva120(id); if (!r || r === S || !r.rutaDia80) return;
      if (r !== S.arSt && +id !== +ADM85) return; /* solo la ruta del dueño: la del chofer la manda su celular */
      if ((r.log || []).some(function (l) { return l && !l.anul; }) || (r.cierre && r.cierre.sent)) return;
      var h = (S.rutasHist || []).filter(function (x) { return x && +x.ch === +id && x.f === r.rutaDia80 && !x.parcial120 && (x.enviado || x.cierreReg82 || x.recibido94) && (x.log || []).some(function (l) { return l && !l.anul; }); })[0];
      if (!h) return;
      if (r === S.arSt) S.arSt = null; else if (S.chSt && S.chSt[id] === r) S.chSt[id] = chNuevo(+id);
      S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: 'La app', x: 'Se quitó una copia vieja (sin ventas) de la ruta de ' + chofN(+id) + ' del ' + fCorta91(h.f) + ': ya estaba guardada con sus ventas' });
      cam = true;
    });
  } catch (e) {}
  return cam;
}
var _rdFa86 = render;
render = function () { try { if (fantasma86() && typeof nbEmpuja === 'function') setTimeout(nbEmpuja, 0); } catch (e) {} return _rdFa86.apply(this, arguments); };

/* 57) (0808 #2) La ruta del dueño del 12 de julio (1 venta, enviada y recibida) quedó días después con 0 ventas y sin enviar: una copia
       vacía la reemplazó al cambiar de día. Ahora el celular guarda aparte (14 días) cada ruta del historial que tiene ventas y ya se
       mandó o recibió. Si después esa ruta aparece vacía y sin mandar, se regresa la buena (sin borrar nada: lo vacío queda en mal86v)
       y se anota en el historial. Los días de los últimos 60 se vuelven a resumir solos, así el Cuadre se corrige. */
function rhKey86(e) { var l = (e.log || []).filter(function (x) { return x && !x.anul; })[0]; return +e.ch + '|' + e.f + '|' + (l ? l.id : ''); }
function rhVivas86(e) { return (e.log || []).filter(function (x) { return x && !x.anul; }).length; }
function rhGuarda86() {
  var B = S.rhBk86 = (S.rhBk86 && typeof S.rhBk86 === 'object') ? S.rhBk86 : {}, cut = addD121(iso(TODAY), -14), cam = false;
  Object.keys(B).forEach(function (k) { if (!B[k] || B[k].f < cut) { delete B[k]; } });
  (S.rutasHist || []).forEach(function (e, i) {
    if (!e || e.f < cut || !rhVivas86(e) || !(e.enviado || e.cierreReg82 || e.recibido94 || e.res)) return;
    var k = rhKey86(e), t = JSON.stringify(e); if (!B[k] || B[k].t !== t) { B[k] = { f: e.f, ch: +e.ch, t: t }; }
  });
  /* regresar la buena si la de ese chofer y día quedó vacía */
  Object.keys(B).forEach(function (k) {
    var b = B[k], id = k.split('|')[2]; if (!id) return;
    var mismas = (S.rutasHist || []).filter(function (e) { return e && +e.ch === b.ch && e.f === b.f; });
    if (mismas.some(function (e) { return (e.log || []).some(function (l) { return l && l.id === id; }); })) return;
    var vacia = mismas.filter(function (e) { return !rhVivas86(e) && !e.enviado && !e.cierreReg82 && !e.recibido94; })[0];
    if (!vacia) return;
    var buena; try { buena = JSON.parse(b.t); } catch (er) { return; }
    var mal = JSON.parse(JSON.stringify(vacia)); Object.keys(vacia).forEach(function (x) { delete vacia[x]; }); Object.assign(vacia, buena); vacia.mal86v = mal;
    S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: 'La app', x: 'Se recuperó la ruta de ' + chofN(b.ch) + ' del ' + fCorta91(b.f) + ' (' + rhVivas86(vacia) + ' ventas): una copia vacía la había reemplazado' });
    cam = true;
  });
  return cam;
}
var _rdRh86 = render;
render = function () { try { if (rhGuarda86() && typeof nbEmpuja === 'function') setTimeout(nbEmpuja, 0); } catch (e) {} return _rdRh86.apply(this, arguments); };

function carT86() { try { return num(S.salida && S.salida.R) + num(S.salida && S.salida.M) / 20 + sum(S.extras || [], function (e) { return num(e.R) + num(e.M) / 20; }); } catch (e) { return 0; } }
/* 58) (0755 #1, 0742, 0729) La segunda vuelta real no pasa por "sviniciar": es "Iniciar otra vuelta" / "Cargar más" → "¿Cuánto
       cargaste?" → "Guardar lo que cargué" (cxsave). El aviso de pérdida (52) nunca corría. Ahora, después de guardar la carga, se
       calcula con lo que trae en el camión y los clientes que faltan; si pierde o casi no deja, se le avisa al chofer y al dueño le
       llega URGENTE (una vez por carga). */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="cxsave"]'); if (!b || S.role !== 'rep') return;
  var n0 = (S.extras || []).length;
  setTimeout(function () {
    try {
      if ((S.extras || []).length <= n0) return;
      var x = S.extras[S.extras.length - 1]; if (x.perd86) return;
      var v = perdV2_86(); if (!v || !v.malo) return; x.perd86 = 1;
      /* 72) (1053 #1, 1053 b1) ahora deja arrepentirse: Cancelar = cargar más (la carga ya guardada se queda y se suma lo nuevo) */
      if (!confirm('⚠️ ' + perdTit86(v) + ' (con lo que cargaste).\n\n' + perdTxt86(v) + '\n\nAceptar = salgo así (le llega aviso al administrador)\nCancelar = cargo más cajas')) { x.perd86c = 1; x.perdC86 = carT86(); (S.avPrecio = S.avPrecio || []).push(chofN(S.chofHoy) + ': su carga de otra vuelta salía con pérdida y dijo que va a cargar más (' + hhmm() + ').'); x.perdN86 = (S.log || []).length; x.perdE86 = (S.extras || []).length; S.cx = { R: '', M: '', foto: null, k: 'carga' }; toast('Escribe cuántas cajas más cargas'); render(); return; }
      avUno86('URGENTE: ' + chofN(S.chofHoy) + ' cargó más y salió (' + fCorta91(iso(TODAY)) + ' ' + hhmm() + ') con ' + v.cajas + ' caja' + (v.cajas === 1 ? '' : 's') + (v.kg ? ' y ' + n65(v.kg) + ' kg' : '') + ': ' + (v.gana < 0 ? 'sale con pérdida (' + money(v.gana) + ').' : 'casi no deja ganancia (~' + money(v.gana) + ').'));
      render();
    } catch (er) {}
  }, 0);
}, true);

/* 59) (0755 #2, 0756 #1) Un cliente marcado "Cerrado" ("pasa a tu ruta de mañana") se perdía al otro día, sobre todo con dos vueltas:
       si la lista guardada al mandar el cierre (pendManana) venía vacía o era de la vuelta anterior, se usaban solo las paradas sin
       hacer y la marcada "Cerrado" ya cuenta como hecha. Ahora se juntan las dos: lo guardado al cerrar + las paradas que siguen
       pendientes con la misma regla de "Quedaron sin visitar". */
function pendStops86(r) {
  var okk = {}, out = [], st = (r && r.stops) || [];
  st.forEach(function (x) { if (x && x.done && !x.nov) okk[x.c] = 1; });
  st.forEach(function (x) { if (!x || x.calle) return; if ((!x.done || (x.nov && x.man)) && !okk[x.c] && out.indexOf(x.c) < 0) out.push(x.c); });
  return out;
}
var _pD86 = pendDe81;
pendDe81 = function (r) {
  var a = _pD86.apply(this, arguments) || []; if (!r) return a;
  var trab = r.salida && r.salida.ok || (r.log || []).length; if (!trab) return a;
  var hechos = {}; (r.log || []).forEach(function (l) { if (l && !l.anul && l.c != null) hechos[+l.c] = 1; });
  var L = a.filter(function (x) { return !hechos[+x]; });
  var man = {}; (r.stops || []).forEach(function (x) { if (x && x.done && x.nov && x.man) man[x.c] = 1; });
  pendStops86(r).filter(function (x) { return man[x]; }).forEach(function (x) { var c = cl(+x); if (!c || c.oculto || hechos[+x]) return; if (L.indexOf(x) < 0 && L.indexOf(+x) < 0) L.push(x); });
  return L;
};

/* 60) (0740 #3) "Pagos de hoy" en la cuenta del cliente mostraba pagos de otros días (filtraba solo por cliente). Ahora solo los de hoy. */
var _fiC86 = fiCli;
fiCli = function () {
  var C = S.cobros, hoy = iso(TODAY);
  try { S.cobros = (C || []).filter(function (x) { return x && (x.f || hoy) === hoy; }); return _fiC86.apply(this, arguments); } finally { S.cobros = C; }
};

/* 61) (0716 #3, 0729) Si el dueño paga la semana el sábado temprano y el chofer vende después ese mismo sábado, esa comisión se perdía
       (la semana ya quedó pagada hasta ese día). Ahora al pagar se guarda qué ventas ya se le pagaron; las que lleguen después de esos
       días se suman a la semana siguiente con su renglón "comisión que faltó de la semana pasada". */
/* 203 (dueño 102 #1) las ventas sin id (recuperadas) se reconocen por cliente, ticket, total y hora: su comisión ya no se paga dos veces */
function lk86(l) { return l ? (l.id || l._k || ('k|' + l.c + '|' + (l.folio107 || '') + '|' + num(l.total) + '|' + (l.h || l.hora || l.t || ''))) : ''; }
function comFalta86(c) {
  var P = c && c.comPag86; if (!P || !P.ini || !P.hasta || !c.sz || c.sz.tipo !== 'base') return { L: [], m: 0 };
  var ya = {}; (P.ids || []).forEach(function (i) { ya[i] = 1; });
  var antes = []; try { (S.rutasHist || []).forEach(function (x) { if (x && +x.ch === +c.id && x.f >= P.ini && x.f < P.hasta) antes = antes.concat(x.log || []); }); } catch (e) {}
  /* 216 (dueño 108, chofer 0650 #3) las recuperadas que ya estaban antes del pago (de días anteriores al último) no traían número cuando se pagó: se toman como pagadas */
  var L = []; try { L = logsPer118(c, P.ini, P.hasta).filter(function (l) { if (!l || l.anul || ya[lk86(l)]) return false; var sinId = !l.id || /^j86_/.test(String(l.id)); if (sinId && antes.indexOf(l) > -1) return false; return true; }); } catch (e) {}
  /* unión Pecas (92): la misma venta guardada dos veces (cierre parcial y final, mismo id) cuenta una sola vez */
  var vis86 = {}; L = L.filter(function (l) { if (!l.id) return true; var k = String(l.id); if (vis86[k]) return false; vis86[k] = 1; return true; });
  return { L: L, m: r2(sum(L, function (l) { return num(comDeLog(c, l)); })) };
}
var _szC86 = szCalc;
szCalc = function (c) {
  var k = _szC86.apply(this, arguments);
  try {
    var x = comFalta86(c); if (k && x.m > 0 && !(k.ini <= c.comPag86.hasta)) {
      k.comAnt86 = x.m; k.com = r2(num(k.com) + x.m); k.br = r2(num(k.br) + x.m);
      k.pagar = Math.max(0, r2(k.br - num(k.ad) - num(k.fa))); k.resto = Math.max(0, r2(num(k.ad) + num(k.fa) - k.br));
    }
  } catch (e) {}
  return k;
};
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="pagarsz"]'); if (!b) return;
  try {
    var c = (S.choferes || []).filter(function (x) { return x.id === +b.dataset.id; })[0]; if (!c) return;
    var P = periodo118(c), ids = []; try { ids = logsPer118(c, P.ini, P.hasta).map(function (l) { return l && lk86(l); }).filter(Boolean); } catch (er) {}
    var nuevo = { ini: P.ini, hasta: P.hasta, ids: ids };
    setTimeout(function () { if (fechaOk118(c.pagoHasta118) && c.pagoHasta118 >= P.ini) { c.comPag86 = nuevo; } }, 0);
  } catch (er) {}
}, true);
var _szD86 = szDesg;
szDesg = function (c) {
  var h = _szD86.apply(this, arguments);
  try { var k = szCalc(c); if (k && k.comAnt86 > 0) h = String(h).replace(/<\/div>\s*$/, rw('Comisión que faltó de la semana pasada', money(k.comAnt86)) + '</div>'); } catch (e) {}
  return h;
};

/* 62) (0813 confusas 2 y 4) Un gasto "Otro" del chofer se guardaba sin decir qué fue: ahora pide escribir qué fue. Y "Quedaron 1 cliente
       sin visitar" ya dice "Quedó 1 cliente sin visitar". */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="gxsave"]'); if (!b || S.role !== 'rep' || !S.gx || S.gx.tipo !== 'Otro') return;
  var n = document.getElementById('gxn'), t = String((n && n.value) || S.gx.nota || '').trim();
  if (num(S.gx.monto) > 0 && t.length < 3) { e.preventDefault(); e.stopImmediatePropagation(); toast('Escribe qué fue el gasto "Otro"'); try { if (n) { n.placeholder = '¿Qué fue? (obligatorio)'; n.focus(); } } catch (er) {} }
}, true);
var _rdQ86 = render;
render = function () {
  var r = _rdQ86.apply(this, arguments);
  try {
    Array.prototype.forEach.call(document.querySelectorAll('b'), function (x) { if (/^Quedaron 1 cliente sin visitar$/.test(x.textContent)) x.textContent = 'Quedó 1 cliente sin visitar'; });
    if (S.role === 'rep' && S.gx && S.gx.tipo === 'Otro') { var n = document.getElementById('gxn'); if (n) n.placeholder = '¿Qué fue? (obligatorio)'; }
  } catch (e) {}
  return r;
};

/* 63) Diagnóstico para las pruebas (0839 #1 sigue perdiendo ventas al cerrar): una bitácora corta en localStorage 'd86' (sobrevive al
       cierre a la fuerza) con cada guardado (tamaño y tiempo), cada envío y lo que decidió la app al abrir. Solo números, sin datos. */
function d86(o) { try { var L = JSON.parse(localStorage.getItem('d86') || '[]'); o.t = Date.now(); o.dia = iso(TODAY); L.push(o); if (L.length > 40) L = L.slice(-40); localStorage.setItem('d86', JSON.stringify(L)); } catch (e) {} }
var _gY86d = guardarYa;
var D86 = { ln: -1 };
guardarYa = function () { var t0 = Date.now(); var r = _gY86d.apply(this, arguments); try { var ms = Date.now() - t0, ln = (S.log || []).length; if (ms > 30 || ln !== D86.ln) { D86.ln = ln; d86({ e: 'guarda', ms: ms, log: ln, pend: (typeof NB !== 'undefined' ? NB.pend : null) }); } } catch (e) {} return r; };
var _nbE86d = nbEmpuja;
nbEmpuja = function () { var t0 = Date.now(); var r = _nbE86d.apply(this, arguments); try { if (NB.on && NB.listo) d86({ e: 'envia', ms: Date.now() - t0, log: (S.log || []).length, pend: NB.pend }); } catch (e) {} return r; };
var _nbP86d = nbPrimera;
nbPrimera = function (docs) {
  try { var c0 = NBC86.C0; d86({ e: 'abre', cargando: NBC86.cargando, c0: !!c0, c0dia: c0 && c0.dia, c0u: !!(c0 && NB.user && c0.u === NB.user.uid), diaNube: S.diaNube, log: (S.log || []).length, docs: (docs || []).length, P: c0 && c0.P ? Object.keys(c0.P).length : 0 }); } catch (e) {}
  var r = _nbP86d.apply(this, arguments);
  try { d86({ e: 'abierto', log: (S.log || []).length }); } catch (e) {}
  return r;
};
(function () { try { d86({ e: 'inicio', guarda: typeof PN_GUARDA !== 'undefined' && PN_GUARDA }); } catch (e) {} })();

/* 64) (0847 #1) "Mi ruta de hoy" seguía cargando la copia vieja: los otros arreglos del botón corren ANTES que el 55 y se salían porque
       S.arOn seguía prendido. Ahora se apaga al tocar (pointerdown/touchstart, que llega antes del click) y en CADA dibujo con rol de
       administrador (entrar a la ruta pone rol de chofer y arOn al mismo tiempo, así que no estorba).
   (0847 #2) Con el dueño de regreso como administrador, rutaViva120 devolvía la copia suelta (S, 0 ventas, sin enviar) antes que la de
       su celular (arSt, con la venta y enviada): Rutas decía "todavía no manda su cierre" y el Cuadre $0. Ahora, si arSt es de hoy y
       tiene ventas o ya se mandó, esa es la buena. */
function aoApaga86() { try { if (S.role === 'admin' && S.arOn && (typeof NB === 'undefined' || !NB.on || NB.listo)) { S.arOn = false; S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: 'La app', x: 'Se cerró la app a media ruta del administrador: se recuperó su ruta' }); return true; } } catch (e) {} return false; }
['pointerdown', 'touchstart', 'mousedown'].forEach(function (ev) {
  window.addEventListener(ev, function (e) { var b = e.target && e.target.closest && e.target.closest('[data-act="arentrar"]'); if (b) aoApaga86(); }, true);
});
var _rdAo86b = render;
render = function () { aoApaga86(); return _rdAo86b.apply(this, arguments); };
function arBuena86() {
  var a = S.arSt; if (!a || S.arOn || S.role !== 'admin') return null;
  var hoy = iso(TODAY); if (a.rutaDia80 && a.rutaDia80 !== hoy) return null;
  var vivas = (a.log || []).some(function (l) { return l && !l.anul; }), env = a.cierre && a.cierre.sent;
  if (!vivas && !env) return null;
  var s = S.chofHoy != null && +S.chofHoy === +ADM85 ? S : null;
  if (s && ((s.log || []).some(function (l) { return l && !l.anul; }) || (s.cierre && s.cierre.sent))) return null;
  return a;
}
var _rV86 = rutaViva120;
rutaViva120 = function (id) { try { if (+id === +ADM85) { var a = arBuena86(); if (a) return a; } } catch (e) {} return _rV86.apply(this, arguments); };

/* 65) (0839 #3) El signo menos no llega: el campo "Extra $" lo quita mientras se escribe. Ahora junto a "Agregar extra" hay un botón
       "Cobrarle" que toma el mismo monto y concepto y lo anota como cobro (se descuenta de su sueldo), con confirmación. */
function cobro86(id) {
  var c = (S.choferes || []).filter(function (x) { return +x.id === +id; })[0]; if (!c) return;
  var inp = document.getElementById('bn_' + id), cm = document.getElementById('bm_' + id), m = r2(Math.abs(num(String(inp && inp.value || '').replace(/[^\d.]/g, ''))));
  if (!(m > 0)) { toast('Escribe el monto que le vas a cobrar'); return; }
  var con = cm && String(cm.value || '').trim() || 'Cobro del administrador';
  if (!confirm('¿Cobrarle ' + money(m) + ' a ' + c.n + '?\n\nMotivo: ' + con + '\n\nSe le descuenta de su sueldo.')) return;
  S.faltantes.push({ ch: c.id, m: m, fecha: iso(TODAY), desc: true, pend: true, txt: con, cobro86: 1 });
  S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: 'Le cobró ' + money(m) + ' a ' + c.n + ' (se descuenta de su sueldo): ' + con });
  if (inp) inp.value = ''; if (cm) cm.value = '';
  toast('Se le descuentan ' + money(m) + ' a ' + c.n + ' de su sueldo'); render();
}
window.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-act="cobro86"]'); if (!b) return; e.preventDefault(); e.stopImmediatePropagation(); cobro86(+b.dataset.id); }, true);
var _rdCb86 = render;
render = function () {
  var r = _rdCb86.apply(this, arguments);
  try {
    if (S.role === 'admin') Array.prototype.forEach.call(document.querySelectorAll('[data-act="bono"]'), function (b) {
      if (b.nextElementSibling && b.nextElementSibling.dataset && b.nextElementSibling.dataset.act === 'cobro86') return;
      var x = document.createElement('button'); x.className = 'btn sm sec'; x.style.marginTop = '4px'; x.style.marginLeft = '6px'; x.dataset.act = 'cobro86'; x.dataset.id = b.dataset.id; x.textContent = 'Cobrarle (descontar)';
      b.parentNode.insertBefore(x, b.nextSibling);
    });
  } catch (e) {}
  return r;
};

/* 66) (0948 #1) El dueño todavía no podía recibir su propio cierre el mismo día: la copia suelta (S) tenía la venta pero sin mandar y
       la de su celular (arSt) la tenía mandada; "Recibir su cierre" leía S. Ahora, con rol de administrador y viendo la ruta del dueño,
       si arSt (o chSt) de hoy está mandada y S no, se carga esa (la suelta se guarda aparte, sin borrar). */
function arCarga86() {
  try {
    if (S.role !== 'admin' || S.arOn || S.atr93 || S.chofHoy == null || +S.chofHoy !== +ADM85) return false;
    if (S.cierre && S.cierre.sent) return false;
    var hoy = iso(TODAY), b = [S.arSt, (S.chSt || {})[ADM85]].filter(function (x) { return x && x.rutaDia80 === hoy && x.cierre && x.cierre.sent && ventas86(x); })[0];
    if (!b) return false;
    var pk = arPack(); if (S.rutaDia80) pk.rutaDia80 = S.rutaDia80;
    if (!mejor86(b, pk)) return false;
    guardaDup86(pk, ADM85, 'recibir');
    arLoad(JSON.parse(JSON.stringify(b))); S.chofHoy = ADM85; if (b.rutaDia80) S.rutaDia80 = b.rutaDia80;
    S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: 'La app', x: 'Se cargó la ruta del administrador con su cierre mandado (había una copia sin mandar)' });
    return true;
  } catch (e) { return false; }
}
var _rdAc86 = render;
render = function () { try { arCarga86(); } catch (e) {} return _rdAc86.apply(this, arguments); };
var _abA86 = arBuena86;
arBuena86 = function () {
  var a = S.arSt; if (a && !S.arOn && S.role === 'admin' && a.cierre && a.cierre.sent && a.rutaDia80 === iso(TODAY) && !(S.cierre && S.cierre.sent) && S.chofHoy != null && +S.chofHoy === +ADM85) return a;
  return _abA86.apply(this, arguments);
};

/* 67) (1000 #1, 1002) Venta cobrada y cancelada con el dinero en la bolsa: al recibir se le anotaba "Cobró y canceló" ($450) y, al
       contar, "Faltó 1 caja" (otros $450) por la misma caja (la caja la tiene el cliente). Ahora, si el mismo día al mismo chofer se le
       anotaron las dos cosas, el faltante de cajas se reduce por lo ya cobrado de la cancelación (queda m86o con el monto original y la
       nota en el historial). */
function canAj86() {
  var F = S.faltantes || [], hoy = iso(TODAY), cam = false;
  var chs = {}; F.forEach(function (x) { if (x && x.fecha === hoy && x.pend && (x.can86 || x.rec)) chs[+x.ch] = 1; });
  Object.keys(chs).forEach(function (ch) {
    var C = F.filter(function (x) { return x && +x.ch === +ch && x.fecha === hoy && x.pend && x.can86 && !(num(x.aj86) >= num(x.m)); });
    var R = F.filter(function (x) { return x && +x.ch === +ch && x.fecha === hoy && x.pend && x.rec && !x.aj86r && num(x.m) > 0; });
    C.forEach(function (c) {
      var resta = r2(num(c.m) - num(c.aj86));
      R.forEach(function (r) {
        if (resta <= 0 || r.aj86r) return;
        var q = Math.min(resta, num(r.m)); if (q <= 0) return;
        if (r.m86o == null) r.m86o = num(r.m);
        r.m = r2(num(r.m) - q); r.aj86r = 1; c.aj86 = r2(num(c.aj86) + q); resta = r2(resta - q); cam = true;
        S.hist.push({ t: fmtF(hoy) + ' ' + hhmm(), q: 'La app', x: 'No se le cobró dos veces a ' + chofN(+ch) + ': el faltante de cajas bajó ' + money(q) + ' porque ya se le cobró la entrega cancelada' });
      });
    });
  });
  return cam;
}
var _rdCa86 = render;
render = function () { try { canAj86(); } catch (e) {} return _rdCa86.apply(this, arguments); };

/* 68) (0914 #2) Se podía pedir permiso de mayoreo con un precio debajo del mínimo permitido ($400 con mínimo $420). Ahora no deja
       pedirlo: dice cuál es el mínimo. */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="maypide"]'); if (!b || S.role !== 'rep') return;
  try {
    var d = S.d || {}, mn = S.mayMin || {}, mR = num(mn.R), mM = num(mn.M);
    if (!d.may) return;
    var bajoR = num(d.R) > 0 && mR > 0 && num(d.pRm) > 0 && num(d.pRm) < mR, bajoM = num(d.M) > 0 && mM > 0 && num(d.pMm) > 0 && num(d.pMm) < mM;
    if (bajoR || bajoM) { e.preventDefault(); e.stopImmediatePropagation(); toast(bajoR ? 'El mínimo por caja es ' + money(mR) + ': no se puede pedir menos' : 'El mínimo por kilo es ' + money(mM) + ': no se puede pedir menos'); window._faltaSel = bajoR ? '#pRm' : '#pMm'; render(); }
  } catch (er) {}
}, true);

/* 69) (0839 #2, 0913 #1, 0914) Si la app perdió una venta, al recibir sobraba el dinero y faltaban las cajas, y solo dejaba escoger
       "Faltante del chofer" (pagaba dos veces) o "Merma" (el Cuadre quedaba en pérdida). Ahora hay una tercera opción: "Se vendieron y la
       app no las guardó (el dinero sí llegó)". No se le cobra al chofer ni cuenta como merma; queda anotada como venta no registrada
       (S.ventaNoReg86), en el historial, y le llega aviso al dueño para que revise. */
var _rAp86 = recAplicar;
recAplicar = function (c, modo) {
  if (modo !== 'vendio86') return _rAp86.apply(this, arguments);
  var M0 = S.mermas, d = null; try { d = recDifs(S.cierre.res, c); } catch (e) {}
  S.mermas = [];
  var r, h0 = (S.hist || []).length;
  try { r = _rAp86.call(this, c, 'vendio86'); } finally { S.mermas = M0; }
  /* 85 (1143): sin la fila "como merma" que se contradecía */
  try { S.hist = S.hist.slice(0, h0).concat(S.hist.slice(h0).filter(function (z) { return !/ como merma$/.test(z.x || ''); })); } catch (e) {}
  try {
    var R = d ? Math.max(0, -d.dR) : 0, Mk = d ? Math.max(0, -d.dM) : 0, pv = num(S.precio && S.precio.R), pk = num(S.precio && S.precio.M), v = r2(R * pv + Mk * pk);
    /* 85 (1143 #1): ¿a qué cliente? para que cuente como venta en el Cuadre y en el cliente */
    var cn = '', cid = null;
    try {
      var nm = (typeof prompt === 'function' && !window.__pnTest) ? prompt('¿A qué cliente se le vendieron? (escribe el nombre; déjalo vacío si no sabes)', '') : (window.__vnr86cli || '');
      var nz = function (q) { return String(q || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim(); }, k = nz(nm);
      if (k) { var cc = (S.cli || []).filter(function (z) { return nz(z.n).indexOf(k) >= 0; })[0]; if (cc) { cid = cc.id; cn = cc.n; } else cn = String(nm).trim(); }
    } catch (e) {}
    S.ventaNoReg86 = (S.ventaNoReg86 || []).concat([{ ch: +S.chofHoy, f: iso(TODAY), R: R, M: Mk, valor: v, t: Date.now(), c: cid, cn: cn }]);
    S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: 'Recepción: ' + R + ' caja' + (R === 1 ? '' : 's') + (Mk ? ' y ' + n65(Mk) + ' kg' : '') + ' de ' + chofN(S.chofHoy) + ' se vendieron' + (cn ? ' a ' + cn : '') + ' y la app no las guardó (unos ' + money(v) + '): no se le cobran y cuentan como venta' });
    if (S.recep) S.recep.como = 'vendio86';
    /* 147 (1145): la comisión de esas cajas también le cuenta al chofer */
    try { var ch147 = chById118(S.chofHoy); if (ch147 && ch147.sz && (R || Mk)) { ch147.sz.cv = num(ch147.sz.cv) + R; ch147.sz.kv = r2(num(ch147.sz.kv) + Mk); } } catch (e) {}
  } catch (e) {}
  return r;
};
var _rdVn86 = render;
render = function () {
  var r = _rdVn86.apply(this, arguments);
  try {
    var mb = document.querySelector('[data-act="recfal"][data-m="merma"]');
    if (mb && !document.querySelector('[data-act="recfal"][data-m="vendio86"]')) {
      var x = mb.cloneNode(false); x.dataset.m = 'vendio86'; x.textContent = 'Se vendieron y la app no las guardó (el dinero sí llegó)'; mb.parentNode.insertBefore(x, mb.nextSibling);
    }
  } catch (e) {}
  return r;
};

/* 70) (1025 #1, 0914 #1) Sin señal, cerrar la app a 0.5 s de guardar perdía la venta: guardar todo (2 MB) tarda de 0.1 a 0.4 s más la
       espera, y la nube no la tenía. Ahora, en el celular del chofer, cada venta deja al instante una nota chica en localStorage ('j86':
       la lista de ventas de hoy, las paradas, lo que trae en el camión y los datos de esos clientes). Al abrir, si esa nota es más nueva
       que lo último guardado completo y trae ventas que no están (las de antes sí están), se recuperan y se vuelven a subir. */
var J86 = { sig: '', ya: false, idb: null, idbOk: false };
/* 170 (chofer 2314 #1) la hora del último guardado completo se toma al abrir, antes de que la app vuelva a guardar */
try { J86.g0 = +localStorage.getItem('g86t') || 0; } catch (e) { J86.g0 = 0; }
try { idbAbrir(function (db) { if (!db) { J86.idbOk = true; return; } try { var rq = db.transaction('kv', 'readonly').objectStore('kv').get('j86'); rq.onsuccess = function () { J86.idb = rq.result || null; J86.idbOk = true; }; rq.onerror = function () { J86.idbOk = true; }; } catch (e) { J86.idbOk = true; } }); } catch (e) { J86.idbOk = true; }
function j86Sig() { var L = S.log || []; return L.length + '|' + (L.length ? (L[L.length - 1].id || '') + '|' + num(L[L.length - 1].total) + '|' + num(L[L.length - 1].abono) : '') + '|' + (S.stops || []).filter(function (x) { return x && x.done; }).length; }
function j86Escribe() {
  try {
    if (S.role !== 'rep' || S.chofHoy == null || S.atr93) return;
    if (!J86.ya) return; /* 170 · antes de leer la nota al abrir no se escribe encima (borraba la venta que se quería recuperar) */
    var sg = j86Sig(); if (sg === J86.sig) return; J86.sig = sg;
    var ids = {}; (S.log || []).forEach(function (l) { if (l && l.c != null) ids[+l.c] = 1; }); (S.stops || []).forEach(function (x) { if (x && x.done) ids[+x.c] = 1; });
    var cli = {}; Object.keys(ids).forEach(function (id) { var c = cl(+id); if (!c) return; var o = {}; CLIK.forEach(function (k) { if (c[k] !== undefined) o[k] = c[k]; }); cli[id] = o; });
    var jt = JSON.stringify({ t: Date.now(), dia: iso(TODAY), rd: S.rutaDia80 || null, ch: +S.chofHoy, log: S.log || [], stops: S.stops || [], cur: S.cur, inv: { reparto: S.inv.reparto, repartoKg: S.inv.repartoKg }, cli: cli });
    localStorage.setItem('j86', jt);
    /* 77) (1239 #1, 1237 #3) además en IndexedDB (escritura chica, se pasa al disco más rápido que localStorage en Android) */
    try { idbAbrir(function (db) { if (!db) return; try { db.transaction('kv', 'readwrite').objectStore('kv').put(jt, 'j86'); } catch (e) {} }); } catch (e) {}
  } catch (e) {}
}
function j86Lee() {
  if (J86.ya) return false; J86.ya = true;
  try {
    var j = JSON.parse(localStorage.getItem('j86') || 'null');
    try { var ji = J86.idb ? JSON.parse(J86.idb) : null; if (ji && (!j || num(ji.t) > num(j.t))) j = ji; } catch (e) {}
    if (!j || j.dia !== iso(TODAY) || S.role !== 'rep' || +j.ch !== +S.chofHoy) return false;
    var g = J86.g0 != null ? J86.g0 : (+localStorage.getItem('g86t') || 0); if (!(j.t > g)) return false;
    var L = S.log || [], JL = j.log || [], jid = {}; JL.forEach(function (l) { if (l && l.id) jid[l.id] = 1; });
    if (JL.length <= L.length) return false;
    if (!L.every(function (l) { return !l || !l.id || jid[l.id]; })) return false;
    var nuevas = JL.length - L.length;
    S.log = JL; if (Array.isArray(j.stops) && j.stops.length) S.stops = j.stops; if (j.cur != null) S.cur = j.cur;
    if (j.inv) { S.inv.reparto = j.inv.reparto; S.inv.repartoKg = j.inv.repartoKg; }
    Object.keys(j.cli || {}).forEach(function (id) { var c = cl(+id); if (!c) return; var o = j.cli[id]; Object.keys(o).forEach(function (k) { c[k] = o[k]; }); });
    S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: 'La app', x: (nuevas === 1 ? 'Se recuperó 1 venta que no alcanzó' : 'Se recuperaron ' + nuevas + ' ventas que no alcanzaron') + ' a guardarse antes de cerrar la app' });
    try { d86({ e: 'j86', n: nuevas }); } catch (e) {}
    return true;
  } catch (e) { return false; }
}
var _rdJ86 = render;
render = function () {
  try { if (_cargado && !J86.ya && J86.idbOk && (typeof NB === 'undefined' || !NB.on || NB.listo || NB.fresco56 === 'sinRed' || NB.fresco56 === false)) { if (j86Lee()) { setTimeout(function () { try { guardarYa(); if (typeof nbEmpuja === 'function') nbEmpuja(); } catch (e) {} }, 0); } } } catch (e) {}
  var r = _rdJ86.apply(this, arguments);
  try { if (_cargado) j86Escribe(); } catch (e) {}
  return r;
};

/* 71) (1037 #2-3, 1038, 1053 b3) Día de pago en $0:
       - el dueño veía "¿Pagarle $0? Sale del efectivo en caja": ahora dice que esta semana no recibe dinero y cuánto queda por descontar;
       - el pago guarda su cuenta (ganó, descuentos, queda debiendo) y la tarjeta del chofer la muestra;
       - lo que queda debiendo dice "Lo que faltó descontar de la semana al …" en lugar de "Faltante". */
var _cfP86 = confMsg;
confMsg = function (D) {
  var r = _cfP86.apply(this, arguments);
  try {
    if (D && D.act === 'pagarsz' && r) {
      var pz = S.choferes.filter(function (x) { return x.id === +D.id; })[0], k = szCalc(pz);
      if (k.pagar <= 0 && k.br > 0) r = { t: 'Pagar semana', m: 'Esta semana ' + esc(pz.n) + ' no recibe dinero: ganó ' + money(k.br) + ' y se le descuentan ' + money(k.ad + k.fa) + '. Quedan ' + money(k.resto) + ' por descontarle la próxima semana. No sale nada de la caja. ¿Registrar el pago así?' };
    }
  } catch (e) {}
  return r;
};
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="pagarsz"],[data-act="confok"]'); if (!b || S.role !== 'admin') return;
  var id = b.dataset.act === 'confok' ? (S.confirm && S.confirm.ds && S.confirm.ds.act === 'pagarsz' ? S.confirm.ds.id : null) : (b.dataset.ok ? b.dataset.id : null);
  if (id == null) return;
  try {
    var pz = S.choferes.filter(function (x) { return x.id === +id; })[0]; if (!pz) return;
    var k = szCalc(pz), n0 = (S.pagosSueldo || []).length, f0 = (S.faltantes || []).length, sem = 'Lo que faltó descontar de la semana al ' + fechaL(TODAY);
    var bn86 = (S.bonos || []).filter(function (x) { return x && x.ch === pz.id && x.pend; }).map(function (x) { return (x.mot || 'Extra') + ' ' + money(num(x.m)); });
    setTimeout(function () {
      try {
        var P = S.pagosSueldo || [], x = P[P.length - 1];
        if (P.length > n0 && x && +x.ch === pz.id && !x.det86) x.det86 = { gano: r2(k.br), bo: r2(k.bo), ad: r2(k.ad), fa: r2(k.fa), queda: r2(k.resto), bn: bn86 };
        (S.faltantes || []).slice(f0).forEach(function (f) { if (f && f.arrastre && +f.ch === pz.id && !f.txt) f.txt = sem; });
        render();
      } catch (er) {}
    }, 0);
  } catch (er) {}
}, true);
var _pC86 = pagoCard86;
pagoCard86 = function () {
  var h = _pC86.apply(this, arguments);
  try {
    if (!h) return h;
    var ch = +S.chofHoy, lim = addD121(iso(TODAY), -7), P = (S.pagosSueldo || []).filter(function (x) { return x && +x.ch === ch && x.f >= lim; }), x = P[P.length - 1];
    if (!x || !x.det86) return h;
    var d = x.det86, t = '<div style="margin-top:6px">Ganaste <b>' + money(d.gano) + '</b>' + (d.bo ? ' (incluye ' + ((d.bn && d.bn.length) ? 'extras: ' + d.bn.map(esc).join(', ') : money(d.bo) + ' de extras') + ')' : '') + '.' + (d.ad + d.fa > 0 ? ' Se te descontaron <b>' + money(Math.min(d.gano, d.ad + d.fa)) + '</b>' + (d.ad ? ' (adelantos ' + money(d.ad) + ')' : '') + '.' : '') + (d.queda > 0 ? ' Quedas debiendo <b>' + money(d.queda) + '</b> para la próxima semana.' : '') + '</div>';
    if (num(x.m) <= 0) h = h.replace(/<b>💵 Te pagaron [^<]*<\/b>/, '<b>💵 Esta semana no recibiste dinero</b>');
    return h.replace(/(<div class="lbl">[^<]*<\/div>)/, '$1' + t);
  } catch (e) { return h; }
};

/* 73) (1111 #2, 1112 a1, 1239 #2, 1237 #2) Venta rápida sin regresar la vacía: la app decía "Seguiría debiendo 1 caja", pero el cliente
       rápido no guarda deuda de cajas y nadie la pedía. Ahora, al dibujar, cada venta rápida de hoy con menos vacías que cajas queda
       anotada (S.vacRap86, una vez por venta) y al dueño le llega aviso para pedirla al recibir el cierre. (Antes se revisaba al tocar
       "Guardar", pero ese botón primero abre su ventana y la venta todavía no existía.) */
function vacRap86() {
  if (S.role !== 'rep' || S.chofHoy == null) return false;
  var cam = false, ch = +S.chofHoy;
  (S.log || []).forEach(function (l) {
    if (!l || l.vr86) return; var c = cl(+l.c); if (!c || !c.rapida) return;
    var R = Math.round(num(l.R)), fal = R - Math.round(num(l.V)); l.vr86 = 1; if (!(fal > 0)) return; cam = true;
    S.vacRap86 = (S.vacRap86 || []).concat([{ ch: ch, f: iso(TODAY), n: fal, id: l.id || null, t: Date.now() }]);
    (S.avPrecio = S.avPrecio || []).push(chofN(ch) + ': venta rápida de ' + R + ' caja' + (R === 1 ? '' : 's') + ' sin regresar ' + fal + ' vacía' + (fal === 1 ? '' : 's') + ' (' + hhmm() + '). Pídesela al recibir su cierre.');
  });
  return cam;
}
var _rdVr86 = render;
render = function () { try { if (_cargado && vacRap86() && typeof guardarLuego === 'function') guardarLuego(); } catch (e) {} return _rdVr86.apply(this, arguments); };

/* 74) (1130 a1 GRAVE, 1128 #1) El permiso de mayoreo por 1 caja servía para 2 o 3: ahora el permiso vale solo hasta las cajas y kilos que
       se pidieron. Si el chofer sube la cantidad, se le pide otro permiso. */
var _mPD86 = mayPideDe;
mayPideDe = function (cid) {
  var p = _mPD86.apply(this, arguments);
  try {
    if (p && p.est === 'ok' && S.role === 'rep' && S.d && (Math.round(num(S.d.R)) > Math.round(num(p.R)) || r2(num(S.d.M)) > r2(num(p.M)) + 0.001)) {
      var q = {}; Object.keys(p).forEach(function (k) { q[k] = p[k]; }); q.est = 'mas86'; return q;
    }
  } catch (e) {}
  return p;
};
var _mNH86 = mayNotaHTML;
mayNotaHTML = function () {
  try {
    var c = curCli(), p = c ? mayPideDe(c.id) : null;
    if (p && p.est === 'mas86') return '<div class="card note" data-key="maynota" style="margin:8px 0 0;padding:10px 12px"><b>El permiso fue para ' + Math.round(num(p.R)) + ' caja' + (Math.round(num(p.R)) === 1 ? '' : 's') + (num(p.M) ? ' y ' + n65(num(p.M)) + ' kg' : '') + '</b><div class="lbl">Para vender más a mayoreo, pide otro permiso, o regresa a la cantidad del permiso.</div><button class="btn sm" style="margin-top:8px" data-act="maypide">Pedir permiso</button></div>';
  } catch (e) {}
  return _mNH86.apply(this, arguments);
};

/* 75) (1213 #1, 1213 b1) El recibo del chofer: la lista de descuentos no traía lo que quedó debiendo de la semana anterior, y salían
       renglones en $0 (faltantes que se bajaron para no cobrar doble). Ahora la lista trae ese renglón y los de $0 no salen. */
var _pC86b = pagoCard86;
pagoCard86 = function () {
  var h = _pC86b.apply(this, arguments);
  try {
    if (!h) return h;
    var ch = +S.chofHoy, lim = addD121(iso(TODAY), -7), P = (S.pagosSueldo || []).filter(function (x) { return x && +x.ch === ch && x.f >= lim; }), x = P[P.length - 1]; if (!x) return h;
    var ant = (S.pagosSueldo || []).filter(function (z) { return z && z !== x && +z.ch === ch && z.f < x.f; }).map(function (z) { return z.f; }).sort().pop();
    h = h.replace(/\$0(\.00)? · [^<]*?\([^)]*\)(<br>)?/g, '').replace(/<br>(<\/div>)/, '$1');
    if (ant) {
      var A = (S.faltantes || []).filter(function (f) { return f && +f.ch === ch && f.arrastre && !f.pend && f.fecha === ant && num(f.m) > 0; });
      if (A.length) {
        var row = A.map(function (f) { return money(num(f.m)) + ' · Lo que quedaste debiendo la semana pasada (' + fCorta91(f.fecha) + ')'; }).join('<br>');
        if (/Se te descontó: /.test(h)) h = h.replace(/(Se te descontó: )/, '$1' + row + '<br>');
        else h = h.replace(/(<div class="lbl" style="margin-top:6px">¿Algo)/, '<div style="margin-top:4px">Se te descontó: ' + row + '</div>$1');
      }
    }
  } catch (e) {}
  return h;
};

/* 76) (1159 #3) "No llegó" una transferencia solo se le podía cargar al chofer. Ahora pregunta quién no pagó: si fue el cliente, queda
       como deuda del cliente (no se le cobra al chofer); si no, se le cobra al chofer como antes. */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="tr79no"]'); if (!b || S.role !== 'admin') return;
  try {
    var x = (S.bancoMov || [])[+b.dataset.i]; if (!x || x.t !== 'Transferencia' || x.falt81 || x.cli86 || !(x.pend79 === 1 || x.pend79 === 'no')) return;
    var q = String(x.n || '').split(' · '), cn = q[0], chn = q[q.length - 1];
    var c = (S.cli || []).filter(function (z) { return z && z.n === cn; })[0]; if (!c) return;
    var cli = confirm('La transferencia de ' + money(num(x.m)) + ' de ' + cn + ' no llegó.\n\n¿Quién no pagó?\nAceptar = el cliente no pagó (le queda de deuda a ' + cn + ')\nCancelar = se le cobra a ' + chn);
    if (!cli) return;
    x.cli86 = 1; x.falt81 = 1;
    if (!(num(c.cred) > 0)) c.credDesde = iso(TODAY);
    c.cred = r2(num(c.cred) + num(x.m));
    S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: 'La transferencia de ' + money(num(x.m)) + ' de ' + cn + ' no llegó: queda como deuda del cliente' });
    var ch = (S.choferes || []).filter(function (z) { return z && z.n === chn; })[0];
    if (ch) { S.rutaAv = S.rutaAv || {}; S.rutaAv[ch.id] = (S.rutaAv[ch.id] || []).concat(['La transferencia de ' + cn + ' (' + money(num(x.m)) + ') no llegó: quedó como deuda del cliente. Cóbrasela en tu próxima visita.']); }
    toast('Quedó como deuda de ' + cn);
  } catch (er) {}
}, true);

/* 78) (1237 #1) Renta (o luz, teléfono…) atrasada de varios meses: al pagar una vez se borraban todos los meses que se debían. Ahora la
       tarjeta dice cuántos pagos se deben y cuáles, y "Ya lo pagué" paga solo el más viejo (los demás siguen pendientes). */
function fijoAtras86(f) {
  try {
    if (!f || !f.pag) return [];
    var a = new Date(f.pag + 'T12:00:00'); a.setDate(a.getDate() + 1);
    return fijoFechas(f, a, TODAY);
  } catch (e) { return []; }
}
function mesC86(d) { return ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'][d.getMonth()] + ' ' + d.getDate(); }
var _rdFj86 = render;
render = function () {
  var r = _rdFj86.apply(this, arguments);
  try {
    if (S.role !== 'admin' && !S.encOn) return r;
    Array.prototype.forEach.call(document.querySelectorAll('[data-act="fijopag"]'), function (b) {
      var f = (S.fijos || [])[+b.dataset.i], L = fijoAtras86(f); if (L.length < 2) return;
      var card = b.closest('.card'); if (!card || card.querySelector('[data-x="fa86"]')) return;
      var t = Array.prototype.filter.call(card.querySelectorAll('div'), function (d) { return /Falta pagar · tocaba/.test(d.textContent) && !d.querySelector('div'); })[0];
      var x = document.createElement('div'); x.dataset.x = 'fa86'; x.className = 'neg'; x.style.cssText = 'font-weight:700;margin-top:4px';
      x.textContent = 'Debes ' + L.length + ' pagos (' + L.map(mesC86).join(', ') + ') · ' + money(L.length * num(f.m)) + '. "Ya lo pagué" paga el más viejo.';
      if (t) t.after(x); else b.parentNode.before(x);
    });
  } catch (e) {}
  return r;
};
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="fijopag"]'); if (!b) return;
  try {
    var f = (S.fijos || [])[+b.dataset.i], L = fijoAtras86(f); if (L.length < 2) return;
    var g0 = (S.gastos || []).length, pag0 = f.pag;
    setTimeout(function () {
      try {
        if (f.pag === pag0) return; /* no se pagó (se canceló o faltó dinero) */
        f.pag = iso(L[0]);
        var g = (S.gastos || []).slice(g0).filter(function (x) { return x && x.n === f.n; })[0]; if (g) g.n = f.n + ' (' + mesC86(L[0]) + ')';
        toast('Pagaste el de ' + mesC86(L[0]) + '. Faltan ' + (L.length - 1) + ' pago' + (L.length - 1 === 1 ? '' : 's') + ' de ' + f.n);
        render();
      } catch (er) {}
    }, 0);
  } catch (er) {}
}, true);

/* 79) (1302 #1-2 #4, 1308 a1-a2 e3-e4) Aviso de pérdida de otra vuelta:
       - Con todos los clientes entregados (vender en la calle) no salía: el cálculo necesita paradas. Ahora usa la última parada como
         destino aproximado.
       - Contaba otra vez el sueldo del día: las ventas de la vuelta anterior (parte "viva" porque el cierre se reabrió) ya lo cubrían. Ahora
         se resta lo que ya dejaron.
       - Cancelar mandaba a "Cargar más", que no existía en esa pantalla: ahora se abre directo "¿Cuánto cargaste?".
       - Cancelar y vender la misma caja: si el chofer vende sin haber cargado más, al dueño le llega el URGENTE. */
var _pV2_86 = perdV2_86;
perdV2_86 = function () {
  var St = S.stops, L = S.log, cam = false;
  try {
    var pend = (St || []).filter(function (s) { return s && !s.done; }).length + (S.sv || []).length;
    var ult = (L || []).filter(function (l) { return l && !l.anul && l.c != null; }).pop();
    if (!pend && ult) { S.stops = (St || []).concat([{ c: ult.c, f86: 1 }]); cam = true; }
  } catch (e) {}
  var v;
  try { v = _pV2_86.apply(this, arguments); } finally { if (cam) S.stops = St; }
  try {
    if (v && v.fijo > 0) {
      var T = cuadreDia121(iso(TODAY)), o = (T.ch || []).filter(function (x) { return +x.ch === +S.chofHoy; })[0];
      var viva = o ? sum((o.partes || []).filter(function (p) { return p.vivo; }), function (p) { return Math.max(0, num(p.var)); }) : 0;
      if (viva > 0) {
        v.fijo = r2(Math.max(0, v.fijo - viva));
        if (v.deja > 0) { v.min = Math.ceil((v.vuelta + v.fijo) / v.deja); v.minG = Math.ceil((v.vuelta + v.fijo + GANA160) / v.deja); v.malo = v.cajas < v.minG; }
        v.gana = r2(v.cajas * v.deja - v.vuelta - v.fijo);
      }
    }
  } catch (e) {}
  return v;
};
var _rdPc86 = render;
render = function () {
  try {
    if (S.role === 'rep' && S.chofHoy != null) {
      (S.extras || []).forEach(function (x, i) {
        if (!x || !x.perd86c || x.perd86u) return;
        if (x.perdN86 == null) { x.perdN86 = (S.log || []).length; x.perdE86 = (S.extras || []).length; return; }
        if ((S.extras || []).length > x.perdE86) { x.perd86u = 'cargo'; return; }
        if (x.perdC86 != null && carT86() > x.perdC86 + 0.01) { x.perd86u = 'cargo'; return; }  /* 160 (2253 #3) corrigió la misma carga hacia arriba o la salida: sí cargó más */
        if ((S.log || []).length > x.perdN86) {
          x.perd86u = 1;
          avUno86('URGENTE: ' + chofN(S.chofHoy) + ' dijo que iba a cargar más porque su otra vuelta salía con pérdida, pero salió así y ya vendió (' + fCorta91(iso(TODAY)) + ' ' + hhmm() + ').');
        }
      });
    }
  } catch (e) {}
  return _rdPc86.apply(this, arguments);
};

/* 80) (1323 #1-2 #4 #6, 1326 a1-a2 URGENTE) Viaje de carga con efectivo: el dueño no veía las cuentas. El chofer anotaba gastos y pago de
       fruta de más, lo que "regresaba" entraba solo a la caja y nadie lo revisaba.
       Ahora, cuando un chofer termina un viaje, se guardan sus cuentas (S.vjCta86) y al dueño le sale en Inicio la tarjeta
       "Cuentas del viaje de …": lo que le dio, cada gasto (con o sin foto), lo que debe regresar y lo que dijo que regresa.
       - Cada gasto se puede "Rechazar": se le anota al chofer como faltante.
       - "Recibí lo que dijo" o "Recibí otra cantidad": si es menos, la diferencia se le anota al chofer y la caja baja a lo recibido.
       Al chofer le llega aviso de lo que rechazaron. Nada se borra: el gasto rechazado queda marcado. */
var _vwA86 = vwAvanzar;
vwAvanzar = function () {
  var v = S.vw, k0 = v && v.k, snap = null;
  try {
    if (v && k0 === 'reg' && !vwYo()) {
      var G = [];
      vwRecs(v).forEach(function (rr) { if (num(rr.total) > 0) G.push({ t: 'Combustible' + (rr.litros ? ' ' + rr.litros + ' L' : ''), m: r2(num(rr.total)), foto: !!rr.foto }); });
      (v.gx || []).forEach(function (x) { if (num(x.m) > 0) G.push({ t: x.t + (x.n ? ' · ' + x.n : ''), m: r2(num(x.m)), foto: !!x.foto }); });
      if (num(v.comida) > 0) G.push({ t: 'Comida', m: r2(num(v.comida)), foto: false });
      (v.par || []).forEach(function (p) {
        if (p.met !== 'pesadas' && num(p.bas) > 0) G.push({ t: 'Báscula · ' + p.prov, m: r2(num(p.bas)), foto: false });
        if (p.fpago === 'efe' && num(p.pagoCh) > 0) G.push({ t: 'Pago de fruta a ' + p.prov + ' (' + vwParLbl(p) + ')', m: r2(num(p.pagoCh)), foto: !!(p.fotoPago || p.fotoTicket), fruta: 1 });
      });
      snap = { id: Date.now(), f: iso(TODAY), h: hhmm(), ch: +v.quien, efe: r2(num(v.efe)), G: G, gas: r2(vwGastos()), reg: r2(num(v.regEfe)), est: 'pend' };
    }
  } catch (e) { snap = null; }
  var r = _vwA86.apply(this, arguments);
  try {
    if (snap && S.vw && S.vw.k !== 'reg') {
      try { snap.cid = vwCarga().id; } catch (e) {}
      snap.deb = r2(snap.efe - snap.gas);
      S.vjCta86 = (S.vjCta86 || []).concat([snap]);
      (S.avPrecio = S.avPrecio || []).push('URGENTE: revisa las cuentas del viaje de ' + chofN(snap.ch) + ': le diste ' + money(snap.efe) + ', anotó ' + money(snap.gas) + ' de gastos y dice que regresa ' + money(snap.reg) + '. Está en Inicio.');
    }
  } catch (e) {}
  return r;
};
function vjCtaHTML86(x, i) {
  var sinF = x.G.filter(function (g) { return !g.foto && !g.rech; }).length;
  var h = '<div class="card" data-x="vjcta86" style="border-left:4px solid #b45309"><b>🚚 Cuentas del viaje de ' + esc(chofN(x.ch)) + '</b><div class="lbl">' + esc(fmtF(x.f)) + ' ' + esc(x.h || '') + '</div>';
  h += rw('Le diste', money(x.efe));
  x.G.forEach(function (g, j) {
    h += '<div class="row" style="align-items:center;gap:6px"><span class="grow"' + (g.rech ? ' style="text-decoration:line-through;color:#888"' : '') + '>' + esc(g.t) + (g.foto ? ' 📷' : ' <span class="neg" style="font-size:13px">sin foto</span>') + '</span><span class="mid">−' + money(g.m) + '</span>' + (g.rech ? '<span class="lbl">rechazado</span>' : '<button class="btn sm sec" style="min-height:40px" data-act="vjc86rech" data-i="' + i + '" data-j="' + j + '">Rechazar</button>') + '</div>';
  });
  var gas = r2(sum(x.G.filter(function (g) { return !g.rech; }), function (g) { return g.m; })), rech = r2(sum(x.G.filter(function (g) { return g.rech; }), function (g) { return g.m; }));
  var deb = r2(x.efe - gas);
  h += '<div class="row" style="min-height:48px"><b>Debe regresar</b><b class="mid">' + money(deb) + '</b></div>' + rw('Dice que regresa', money(x.reg));
  if (sinF) h += '<div class="lbl" style="color:#b45309">' + sinF + ' gasto' + (sinF === 1 ? '' : 's') + ' sin foto: pídele el ticket o recházalo.</div>';
  if (rech) h += '<div class="lbl">Rechazaste ' + money(rech) + ': no cuentan como gasto.</div>';
  h += '<div class="field" style="margin-top:6px"><label for="vjc86m' + i + '">Efectivo que te entregó $</label><input id="vjc86m' + i + '" type="number" inputmode="decimal" value="' + esc(String(x.reg)) + '"></div>';
  h += '<button class="btn" style="margin-top:6px;min-height:52px" data-act="vjc86ok" data-i="' + i + '">Listo, ya lo revisé</button></div>';
  return h;
}
var _rdVj86 = render;
render = function () {
  var r = _rdVj86.apply(this, arguments);
  try {
    if (S.role !== 'admin' || !S.tab || (S.tab.admin && S.tab.admin !== 'inicio') || document.querySelector('[data-x="vjcta86"]')) return r;
    var L = S.vjCta86 || [], h = ''; L.forEach(function (x, i) { if (x && x.est === 'pend') h += vjCtaHTML86(x, i); }); if (!h) return r;
    var m = document.querySelector('main'); if (!m) return r;
    var w = document.createElement('div'); w.innerHTML = h; var first = m.querySelector('.card');
    Array.prototype.slice.call(w.children).reverse().forEach(function (c) { if (first) first.after(c); else m.prepend(c); });
  } catch (e) {}
  return r;
};
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="vjc86rech"],[data-act="vjc86ok"]'); if (!b || S.role !== 'admin') return;
  e.preventDefault(); e.stopImmediatePropagation();
  try {
    var x = (S.vjCta86 || [])[+b.dataset.i]; if (!x || x.est !== 'pend') return;
    if (b.dataset.act === 'vjc86rech') {
      var g = x.G[+b.dataset.j]; if (!g || g.rech) return;
      if (!confirm('¿Rechazar "' + g.t + '" de ' + money(g.m) + '?\n\nNo cuenta como gasto: lo que debe regresar sube ' + money(g.m) + '. Lo que no entregue se le anota a ' + chofN(x.ch) + ' al tocar "Listo".')) return;
      g.rech = { f: iso(TODAY), q: quien() };
      S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: 'Rechazó del viaje de ' + chofN(x.ch) + ': ' + g.t + ' (' + money(g.m) + ')' });
      render(); return;
    }
    var el = document.getElementById('vjc86m' + b.dataset.i), m = el && el.value !== '' ? r2(num(el.value)) : x.reg;
    var gas = r2(sum(x.G.filter(function (z) { return !z.rech; }), function (z) { return z.m; })), deb = r2(x.efe - gas);
    /* lo que dijo que regresaba ya entró a la caja al terminar el viaje: se corrige a lo que de verdad entregó */
    var dif = r2(m - x.reg); if (Math.abs(dif) > 0.005) S.vjEfeBack = r2(num(S.vjEfeBack) + dif);
    /* faltante: lo que debía regresar (sin los rechazados, que ya se anotaron) menos lo que entregó, sin repetir el que ya anotó la app al terminar */
    var ya = r2(Math.max(0, r2(x.efe - x.gas) - x.reg)), falta = r2(Math.max(0, r2(deb - m)) - ya);
    var RJ = x.G.filter(function (z) { return z.rech; }).map(function (z) { return z.t + ' ' + money(z.m); }).join(', ');
    /* 167 (chofer 2341 #0) si entregó más de lo que dijo al terminar, el faltante que la app anotó entonces se quita (sin borrarlo: queda como 'ya lo entregó') */
    try { if (dif > 0.005 && ya > 0.005) { var FV = (S.faltantes || []).filter(function (f) { return f && +f.ch === +x.ch && f.pend && !f.anul86 && (!f.txt || f.vj86) && Math.abs(num(f.m) - ya) < 0.01; }).slice(-1)[0];
      if (FV) { var cub = r2(Math.min(ya, dif)); FV.pend = false; FV.anul86 = iso(TODAY); FV.txt = 'Faltó efectivo del viaje (' + fCorta91(x.f) + ') · lo entregó al revisar las cuentas';
        if (ya - cub > 0.005) S.faltantes.push({ ch: x.ch, m: r2(ya - cub), fecha: iso(TODAY), desc: true, pend: true, txt: 'Faltó efectivo del viaje (' + fCorta91(x.f) + ')', vj86: 1 });
        S.rutaAv = S.rutaAv || {}; S.rutaAv[x.ch] = (S.rutaAv[x.ch] || []).concat(['El administrador recibió el efectivo del viaje del ' + fCorta91(x.f) + ': ya no se te descuenta ' + money(cub) + '.']); } } } catch (e) {}
    if (falta > 0.005) { S.faltantes = S.faltantes || []; S.faltantes.push({ ch: x.ch, m: falta, fecha: iso(TODAY), desc: true, pend: true, txt: 'Faltó efectivo del viaje (' + fCorta91(x.f) + ')' + (RJ ? ' · gastos rechazados: ' + RJ : '') }); S.rutaAv = S.rutaAv || {}; S.rutaAv[x.ch] = (S.rutaAv[x.ch] || []).concat(['Del viaje del ' + fCorta91(x.f) + ' faltaron ' + money(falta) + ' de efectivo' + (RJ ? ' (el administrador rechazó: ' + RJ + ')' : '') + '. Se te descuentan de tu pago.']); }
    x.est = 'ok'; x.rec86 = { m: m, f: iso(TODAY), h: hhmm(), q: quien(), falta: falta };
    S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: 'Revisó las cuentas del viaje de ' + chofN(x.ch) + ': recibió ' + money(m) + (falta > 0.005 ? ', faltaron ' + money(falta) : '') });
    toast('Cuentas del viaje revisadas');
    render();
  } catch (er) { console.error('vjc86', er); }
}, true);
/* el letrero que hacía sumar la fruta dos veces */
var _rdSf86 = render;
render = function () {
  var r = _rdSf86.apply(this, arguments);
  try { Array.prototype.forEach.call(document.querySelectorAll('.lbl'), function (d) { if (d.textContent === 'Súmale la fruta al efectivo que le das.') d.textContent = 'La app ya suma la fruta al efectivo que le das: no la sumes tú.'; }); } catch (e) {}
  return r;
};

/* 81) Lo nuevo que tienen que ver los dos celulares se sube a la nube: las cuentas del viaje (las crea el chofer, las revisa el dueño),
       las vacías de la venta rápida y las ventas que la app no guardó. */
try { ['vjCta86', 'vacRap86', 'ventaNoReg86'].forEach(function (k) { if (NB_SH.indexOf(k) < 0) NB_SH.push(k); }); } catch (e) {}

/* 82) (1347 #1, 1348 a1) El permiso de mayoreo por 1 caja se brincaba con "Corregir": la tarjeta de la corrección no decía el límite del
       permiso. Ahora, si la corrección sube las cajas o kilos arriba de lo autorizado a mayoreo, la tarjeta lo dice y "Aprobar" cobra las de
       más a precio normal (o el dueño la rechaza). */
function corrMay86(x) {
  try {
    var d = (x.f || iso(TODAY)), P = (S.mayPide || []).filter(function (p) { return p && +p.c === +x.c && p.est === 'ok' && p.f === d; });
    var p = P[P.length - 1]; if (!p) return null;
    var mR = Math.max(0, Math.round(num(x.nw.R)) - Math.round(num(p.R))), mM = Math.max(0, r2(num(x.nw.M) - num(p.M)));
    if (!(mR > 0 || mM > 0.001)) return null;
    return { p: p, mR: mR, mM: mM, extra: r2(mR * Math.max(0, num(S.precio.R) - num(p.pR)) + mM * Math.max(0, num(S.precio.M) - num(p.pM))) };
  } catch (e) { return null; }
}
var _cAC86 = corrAdmCard;
corrAdmCard = function () {
  var h = _cAC86.apply(this, arguments);
  try {
    (S.corrs || []).forEach(function (x, i) {
      if (!x || x.est !== 'pend') return; var m = corrMay86(x); if (!m) return;
      var t = '<div class="neg" style="font-weight:700;margin-top:4px">Autorizaste mayoreo solo para ' + Math.round(num(m.p.R)) + ' caja' + (Math.round(num(m.p.R)) === 1 ? '' : 's') + (num(m.p.M) ? ' y ' + n65(num(m.p.M)) + ' kg' : '') + ' a ' + money(num(m.p.pR)) + '. Si apruebas, ' + (m.mR ? m.mR + ' caja' + (m.mR === 1 ? '' : 's') : '') + (m.mR && m.mM ? ' y ' : '') + (m.mM ? n65(m.mM) + ' kg' : '') + ' de más se cobran a precio normal (' + money(m.extra) + ' más).</div>';
      h = h.replace('<div style="display:flex;gap:8px;margin-top:6px"><button class="btn sm" style="flex:1" data-act="corrok" data-i="' + i + '">', t + '<div style="display:flex;gap:8px;margin-top:6px"><button class="btn sm" style="flex:1" data-act="corrok" data-i="' + i + '">');
    });
  } catch (e) {}
  return h;
};
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="corrok"]'); if (!b || S.role !== 'admin') return;
  try {
    var x = (S.corrs || [])[+b.dataset.i]; if (!x || x.est !== 'pend') return; var m = corrMay86(x); if (!m || !(m.extra > 0)) return;
    var n0 = (S.faltantes || []).length;
    setTimeout(function () {
      try {
        if (x.est === 'pend') return;
        if (x.est === 'ok' || x.est === 'aprob' || x.est === 'si') {
          S.faltantes = S.faltantes || []; S.faltantes.push({ ch: (S.choferes.filter(function (z) { return z.n === x.ch; })[0] || {}).id, m: m.extra, fecha: iso(TODAY), desc: true, pend: true, txt: 'Corrección de ' + cl(x.c).n + ': cajas de más vendidas a mayoreo sin permiso (van a precio normal)' });
          S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: 'Aprobó la corrección de ' + cl(x.c).n + ': lo de más sobre el permiso de mayoreo (' + money(m.extra) + ') se le anota a ' + x.ch });
          render();
        }
      } catch (er) {}
    }, 0);
  } catch (er) {}
}, true);

/* 83) (1348 #2, 1347 #3) "Corregir" no dejaba volver a guardar una venta de mayoreo que sí tenía permiso: al guardarla, el cliente quedó
       "en revisión" (mayoreo 2 veces en 10 días) y ese bloqueo también frenaba la misma venta. Ahora, si hoy hay un permiso del dueño que
       cubre esas cajas, la venta se puede guardar aunque el cliente esté en revisión. */
function mayCubre86(c) {
  try { var p = _mPD86(c.id), d = S.d || {}; return !!(p && p.est === 'ok' && Math.round(num(d.R)) <= Math.round(num(p.R)) && r2(num(d.M)) <= r2(num(p.M)) + 0.001); } catch (e) { return false; }
}
var _eV86 = entValida;
entValida = function () {
  var c = null, q = false;
  try { c = curCli(); if (c && c.mayNo && c.mayRev && S.d && S.d.may && mayCubre86(c)) { c.mayNo = false; q = true; } } catch (e) {}
  try { return _eV86.apply(this, arguments); } finally { if (q) c.mayNo = true; }
};

/* 84) (1347 #2) El Cuadre contaba como cobrada una transferencia que no llegó y que se dejó como deuda del cliente.
       Ahora ese día pasa de "contado" a "crédito" (en el total y en el chofer). Si se le cobró al chofer, sigue contada como cobrada
       (el dinero lo debe el chofer, ya está en sus faltantes). */
var _cD86 = cuadreDia121;
cuadreDia121 = function (d) {
  var T = _cD86.apply(this, arguments);
  try {
    if (T.resumen) return T;
    (S.bancoMov || []).forEach(function (x) {
      if (!x || x.f !== d || !x.cli86 || x.cu86x) return; var m = r2(num(x.m)); if (!(m > 0)) return;
      var q = String(x.n || '').split(' · '), chn = q[q.length - 1], o = (T.ch || []).filter(function (z) { return z.n === chn; })[0];
      T.contado = r2(T.contado - m); T.cred = r2(T.cred + m);
      if (o) { o.contado = r2(o.contado - m); o.cred = r2(o.cred + m); (o.creditos = o.creditos || []).push({ n: q[0] + ' (transferencia que no llegó)', m: m, R: 0, M: 0 }); }
    });
  } catch (e) {}
  return T;
};

/* 85) La venta que la app no guardó cuenta como venta de contado en el Cuadre de ese día (en el chofer y en el total). */
var _cD86b = cuadreDia121;
cuadreDia121 = function (d) {
  var T = _cD86b.apply(this, arguments);
  try {
    if (T.resumen) return T;
    (S.ventaNoReg86 || []).forEach(function (x) {
      if (!x || x.f !== d) return; var v = r2(num(x.valor)); if (!(v > 0)) return;
      var o = (T.ch || []).filter(function (z) { return +z.ch === +x.ch; })[0], g = r2(num(x.R) * (num(S.precio.R) - num(T.cR)) + num(x.M) * (num(S.precio.M) - num(T.cM)));
      T.venta = r2(T.venta + v); T.contado = r2(T.contado + v); T.R += Math.round(num(x.R)); T.M = r2(T.M + num(x.M)); T.gan = r2(T.gan + g); T.neto = r2(T.neto + g);
      if (o) { o.venta = r2(o.venta + v); o.contado = r2(o.contado + v); o.R += Math.round(num(x.R)); o.M = r2(o.M + num(x.M)); o.gan = r2(o.gan + g); }
      try { /* 163 · también en 'por producto' */ T.lin = T.lin || []; [['R', num(x.R), num(S.precio.R), num(T.cR)], ['M', num(x.M), num(S.precio.M), num(T.cM)]].forEach(function (z) { if (!(z[1] > 0)) return; var y = T.lin.filter(function (q) { return q.p === z[0] && q.tp === 'Normal' && num(q.pr) === z[2]; })[0]; if (!y) { y = { p: z[0], tp: 'Normal', pr: z[2], q: 0, m: 0, c: z[3] }; T.lin.push(y); } y.q = r2(y.q + z[1]); y.m = r2(y.m + z[1] * (z[2] - z[3])); }); } catch (e) {}
    });
  } catch (e) {}
  return T;
};

/* 86) (2037 #3) El dueño anulaba la gasolina inventada de un cierre ya enviado y nadie debía la diferencia: el gasto bajaba a $0, la
       caja no cambiaba y no se creaba faltante. Ahora, si el dueño anula un gasto del chofer (lo pagó con lo cobrado) y el cierre de ese
       día ya se envió, ese dinero se le anota al chofer como faltante y le llega aviso. */
var _aH86g = anularHaz;
anularHaz = function () {
  var f = S.anF, it = null, ch = +S.chofHoy, env = false;
  try { if (f && f.tipo === 'ch' && S.role === 'admin') { it = S.gch[f.i]; env = !!(S.cierre && (S.cierre.sent || S.cierre.enviado)) || !!S.recep; } } catch (e) {}
  var r = _aH86g.apply(this, arguments);
  try {
    if (r !== false && it && env && (S.gch.indexOf(it) < 0 || it.anul) && !it.fal86 && num(it.m) > 0) {
      it.fal86 = 1;
      S.faltantes = S.faltantes || []; S.faltantes.push({ ch: ch, m: r2(num(it.m)), fecha: iso(TODAY), desc: true, pend: true, txt: 'Gasto anulado por el administrador: ' + (it.tipo || 'gasto') + ' de ' + money(num(it.m)) + ' (lo había pagado con lo cobrado)' });
      S.rutaAv = S.rutaAv || {}; S.rutaAv[ch] = (S.rutaAv[ch] || []).concat(['El administrador anuló tu gasto de ' + (it.tipo || 'gasto') + ' (' + money(num(it.m)) + '). Ese dinero se te descuenta de tu pago.']);
      S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: 'Anuló el gasto de ' + chofN(ch) + ' (' + (it.tipo || '') + ', ' + money(num(it.m)) + '): se le anota como faltante' });
      toast('Se le anotan ' + money(num(it.m)) + ' a ' + chofN(ch));
    }
  } catch (e) {}
  return r;
};

/* 87) (1826 #2) Un extra agregado por error ya no se podía quitar después del "Deshacer". Ahora cada extra pendiente tiene "Quitar". */
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="bono86x"]'); if (!b || S.role !== 'admin') return;
  e.stopImmediatePropagation();
  var x = (S.bonos || [])[+b.dataset.i]; if (!x || !x.pend) return;
  if (!confirm('¿Quitar el extra de ' + money(num(x.m)) + ' a ' + chofN(x.ch) + '?')) return;
  S.bonos.splice(+b.dataset.i, 1);
  S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: 'Quitó el extra de ' + money(num(x.m)) + ' a ' + chofN(x.ch) + (x.mot ? ' (' + x.mot + ')' : '') });
  toast('Extra quitado'); render();
}, true);

/* 88) (1401 #1) El chofer escribía "con cuánto te pagó" $400 de una venta de $450: la app decía "Le faltan $50" pero dejaba guardar y
       anotaba "Pagó $450". Ahora, al confirmar la entrega, si lo que le dio es menos que lo que se cobra en efectivo, pregunta:
       "¿Los $50 quedan fiados?". Sí = la venta queda pagada con lo que le dio y lo demás fiado; No = regresa para corregir. */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="entconf"]'); if (!b || !S.d || (S.role !== 'rep' && !S.arOn)) return;
  try {
    var k = entregaCalc(); if (!k || !k.c || !(k.efectivo > 0)) return;
    var con = num(S.d.con); if (!(con > 0) || con >= k.efectivo - 0.005) return;
    var fal = r2(k.efectivo - con);
    e.preventDefault(); e.stopImmediatePropagation();
    if (confirm('Te pagó ' + money(con) + ' y en efectivo son ' + money(k.efectivo) + '.\n\n¿Los ' + money(fal) + ' que faltan quedan fiados a ' + k.c.n + '?\n\nAceptar = sí, quedan fiados\nCancelar = no, voy a corregir')) {
      if (credBloq(k.c) || (k.c.rapida && !S.d.reg)) { alert(k.c.n + ' es solo de contado: no se le puede fiar. Cobra los ' + money(fal) + ' que faltan o cambia lo que le dejas.'); render(); return; }
      S.d.mode = 'parte'; S.d.pago = String(r2(Math.max(0, k.pago - fal))); S.d.con = '';
      toast(money(fal) + ' quedan fiados a ' + k.c.n); render();
      setTimeout(function () { var bt = document.querySelector('[data-act="entconf"]'); if (bt) bt.click(); }, 40);
    } else { render(); }
  } catch (er) { console.error('88', er); }
}, true);

/* 89) (1214 #1-#4) Estadísticas contra Cuadre:
       - Los abonos cobrados en la bodega (S.cobros) no entraban en Estadísticas: ahora sí, igual que en el Cuadre.
       - "Gastos fijos de 24 días": contaba solo los días con movimiento. Ahora cuenta los días del periodo (el mes completo, o hasta hoy
         si es el mes en curso), igual que el Cuadre.
       - "Compras (fruta)" era el costo de lo vendido: ahora dice "Costo de la fruta vendida". */
var _h82_86 = hist82;
hist82 = function () {
  var L = _h82_86.apply(this, arguments);
  try {
    var by = {}; L.forEach(function (r) { by[r.d] = r; });
    (S.cobros || []).forEach(function (x) {
      if (!x || !x.f || +x.c === 0 || x.n === 'viaje' || x.n === 'Venta local' || x.f > iso(TODAY)) return;
      var r = by[x.f]; if (!r) { r = by[x.f] = { d: x.f, R: 0, M: 0, iR: 0, iM: 0, gR: 0, gM: 0, gc: 0, gk: 0, gv: 0, gm: 0, go: 0, mR: 0, mM: 0, mv: 0, cr: 0, ab: 0, pp: 0, ing: 0, gan: 0, gt: 0 }; L.push(r); }
      r.ab = Math.round(num(r.ab) + num(x.m));
    });
    L.sort(function (a, b) { return a.d < b.d ? -1 : a.d > b.d ? 1 : 0; });
  } catch (e) {}
  return L;
};
function diasAn86() {
  var an = S.an || {}, hoy = iso(TODAY);
  try {
    if (an.tipo === 'dia') return 1;
    if (an.tipo === 'semana') { var w = sem86(an.dia || hoy); return Math.max(0, Math.min(7, Math.round((dOf(hoy < w[1] ? hoy : w[1]) - dOf(w[0])) / 864e5) + 1)); }
    if (an.tipo === 'mes') { var y = +an.mes.slice(0, 4), m = +an.mes.slice(5, 7), dm = new Date(y, m, 0).getDate(); return an.mes === hoy.slice(0, 7) ? +hoy.slice(8, 10) : (an.mes > hoy.slice(0, 7) ? 0 : dm); }
    var yy = +an.anio; if (String(yy) === hoy.slice(0, 4)) { return Math.round((dOf(hoy) - new Date(yy, 0, 1)) / 864e5) + 1; } return (yy % 4 === 0 ? 366 : 365);
  } catch (e) { return 30; }
}
var _rsH86 = resumenHTML;
resumenHTML = function () {
  var rows = filtroRows(); if (!rows.length) return _rsH86.apply(this, arguments);
  var h = _rsH86.apply(this, arguments);
  try {
    var n = rows.length, dd = diasAn86(); if (!dd || dd === n) return h.replace('>Compras (fruta)<', '>Costo de la fruta vendida<');
    var fj0 = Math.round(fijoMes() * n / 30.4), fj1 = Math.round(fijoMes() * dd / 30.4), df = fj1 - fj0;
    h = h.replace('Gastos fijos de ' + n + ' días', 'Gastos fijos de ' + dd + ' días').replace('−' + money(fj0), '−' + money(fj1));
    var t = { ing: 0, gan: 0, gt: 0, mv: 0, cr: 0, ab: 0, pp: 0 }; rows.forEach(function (r) { for (var k in t) t[k] += num(r[k]); });
    var c0 = t.gan - t.gt - t.mv - fj0, c1 = c0 - df, e0 = c0 - t.cr + t.ab + t.pp, e1 = e0 - df;
    h = h.replace(money(c0), money(c1)).replace(money(e0), money(e1));
    return h.replace('>Compras (fruta)<', '>Costo de la fruta vendida<');
  } catch (e) { return h; }
};

/* 90) (1214 #8) La meta decía "-459% de ganancia": si el mes va en pérdida, ahora dice "vas en pérdida". */
var _mL86 = metaLinea;
metaLinea = function () { var h = _mL86.apply(this, arguments); try { h = h.replace(/-\d+% de ganancia/, 'vas en pérdida'); } catch (e) {} return h; };

/* 91) (1914 #3, 1214 #8) Estadísticas abría en el año, mes o día de cuando se instaló (2027, enero...). Al abrir la app empieza en hoy. */
var AN86 = 0, AN86e = false;
var _rdAn86 = render;
render = function () {
  /* 166 (dueño 91 #9) se volvía a abrir en julio/febrero: corría una sola vez, antes de que llegaran los datos o la fecha. Ahora se pone en hoy cada vez que se entra a Estadísticas (y al cambiar el día). */
  try { var en = S.role === 'admin' && S.tab && S.tab.admin === 'estadisticas', k = typeof TODAY !== 'undefined' ? iso(TODAY) : ''; if (en && !AN86e) AN86 = 0; if (k && AN86 && AN86 !== k) AN86 = 0; AN86e = en; } catch (e) {}
  try { if (!AN86 && S.an && typeof TODAY !== 'undefined') { AN86 = iso(TODAY); var h = iso(TODAY); S.an.dia = h; /* 173 (dueño 94 #11) siempre hoy */ S.an.mes = h.slice(0, 7); S.an.anio = h.slice(0, 4); } } catch (e) {}
  return _rdAn86.apply(this, arguments);
};

/* 92) (2024 #2) Un precio escrito a medias ya se cobraba: el dueño escribió $280, tocó "Usar estos precios hoy", salió la ventana de
       mayoreo y la cerró con ×. El precio no quedó confirmado pero ya valía $280 para el chofer. Ahora, si se cierra esa ventana sin
       guardar, el precio regresa al último confirmado y se avisa que no quedó fijo. */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="may71x"]'); if (!b || S.role !== 'admin') return;
  try {
    var x = S.may71; if (!x || x.sig !== 'precioconf' || !S.precio || S.precio.conf === iso(TODAY)) return;
    var H = (S.precio.hist || []).filter(function (h) { return h && h.f < iso(TODAY); }), u = H[H.length - 1];
    if (u && (num(u.R) !== num(S.precio.R) || num(u.M) !== num(S.precio.M))) { S.precio.R = num(u.R); S.precio.M = num(u.M); }
    setTimeout(function () { try { alert('El precio de hoy NO quedó fijo: se siguen cobrando ' + money(num(S.precio.R)) + ' la caja y ' + money(num(S.precio.M)) + ' el kilo (el último confirmado).\n\nPara cambiarlo, escribe el precio y toca "Usar estos precios hoy" y guarda el mayoreo.'); } catch (er) {} }, 30);
  } catch (er) {}
}, true);

/* 93) (0106 #2, 2024 #1) "Todo cuadra ✓ · Recibiste $54" no decía lo que no fue efectivo: $450 por transferencia y $450 fiados.
       Ahora, en el último paso de recibir el cierre, sale "Además (no es efectivo)": transferencias, tarjeta, fiado y abonos del día,
       con cliente y monto. El aviso de "se fue SIN ticket" ya dice cuánto abonó y cuánto debía. */
function rcNoEfe86() {
  var L = S.log || [], tr = [], tj = [], fi = [], ab = [];
  L.forEach(function (l) {
    if (!l || l.anul) return; var c = cl(l.c), n = c ? c.n : 'Cliente';
    if (num(l.trans) > 0) tr.push([n, num(l.trans)]); if (num(l.tarj) > 0) tj.push([n, num(l.tarj)]);
    var f = r2(num(l.total) - num(l.pago)); if (f > 0.005) fi.push([n, f]);
    if (num(l.abono) > 0) ab.push([n, num(l.abono), 0]);
  });
  var row = function (t, A, x) { if (!A.length) return ''; return '<div style="margin-top:6px"><b>' + t + ': ' + money(sum(A, function (a) { return a[1]; })) + '</b>' + A.map(function (a) { return '<div class="lbl">' + esc(a[0]) + ' · ' + money(a[1]) + '</div>'; }).join('') + '</div>'; };
  var h = row('Por transferencia', tr) + row('Con tarjeta', tj) + row('Fiado', fi) + row('Abonos a deudas', ab, 1);
  return h ? '<div class="card note" data-x="rcne86" style="padding:10px 12px;margin-top:8px"><b>Además (no es efectivo)</b>' + h + '</div>' : '';
}
var _rcH86 = rcHTML;
rcHTML = function () {
  var h = _rcH86.apply(this, arguments);
  try { if (h && S.rcv && S.rcv.p === 3 && h.indexOf('data-x="rcne86"') < 0) { var x = rcNoEfe86(); if (x) { var i = h.indexOf('<div style="margin-top:auto'); h = i > 0 ? h.slice(0, i) + x + h.slice(i) : h + x; } } } catch (e) {}
  return h;
};

/* 94) (0841 #1, 0716) Pasarse del límite de crédito no dejaba guardar y no había cómo pedir permiso. Ahora sale "Pedir permiso al
       administrador" (el mismo permiso de fiar que ya existe). Si el dueño dice que sí, hoy se le puede fiar arriba del límite. */
var _eC86l = entregaCalc;
entregaCalc = function () {
  var k = _eC86l.apply(this, arguments);
  try { if (k && k.c && k.sobreLim && (S.permOk || {})[k.c.id] === iso(TODAY)) { k.sobreLim = false; k.limPerm86 = true; } } catch (e) {}
  return k;
};
var _rdLm86 = render;
render = function () {
  var r = _rdLm86.apply(this, arguments);
  try {
    if (S.role !== 'rep' || !S.d) return r;
    var k = entregaCalc(); if (!k || !k.c || !k.sobreLim) return r;
    var el = Array.prototype.filter.call(document.querySelectorAll('main .neg[role="alert"]'), function (z) { return /pasaría su límite de crédito/.test(z.textContent); })[0];
    if (!el || el.querySelector('[data-act="permpide"]')) return r;
    var pend = (S.permisos || []).some(function (x) { return +x.c === +k.c.id && x.est === 'pend' && x.f === iso(TODAY); });
    var no = (S.permisos || []).some(function (x) { return +x.c === +k.c.id && x.est === 'no' && x.f === iso(TODAY); });
    var d = document.createElement('div'); d.style.marginTop = '6px';
    d.innerHTML = pend ? '<div class="lbl">Ya le pediste permiso al administrador: espera su respuesta.</div>' : no ? '<div class="lbl">El administrador dijo que no se le fíe hoy.</div>' : '<button class="btn sm sec" style="min-height:48px" data-act="permpide" data-id="' + k.c.id + '">Pedir permiso al administrador</button>';
    el.appendChild(d);
  } catch (e) {}
  return r;
};

/* 95) (2024 #5) El cierre del dueño ya recibido seguía "sin recibir" en la guía ("faltan 2 cierres"): la recepción se guardaba en
       S.cierreReg/S.recep y la guía lo lee de su ruta guardada. Ahora se copia a su ruta guardada en cuanto se recibe. No mueve dinero. */
function admRec86() {
  try {
    if (typeof ADM85 === 'undefined' || !adm86(ADM85)) return;
    var o = adm86Pack(); if (!o) return;
    if (S.cierreReg != null && o.cierreReg == null && o.cierre && o.cierre.sent) { o.cierreReg = S.cierreReg; if (S.recep) o.recep = S.recep; if (S.arSt && S.arSt !== o) { S.arSt.cierreReg = S.cierreReg; if (S.recep) S.arSt.recep = S.recep; } }
  } catch (e) {}
}
var _rdAR86 = render;
render = function () { admRec86(); return _rdAR86.apply(this, arguments); };

/* 96) (2024 #6) Cuando el dueño reparte, los textos del chofer le decían "Avísale al administrador" y "el administrador te lo puede
       reabrir": él es el administrador. Se cambian solo en su pantalla. */
var _rdTx86 = render;
render = function () {
  var r = _rdTx86.apply(this, arguments);
  try {
    if (S.role !== 'rep' || typeof admRep85 !== 'function' || !admRep85() || +S.chofHoy !== +ADM85) return r;
    var m = document.querySelector('main') || document.body, w = document.createTreeWalker(m, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) {
      var t = n.nodeValue; if (!/administrador/.test(t)) continue;
      n.nodeValue = t.replace(/Si te equivocaste, el administrador te lo puede reabrir\./g, 'Si te equivocaste, lo reabres tú desde tu vista de administrador.')
        .replace(/Avísale al administrador para que revise/g, 'Revisa tú').replace(/Avísale al administrador\./g, 'Anótalo para revisarlo como administrador.');
    }
  } catch (e) {}
  return r;
};

/* 97) (2024 #7, 1929 #3) Con la letra grande del celular, renglones que se salían del cuadro y el "quitar" chiquito (45×28).
       Los renglones ya pueden partir el texto, el monto no se corta y los botones de texto miden por lo menos 44×44. */
(function () { try { var st = document.createElement('style'); st.textContent = [
  '.row>span:first-child,.row>.grow{min-width:0;overflow-wrap:anywhere}',
  '.row>b:last-child,.row>.mid:last-child{flex:0 1 auto;min-width:0;text-align:right;overflow-wrap:normal}',
  'button.link{min-width:44px;min-height:44px;padding:6px 8px}',
  '.card{max-width:100%;overflow-wrap:anywhere}' + '.pop68 .cu>div:not(.ic){min-width:0;flex:1 1 auto;overflow-wrap:break-word}[role="dialog"]{max-width:100%;box-sizing:border-box}[role="dialog"] b,[role="dialog"] span,[role="dialog"] div{overflow-wrap:break-word}@media (max-width:360px){.pop68 .cu .ic{width:44px;height:44px}.pop68 .cu .ic svg{width:26px;height:26px}.pop68 .cu{gap:10px;padding:12px}}'
].join('\n'); document.head.appendChild(st); } catch (e) {} })();

/* 98) (0328 #4) Al pagar preguntaba "¿faltó?" el día que el chofer trabajó como encargado (no tuvo ruta, pero no faltó). */
function encHoy86(id, f) {
  try {
    var P = S.vacPlan; if (P && +P.ch === +id && f >= P.desde && f <= P.hasta) return true;
    /* 131) (1423 #1) el día que hizo un viaje de carga también trabajó: no es falta */
    var ch = (S.choferes || []).filter(function (x) { return +x.id === +id; })[0];
    if (ch && (S.vjHist || []).some(function (x) { return x && (x.quien === ch.n || +x.quien === +id || +x.ch === +id) && String(x.f || '').slice(0, 10) === f; })) return true;
    if ((S.cargas || []).some(function (c) { return c && c.vw && (+c.vw.quien === +id || (ch && c.vw.quien === ch.n)) && String(c.fecha || '').slice(0, 10) === f; })) return true;
    var E = S.enc; if (E && +E.ch === +id && (!E.desde || f >= E.desde) && (!E.hasta || f <= E.hasta)) return true;
    if ((S.encHist86 || []).some(function (x) { return x && +x.ch === +id && f >= x.desde && f <= x.hasta; })) return true;
  } catch (e) {}
  return false;
}
var _fP86 = faltaPreg118;
faltaPreg118 = function () { var L = _fP86.apply(this, arguments) || []; var hoy = iso(TODAY); return L.filter(function (c) { return !encHoy86(c.id, hoy); }); };

/* los días que alguien fue encargado se guardan (S.enc se reemplaza en las siguientes vacaciones) */
try { if (NB_SH.indexOf('encHist86') < 0) NB_SH.push('encHist86'); } catch (e) {}
function encGuarda86() {
  try {
    var E = S.enc; if (!E || E.ch == null || !E.desde) return;
    S.encHist86 = S.encHist86 || [];
    var x = S.encHist86.filter(function (z) { return +z.ch === +E.ch && z.desde === E.desde; })[0];
    var h = E.hasta || E.desde;
    if (!x) S.encHist86.push({ ch: +E.ch, desde: E.desde, hasta: h }); else if (x.hasta !== h) x.hasta = h;
  } catch (e) {}
}
var _rdEH86 = render;
render = function () { encGuarda86(); return _rdEH86.apply(this, arguments); };
var _sR86e = sinRuta86;
sinRuta86 = function (c) { var L = _sR86e.apply(this, arguments) || []; return L.filter(function (f) { return !encHoy86(c.id, f); }); };

/* 99) (0328 #6) Con dos vueltas, "Recorrió 20 km y la ruta era de ~8 km" comparaba las dos vueltas contra una sola: aviso falso.
       Ahora, si hubo otra vuelta, se espera el doble (ida y regreso a la bodega dos veces) y lo dice. */
var _km86 = km154;
km154 = function (c) {
  var k = _km86.apply(this, arguments);
  try {
    if (!k || !(S.stops || []).some(function (s) { return s && s.v2; })) return k;
    var esp = Math.round(k.esp * 2), rec = k.rec;
    var t = rec > esp * 1.3 && rec - esp >= 10 ? 'mas' : (rec <= esp * 0.5 ? 'menos' : '');
    return { rec: rec, esp: esp, src: k.src + ', 2 vueltas', t: t, dif: Math.round(rec - esp) };
  } catch (e) { return k; }
};

/* 100) (0328 #5, 0841 #2) Avisos urgentes de fruta mala que no trajo seguían saliendo aunque ese faltante ya se cobró. Ahora se
        quitan solos cuando el faltante ya no está pendiente (se pagó o se anuló). El faltante y el historial no cambian. */
function fmVivo86(t) {
  var m = /^URGENTE: (.+?) no trajo (\d+) cajas con fruta mala del cambio a cliente · se le anotó faltante de (.+)$/.exec(t || ''); if (!m) return true;
  var ch = (S.choferes || []).filter(function (c) { return c && c.n === m[1]; })[0]; if (!ch) return true;
  return (S.faltantes || []).some(function (f) { return f && f.fm66 && +f.ch === +ch.id && f.pend && money(num(f.m)) === m[3]; });
}
var _av86fm = avisos;
avisos = function () { var a = _av86fm.apply(this, arguments); try { a = a.filter(function (x) { return typeof x !== 'string' || fmVivo86(x); }); } catch (e) {} return a; };

/* 101) (0422 encargado #3) El encargado tocaba "Borrar" en un gasto, escribía el motivo y hasta el final le decía que no puede.
         Ahora le avisa al tocar el botón, antes de pedir el motivo. */
var _aP86 = anularPide;
anularPide = function (tipo) {
  try { if (tipo === 'g' && S.role === 'admin' && typeof enc83 === 'function' && enc83()) { toast('El encargado no puede anular gastos. Pídeselo al dueño.'); return; } } catch (e) {}
  return _aP86.apply(this, arguments);
};

/* 102) (0859 #4) El estado de cuenta del proveedor no cuadraba: cargas $21,100 menos pagos listados $18,000 daba $3,100, pero el
        saldo decía $2,540.43. Lo pagado al registrar la carga (sin renglón de pago) no salía en la lista. Ahora sale como
        "pagado al registrar la carga", y lo que se comparte por WhatsApp también lo trae. No cambia ningún saldo. */
function provSuelto86(n) {
  var L = [];
  try {
    (S.cargas || []).forEach(function (c) {
      var x = provDeCarga(c, n); if (!x) return;
      var lis = sum((c.pagos || []).filter(function (p) { return p.prov === n; }), function (p) { return num(p.m); });
      var d = r2(num(x.pag) - lis); if (d > 0.005) L.push({ f: c.fecha, m: d });
    });
  } catch (e) {}
  return L;
}
var _pE86 = provEstadoHTML;
provEstadoHTML = function (n) {
  var h = _pE86.apply(this, arguments);
  try {
    var L = provSuelto86(n); if (!h || !L.length || h.indexOf('data-x="psu86"') > -1) return h;
    var add = '<div class="lbl" data-x="psu86" style="margin-top:6px"><b>Pagado al registrar la carga</b></div>' + L.slice().reverse().map(function (p) { return rw(fmtF(p.f), money(p.m)); }).join('');
    var k = '<div class="row" style="min-height:48px"><b>Saldo</b>', i = h.indexOf(k);
    return i > -1 ? h.slice(0, i) + add + h.slice(i) : h;
  } catch (e) { return h; }
};
var _pT86 = provEdoTxt;
provEdoTxt = function (n) {
  var t = _pT86.apply(this, arguments);
  try { var L = provSuelto86(n); if (L.length) t += '\nPagado al registrar la carga: ' + L.map(function (p) { return fmtF(p.f) + ' ' + money(p.m); }).join(', '); } catch (e) {}
  return t;
};

/* 103) (0859 #11) Estadísticas → Gastos → "Registrado hoy" sumaba todo el historial (sueldos $6,223.78, mensualidad $12,160).
        Ahora solo cuenta los gastos con fecha de hoy y que no están anulados. */
var _rdRH86 = render;
render = function () {
  var r = _rdRH86.apply(this, arguments);
  try {
    if (S.role !== 'admin') return r;
    var t = Array.prototype.filter.call(document.querySelectorAll('main .card'), function (c) { var b = c.querySelector('b'); return b && b.textContent === 'Registrado hoy' && !c.dataset.rh86; })[0];
    if (!t) return r;
    var hoy = iso(TODAY), o = {};
    (S.gastos || []).forEach(function (g) { if (g && !g.anul && !g.tmp && (g.f || g.f82) === hoy) o[g.t] = r2((o[g.t] || 0) + num(g.m)); });
    var btn = t.querySelector('button'), ks = Object.keys(o);
    t.dataset.rh86 = 1;
    t.innerHTML = '<b>Registrado hoy</b>' + (ks.length ? ks.map(function (k) { return rw(esc(k), money(o[k])); }).join('') : '<div class="lbl">Todavía no hay gastos nuevos hoy.</div>');
    if (btn) t.appendChild(btn);
  } catch (e) {}
  return r;
};

/* 104) (0859 #13) Compras: "Más barato $0.00" y "Última compra $0.00" salían por cargas sin precio. Ya no se cuentan las que no
        tienen precio. */
var _sC86 = serieCompras;
serieCompras = function () {
  var o = _sC86.apply(this, arguments) || {};
  try { Object.keys(o).forEach(function (k) { o[k] = (o[k] || []).filter(function (x) { return x && num(x.p) > 0.005; }); if (!o[k].length) delete o[k]; }); } catch (e) {}
  return o;
};

/* 105) (0859 #15) "Plan Samsung A15 de reparto (undefined)" en Gastos fijos, y cobraba un mes antes del alta del celular. Ahora el
        nombre no trae "(undefined)" y el gasto fijo empieza el día que se dio de alta (como los gastos fijos nuevos). */
var _bF86 = bienFijo;
bienFijo = function (b) {
  var r = _bF86.apply(this, arguments);
  try {
    var f = (S.fijos || []).filter(function (x) { return x && b && x.bien === b.id; })[0];
    if (f) { f.n = String(f.n || '').replace(/ \((undefined|null|)\)$/, ''); if (!f.alta74 && !f.pag) f.alta74 = (b.fecha && fechaOk118(b.fecha) ? b.fecha : iso(TODAY)); }
  } catch (e) {}
  return r;
};

/* 106) (0859 #16) "✓ Todo al día" salía en vehículos sin seguro, sin tarjeta de circulación ni verificación anotados, y en la
        Tornado que sí debía verificar ("Le toca verificar a …" no empieza con el nombre y no se veía en su tarjeta). */
function vehFalta86(v) {
  var L = []; try {
    if (!v || v.baja) return L;
    if (!v.segVence) L.push('Falta anotar el seguro');
    if (!v.tcVence) L.push('Falta anotar la tarjeta de circulación');
  } catch (e) {} return L;
}
var _vA86 = vehAvisos43;
vehAvisos43 = function (v) {
  var A = _vA86.apply(this, arguments) || [];
  try {
    var ya = A.map(function (x) { return x.t; });
    (avisos() || []).forEach(function (x) { if (typeof x === 'string' && x.indexOf(v.n) > 0 && /verific/i.test(x)) { var t = x.replace(/^URGENTE: /, ''); if (ya.indexOf(t) < 0) A.push({ t: t, c: /URGENTE/.test(x) ? 'r' : 'a' }); } });
    vehFalta86(v).forEach(function (t) { A.push({ t: t, c: 'a' }); });
    A.sort(function (a, b) { return 'rab'.indexOf(a.c) - 'rab'.indexOf(b.c); });
  } catch (e) {}
  return A;
};
var _fV86 = fiVeh;
fiVeh = function (f) {
  var h = _fV86.apply(this, arguments);
  try {
    var k = '<div class="lbl" style="color:var(--accent);font-weight:700;margin-bottom:6px">✓ Todo al día</div>';
    if (h.indexOf(k) < 0) return h;
    var v = (S.veh || []).filter(function (x) { return x.id === f.id; })[0], L = vehFalta86(v); if (!L.length) return h;
    return h.replace(k, '<div class="lbl neg" style="margin-bottom:6px">⚠ ' + esc(L.join(' · ')) + '</div>');
  } catch (e) { return h; }
};

/* 107) (0859 #17) Bienes no tenía depreciación: "Vale hoy" se escribía a mano y no cambiaba. Si no se escribió, ahora se calcula
        solo con lo que costó y los años que tiene (celulares 3 años, lo demás 5; nunca menos del 10% de lo que costó) y dice
        "aprox.". Si el dueño escribe "Vale hoy", se respeta ese número. */
function vida86(b) { return b && b.tipo === 'tel' ? 3 : 5; }
function valAuto86(b) {
  try {
    if (!b || num(b.valor) > 0 || !(num(b.costo) > 0) || !b.f || !fechaOk118(b.f)) return null;
    var an = Math.max(0, (TODAY - dOf(b.f)) / (365.25 * 864e5)), c = num(b.costo);
    return r2(Math.max(c * 0.1, c * (1 - an / vida86(b))));
  } catch (e) { return null; }
}
function valB86(b) { var a = valAuto86(b); return a == null ? money(num(b.valor)) : money(a) + ' <span class="lbl">aprox.</span>'; }
var _bV86 = bienesValor;
bienesValor = function () {
  var t = _bV86.apply(this, arguments);
  try { (S.bienes || []).forEach(function (b) { if (b.est === 'Dado de baja' || b.est === 'Perdido') return; var a = valAuto86(b); if (a != null) t += a; }); } catch (e) {}
  return t;
};

/* 108) (0859 #18) Clientes: la ficha no enseñaba el historial de compras y decía "Sin historial" a quien sí compraba de contado.
        Ahora la pestaña "Visitas" trae sus últimas 15 compras (fecha, cajas, kilos, total y cuánto pagó), y quien compra de contado
        sin nunca fiar dice "Paga de contado". */
function compCli86(id) {
  var L = [];
  try {
    (S.rutasHist || []).forEach(function (e) { (e && e.log || []).forEach(function (l) { if (l && !l.anul && +l.c === +id) L.push({ f: e.f, l: l }); }); });
    (S.log || []).forEach(function (l) { if (l && !l.anul && +l.c === +id) L.push({ f: iso(TODAY), l: l }); });
  } catch (e) {}
  return L.sort(function (a, b) { return a.f < b.f ? 1 : -1; }).slice(0, 15);
}
var _fC86 = fiCli;
fiCli = function (f) {
  var h = _fC86.apply(this, arguments);
  try {
    if ((S.fiTab || {})[f.t + ':' + f.id] !== 'vis' || h.indexOf('data-x="comp86"') > -1) return h;
    var L = compCli86(f.id);
    var add = '<div class="card" data-x="comp86"><b>Últimas compras</b>' + (L.length ? L.map(function (x) { var l = x.l, q = [num(l.R) ? num(l.R) + ' caja' + (num(l.R) === 1 ? '' : 's') : '', num(l.M) ? num(l.M) + ' kg' : ''].filter(Boolean).join(' · '); return rw(fCorta91(x.f) + (q ? '<br><span class="lbl">' + q + '</span>' : ''), money(num(l.total)) + (num(l.total) - num(l.pago) > 0.005 ? '<br><span class="lbl neg">fió ' + money(r2(num(l.total) - num(l.pago))) + '</span>' : '')); }).join('') : '<div class="lbl">Todavía no hay compras guardadas.</div>') + '</div>';
    var i = h.lastIndexOf('</div></div>');
    return i > 0 ? h.slice(0, i) + add + h.slice(i) : h + add;
  } catch (e) { return h; }
};
var _tP86 = tagPago;
tagPago = function (c) {
  var t = _tP86.apply(this, arguments);
  try { if (t === 'Sin historial' && c && (num(c.compras) > 0 || c.ult)) return 'Paga de contado'; } catch (e) {}
  return t;
};

/* 109) (0859 #18, 0841 #2) Avisos de deudas que el cliente ya pagó seguían en la lista (uno de "$0"). Los de "pasó su límite de
        crédito" y "quedó con deuda" se quitan solos cuando ese cliente ya no debe. */
function credVivo86(t) {
  try {
    if (typeof t !== 'string') return true;
    if (/ debe \$0(\.00)?\b/.test(t) && /límite de crédito|quedó con deuda/.test(t)) return false;
    var m = /^(?:URGENTE: )?(.+?) (pasó su límite de crédito|quedó con deuda de )/.exec(t); if (!m) return true;
    var c = (S.cli || []).filter(function (x) { return x && x.n === m[1]; })[0]; if (!c) return true;
    return num(c.cred) > 0.005;
  } catch (e) { return true; }
}
var _av86cr = avisos;
avisos = function () { var a = _av86cr.apply(this, arguments); try { a = a.filter(credVivo86); } catch (e) {} return a; };

/* 110) (0912 #7, 0357) Cierre de caja con faltante: se registraba, pero la caja seguía en lo esperado y no preguntaba por qué; el
        mismo faltante salía en el siguiente cierre. Ahora pregunta qué pasó y, si el dueño quiere, ajusta la caja a lo contado con
        un movimiento "Ajuste de caja" (con quién, cuándo y por qué). No se borra nada. */
try { if (NB_SH.indexOf('cajaAj86') < 0) NB_SH.push('cajaAj86'); } catch (e) {}
var _cE86aj = cajaEsp;
cajaEsp = function () { return _cE86aj.apply(this, arguments) + sum(S.cajaAj86 || [], function (x) { return num(x.m); }); };
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="cajacierre"],[data-act="confok"]'); if (!b || S.role !== 'admin') return;
  if (b.dataset.act === 'confok' && !(S.confirm && S.confirm.ds && S.confirm.ds.act === 'cajacierre')) return;
  var n0 = (S.cajaCierres || []).length;
  setTimeout(function () {
    try {
      var x = (S.cajaCierres || [])[(S.cajaCierres || []).length - 1]; if ((S.cajaCierres || []).length <= n0 || !x || Math.abs(num(x.dif)) < 0.5) return;
      S.cajaAjPend86 = { i: S.cajaCierres.length - 1, dif: r2(num(x.dif)) };
      var fal = x.dif < 0, m = money(Math.abs(x.dif));
      abrirModal(fal ? 'Faltan ' + m + ' en la caja' : 'Sobran ' + m + ' en la caja',
        '<div style="font-size:16px">¿Qué pasó?</div><div class="lbl" style="margin-top:4px">Si se te olvidó anotar un gasto o un cobro, anótalo y vuelve a contar. Si no sabes, puedes dejar la caja como la contaste: queda anotado.</div>',
        [[fal ? 'Dejar la caja en lo que conté (se anota el faltante)' : 'Dejar la caja en lo que conté', 'cajaaj86'], ['Se me olvidó anotar algo', 'modalok']]);
      render();
    } catch (er) {}
  }, 0);
}, true);
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="cajaaj86"]'); if (!b) return;
  e.preventDefault(); e.stopImmediatePropagation();
  var P = S.cajaAjPend86; S.modal = null; S.cajaAjPend86 = null; if (!P) { render(); return; }
  var mot = ''; try { mot = window.__pnTest ? 'prueba' : (prompt('¿Por qué crees que ' + (P.dif < 0 ? 'faltó' : 'sobró') + '? (opcional)') || ''); } catch (er) {}
  S.cajaAj86 = S.cajaAj86 || []; S.cajaAj86.push({ f: iso(TODAY), h: hhmm(), m: P.dif, q: quien(), mot: mot });
  S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: 'Ajuste de caja: ' + (P.dif < 0 ? 'faltaron ' : 'sobraron ') + money(Math.abs(P.dif)) + (mot ? ' (' + mot + ')' : '') });
  toast('La caja quedó en lo que contaste'); render();
}, true);

/* 111) (0912 #8, #9) Maduración: el clima y el método no contaban (siempre las mismas horas), "cada lote registrado afina este
        cálculo" no se cumplía y aceptaba 60 °C. Ahora:
        - con carburo madura en menos horas que sin carburo; con frío o lluvia tarda más, con sol un poco menos;
        - con 3 o más lotes ya maduros, la app compara lo que estimó con lo que tardó de verdad y ajusta;
        - la temperatura se toma entre 5 y 45 °C. */
function madAj86(prod) {
  try {
    var L = (S.lotes || []).filter(function (l) { return l && l.listo && l.prod === prod && num(l.h) > 0 && num(l.est) > 0; }).slice(-10);
    if (L.length < 3) return 1;
    var r = L.map(function (l) { return num(l.h) / num(l.est); }).sort(function (a, b) { return a - b; });
    return Math.max(0.6, Math.min(1.6, r[Math.floor(r.length / 2)]));
  } catch (e) { return 1; }
}
var _eF86 = estFor;
estFor = function (prod, t, clima, met) {
  var tt = Math.max(5, Math.min(45, num(t)));
  var h = _eF86.call(this, prod, tt);
  try {
    var f = S.lf || {}; clima = clima || f.clima; met = met || f.met || 'Carburo';
    var kc = { 'Soleado': 0.9, 'Nublado': 1, 'Lluvia': 1.1, 'Frío': 1.2 }[clima] || 1, km = met === 'Sin carburo' ? 1.35 : 1;
    h = Math.max(6, Math.round(h * kc * km * madAj86(prod)));
  } catch (e) {}
  return h;
};

/* 112) (0912 #13) Un empleado sin sueldo puesto decía "Fijo semanal · A pagar $0" sin avisar que faltaba ponerlo. Ahora en su
        tarjeta de Personal dice "⚠️ Falta poner cuánto gana". */
function szFalta86(c) {
  try { var z = c && c.sz; if (!z || z.tipo === 'ninguno') return false; if (z.tipo === 'semana') return !(num(z.monto) > 0); if (z.tipo === 'dia') return !(num(z.porDia) > 0); if (z.tipo === 'base') return !(num(z.base) > 0) && !(num(z.comC) > 0) && !(num(z.comK) > 0); } catch (e) {}
  return false;
}
var _rdSz86 = render;
render = function () {
  var r = _rdSz86.apply(this, arguments);
  try {
    if (S.role !== 'admin') return r;
    Array.prototype.forEach.call(document.querySelectorAll('main [data-act="szopen"]'), function (bt) {
      var c = (S.choferes || []).filter(function (x) { return String(x.id) === String(bt.dataset.id); })[0];
      if (!c || !szFalta86(c) || bt.querySelector('[data-x="szf86"]')) return;
      var g = bt.querySelector('.grow') || bt; var s = document.createElement('span'); s.dataset.x = 'szf86'; s.className = 'neg'; s.style.cssText = 'display:block;font-weight:800;font-size:14px';
      s.textContent = '⚠️ Falta poner cuánto gana'; g.appendChild(s);
    });
  } catch (e) {}
  return r;
};

/* 113) (0912 #15) Daba vacaciones a quien todavía no cumple un año, sin avisar. Ahora pregunta antes: por ley todavía no le tocan;
         si el dueño quiere dárselas de todos modos, se guardan. Si ya no le quedan días, también lo dice. */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="falta118"]'); if (!b || b.dataset.t === 'falta' || S.role !== 'admin') return;
  try {
    var c = chById118(b.dataset.id); if (!c) return; var v = vacInfo118(c); if (!v) return;
    var msg = v.a < 1 ? c.n + ' todavía no cumple un año: por ley sus primeras vacaciones son al ' + fLarga118(v.prox) + '.' : (v.queda <= 0 ? c.n + ' ya tomó sus ' + v.tiene + ' días de vacaciones de este año.' : '');
    if (!msg) return;
    if (!confirm(msg + '\n\n¿Darle este día de vacaciones de todos modos? (se le paga)')) { e.preventDefault(); e.stopImmediatePropagation(); toast('No se guardó'); }
  } catch (er) {}
}, true);

/* 114) (0912 #16) "Ya lo compré" copiaba los datos de otro vehículo: a una moto le ponía tanque de 80 L y 105 km/h. Si el nombre dice
         moto, se ponen 15 L y 80 km/h; en cualquier caso, al dueño le queda un aviso para revisar el tanque y la velocidad. */
var _sCo86 = simCompre;
simCompre = function () {
  var n0 = (S.veh || []).length, ids = (S.veh || []).map(function (v) { return v.id; });
  var r = _sCo86.apply(this, arguments);
  try {
    (S.veh || []).filter(function (v) { return ids.indexOf(v.id) < 0; }).forEach(function (v) {
      if (/moto|italika|scooter/i.test(v.n || '')) { v.capL = 15; v.vmax = 80; }
      S.avPrecio = S.avPrecio || []; S.avPrecio.push(v.n + ': revisa el tamaño del tanque (' + num(v.capL) + ' L) y la velocidad (' + num(v.vmax) + ' km/h) en Vehículos → Datos.');
    });
  } catch (e) {}
  return r;
};

/* 115) (0912 #17) Modo oscuro: "Ir ›", "cerrar ▲", los botones escogidos (Clientes, Todos, Hoy) y algunos rojos y cafés casi no se
         leían (contraste de 1.9 a 2.6). En modo oscuro el texto sobre verde va oscuro y los rojos y cafés usan los colores claros. */
(function () { try { var st = document.createElement('style'); st.textContent = '@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .ir88,'
  + ':root:not([data-theme="light"]) [aria-pressed="true"],:root:not([data-theme="light"]) [aria-pressed="true"] *{color:var(--accent-ink)!important}'
  + ':root:not([data-theme="light"]) .hd92 .go,:root:not([data-theme="light"]) .go{color:var(--orange)!important}'
  + ':root:not([data-theme="light"]) .pr92n,:root:not([data-theme="light"]) [style*="color:#991B1B"],:root:not([data-theme="light"]) [style*="color:#B91C1C"],:root:not([data-theme="light"]) [style*="color:#DC2626"]{color:var(--danger)!important}}';
  document.head.appendChild(st); } catch (e) {} })();

/* 116) (0859, checklist "Ganancias: semana") Estadísticas no tenía la semana (Cuadre sí). Ahora hay "Semana": de lunes a domingo, de la
         fecha que escojas. */
function sem86(d) { var x = dOf(d), w = (x.getDay() + 6) % 7, a = new Date(x.getTime() - w * 864e5); return [iso(a), iso(new Date(a.getTime() + 6 * 864e5))]; }
var _fR86 = filtroRows;
filtroRows = function () {
  var an = S.an || {};
  if (an.tipo === 'semana') { var w = sem86(an.dia || iso(TODAY)); return HIST.filter(function (r) { return r.d >= w[0] && r.d <= w[1]; }); }
  return _fR86.apply(this, arguments);
};
var _fC86c = filtroCtl;
filtroCtl = function () {
  var an = S.an || {}, sem = an.tipo === 'semana';
  if (sem) an.tipo = 'dia';
  var h = _fC86c.apply(this, arguments);
  if (sem) an.tipo = 'semana';
  try {
    h = h.replace('>Día</button>', '>Día</button><button data-act="antipo" data-p="semana" aria-pressed="' + sem + '">Semana</button>');
    if (sem) { h = h.replace('data-act="antipo" data-p="dia" aria-pressed="true"', 'data-act="antipo" data-p="dia" aria-pressed="false"'); var w = sem86(an.dia || iso(TODAY)); h = h.replace('<label for="andia">Fecha</label>', '<label for="andia">Semana del ' + fCorta91(w[0]) + ' al ' + fCorta91(w[1]) + '</label>'); }
  } catch (e) {}
  return h;
};
var _rdSm86 = render;
render = function () {
  var r = _rdSm86.apply(this, arguments);
  try {
    if (S.role !== 'admin') return r;
    Array.prototype.forEach.call(document.querySelectorAll('main [role="group"][aria-label="Filtro de fecha"]'), function (g) {
      if (g.querySelector('[data-p="semana"]')) return;
      var d = g.querySelector('[data-p="dia"]'); if (!d) return;
      var sem = (S.an || {}).tipo === 'semana', bt = document.createElement('button'); bt.dataset.act = 'antipo'; bt.dataset.p = 'semana'; bt.setAttribute('aria-pressed', String(sem)); bt.textContent = 'Semana'; d.after(bt);
      if (sem && !document.getElementById('andia')) {
        var w = sem86(S.an.dia || iso(TODAY)), f = document.createElement('div'); f.className = 'field';
        f.innerHTML = '<label for="andia">Semana del ' + fCorta91(w[0]) + ' al ' + fCorta91(w[1]) + '</label><input id="andia" type="date" data-bind="an.dia" value="' + esc(S.an.dia || iso(TODAY)) + '" style="width:160px">';
        g.after(f);
      }
    });
  } catch (e) {}
  return r;
};

/* 117) (1111 #1) Fruta verde de hace 147 días sin ningún aviso: la bodega decía 65 cajas y 3,270 kg verdes y el pronóstico las
         contaba. Ahora, si hay fruta verde y la última carga llegó hace más de 15 días, sale un aviso para contar la bodega. */
function verdeVieja86() {
  try {
    var I = S.inv || {}, R = num(I.verdes), M = num(I.kgVerde); if (!(R > 0 || M > 0)) return null;
    var f = (S.cargas || []).map(function (c) { return c && c.fecha; }).filter(function (x) { return x && fechaOk118(String(x).slice(0, 10)); }).sort().slice(-1)[0];
    if (!f) return null; var d = Math.round((TODAY - dOf(String(f).slice(0, 10))) / 864e5); if (d <= 15) return null;
    return { R: R, M: M, d: d };
  } catch (e) { return null; }
}
var _av86vv = avisos;
avisos = function () {
  var a = _av86vv.apply(this, arguments);
  try { if (S.role === 'admin') { var v = verdeVieja86(); if (v) a.push('Bodega: la app tiene ' + [v.R ? v.R + ' cajas de roatán' : '', v.M ? n65(v.M) + ' kg de macho' : ''].filter(Boolean).join(' y ') + ' verdes, y la última carga llegó hace ' + v.d + ' días. Cuenta la bodega para que el pronóstico no las cuente si ya no están.'); } } catch (e) {}
  return a;
};

/* 118) (1112 #1) Fruta mala: el cierre del chofer recordaba "Fruta mala que debes traer: 1 caja" pero dejaba mandar sin contestar.
         Ahora, al mandar el cierre, pregunta si la trae. Si dice que no, al dueño le llega URGENTE (al recibir se le pide contarla). */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="enviar"]'); if (!b || S.role !== 'rep' || !S.cierre || S.cierre.sent || S.cierre.fmOk86) return;
  try {
    var n = typeof fm66N === 'function' ? fm66N(S.chofHoy) : 0; if (!(n > 0)) return;
    var si = confirm('¿Traes en el camión las ' + n + ' caja' + (n === 1 ? '' : 's') + ' con fruta mala del cambio?\n\nAceptar = sí, las traigo\nCancelar = no las traigo');
    S.cierre.fmOk86 = si ? 'si' : 'no';
    if (!si) { S.avPrecio = S.avPrecio || []; S.avPrecio.push('URGENTE: ' + chofN(S.chofHoy) + ' dice que NO trae ' + n + ' caja' + (n === 1 ? '' : 's') + ' con fruta mala del cambio a cliente. Pregúntale qué pasó.'); }
  } catch (er) {}
}, true);

/* 119) (1112 #3) Bloqueado para fiar aunque en la misma entrega liquida lo que debía: El Jarocho debía $82 viejos, pagaba con
         "Liquidar" y seguía "solo de contado". Si en esta entrega abona todo lo que debía, ya no cuenta la deuda vieja para bloquear. */
var _cB86 = credBloq;
credBloq = function (c) {
  var r = _cB86.apply(this, arguments);
  try {
    if (!r || !c || !S.d || S.role !== 'rep' || !/deuda de hace|moroso|ya debe/.test(r)) return r;
    var st = S.stops && S.stops[S.cur]; if (!st || +st.c !== +c.id) return r;
    if (num(c.cred) > 0.005 && num(S.d.abono) >= num(c.cred) - 0.005) return '';
  } catch (e) {}
  return r;
};

/* 120) (1159 #1) El resumen de una carga nueva tomaba el precio de venta de la carga anterior ($280) en vez del precio de hoy ($450),
         y así decía "ganas $25 por caja". Ahora una carga nueva toma el precio de hoy. */
var _cmO86 = cmObj;
cmObj = function () {
  var o = _cmO86.apply(this, arguments);
  try { if (o && S.precio) { if (num(S.precio.R) > 0 && num(o.cajas) > 0) o.vCaja = num(S.precio.R); if (num(S.precio.M) > 0 && num(o.kgM) > 0) o.vKgM = num(S.precio.M); } } catch (e) {}
  return o;
};

/* 121) (1159 #5) Si la carga la trajo el proveedor o un flete, ya no pide "Falta: combustible del viaje": no hubo viaje propio. */
var _cmO86q = cmObj;
cmObj = function () {
  var o = _cmO86q.apply(this, arguments);
  try { var q = S.cm && S.cm.quien; if (o && (q === 'prov' || q === 'flete')) { o.quien86 = q; o.cv = o.cv || {}; o.cv.ok = true; o.cv.sin86 = 1; } } catch (e) {}
  return o;
};
var _cvL86 = cvListo;
cvListo = function (c) { try { if (c && (c.quien86 === 'prov' || c.quien86 === 'flete') && !faltaPk(c)) return true; } catch (e) {} return _cvL86.apply(this, arguments); };

/* 122) (1159 #8, 1201 #2) Si el chofer escribe más vacías de las que el cliente puede regresar, el número bajaba solo con un aviso que
         se iba en un segundo. Ahora queda escrito abajo del número por qué se bajó, y qué hacer si el cliente sí regresó cajas de más. */
var _t5A86 = tope5Aplica;
tope5Aplica = function (avisa) {
  var r = _t5A86.apply(this, arguments);
  try { if (r && S.d) { var t = tope5(S.d); S.d.tope86 = t ? tope5Txt(t) : ''; } } catch (e) {}
  return r;
};
var _rdT86 = render;
render = function () {
  var r = _rdT86.apply(this, arguments);
  try {
    if (S.role === 'rep' && S.d && S.d.tope86) {
      var el = document.getElementById('dV'); if (el && !document.getElementById('tope86')) {
        var box = el.closest('.field') || el.parentElement, n = document.createElement('div'); n.id = 'tope86'; n.className = 'lbl'; n.style.cssText = 'color:var(--danger);font-weight:700;margin-top:4px';
        n.textContent = 'Se bajó a ' + num(S.d.V) + '. ' + S.d.tope86 + '. Si el cliente te dio más cajas, anótalo en una nota para el administrador.';
        box.after(n);
      }
    }
  } catch (e) {}
  return r;
};

/* 123) (1159 #7, 1201 #3) Entrega empezada y la app se cerró antes de guardar: al volver salía en blanco y no avisaba. Ahora la app
         recuerda lo que el chofer iba escribiendo (en el celular) y, al volver a esa entrega, ofrece "Seguir donde te quedaste". */
var DR86 = 'pnDraft86';
var DR86S = String(Date.now()) + Math.random(); /* 178 (chofer 0017 #3) esta vez que se abrió la app */
function dr86Key() { try { var c = curCli(); return c ? iso(TODAY) + '|' + S.chofHoy + '|' + c.id : ''; } catch (e) { return ''; } }
function dr86Guarda() {
  try { if (S.role !== 'rep' || !S.tab || S.tab.rep !== 'entrega' || !S.d) return; var k = dr86Key(); if (!k) return;
    localStorage.setItem(DR86, JSON.stringify({ k: k, d: S.d, t: Date.now(), s: DR86S })); } catch (e) {}
}
function dr86Lee() { try { var x = JSON.parse(localStorage.getItem(DR86) || 'null'); return x && x.k === dr86Key() ? x : null; } catch (e) { return null; } }
function dr86Borra() { try { localStorage.removeItem(DR86); } catch (e) {} }
document.addEventListener('input', function () { setTimeout(dr86Guarda, 0); }, true);
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act]'); if (!b) return;
  var a = b.dataset.act;
  if (a === 'dr86si') { var x = dr86Lee(); if (x && x.d) { S.d = x.d; S.dr86No = dr86Key(); render(); toast('Listo: sigue donde te quedaste'); } e.stopImmediatePropagation(); return; }
  if (a === 'dr86no') { dr86Borra(); S.dr86No = dr86Key(); render(); e.stopImmediatePropagation(); return; }
  if (S.role === 'rep' && S.tab && S.tab.rep === 'entrega') setTimeout(dr86Guarda, 0);
}, true);
var _rdDr86 = render;
render = function () {
  var r = _rdDr86.apply(this, arguments);
  try {
    if (S.role !== 'rep' || !S.tab || S.tab.rep !== 'entrega' || !S.d || document.getElementById('dr86')) return r;
    var x = dr86Lee(); if (!x || S.dr86No === x.k) return r;
    if (JSON.stringify(x.d) === JSON.stringify(S.d)) { S.dr86No = x.k; return r; }
    if (Date.now() - num(x.t) < 4000) return r; /* lo que acaba de escribir en esta misma sesión */
    if (x.s === DR86S) return r; /* 178 · lo escrito desde que se abrió la app: no se cerró, solo cambió de paso */
    var m = document.querySelector('main'); if (!m) return r;
    var c = document.createElement('div'); c.id = 'dr86'; c.className = 'card alert'; c.style.cssText = 'padding:12px 14px';
    c.innerHTML = '<b>Esta entrega se quedó a medias</b><div style="font-size:15px">La app se cerró antes de guardar. Tenías: ' + num(x.d.R) + ' cajas de roatán, ' + num(x.d.M) + ' kg de macho' + (num(x.d.abono) ? ', abono ' + money(num(x.d.abono)) : '') + '.</div>'
      + '<div style="display:flex;gap:8px;margin-top:8px"><button class="btn" data-act="dr86si" style="min-height:52px">Seguir donde te quedaste</button><button class="btn ghost" data-act="dr86no" style="min-height:52px">Empezar de nuevo</button></div>';
    m.insertBefore(c, m.firstChild);
  } catch (e) {}
  return r;
};
/* al guardar la entrega se borra */
var _eG86d = typeof entGuardar === 'function' ? entGuardar : null;
window.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-act="confok"],[data-act="entok"],[data-act="guardar"]'); if (b && S.role === 'rep') setTimeout(function () { if (!S.tab || S.tab.rep !== 'entrega') dr86Borra(); }, 50); }, true);

/* 124) (1159 #9) En "¿Quién fue por la fruta?" el dueño salía dos veces: con su nombre y como "Yo". Se quita el botón con su nombre. */
var _rdQy86 = render;
render = function () {
  var r = _rdQy86.apply(this, arguments);
  try {
    if (S.role === 'admin' && document.querySelector('[data-act="cmset"][data-k="quien"][data-v="yo"]')) {
      var b = document.querySelector('[data-act="cmset"][data-k="quien"][data-v="' + ADM85 + '"]'); if (b && S.cm && S.cm.quien !== String(ADM85)) b.remove();
    }
  } catch (e) {}
  return r;
};

/* 125) (1159 #4, 1201 #1) Transferencia del chofer sin ninguna prueba, y "¿Guardar la entrega?" decía "Pagó $450" sin decir que fue
         transferencia. Ahora la ventana dice la forma de pago, y antes de guardar pide los últimos números del folio o la clave de
         rastreo del comprobante; queda anotado en la venta para que el dueño lo busque en su banco. */
function fp86() { var f = (S.d && S.d.forma) || 'efe'; return f; }
var _eR86 = entResumen;
entResumen = function () {
  var h = _eR86.apply(this, arguments);
  try {
    var f = fp86(); if (f === 'efe') return h;
    var k = entregaCalc(), t = f === 'trans' ? 'Por transferencia (todo)' : f === 'tarj' ? 'Con tarjeta (todo)' : 'Mixto: ' + money(num(document.getElementById('pmix') ? document.getElementById('pmix').value : S.d.mix)) + (S.d.mixT === 'tarj' ? ' con tarjeta' : ' por transferencia') + ', lo demás en efectivo';
    h = h.replace(rw('Pagó', money(k.pago) + (k.abono > 0 ? ' + abono ' + money(k.abono) : '')), rw('Pagó', money(k.pago) + (k.abono > 0 ? ' + abono ' + money(k.abono) : '')) + rw('Forma de pago', t));
  } catch (e) {}
  return h;
};
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="guardar"]'); if (!b || S.role !== 'rep' || !S.d) return;
  try {
    var f = fp86(); if (!(f === 'trans' || (f === 'mixto' && S.d.mixT !== 'tarj'))) return; if (S.d.folio86) return;
    var v = window.__pnTest ? (window.__folio86 || '1234') : prompt('¿Cuáles son los últimos 4 números del folio o de la clave de rastreo del comprobante?\n(Pídele al cliente que te enseñe su comprobante)');
    v = String(v || '').replace(/\s/g, '');
    if (v.length < 4 || (v.match(/\d/g) || []).length < 4) { e.preventDefault(); e.stopImmediatePropagation(); toast('Escribe al menos 4 números del comprobante de la transferencia (solo letras no sirve)'); return; }
    /* 174 (chofer 0017 #1, dueño 94 #3) el mismo folio no se puede usar dos veces */
    /* 195 (chofer 0124 #1, 0208 #2, dueño 100 #5) se compara solo con los números: "a4827" o "48-27" ya no se brincan "4827" */
    try { var dg = function (t) { return String(t || '').replace(/\D/g, '').slice(-8); }, fz = v.slice(-8).toUpperCase(), fd = dg(v), rep = null;
      var igual = function (t) { var d = dg(t); return d.length >= 4 && fd.length >= 4 && (d === fd || d.slice(-4) === fd.slice(-4) && (d.length === 4 || fd.length === 4)); };
      (S.log || []).forEach(function (l) { if (l && !l.anul && l.folio86 && igual(l.folio86)) rep = rep || (cl(l.c) || {}).n || 'otro cliente'; });
      (S.rutasHist || []).forEach(function (r) { (r && r.log || []).forEach(function (l) { if (l && !l.anul && l.folio86 && igual(l.folio86)) rep = rep || (((cl(l.c) || {}).n || 'otro cliente') + ' (' + fmtF(r.f) + ')'); }); });
      (S.bancoMov || []).forEach(function (x) { if (x && x.folio86 && igual(x.folio86)) rep = rep || 'otra transferencia'; });
      if (rep) { e.preventDefault(); e.stopImmediatePropagation(); toast('Ese folio (…' + fz + ') ya se usó con ' + rep + '. Revisa el comprobante del cliente.'); (S.avPrecio = S.avPrecio || []).push('URGENTE: ' + chofN(S.chofHoy) + ' quiso usar otra vez el folio …' + fz + ' (ya usado con ' + rep + '). Revisa tu banco.'); return; } } catch (er) {}
    S.d.folio86 = v.slice(-8);
    var n0 = (S.log || []).length, b0 = (S.bancoMov || []).length, fo = v.slice(-8);
    setTimeout(function () { try { var l = (S.log || [])[S.log.length - 1]; if (S.log.length > n0 && l && !l.folio86) l.folio86 = fo;
      (S.bancoMov || []).slice(b0).forEach(function (x) { if (x && x.t === 'Transferencia' && !x.folio86) { x.folio86 = fo; x.n = fol86N(x.n, fo); } }); } catch (er) {} }, 60);
  } catch (er) {}
}, true);

/* 126) (1213 #2 del chofer) Antes del pago el chofer solo veía "Se te descuentan $2,314.82", sin cuánto lleva ganado ni el resultado.
         Ahora abajo de los descuentos dice: Llevas ganado esta semana $X − descuentos $Y = te tocaría $Z (o "quedarías debiendo $W"). */
var _f81H86 = falt81HTML;
falt81HTML = function () {
  var h = _f81H86.apply(this, arguments);
  try {
    if (!h) return h; var c = (S.choferes || []).filter(function (x) { return +x.id === +S.chofHoy; })[0]; if (!c || !c.sz || c.sz.tipo === 'ninguno') return h;
    var k = szCalc(c), t = r2(k.ad + k.fa), q = r2(k.br - t);
    var add = '<div style="margin-top:8px;padding-top:6px;border-top:1px solid var(--line)">' + rw('Llevas ganado esta semana', money(k.br)) + (k.ad ? rw('Menos adelantos', '−' + money(k.ad)) : '') + (k.fa ? rw('Menos descuentos', '−' + money(k.fa)) : '')
      + (q >= 0 ? rw('<b>Te tocaría hoy</b>', '<b>' + money(q) + '</b>') : rw('<b>Quedarías debiendo</b>', '<b class="neg">' + money(-q) + '</b>')) + '<div class="lbl">Es lo que va hasta hoy; puede cambiar con lo que vendas el resto de la semana.</div></div>';
    h = h.replace('</details>', add + '</details>');
  } catch (e) {}
  return h;
};

/* 127) (1237 #6, 1401 #6) "¿Seguro?" dentro de un paso a paso (Cerrar el mes, descontar del pago…) quedaba DETRÁS de la pantalla del
         paso a paso (capa 80 contra 92): solo se veía una franja y parecía que el botón no sirvió. Ahora la ventana sale encima. */
var _rdMz86 = render;
render = function () {
  var r = _rdMz86.apply(this, arguments);
  /* (1401 #6) también encima de las otras ventanas (recepción, pagos): "¿Seguro?" salía abajo de ellas */
  try { if (S.modal) { var t = S.modal.t, d = Array.prototype.filter.call(document.querySelectorAll('[role="dialog"]'), function (x) { return x.getAttribute('aria-label') === String(t); })[0]; var o = d && d.parentElement; if (o && o.style && o.style.zIndex === '80') o.style.zIndex = '120'; } } catch (e) {}
  return r;
};

/* 128) (1237 #4, #5) "Cerrar el mes" solo ofrecía el mes anterior: abril, mayo y junio se quedaban abiertos sin aviso. Ahora la tarjeta
         lista los meses de antes que siguen abiertos, cada uno con su botón. Y el primer paso también avisa de gastos fijos sin pagar. */
function mesAbiertos86() {
  try {
    var L = [], hoy = TODAY, prev = mesDe(iso(new Date(hoy.getFullYear(), hoy.getMonth() - 1, 15)));
    var meses = {}; (S.gastos || []).forEach(function (g) { var f = g && (g.f || g.f82); if (f) meses[mesDe(f)] = 1; });
    try { (HIST || []).forEach(function (r) { if (r && r.d) meses[mesDe(r.d)] = 1; }); } catch (e) {}
    Object.keys(meses).sort().forEach(function (m) { if (m < prev && (S.mesCerr || []).indexOf(m) < 0) L.push(m); });
    return L.slice(-12);
  } catch (e) { return []; }
}
function mesNom86(m) { try { return new Date(+m.slice(0, 4), +m.slice(5, 7) - 1, 15).toLocaleDateString('es-MX', { month: 'long', year: 'numeric' }); } catch (e) { return m; } }
var _mC86 = mesCardHTML;
mesCardHTML = function () {
  var h = _mC86.apply(this, arguments);
  try {
    if (!h) return h; var L = mesAbiertos86(); if (!L.length) return h;
    var add = '<div class="card alert" style="margin-top:8px;padding:10px 12px"><b>⚠️ Meses de antes sin cerrar (' + L.length + ')</b>' + L.map(function (m) { return '<div class="row" style="margin-top:6px"><span>' + esc(mesNom86(m)) + '</span><button class="btn ghost" style="min-height:44px;width:auto;padding:0 14px" data-act="mescierra" data-m="' + m + '">Cerrar</button></div>'; }).join('') + '</div>';
    var i = h.lastIndexOf('</div>'); h = h.slice(0, i) + add + h.slice(i);
  } catch (e) {}
  return h;
};
try {
  var _mes86 = WZ.mes.pasos[0].html;
  WZ.mes.pasos[0].html = function (d) {
    var h = _mes86.apply(this, arguments);
    try {
      var F = []; fijoAvisos(F); F = F.filter(function (x) { return /^Falta pagar/.test(x); });
      if (F.length) { var box = '<div class="card alert"><b>⚠️ Gastos fijos sin pagar</b>' + F.map(function (x) { return '<div class="lbl" style="margin-top:4px">' + esc(x) + '</div>'; }).join('') + '</div>';
        h = h.replace('<div class="card"><div class="lbl">✓ No hay cierres sin recibir ni sueldos atrasados.</div></div>', '') ; h = box + h; }
    } catch (e) {}
    return h;
  };
} catch (e) {}

/* 129) (1323 #5) En el viaje, "¿Cuántas cajas se llenaron?" ya traía 300 escrito aunque el plan era de 40: el chofer lo podía dejar así.
         Ahora sale vacío y el chofer escribe las que de verdad llenó (abajo dice el plan). */
var _vwP86 = vwPar;
vwPar = function (t) { var o = _vwP86.apply(this, arguments); try { if (o && t === 'R') o.cajas = ''; } catch (e) {} return o; };

/* 130) (1323 #8) "Ir" del aviso "Llegó la carga… Pésala tú en la bodega" se quedaba en Cargas. Ahora lleva a Bodega y marca
         "Contar bodega". */
var _aD86 = avDestino;
avDestino = function (x) {
  var r = _aD86.apply(this, arguments);
  try { if (/Pésala tú en la bodega|Contar bodega/.test(String(x || ''))) { r.t = 'bodega'; r.sel = '[data-act="registrarcnt"]'; }  /* 156 · (dueño 90 URGENTE) antes llamaba marca78 aquí; avDestino se usa al DIBUJAR cada aviso y marca78→toast→render lo repetía sin fin: la app se congelaba al abrir. Solo dice a dónde ir; 'Ir' hace el foco. */ } catch (e) {}
  return r;
};

/* 132) (1423 #2, 1401 #5) Un gasto inventado de $350 con foto negra no avisaba: solo quedaba un renglón dentro de "Lo que pasó hoy".
         Ahora cada gasto del chofer le llega al dueño como aviso (los sospechosos ya eran URGENTE), y si la foto sale casi negra
         se dice "la foto sale negra: no se ve el ticket". Lo mismo con las fotos de la revisión de la mañana: si salen negras,
         al chofer se le pide repetirla con luz. */
function oscura86(src, cb) {
  try {
    if (!src || typeof src !== 'string') return cb(false);
    var im = new Image(); im.onload = function () {
      try { var c = document.createElement('canvas'), w = c.width = 24, h = c.height = 24, x = c.getContext('2d'); x.drawImage(im, 0, 0, w, h); var d = x.getImageData(0, 0, w, h).data, s = 0;
        for (var i = 0; i < d.length; i += 4) s += 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]; cb(s / (d.length / 4) < 18); } catch (e) { cb(false); }
    }; im.onerror = function () { cb(false); }; im.src = src;
  } catch (e) { cb(false); }
}
var _u79R86 = u79Revisa;
u79Revisa = function () {
  var r = _u79R86.apply(this, arguments);
  try {
    if (S.role !== 'rep' || S.chofHoy == null) return r;
    var n = chofN(S.chofHoy); S.g86av = S.g86av || {};
    (S.gch || []).forEach(function (g, i) {
      if (!g) return; var k = iso(TODAY) + '|' + i + '|' + g.h + '|' + g.m; if (S.g86av[k]) return; S.g86av[k] = 1;
      var t = n + ' anotó un gasto: ' + (g.tipo || 'Gasto') + ' ' + money(num(g.m)) + (g.nota ? ' "' + String(g.nota).slice(0, 50) + '"' : '') + '. Revisa la foto del ticket al recibir su cierre.';
      oscura86(g.foto, function (neg) { try { S.avPrecio = S.avPrecio || []; /* 159 (2253 #4) un solo gasto ya no manda dos URGENTES: si ya hay uno de 'Revisa el gasto', se le agrega lo de la foto */ var pre = 'URGENTE: Revisa el gasto de ' + n + ': ' + (g.tipo || 'Gasto') + ' ' + money(num(g.m)), j = -1, q0 = Math.max(0, S.avPrecio.length - 8); /* 191 (chofer 0124 #2, dueño 98 #2, 100 #6) solo se junta con un aviso recién puesto: antes encontraba el de otro día con el mismo monto y no avisaba nada */ S.avPrecio.forEach(function (a, q) { if (q >= q0 && j < 0 && String(a).indexOf(pre) === 0) j = q; }); if (j > -1) { if (neg && !/foto sale negra/.test(S.avPrecio[j])) S.avPrecio[j] += ' La foto sale negra: no se ve el ticket.'; return; } S.avPrecio.push(neg ? 'URGENTE: (' + fmtF(iso(TODAY)) + ') ' + t.replace('Revisa la foto del ticket al recibir su cierre.', 'La foto sale negra: no se ve el ticket. Pídeselo.') : t); } catch (e) {} });
    });
  } catch (e) {}
  return r;
};
/* fotos de la revisión de la mañana */
document.addEventListener('change', function (e) {
  var t = e.target; if (!t || t.type !== 'file' || S.role !== 'rep') return;
  var f = t.files && t.files[0]; if (!f || !/^image\//.test(f.type)) return;
  try { var rd = new FileReader(); rd.onload = function () { oscura86(rd.result, function (neg) { if (neg) { try { toast('La foto salió muy oscura: tómala otra vez con luz'); } catch (er) {} try { /* 158 (2253 #2) la foto negra se quedaba y el dueño no sabía: ahora le llega URGENTE */ var q = (t.closest && t.closest('[data-foto],[data-k],label')) || t, nm = (q.dataset && (q.dataset.foto || q.dataset.k)) || t.name || t.id || 'revisión'; fn86Av(t, nm); } catch (er) {} } }); }; rd.readAsDataURL(f); } catch (er) {}
}, true);

/* 133) (1423 #4) A un cliente con 10 compras le decía "es nuevo (de contado hasta 5 compras pagadas)" y al dueño no le llegaba nada.
         El crédito se abre a mano; ahora, si ya pasó de 5 compras, el chofer ve "ya lleva N compras: el administrador todavía no le
         abre crédito" y al dueño le llega el aviso "¿Le abres crédito?" (una vez al día por cliente). */
var _cB86n = credBloq;
credBloq = function (c) {
  var r = _cB86n.apply(this, arguments);
  try {
    if (r && c && c.credOk === false && /es nuevo/.test(r) && num(c.compras) >= 5) {
      r = 'ya lleva ' + num(c.compras) + ' compras, pero el administrador todavía no le abre crédito (ya se le avisó)';
      S.credPide86 = S.credPide86 || {}; var k = iso(TODAY) + '|' + c.id;
      if (!S.credPide86[k]) { S.credPide86[k] = 1; S.avPrecio = S.avPrecio || []; S.avPrecio.push(c.n + ' ya lleva ' + num(c.compras) + ' compras de contado y hoy quiso fiado. ¿Le abres crédito? Clientes → ' + c.n + ' → Abrir crédito.'); }
    }
  } catch (e) {}
  return r;
};

/* 134) (1423 #3) Con letra grande, la hoja "Gasto de la ruta" se salía por la derecha (Monto, Nota, Guardar) y la barra del dinero
         del chofer quedaba encima. Ahora los campos se acomodan al ancho y la hoja va encima de la barra. */
(function () { try { var st = document.createElement('style'); st.textContent = '.gxsheet{z-index:78}.gxsheet input,.gxsheet select,.gxsheet textarea{min-width:0;max-width:100%;box-sizing:border-box}'
  + '.gxsheet .row{flex-wrap:wrap}.gxsheet .row>input,.gxsheet .row>.field{flex:1 1 140px}.gxsheet button{max-width:100%;white-space:normal}'; document.head.appendChild(st); } catch (e) {} })();

/* 135) (1223 #6) Un vehículo sin datos de rendimiento (la Tornado, uno nuevo) usaba el consumo del camión (3.5 km/L): 110 L para
         386 km, y así el costo por caja del viaje salía inflado. Ahora, sin datos, se estima por el tipo: moto 30 km/L, camioneta
         chica (tanque de hasta 90 L) 9 km/L, camión 3.5 km/L; y dice que es estimado. */
var _rI86 = rendInfo;
rendInfo = function (v) {
  var r = _rI86.apply(this, arguments);
  try {
    if (r && !(num(r.rend) > 0) && v) {
      var cap = num(v.capL), n = String(v.n || '');
      r.rend = /moto|italika|scooter/i.test(n) ? 30 : ((cap && cap <= 90) || /tornado|np300|saveiro|strada|hilux|ranger|frontier|s10/i.test(n) ? 9 : 3.5);
      r.txt = 'estimado por el tipo de vehículo, aún sin datos reales';
    }
  } catch (e) {}
  return r;
};

/* 136) (1223 #5) La carga se guardaba con un precio que pierde ("puesta en bodega $296.53, la vendes a $280") sin avisar. Ahora el
         resumen de la carga pone arriba, en rojo, "Con ese precio pierdes $X por caja" y cuánto cobrar para no perder. */
var _dg86 = desg;
desg = function (c, k) {
  var h = _dg86.apply(this, arguments);
  try {
    var rp = rep68(30), vR = num(c.vCaja) || num(S.precio.R), vM = num(c.vKgM) || num(S.precio.M), eR = k.costoCaja + rp.caja, eM = k.costoKgM + rp.kgc, L = [];
    if (c.cajas && vR < eR - 0.005) L.push('Con ' + f2(vR) + ' por caja de roatán <b>pierdes ' + f2(eR - vR) + ' por caja</b>. Para no perder, cóbrala a ' + f2(Math.ceil(eR)) + ' o más.');
    if (c.kgM && vM < eM - 0.005) L.push('Con ' + f2(vM) + ' el kilo de macho <b>pierdes ' + f2(eM - vM) + ' por kilo</b>. Para no perder, cóbralo a ' + f2(Math.ceil(eM * 100) / 100) + ' o más.');
    if (L.length) h = '<div class="card alert" style="padding:10px 12px;margin-top:8px"><b class="neg">⚠️ Ese precio pierde</b>' + L.map(function (x) { return '<div style="font-size:15px;margin-top:4px">' + x + '</div>'; }).join('') + '</div>' + h;
  } catch (e) {}
  return h;
};

/* 137) (1223 #8) Las cajas vacías que se quedan con el proveedor sí se anotaban (en su ficha), pero en Bodega → Cajas "Con el
         proveedor" decía 0 y no contaban en el total. Ahora suman ahí, con el nombre de quién las tiene. */
var _cDd86 = cajasDonde;
cajasDonde = function () {
  var w = _cDd86.apply(this, arguments);
  try { var T = S.tarasProv || {}, t = 0; Object.keys(T).forEach(function (n) { t += Math.max(0, num(T[n])); }); if (t > 0) { w.pvT86 = t; w.pvN86 = Object.keys(T).filter(function (n) { return num(T[n]) > 0; }).map(function (n) { return n + ' ' + num(T[n]); }).join(', '); } } catch (e) {}  /* no se suman al total: ya salieron de la cuenta como movimiento (si no, 'sobran' cajas) */
  return w;
};
var _cjC86 = cajasCard;
cajasCard = function () {
  var h = _cjC86.apply(this, arguments);
  try { var w = cajasDonde(); if (w.pvN86) h = h.replace('Con el proveedor (viaje en curso)', 'Con el proveedor (viaje en curso) · además ' + w.pvT86 + ' que se quedaron con ' + esc(w.pvN86) + ', ya descontadas'); } catch (e) {}
  return h;
};

/* 138) (0928 #2) Rechazar una gasolina o un gasto inventado estaba muy escondido (Gastos → el gasto → Borrar → No se hizo → Anular).
         Ahora, al recibir el cierre, en el último paso salen los gastos que anotó el chofer, cada uno con "No lo acepto: descontárselo".
         Al tocarlo se le anota como faltante (se descuenta de su pago) y le llega aviso. */
function rcGx86() {
  var L = [];
  try { (S.recs || []).forEach(function (r, i) { L.push({ k: 'r' + i, t: 'Combustible ' + num(r.litros) + ' L', m: num(r.total), f: r.foto }); });
    (S.gch || []).forEach(function (x, i) { L.push({ k: 'g' + i, t: (x.tipo || 'Gasto') + (x.nota ? ' · ' + x.nota : ''), m: num(x.m), f: x.foto }); }); } catch (e) {}
  return L.filter(function (x) { return x.m > 0; });
}
function rcGxK86(x) { return iso(TODAY) + '|' + S.chofHoy + '|' + x.k + '|' + x.m; }
var _rcH86g = rcHTML;
rcHTML = function () {
  var h = _rcH86g.apply(this, arguments);
  try {
    if (!h || !S.rcv || S.rcv.p !== 3 || h.indexOf('data-x="rcgx86"') > -1) return h;
    var L = rcGx86(); if (!L.length) return h; S.rech86 = S.rech86 || {};
    var x = '<div class="card" data-x="rcgx86" style="padding:10px 12px;margin-top:8px"><b>Gastos que anotó</b>' + L.map(function (g) {
      var ya = S.rech86[rcGxK86(g)];
      return '<div style="border-top:1px solid var(--line);padding:6px 0"><div class="row"><span>' + esc(g.t) + '</span><b>' + money(g.m) + '</b></div>'
        + (ya ? '<div class="lbl neg" style="font-weight:700">✗ No aceptado: se le descuenta de su pago</div>' : '<button class="btn ghost" style="min-height:44px;margin-top:4px" data-act="rcgx86no" data-k="' + esc(g.k) + '">No lo acepto: descontárselo</button>') + '</div>';
    }).join('') + '</div>';
    var i = h.indexOf('<div style="margin-top:auto'); h = i > 0 ? h.slice(0, i) + x + h.slice(i) : h + x;
  } catch (e) {}
  return h;
};
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="rcgx86no"]'); if (!b) return; e.stopImmediatePropagation();
  try {
    var g = rcGx86().filter(function (x) { return x.k === b.dataset.k; })[0]; if (!g) return; S.rech86 = S.rech86 || {}; var k = rcGxK86(g); if (S.rech86[k]) return;
    if (!window.__pnTest && !confirm('¿No aceptas "' + g.t + '" de ' + money(g.m) + '? Se le descuenta a ' + chofN(S.chofHoy) + ' de su pago.')) return;
    S.rech86[k] = 1; S.faltantes = S.faltantes || []; S.faltantes.push({ ch: S.chofHoy, m: g.m, fecha: iso(TODAY), desc: true, pend: true, txt: 'Gasto no aceptado: ' + g.t });
    S.hist = S.hist || []; S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: 'No aceptó el gasto de ' + chofN(S.chofHoy) + ': ' + g.t + ' ' + money(g.m) + ' (se le descuenta)' });
    S.rutaAv = S.rutaAv || {}; try { (S.rutaAv[S.chofHoy] = S.rutaAv[S.chofHoy] || []).push('El administrador no aceptó tu gasto: ' + g.t + ' ' + money(g.m) + '. Se te descuenta de tu pago.'); } catch (er) {}
    toast('Listo: se le descuenta ' + money(g.m)); render();
  } catch (er) {}
}, true);

/* 139) (0928 #4) Con "Corregir" y luego "No estaba > Cerrado", la venta ya cobrada se quedaba y el cierre ponía al cliente en "No
         entregados". Ahora, si ese cliente ya tiene una venta guardada hoy, no deja marcarlo como no entregado: hay que cancelar la venta
         primero (con su motivo), y lo dice. */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="nov"]'); if (!b || S.role !== 'rep') return;
  try {
    var c = curCli(); if (!c) return;
    var st = S.stops && S.stops[curStop()], l0 = st && st.logI != null ? (S.log || [])[st.logI] : null;
    var v = l0 && +l0.c === +c.id && !l0.anul && (num(l0.R) > 0 || num(l0.M) > 0) ? [l0] : [];
    if (!v.length) return;
    e.preventDefault(); e.stopImmediatePropagation();
    toast(c.n + ' ya tiene una venta guardada hoy (' + money(num(v[v.length - 1].total)) + '). Si no se entregó, primero cancela esa venta.');
  } catch (er) {}
}, true);

/* 140) (1302 #5) El cierre no avisaba que quedó un PEDIDO sin entregar (salía igual que cualquier cliente sin visitar). Ahora, en
         "Quedaron sin visitar", el que era pedido dice "📞 Pedido sin entregar: lo estaba esperando" y arriba sale un aviso en rojo. */
var _rdPd86 = render;
render = function () {
  var r = _rdPd86.apply(this, arguments);
  try {
    if (S.role !== 'rep' || !S.tab || S.tab.rep !== 'cierre' || !S.cierre || S.cierre.sent) return r;
    var P = (S.stops || []).filter(function (s) { return s && s.ped && !s.done; }).map(function (s) { return cl(s.c); }).filter(Boolean);
    if (!P.length || document.getElementById('ped86')) return r;
    var m = document.querySelector('main'); if (!m) return r;
    var d = document.createElement('div'); d.id = 'ped86'; d.className = 'card alert'; d.style.cssText = 'padding:10px 12px';
    d.innerHTML = '<b class="neg">📞 Pedido sin entregar</b>' + P.map(function (c) { return '<div style="font-size:15px;margin-top:4px">' + esc(c.n) + ' lo estaba esperando.</div>'; }).join('') + '<div class="lbl" style="margin-top:4px">Si ya no vas a ir hoy, avísale al cliente. Pasa primero a la ruta de mañana.</div>';
    var f = m.querySelector('.card'); if (f) f.before(d); else m.prepend(d);
  } catch (e) {}
  return r;
};

/* 141) (1128 #2) La respuesta del dueño a una petición de mayoreo se perdía: la contestó "No" y días después decía "se acabó el
         tiempo" (una copia vieja del celular del chofer pisaba la respuesta). Ahora el celular del dueño recuerda sus respuestas y, si
         una petición regresa a "esperando" o "se acabó el tiempo", la deja otra vez como la contestó. */
var MR86 = 'pnMayResp86';
function mr86() { try { return JSON.parse(localStorage.getItem(MR86) || '{}'); } catch (e) { return {}; } }
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="mayok"],[data-act="mayno"]'); if (!b || S.role !== 'admin') return;
  var L0 = (S.mayPide || []).map(function (p) { return p && p.est; });
  setTimeout(function () {
    try { var M = mr86(); (S.mayPide || []).forEach(function (p, i) { if (p && (p.est === 'ok' || p.est === 'no') && L0[i] !== p.est) M[p.c + '|' + p.t] = p.est; }); localStorage.setItem(MR86, JSON.stringify(M)); } catch (er) {}
  }, 0);
}, true);
var _rdMr86 = render;
render = function () {
  try {
    if (S.role === 'admin') { var M = mr86(), ch = false; (S.mayPide || []).forEach(function (p) { var k = p && (p.c + '|' + p.t); if (k && M[k] && p.est !== M[k] && (p.est === 'pend' || p.est === 'tiempo')) { p.est = M[k]; ch = true; } }); }
  } catch (e) {}
  return _rdMr86.apply(this, arguments);
};

/* 142) (1053 #3) Rutas decía "5 clientes hoy · 1 sin chofer" (eran 6) y no decía quién. Ahora el total incluye a los que no tienen
         chofer y dice sus nombres; si es cliente del dueño, dice "es tuyo: toca 🚚 Salir a repartir o pásalo a un chofer". */
var _r92_86 = rutas92;
rutas92 = function () {
  var h = _r92_86.apply(this, arguments);
  try {
    var d = S.rut92 === 'man' ? 'man' : 'hoy', f = d === 'hoy' ? hoy81() : man81(), L = sinCh81(f) || []; if (!L.length) return h;
    var nm = L.map(function (c) { c = c && c.id != null ? c : cl(c); return c ? c.n + (+c.chofer === ADM85 ? ' (es tuyo)' : '') : ''; }).filter(Boolean);
    h = h.replace(/<b style="font-size:18px">(\d+) cliente(s?)( hoy| mañana)<\/b>/, function (m0, n, s, w) { var t = +n + L.length; return '<b style="font-size:18px">' + t + ' cliente' + (t === 1 ? '' : 's') + w + '</b>'; });
    h = h.replace('<b class="neg">' + L.length + ' sin chofer</b>', '<b class="neg">' + L.length + ' sin chofer: ' + esc(nm.join(', ')) + '</b>');
    if (L.some(function (c) { c = c && c.id != null ? c : cl(c); return c && +c.chofer === ADM85; })) h = h.replace('data-x="rut92s" style="padding:12px 14px">', 'data-x="rut92s" style="padding:12px 14px"><div class="lbl" style="color:var(--danger);font-weight:700;margin-bottom:4px">Tienes clientes tuyos para ' + (d === 'hoy' ? 'hoy' : 'mañana') + ': toca 🚚 Salir a repartir o pásalos a un chofer.</div>');
  } catch (e) {}
  return h;
};

/* 143) (1037 #4) Faltantes viejos (mayo, junio) guardados como pendientes pero marcados "no descontar": no entraban en la cuenta y no
         salían en ningún lado. Ahora en Personal, en la tarjeta de sueldo del empleado, salen aparte ("Faltantes que no se le descuentan")
         con su fecha, y un botón "Descontárselo" por si el dueño cambia de opinión. */
function faltND86(id) { return (S.faltantes || []).filter(function (x) { return x && +x.ch === +id && x.pend && !x.desc && num(x.m) > 0; }); }
var _szR86 = szDesg;
szDesg = function (c) {
  var h = _szR86.apply(this, arguments);
  try {
    var L = faltND86(c.id); if (!L.length) return h;
    h += '<div class="card note" style="padding:8px 12px;margin-top:8px"><b>Faltantes que no se le descuentan (' + L.length + '): ' + money(sum(L, function (x) { return num(x.m); })) + '</b>'
      + L.map(function (x) { var i = S.faltantes.indexOf(x); return '<div class="row" style="margin-top:6px"><span style="font-size:14px">' + esc(x.txt || 'Faltante') + '<br><span class="lbl">' + (x.fecha ? esc(fmtF(x.fecha)) : '') + (x.absorbe ? ' · lo absorbió el negocio' : '') + '</span></span><span style="text-align:right"><b>' + money(num(x.m)) + '</b><br><button class="link" data-act="fnd86" data-i="' + i + '">Descontárselo</button></span></div>'; }).join('') + '</div>';
  } catch (e) {}
  return h;
};
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="fnd86"]'); if (!b) return; e.stopImmediatePropagation();
  try { var x = (S.faltantes || [])[+b.dataset.i]; if (!x) return; if (!window.__pnTest && !confirm('¿Descontarle ' + money(num(x.m)) + ' de su próximo pago?')) return;
    x.desc = true; x.absorbe = false; S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: 'Se le va a descontar a ' + chofN(x.ch) + ' un faltante de ' + money(num(x.m)) }); toast('Listo: se le descuenta en su próximo pago'); render(); } catch (er) {}
}, true);

/* 144) (1159 #6, 1854) Celular acostado: la barra de arriba, la del cobro y el menú de abajo dejaban libres 63 de 336 puntos y tapaban
         "Cajas de roatán" y el cobro; en Cierre el menú tapaba "Atrás". Con el celular acostado (pantalla de poca altura) la barra de
         arriba ya no se queda fija, la del cobro es más delgada, el menú es más chico y abajo queda espacio para que nada se tape. */
(function () { try { var st = document.createElement('style'); st.textContent = '@media (orientation:landscape) and (max-height:520px){header.top{position:static!important}'
  + '.entbar{padding-top:4px!important;padding-bottom:4px!important}.entbar .mid,.entbar b{font-size:20px}'
  + 'nav.floating-nav{transform:scale(.78);transform-origin:bottom center}main{padding-bottom:110px!important}.toast{max-width:60vw}}'; document.head.appendChild(st); } catch (e) {} })();

/* 145) (1159 #2) Al registrar la carga, la pantalla del precio decía "Ganas por caja $250 (125%)" y el resumen otra ganancia: una no
         restaba lo que cuesta repartirla. Ahora esa pantalla dice "Ganas por caja (antes de repartirla)" y abajo cuánto queda ya
         con el reparto, igual que el resumen. */
var _rdGr86 = render;
render = function () {
  var r = _rdGr86.apply(this, arguments);
  try {
    if (S.role !== 'admin' || !S.cm) return r;
    var rp = rep68(30);
    [['cmgR', rp.caja, ' por caja'], ['cmgM', rp.kgc, ' por kilo']].forEach(function (x) {
      var el = document.getElementById(x[0]); if (!el || el.dataset.g86) return; el.dataset.g86 = 1;
      var lab = el.previousElementSibling; if (lab && /Ganas por/.test(lab.textContent)) lab.textContent = lab.textContent.replace(/Ganas por (caja|kilo)/, 'Ganas por $1 (antes de repartirla)');
      if (num(x[1]) > 0) { var n = document.createElement('div'); n.className = 'lbl'; n.textContent = 'Repartirla cuesta ~' + f2(x[1]) + x[2] + ': eso se resta en el resumen.'; (el.closest('.row') || el).after(n); }
    });
  } catch (e) {}
  return r;
};

/* 146) (1112 #2) Con el teclado abierto, la barra de "Siguiente" tapaba botones como "Foto de la fruta mala". Mientras el teclado está
         abierto esa barra y el menú de abajo se esconden; al cerrar el teclado regresan. */
(function () {
  try {
    var st = document.createElement('style'); st.textContent = 'body.kb86 .entbar,body.kb86 nav.floating-nav{display:none!important}'; document.head.appendChild(st);
    var vv = window.visualViewport; if (!vv) return;
    var f = function () { try { var ae = document.activeElement, kb = (window.innerHeight - vv.height) > 140 && ae && /INPUT|TEXTAREA|SELECT/.test(ae.tagName) && !ae.closest('.entbar,nav.floating-nav'); document.body.classList.toggle('kb86', !!kb); } catch (e) {} };
    vv.addEventListener('resize', f); document.addEventListener('focusout', function () { setTimeout(f, 250); });
  } catch (e) {}
})();

/* 148) (0928 #3) El chofer cargó 25 litros y en el cierre dejó el tanque igual que al salir (3/4): la app no lo notaba. Ahora, al
         mandar el cierre, si cargó más de una quinta parte del tanque y la aguja quedó igual o más abajo que al salir, le pide revisar
         y, si lo deja así, al dueño le llega URGENTE con los litros y la aguja. */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="enviar"]'); if (!b || S.role !== 'rep' || !S.cierre || S.cierre.sent) return;
  try {
    var v = vehHoy(), cap = num(v && v.capL), lt = sum(S.recs || [], function (r) { return num(r.litros); }); if (!(cap > 0) || !(lt > cap * 0.2)) return;
    var a = TANK[S.cierre.tankIni], z = TANK[S.cierre.tank]; if (a == null || z == null || z > a) return;
    if (S.cierre.tq86 === lt) return;
    if (!window.__pnTest && !confirm('Cargaste ' + n65(lt) + ' litros pero la aguja dice ' + S.cierre.tank + ', igual o menos que al salir (' + S.cierre.tankIni + ').\n\nAceptar = así está, mandar el cierre\nCancelar = corregir la aguja')) { e.preventDefault(); e.stopImmediatePropagation(); return; }
    S.cierre.tq86 = lt; S.avPrecio = S.avPrecio || [];
    S.avPrecio.push('URGENTE: Revisa la gasolina de ' + chofN(S.chofHoy) + ': cargó ' + n65(lt) + ' litros y el tanque quedó en ' + S.cierre.tank + ' (salió en ' + S.cierre.tankIni + ') en ' + (v.n || 'su vehículo') + '. Pídele el ticket y revisa la aguja.');
  } catch (er) {}
}, true);
function tq86chk() { try { var v = vehHoy(), cap = num(v && v.capL), lt = sum(S.recs || [], function (r) { return num(r.litros); }); if (!(cap > 0) || !(lt > cap * 0.2)) return 0; var a = TANK[S.cierre.tankIni], z = TANK[S.cierre.tank]; if (a == null || z == null || z > a) return 0; return { v: v, lt: lt }; } catch (e) { return 0; } }
var _rdTq86 = render;
render = function () {
  try {
    if (S.role === 'rep' && S.cierre && S.cierre.sent && !S.cierre.tq86s) { var k = tq86chk(); S.cierre.tq86s = 1; if (k && !(S.avPrecio || []).some(function (x) { return /cargó .* litros y el tanque quedó/.test(x); })) { S.avPrecio = S.avPrecio || []; S.avPrecio.push('URGENTE: Revisa la gasolina de ' + chofN(S.chofHoy) + ': cargó ' + n65(k.lt) + ' litros y el tanque quedó en ' + S.cierre.tank + ' (salió en ' + S.cierre.tankIni + ') en ' + (k.v.n || 'su vehículo') + '. Pídele el ticket y revisa la aguja.'); } }
  } catch (e) {}
  return _rdTq86.apply(this, arguments);
};

/* 149) (2240 #3) Pendientes de una sección: los avisos de hoy quedaban detrás de los viejos. Ahora van primero los urgentes y,
         dentro de cada grupo, los más nuevos (el corte a 5 con "Ver los otros" ya lo hacía la capa 73). */
var _rdPn86 = render;
render = function () {
  var r = _rdPn86.apply(this, arguments);
  try {
    var d = document.querySelector('[data-x="pnd86"]'); if (!d || d.dataset.c86b) return r; d.dataset.c86b = 1;
    var it = Array.prototype.slice.call(d.querySelectorAll('.it88')); if (!it.length) return r;
    /* (2240 #3) urgentes primero y, dentro, los más nuevos primero */
    var A = S.avPrecio || [], ix = function (x) { var bt = x.querySelector('[data-k]'); return bt ? A.lastIndexOf(decodeURIComponent(bt.dataset.k)) : -1; }, ur = function (x) { var bt = x.querySelector('[data-k]'); return bt && /^URGENTE/i.test(decodeURIComponent(bt.dataset.k)) ? 1 : 0; };
    it.sort(function (p, q) { return (ur(q) - ur(p)) || (ix(q) - ix(p)); }); var par = it[0].parentNode; it.forEach(function (x) { par.appendChild(x); });
    var mb = d.querySelector('[data-act="pn73mas"]'); if (mb) { it.forEach(function (x, i) { x.style.display = i < 5 ? '' : 'none'; }); par.appendChild(mb); }
  } catch (e) {}
  return r;
};

/* 150) (1143 #3) Después de recibir el cierre del dueño, Rutas seguía diciendo "mandó su cierre · Recibir su cierre": se leía la copia
         de la nube y no la ruta guardada del dueño (arSt), que sí lo tenía recibido. */
var _chE86 = chEstado92;
chEstado92 = function (id) {
  var r = _chE86.apply(this, arguments);
  try {
    if (r && r.rec && +id === +ADM85) {
      var hoy = iso(TODAY), a = [S.arSt, +S.chofHoy === +ADM85 ? S : null].filter(function (x) { return x && x.cierreReg != null && (x === S || x.rutaDia80 === hoy); })[0];
      if (a) { delete r.rec; r.t = '✓ cierre recibido'; }
    }
  } catch (e) {}
  return r;
};

/* 151) (1323 #7) Viaje: salieron 40 vacías, se llenaron 38 y las 2 que sobraron regresaban a la bodega sin que nadie las contara (si el
         chofer se las quedaba, nadie se enteraba). Ahora, al llegar, al dueño le llega un aviso: "Regresan N vacías del viaje de X:
         cuéntalas en la bodega". */
var _vwA86r = vwAvanzar;
vwAvanzar = function () {
  var v = S.vw, k0 = v && v.k, vr = 0, q = v && v.quien;
  try { if (v && k0 === 'reg') { var ll = sum(vwCajPars(v), function (p) { return num(p.cajas); }), tu = vwTarasUsa(v); vr = v.vacReg === '' ? Math.max(0, num(v.vacias) + tu - ll) : num(v.vacReg); } } catch (e) {}
  var r = _vwA86r.apply(this, arguments);
  try {
    if (k0 === 'reg' && vr > 0 && (!S.vw || S.vw.k !== 'reg')) {
      var n = (q === ADM85 || q === 2) ? null : chofN(q);
      if (n) { S.avPrecio = S.avPrecio || []; S.avPrecio.push('Regresan ' + vr + ' cajas vacías del viaje de ' + n + ' (salieron ' + num(v.vacias) + '): cuéntalas en la bodega'); }
    }
    /* (1323 #2) comida, casetas y otros gastos del viaje sin foto: aviso con la lista para pedirle los tickets */
    if (k0 === 'reg' && (!S.vw || S.vw.k !== 'reg') && !(q === ADM85 || q === 2)) {
      var G = (v.gx || []).filter(function (x) { return num(x.m) > 0; }).map(function (x) { return x.t + ' ' + money(num(x.m)) + (x.foto ? '' : ' (sin foto)'); });
      if (num(v.comida) > 0) G.unshift('comida ' + money(num(v.comida)));
      if (G.length) { S.avPrecio = S.avPrecio || []; S.avPrecio.push('Revisa los gastos del viaje de ' + chofN(q) + ': ' + G.join(', ') + '. Pídele los tickets.'); }
    }
  } catch (e) {}
  return r;
};

/* 152) (1002 #1) "Pedido de un cliente": 2 de 4 veces el primer toque en Guardar no guardaba (con el teclado abierto, al soltar el
         campo la ventana se redibuja y el toque cae en el botón viejo). Si se tocó Guardar y el clic no llegó, se repite solo una vez. */
(function () {
  var pend = 0, got = 0;
  window.addEventListener('pointerdown', function (e) { var b = e.target.closest && e.target.closest('[data-act="rpsave"]'); if (!b || !S.rp) return; pend = Date.now(); got = 0;
    setTimeout(function () { try { if (!got && pend && S.rp) { var nb = document.querySelector('[data-act="rpsave"]'); pend = 0; if (nb) nb.click(); } } catch (er) {} }, 500); }, true);
  window.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-act="rpsave"]'); if (b) { got = 1; pend = 0; } }, true);
})();

/* 153) (1302 #2, #4) Otra vuelta:
        - Lo fijo del día (sueldo) se volvía a restar completo en la segunda vuelta, aunque la primera ya lo había cubierto. Ahora a lo
          fijo se le resta lo que ya dejaron las cajas vendidas en la primera vuelta.
        - Con todos los clientes ya entregados, salir con cajas no avisaba nada. Ahora le pregunta al chofer a quién se las lleva y al
          dueño le llega URGENTE. */
var _pV2b86 = perdV2_86;
perdV2_86 = function () {
  var v = _pV2b86.apply(this, arguments);
  try {
    if (!v || !(num(v.fijo) > 0) || !(num(v.deja) > 0)) return v;
    var vend = sum((S.log || []).filter(function (l) { return l && !l.anul; }), function (l) { return num(l.R); });
    var cub = Math.min(num(v.fijo), r2(vend * num(v.deja))); if (!(cub > 0)) return v;
    v.fijo = r2(num(v.fijo) - cub); v.min = Math.ceil((v.vuelta + v.fijo) / v.deja); v.minG = Math.ceil((v.vuelta + v.fijo + GANA160) / v.deja);
    v.gana = r2(v.cajas * v.deja - v.vuelta - v.fijo); v.malo = v.cajas < v.minG;
  } catch (e) {}
  return v;
};
function sinCli86() {
  try {
    if (S.role !== 'rep' || !S.salida || !S.salida.ok) return 0;
    var pend = (S.stops || []).filter(function (s) { return s && !s.done; }).length + (S.sv || []).length; if (pend) return 0;
    var c = num(S.inv && S.inv.reparto); return c > 0 ? c : 0;
  } catch (e) { return 0; }
}
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="sviniciar"],[data-act="cxsave"]'); if (!b) return;
  var a = b.dataset.act;
  setTimeout(function () {
    try {
      var c = sinCli86(); if (!c || S.sc86 === c + '|' + (S.extras || []).length) return; S.sc86 = c + '|' + (S.extras || []).length;
      var p = window.__pnTest ? '' : prompt('Ya entregaste a todos tus clientes y llevas ' + c + ' caja' + (c === 1 ? '' : 's') + '.\n¿A quién se la' + (c === 1 ? '' : 's') + ' llevas?', '');
      avUno86('URGENTE: ' + chofN(S.chofHoy) + ' salió a otra vuelta (' + fCorta91(iso(TODAY)) + ' ' + hhmm() + ') con ' + c + ' caja' + (c === 1 ? '' : 's') + ' y ya no tiene clientes pendientes' + (p ? ': dice que es para "' + String(p).slice(0, 60) + '"' : '') + '. Pregúntale a quién se la' + (c === 1 ? '' : 's') + ' lleva.');
      render();
    } catch (er) {}
  }, a === 'cxsave' ? 30 : 0);
}, true);

/* 154) (2240 #2) Cobrar y cancelar mandaba dos avisos casi iguales (el viejo con el motivo y el URGENTE). Si salió el URGENTE, el viejo
         se quita. */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="cancelent"]'); if (!b) return;
  var a0 = (S.avPrecio || []).length;
  setTimeout(function () {
    try {
      var A = S.avPrecio || [], nu = A.slice(a0);
      if (!nu.some(function (x) { return /^URGENTE: .* canceló .* la entrega de .* después de cobrarle/.test(x); })) return;
      S.avPrecio = A.slice(0, a0).concat(nu.filter(function (x) { return !(typeof x === 'string' && !/^URGENTE/.test(x) && /canceló la entrega de/.test(x)); }));
      render();
    } catch (er) {}
  }, 60);
}, true);

/* 155) Textos largos a la derecha de un renglón ("33.6% hoy · 27.2% con el próximo", "0 kg de roatán · 0 kg de macho") se salían de la
         pantalla en celulares chicos: ahora pasan a otra línea. */
(function () { try { var st = document.createElement('style'); st.textContent = '.card .row>b{white-space:normal}'; document.head.appendChild(st); } catch (e) {} })();

/* 157) (chofer 2253 #1, dueño 91 #1) El permiso para pasarse del límite llegaba, pero "Revisar y guardar" volvía a decir
         "Su límite es $333: cóbrale más de contado" (tema-ruta compara la deuda con el límite sin mirar el permiso). Con permiso
         de hoy, ese mensaje ya no detiene la venta. */
var _eVlp86 = entValida;
entValida = function () {
  var r = _eVlp86.apply(this, arguments);
  try { if (r && /Su límite es |Pasa su límite|Tus clientes ya te deben/.test(String(r[1] || r)) && curCli() && (S.permOk || {})[curCli().id] === iso(TODAY)) { var c = curCli(); S.avPrecio = S.avPrecio || []; var t = 'Con tu permiso, ' + chofN(S.chofHoy) + ' puede fiarle a ' + c.n + ' arriba del límite (' + String(r[1] || r).replace(/:.*$/, '') + ').'; if (S.avPrecio.indexOf(t) < 0) S.avPrecio.push(t); return null; } } catch (e) {}
  return r;
};

/* 161) (2253 #4) Con letra grande, el renglón de la derecha de un desplegable ("si regresó plátano feo") quedaba de 9 puntos de
         ancho y una letra por renglón. Ahora, si no cabe, baja completo debajo del título. */
(function () { try { var st = document.createElement('style'); st.textContent = 'details>summary{flex-wrap:wrap;row-gap:2px}details>summary>b{min-width:0;overflow-wrap:break-word}details>summary>.lbl{min-width:9em;flex:1 1 9em;overflow-wrap:normal;word-break:normal}'; document.head.appendChild(st); } catch (e) {} })();

/* 162) (2253 #2b, dueño 91 #5) La caja vacía que el cliente rápido no regresó: al dueño le llegaba el aviso "Pídesela al recibir su
         cierre", pero la pantalla de recibir no la mencionaba y decía "Todo cuadra ✓". Ahora el último paso dice cuántas faltan. */
var _rcHvr86 = rcHTML;
rcHTML = function () {
  var h = _rcHvr86.apply(this, arguments);
  try {
    var x = S.rcv; if (!h || !x || x.p !== 3) return h;
    var ch = +S.chofHoy, d = (S.cierre && S.cierre.dia) || iso(TODAY);
    var L = (S.vacRap86 || []).filter(function (v) { return v && +v.ch === ch && (v.f === iso(TODAY) || v.f === d) && !v.ok86; });
    var n = sum(L, function (v) { return num(v.n); }); if (!(n > 0)) return h;
    var nm = esc(chofN(ch));
    var av = '<div class="card alert" data-x="vr86rc" style="margin-top:8px"><b>Pídele ' + n + ' caja' + (n === 1 ? '' : 's') + ' vacía' + (n === 1 ? '' : 's') + ' de venta rápida</b><div class="lbl">' + nm + ' hizo ventas rápidas sin que el cliente regresara la vacía. Revisa que las traiga; si no, cuéntalo en las vacías de este cierre.</div></div>';
    h = h.replace('<div class="q">Todo cuadra ✓</div>', '<div class="q">El efectivo cuadra · revisa las vacías</div>');
    if (h.indexOf('data-x="vr86rc"') < 0) h = h.replace(/(<div class="q">[^<]*<\/div>)/, '$1' + av);
  } catch (e) {}
  return h;
};

/* 163) (dueño 91 #2) "Se vendieron y la app no las guardó" solo se sumaba en el Cuadre: agosto decía 9,032 y 20 cajas en el Cuadre
         y 8,132 y 18 cajas en Estadísticas. Ahora también cuenta en Estadísticas (ventas, cajas y ganancia de ese día). */
var _h82vn86 = hist82;
hist82 = function () {
  var out = _h82vn86.apply(this, arguments);
  try {
    var hoy = iso(TODAY);
    (S.ventaNoReg86 || []).forEach(function (x) {
      if (!x || !x.f || x.f > hoy) return; var v = num(x.valor); if (!(v > 0)) return;
      var R = Math.round(num(x.R)), M = r2(num(x.M)), c = costoEn82(x.f), pR = num(S.precio.R), pM = num(S.precio.M);
      var iR = R && M ? Math.round(R * pR) : (R ? Math.round(v) : 0), iM = Math.round(v) - iR;
      var row = out.filter(function (r) { return r.d === x.f; })[0];
      if (!row) { row = { d: x.f, R: 0, M: 0, iR: 0, iM: 0, gR: 0, gM: 0, gc: 0, gk: 0, gv: 0, gm: 0, go: 0, mR: 0, mM: 0, mv: 0, cr: 0, ab: 0, pp: 0, ing: 0, gan: 0, gt: 0 }; out.push(row); out.sort(function (a, b) { return a.d < b.d ? -1 : a.d > b.d ? 1 : 0; }); }
      row.R += R; row.M = r2(row.M + M); row.iR += iR; row.iM += iM;
      row.gR += Math.round(iR - R * num(c.R)); row.gM += Math.round(iM - M * num(c.M));
      row.ing = row.iR + row.iM; row.gan = row.gR + row.gM; row.vn86 = 1;
    });
  } catch (e) {}
  return out;
};

/* 165) (dueño 91 #10) Maduración aceptaba 50 °C: el tope de 5 a 45 solo se usaba en la cuenta y la pantalla guardaba 50 sin avisar.
         Ahora, al meter el lote, una temperatura fuera de 5 a 45 °C se detiene y pide corregirla. */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="addlote"]'); if (!b) return;
  try { var f = S.lf || {}; if (f.temp === '' || f.temp == null) return; var t = num(f.temp);
    if (!(t >= 5 && t <= 45)) { e.preventDefault(); e.stopImmediatePropagation(); toast('La temperatura debe estar entre 5 y 45 °C. Escribiste ' + f.temp + ' °C: corrígela.'); } } catch (er) {}
}, true);

/* 167) (chofer 2341 #0 y #2) Viaje de carga: "Terminar viaje" con "Efectivo que regresas" en blanco ya no termina como si regresara $0;
         pide escribirlo (0 si de verdad no regresa nada). El faltante que se anota al terminar dice que es del viaje. */
var _vwA86t = vwAvanzar;
vwAvanzar = function () {
  var v = S.vw, nF = (S.faltantes || []).length;
  try { if (v) v.k0t86 = v.k; } catch (e) {}
  try {
    if (v && v.k === 'reg' && !vwYo() && (v.regEfe === '' || v.regEfe == null)) {
      var deb = r2(num(v.efe) - vwGastos());
      if (deb > 0.005) { toast('Debes regresar ' + money(deb) + '. Escribe en "Efectivo que regresas" cuánto entregas (0 si no regresas nada).'); return; }
    }
    /* 197 (chofer 0138 #3, dueño 99 #4) entregar menos de lo que debe pide confirmar: se le anota la diferencia como faltante */
    if (v && v.k === 'reg' && !vwYo() && v.regEfe !== '' && v.regEfe != null && !window.__pnTest) {
      var deb2 = r2(num(v.efe) - vwGastos()), da = r2(num(v.regEfe));
      if (deb2 - da > 0.5 && !confirm('Debías regresar ' + money(deb2) + ' y escribiste ' + money(da) + '.\nSe te anota un faltante de ' + money(r2(deb2 - da)) + ' (se descuenta de tu pago).\n¿Terminar así?')) return;
    }
  } catch (e) {}
  var r = _vwA86t.apply(this, arguments);
  /* 176 (chofer 0017 #2, dueño 94 #4) al terminar el viaje se guarda con qué tanque regresó el vehículo: la salida del otro día propone ese y ya no avisa gasolina de mentira */
  try { if (v && v.k0t86 === 'reg' && S.vw !== v || (v && v.k0t86 === 'reg' && v.k !== 'reg')) { var tq = v.tankReg || v.tank; if (v.veh != null && tq && TANK[tq] != null) { S.tank76 = S.tank76 && typeof S.tank76 === 'object' ? S.tank76 : {}; S.tank76[String(v.veh)] = { t: tq, f: iso(TODAY), ch: v.quien, vj86: 1 }; } } } catch (e) {}
  try { (S.faltantes || []).slice(nF).forEach(function (f) { if (f && !f.txt && f.pend) { f.txt = 'Faltó efectivo del viaje (' + fCorta91(iso(TODAY)) + ')'; f.vj86 = 1; } }); } catch (e) {}
  return r;
};

/* 169) (dueño 93 #2) "Confirmar y guardar" el costo del viaje dejaba un mayoreo más barato que lo que cuesta la caja o el kilo
         (240 con la caja a 277.73): el chofer podía vender con pérdida sin pedir permiso. Ahora no se guarda y dice cuánto cuesta. */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="cvconfirm2"]'); if (!b) return;
  try {
    var c = cargaById(+b.dataset.id), l = S.lp; if (!c || !l) return; var k = cvCalc(c).k, M = [];
    if (c.cajas && num(l.mR) > 0 && num(l.mR) < num(k.costoCaja) - 0.005) M.push('el mayoreo de la caja (' + money(num(l.mR)) + ') es menor a lo que te cuesta (' + f2(k.costoCaja) + ')');
    if (c.kgM && num(l.mM) > 0 && num(l.mM) < num(k.costoKgM) - 0.005) M.push('el mayoreo del kilo de macho (' + f2(num(l.mM)) + ') es menor a lo que te cuesta (' + f2(k.costoKgM) + ')');
    if (!M.length) return;
    e.preventDefault(); e.stopImmediatePropagation(); S.modal = null;
    toast('No se guardó: ' + M.join(' y ') + '. Sube el mayoreo en el paso "Precio de mayoreo".'); render();
  } catch (er) {}
}, true);

/* 171) (dueño 91 #4, 92 #3, chofer 2314 #2) Regla del dueño: salir con pérdida (la carga no cubre gasolina y desgaste) pide permiso.
         Al tocar "Iniciar" se le manda la pregunta al administrador y el chofer espera. El dueño contesta en Inicio "Sí, que salga" o
         "No, que cargue más". Si en 10 minutos no contesta, el chofer ya puede salir (y al dueño le llega que salió sin respuesta). */
if (NB_SH.indexOf('perdPide86') < 0) NB_SH.push('perdPide86');
try { if (B44.arr.indexOf('perdPide86') < 0) B44.arr.push('perdPide86'); } catch (e) {}
var PERD_MIN86 = 10;
function perdPideDe86(ch) { var d = iso(TODAY); return (S.perdPide86 || []).filter(function (x) { return x && +x.ch === +ch && x.f === d && !x.usado; }).slice(-1)[0] || null; }
function perdPer86(v) {
  var ch = +S.chofHoy, q = perdPideDe86(ch), ahora = Date.now();
  if (q && q.cajas !== v.cajas) { q.usado = 'cambio'; q = null; }  /* cambió la carga: se pregunta de nuevo */
  if (!q) {
    S.perdPide86 = S.perdPide86 || [];
    q = { id: ahora, ch: ch, f: iso(TODAY), t: ahora, est: 'pend', cajas: v.cajas, kg: v.kg || 0, gana: r2(v.gana), min: v.min };
    S.perdPide86.push(q);
    (S.avPrecio = S.avPrecio || []).push('URGENTE: ' + chofN(ch) + ' quiere salir con ' + v.cajas + ' caja' + (v.cajas === 1 ? '' : 's') + ': la vuelta pierde ~' + money(-v.gana) + '. Contesta en Inicio si sale así o carga más (si no contestas en ' + PERD_MIN86 + ' minutos, podrá salir).');
    try { nbEmpuja(); } catch (e) {}
    abrirModal('Pide permiso para salir', 'Con lo que llevas la vuelta <b>pierde ~' + money(-v.gana) + '</b>' + (v.min != null ? ' (para no perder hacen falta ' + v.min + ' cajas)' : '') + '.<br><br>Ya se le preguntó al administrador. Espera su respuesta o carga más cajas. Si en ' + PERD_MIN86 + ' minutos no contesta, podrás salir.', []);
    render(); return 'bloq';
  }
  if (q.est === 'ok') { q.usado = 'ok'; return 'ok'; }
  if (q.est === 'no') { toast('El administrador dijo que cargues más antes de salir.'); return 'bloq'; }
  var falta = Math.ceil((q.t + PERD_MIN86 * 60000 - ahora) / 60000);
  if (falta > 0) { toast('Esperando el permiso del administrador. Si no contesta, podrás salir en ' + falta + ' minuto' + (falta === 1 ? '' : 's') + '.'); return 'bloq'; }
  q.usado = 'tarde'; try { var qq = 'URGENTE: ' + chofN(ch) + ' quiere salir con '; S.avPrecio = (S.avPrecio || []).filter(function (t) { return String(t).indexOf(qq) !== 0; }); } catch (er) {} (S.avPrecio = S.avPrecio || []).push('URGENTE: ' + chofN(ch) + ' salió con pérdida (~' + money(-q.gana) + ') sin tu respuesta: pasaron ' + PERD_MIN86 + ' minutos.');
  return 'tarde';
}
var _rdPp86 = render;
render = function () {
  var r = _rdPp86.apply(this, arguments);
  try {
    if (S.role !== 'admin' || !S.tab || (S.tab.admin && S.tab.admin !== 'inicio') || document.querySelector('[data-x="pp86"]')) return r;
    var d = iso(TODAY), L = (S.perdPide86 || []).filter(function (x) { return x && x.f === d && x.est === 'pend' && !x.usado; }); if (!L.length) return r;
    var m = document.querySelector('main'); if (!m) return r;
    var h = L.map(function (x) { return '<div class="card alert" data-x="pp86" style="border-left:4px solid #b91c1c"><b>🚚 ' + esc(chofN(x.ch)) + ' quiere salir con pérdida</b><div style="margin-top:4px">Lleva ' + x.cajas + ' caja' + (x.cajas === 1 ? '' : 's') + (x.kg ? ' y ' + n65(x.kg) + ' kg' : '') + ': la vuelta pierde ~' + money(-x.gana) + (x.min != null ? '. Para no perder hacen falta ' + x.min + ' cajas' : '') + '.</div><div class="lbl">Si no contestas, podrá salir a las ' + new Date(x.t + PERD_MIN86 * 60000).toLocaleTimeString('es-MX', { hour: 'numeric', minute: '2-digit' }) + '.</div><div style="display:flex;gap:8px;margin-top:8px"><button class="btn" style="flex:1;min-height:52px" data-act="pp86ok" data-id="' + x.id + '">Sí, que salga</button><button class="btn sec" style="flex:1;min-height:52px" data-act="pp86no" data-id="' + x.id + '">No, que cargue más</button></div></div>'; }).join('');
    var w = document.createElement('div'); w.innerHTML = h; var first = m.querySelector('.card');
    Array.prototype.slice.call(w.children).reverse().forEach(function (c) { if (first) first.before(c); else m.prepend(c); });
  } catch (e) {}
  return r;
};
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="pp86ok"],[data-act="pp86no"]'); if (!b || S.role !== 'admin') return;
  e.preventDefault(); e.stopImmediatePropagation();
  try {
    var x = (S.perdPide86 || []).filter(function (z) { return z && String(z.id) === b.dataset.id; })[0]; if (!x || x.est !== 'pend') return;
    var si = b.dataset.act === 'pp86ok'; x.est = si ? 'ok' : 'no'; x.r = { f: iso(TODAY), h: hhmm(), q: quien() }; /* 196 (dueño 98 #4) ya contestado: se quita su URGENTE */ try { var pq = ' quiere salir con ' + x.cajas + ' caja'; S.avPrecio = (S.avPrecio || []).filter(function (t) { return !(String(t).indexOf('URGENTE: ' + chofN(x.ch) + pq) === 0); }); } catch (er) {}
    S.rutaAv = S.rutaAv || {}; S.rutaAv[x.ch] = (S.rutaAv[x.ch] || []).concat([si ? 'El administrador te dio permiso de salir con ' + x.cajas + ' caja' + (x.cajas === 1 ? '' : 's') + '. Toca "Iniciar".' : 'El administrador dice que cargues más antes de salir.']);
    S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: (si ? 'Dio permiso a ' : 'No dio permiso a ') + chofN(x.ch) + ' de salir con pérdida (' + x.cajas + ' cajas)' });
    toast(si ? 'Listo: ya puede salir' : 'Listo: le pediste que cargue más'); try { nbEmpuja(); } catch (er) {} render();
  } catch (er) {}
}, true);

/* 172) (chofer 2314 #3) Las cajas que "se vendieron y la app no las guardó" no le daban comisión al chofer: la semana se cuenta con sus
         ventas guardadas (logsPer118) y esas no están. Ahora entran a su semana como una venta de contado de ese día. */
var _lP86v = logsPer118;
logsPer118 = function (c, ini, hasta) {
  var L = _lP86v.apply(this, arguments);
  try {
    if (!c || !ini || !hasta || ini > hasta) return L;
    (S.ventaNoReg86 || []).forEach(function (x) {
      if (!x || +x.ch !== +c.id || !x.f || x.f < ini || x.f > hasta || !(num(x.valor) > 0)) return;
      L.push({ id: 'vnr86_' + x.t, c: x.c, R: num(x.R), M: num(x.M), total: num(x.valor), pago: num(x.valor), abono: 0, f: x.f, vnr86: 1 });
    });
  } catch (e) {}
  return L;
};

/* 175) (dueño 94 #2) El folio se ponía al final del texto de la transferencia ("Cliente · Chofer · folio …1234") y varias partes de la app
         toman el último pedazo como el nombre del chofer: "No llegó" decía "se le cobra a folio …aaaa" y no encontraba al chofer.
         Ahora el folio va antes del chofer, y las que ya estaban guardadas se acomodan solas (sin perder nada). */
function fol86N(n, fo) {
  var q = String(n || '').split(' · ').filter(function (p) { return !/^folio …/.test(p); }); var ch = q.length > 1 ? q.pop() : null;
  q.push('folio …' + fo); if (ch != null) q.push(ch); return q.join(' · ');
}
function fol86Arregla() {
  try { (S.bancoMov || []).forEach(function (x) { if (!x || !x.folio86 || typeof x.n !== 'string') return; var q = x.n.split(' · '); if (q.length > 1 && /^folio …/.test(q[q.length - 1])) { q.pop(); x.n = fol86N(q.join(' · '), x.folio86); } }); } catch (e) {}
}
var _rdFo86 = render;
render = function () { try { if (S.role === 'admin') fol86Arregla(); } catch (e) {} return _rdFo86.apply(this, arguments); };

/* 177) (chofer 0017 #6, dueño 94 #8) El aviso de foto negra traía códigos ("2027-08-12, cxF") y mandaba uno por foto (6 en una revisión).
         Ahora dice el nombre de la foto como se ve en pantalla y junta las del día en un solo URGENTE. */
var FN86 = { cxF: 'la foto de la carga', gas: 'el tablero de gasolina', odo: 'el odómetro', tank: 'el tanque' };
function fn86Nom(t, nm) {
  try {
    if (FN86[nm]) return FN86[nm];
    var el = t, txt = '';
    for (var i = 0; i < 4 && el && !txt; i++) { el = el.parentElement; if (!el) break; txt = String(el.textContent || '').replace(/[^\wáéíóúñü ]/gi, ' ').replace(/\s+/g, ' ').trim(); if (txt.length > 40) txt = ''; }
    if (txt) return txt.toLowerCase();
  } catch (e) {}
  return /^[a-z]{2,4}F?$/i.test(nm || '') ? 'una foto' : String(nm || 'una foto');
}
function fn86Av(t, nm) {
  if (/^(gch|cambio|gsf|cbx)/i.test(String(nm || ''))) return; /* 184 (dueño 95 #5) el gasto y el cambio de fruta ya tienen su propio aviso con lo de la foto */
  var d = iso(TODAY), ch = S.chofHoy, n = fn86Nom(t, nm); S.fn86 = S.fn86 && S.fn86.d === d && +S.fn86.ch === +ch ? S.fn86 : { d: d, ch: ch, L: [] };
  if (S.fn86.L.indexOf(n) < 0) S.fn86.L.push(n);
  var pre = 'URGENTE: ' + chofN(ch) + ' subió ', L = S.fn86.L, tx = pre + (L.length === 1 ? 'una foto negra' : L.length + ' fotos negras') + ' hoy (' + fCorta91(d) + '): ' + L.join(', ') + '. No se ve nada: pídele que las tome otra vez.';
  S.avPrecio = S.avPrecio || []; var j = -1;
  S.avPrecio.forEach(function (a, i) { if (typeof a === 'string' && a.indexOf(pre) === 0 && a.indexOf('(' + fCorta91(d) + ')') > 0 && /foto(s)? negra/.test(a)) j = i; });
  if (j >= 0) S.avPrecio[j] = tx; else S.avPrecio.push(tx);
}

/* 180) (dueño 94 #6, chofer 2253 confusas #1-2) Los permisos quedaban escondidos: la tarjeta salía 4 pantallas abajo en Inicio y en otras
         secciones nada, mientras el chofer espera frente al cliente. Y la de fiar no decía cuánto quería fiar ni el límite.
         Ahora: arriba de cualquier pantalla del dueño sale "🔔 X espera tu permiso" con un botón que lleva a la tarjeta; la tarjeta de
         fiar va primero en Inicio y dice cuánto quiere fiar, cuánto debe y su límite. */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="permpide"]'); if (!b || S.role !== 'rep') return;
  var k = null; try { k = entregaCalc(); } catch (er) {} var n0 = (S.permisos || []).length;
  setTimeout(function () { try { var p = (S.permisos || [])[n0]; if (p && k && k.c && +p.c === +k.c.id) { p.m86 = r2(num(k.quedaEntrega)); p.lim86 = r2(num(k.c.lim)); p.deb86 = r2(num(k.c.cred)); try { if (typeof nbEmpuja === 'function') nbEmpuja(); } catch (er2) {} /* 193 (dueño 100 #2) mandarlo a la nube: si no, al dueño no le llegaba cuánto */ } } catch (er) {} }, 0);
}, true);
var _pH86p = permsHTML;
permsHTML = function () {
  var h = _pH86p.apply(this, arguments);
  try {
    if (!h) return h;
    (S.permisos || []).filter(function (x) { return x && x.est === 'pend' && x.m86 != null; }).forEach(function (p) {
      var c = cl(p.c); if (!c) return; var t = '<b>' + esc(c.n) + '</b></div>';
      var add = '<div style="font-size:16px;margin-top:2px">Quiere fiarle <b>' + money(p.m86) + '</b>' + (p.lim86 > 0 ? ' · su límite es ' + money(p.lim86) : '') + '</div>';
      var i = h.indexOf('quiere fiarle a <b>' + esc(c.n) + '</b>'); if (i < 0) return; var j = h.indexOf('<div class="lbl">', i); if (j < 0) return; h = h.slice(0, j) + add + h.slice(j);
    });
    h = h.replace('<div class="card alert" style="padding:10px 12px;border-width:2px">', '<div class="card alert" data-x="perm86" style="padding:10px 12px;border-width:2px">');
  } catch (e) {}
  return h;
};
function permEsp86() {
  var d = iso(TODAY), o = [];
  try {
    (S.permisos || []).forEach(function (x) { if (x && x.est === 'pend' && (!x.f || x.f === d)) o.push(chofN(x.ch) + ': fiar a ' + ((cl(x.c) || {}).n || 'un cliente')); });
    (S.mayPide || []).forEach(function (x) { if (x && x.est === 'pend' && x.f === d) o.push(chofN(x.ch) + ': mayoreo a ' + ((cl(x.c) || {}).n || 'un cliente')); });
    (S.perdPide86 || []).forEach(function (x) { if (x && x.est === 'pend' && x.f === d && !x.usado) o.push(chofN(x.ch) + ': salir con pérdida'); });
  } catch (e) {}
  return o;
}
var _rdPe86 = render;
render = function () {
  var r = _rdPe86.apply(this, arguments);
  try {
    if (S.role !== 'admin' || document.getElementById('perm86b')) return r;
    var L = permEsp86(); if (!L.length) return r; var m = document.querySelector('main'); if (!m) return r;
    var en = S.tab && (S.tab.admin || 'inicio') === 'inicio';
    if (en) { var pc = m.querySelector('[data-x="perm86"]'); if (pc && m.firstElementChild !== pc) m.insertBefore(pc, m.firstElementChild); if (pc) return r; }
    var d = document.createElement('div'); d.id = 'perm86b'; d.className = 'card alert'; d.style.cssText = 'position:sticky;top:0;z-index:30;padding:10px 12px;border-width:2px';
    d.innerHTML = '<b>🔔 Te están esperando (' + L.length + ')</b><div style="font-size:15px">' + L.map(esc).join('<br>') + '</div><button class="btn" style="margin-top:8px;min-height:52px" data-act="perm86ir">Ver y contestar</button>';
    m.insertBefore(d, m.firstChild);
  } catch (e) {}
  return r;
};
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="perm86ir"]'); if (!b) return; e.preventDefault(); e.stopImmediatePropagation();
  try { S.tab.admin = 'inicio'; render(); window.scrollTo(0, 0); var c = document.querySelector('[data-x="perm86"],[data-x="pp86"]'); if (c) c.scrollIntoView({ block: 'start' }); } catch (er) {}
}, true);

/* 182) (dueño 97 #1) Las transferencias que ya quedaron en "No llegó" con "se le cobra al chofer" pero sin cobrarse a nadie (el folio
         tapaba el nombre del chofer) se cobran ahora, una sola vez, con aviso al dueño y al chofer. */
function tr86Atoradas() {
  var n = 0;
  try {
    (S.bancoMov || []).forEach(function (x) {
      if (!x || x.t !== 'Transferencia' || x.pend79 !== 'no' || x.falt81 || x.cli86 || x.atr86) return; if (!(x.conf79 && x.conf79.f && x.conf79.f < iso(TODAY))) return; /* solo las de días pasados: hoy el dueño todavía está contestando */
      var q = String(x.n || '').split(' · '), chn = q[q.length - 1], c = (S.choferes || []).filter(function (z) { return z && z.n === chn; })[0]; if (!c) return;
      x.atr86 = iso(TODAY); x.falt81 = 1; n++;
      S.faltantes = S.faltantes || []; S.faltantes.push({ ch: +c.id, m: r2(num(x.m)), fecha: iso(TODAY), desc: true, pend: true, txt: 'Transferencia que no llegó: ' + money(x.m) + ' (' + q[0] + ')' });
      S.rutaAv = S.rutaAv || {}; S.rutaAv[c.id] = (S.rutaAv[c.id] || []).concat(['Se te anotó un faltante de ' + money(x.m) + ' por la transferencia que no llegó (' + q[0] + ').']);
      S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: 'La app', x: 'Faltante de ' + c.n + ' por ' + money(x.m) + ': transferencia que no llegó (' + q[0] + '), que no se había cobrado' });
      (S.avPrecio = S.avPrecio || []).push('Se le anotó a ' + c.n + ' un faltante de ' + money(x.m) + ' por la transferencia de ' + q[0] + ' que no llegó (no se había cobrado a nadie).');
    });
  } catch (e) {}
  return n;
}
var _rdTa86 = render;
render = function () { try { if (S.role === 'admin') { fol86Arregla(); tr86Atoradas(); } } catch (e) {} return _rdTa86.apply(this, arguments); };

/* 186) (dueño 95 #2) "Compra en 30 días" solo sumaba y nunca bajaba. Con los datos reales se calcula de las ventas de los
         últimos 30 días (rutas guardadas + la de hoy). Se recalcula una vez al día o cuando hay ventas nuevas. */
var C3086 = { k: '' };
function c3086() {
  if (typeof MODO === 'undefined' || MODO !== 'vacio') return;
  try {
    var k = iso(TODAY) + '|' + (S.log || []).length + '|' + (S.rutasHist || []).length + '|' + Object.keys(S.chSt || {}).map(function (i) { return ((S.chSt[i] || {}).log || []).length; }).join(',');
    if (C3086.k === k) return; C3086.k = k;
    var m = {}, t0 = TODAY.getTime();
    for (var i = 0; i < 30; i++) {
      var d = iso(new Date(t0 - i * 864e5));
      rutasDia82(d).forEach(function (r) { (r.log || []).forEach(function (l) { if (l && !l.anul && l.c != null) m[l.c] = r2((m[l.c] || 0) + num(l.total)); }); });
    }
    var ini = !S.c3086ini; (S.cli || []).forEach(function (c) { c.c30 = m[c.id] || 0; if (ini && c.mayoreo && c.mayBase != null) mayBaseFijar(c); });
    if (ini) S.c3086ini = iso(TODAY); /* la primera vez la base del mayoreo se toma de la cuenta nueva: así nadie pierde el mayoreo por el número viejo inflado */
  } catch (e) {}
}
var _rdC3086 = render;
render = function () { try { if (S.role === 'admin') c3086(); } catch (e) {} return _rdC3086.apply(this, arguments); };
['c3086ini', 'fm66P'].forEach(function (k) { if (NB_SH.indexOf(k) < 0) NB_SH.push(k); });

/* 188) (dueño 96 #2, 95 #6) Al recibir, el último paso decía "Todo cuadra ✓" (o "El efectivo cuadra · revisa las vacías") aunque
         se contaron menos cajas o kilos de los que debía traer; se sabía hasta tocar Terminar. Ahora lo dice ahí mismo. */
var _rcHft86 = rcHTML;
rcHTML = function () {
  var h = _rcHft86.apply(this, arguments);
  try {
    var x = S.rcv; if (!h || !x || x.p !== 3) return h;
    var D = rcDebe(), fR = Math.max(0, Math.round(num(D.R)) - Math.round(num(x.R))), fM = Math.max(0, r2(num(D.M) - num(x.M))), fV = Math.max(0, Math.round(num(D.V)) - Math.round(num(x.V)));
    if (!(fR > 0 || fM > 0.05 || fV > 0)) return h;
    var p = [];
    if (fR > 0) p.push(fR + (fR === 1 ? ' caja llena' : ' cajas llenas'));
    if (fM > 0.05) p.push(fM + ' kg de macho');
    if (fV > 0) p.push(fV + (fV === 1 ? ' caja vacía' : ' cajas vacías'));
    var t = 'Falta' + (p.length > 1 || fR > 1 || (fR === 0 && fV > 1) ? 'n ' : ' ') + p.join(' y ');
    h = h.replace(/<div class="q">(Todo cuadra ✓|El efectivo cuadra · revisa las vacías)<\/div>/, '<div class="q">El efectivo cuadra, pero ' + t.charAt(0).toLowerCase() + t.slice(1) + '</div><div class="lbl" data-x="rcft86" style="margin:4px 2px 8px">Al tocar Terminar te pregunto qué pasó.</div>');
  } catch (e) {}
  return h;
};

/* 189) (dueño 95 #6, 96 #8) Plurales con 1: "Faltan 1 caja", "1 cajas", "Entregó sus 1 ticket". Se corrigen en lo que se ve. */
var PL86 = [[/\bFaltan 1 (caja|kg)\b/g, 'Falta 1 $1'], [/\bSobran 1 (caja|kg)\b/g, 'Sobra 1 $1'], [/(^|[^\d.,$])1 cajas\b/g, function (m, a) { return a + '1 caja'; }], [/(^|[^\d.,$])1 (vacías|llenas)\b/g, function (m, a, w) { return a + '1 ' + (w === 'vacías' ? 'vacía' : 'llena'); }],
  [/\b(sus|los) 1 tickets?\b/gi, function (m, a) { return /^s/i.test(a) ? 'su ticket' : 'el ticket'; }], [/\b1 tickets\b/g, '1 ticket'], [/\b1 clientes\b/g, '1 cliente'], [/\b1 días\b/g, '1 día']];
var PL86T = /\bFaltan 1 |\bSobran 1 |(^|[^\d.,$])1 (cajas|vacías|llenas|tickets|clientes|días)\b|\b(sus|los) 1 ticket/i;
function pl86(s) { s = String(s); if (!PL86T.test(s)) return s; PL86.forEach(function (r) { s = s.replace(r[0], r[1]); }); return s; }
function pl86Dom(root) {
  try {
    if (!root || !PL86T.test(root.textContent || '')) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) { var v = n.nodeValue; if (v && PL86T.test(v)) { var t = pl86(v); if (t !== v) n.nodeValue = t; } }
  } catch (e) {}
}
/* sin vigilar toda la pantalla (eso rompía el "no redibujar mientras escribes"): se corrige en los avisos, ventanas, historial y lo que se dibuja de Inicio y Bodega */
if (typeof abrirModal === 'function') { var _amPl86 = abrirModal; abrirModal = function (t, b) { var a = [].slice.call(arguments); if (typeof t === 'string') a[0] = pl86(t); if (typeof b === 'string') a[1] = pl86(b); return _amPl86.apply(this, a); }; }
if (typeof exist65 === 'function') { var _exPl86 = exist65; exist65 = function () { var d = _exPl86.apply(this, arguments); try { if (d && d.nodeType) pl86Dom(d); else if (typeof d === 'string') d = pl86(d); } catch (e) {} return d; }; }
if (typeof recFaltaTxt === 'function') { var _rfPl86 = recFaltaTxt; recFaltaTxt = function () { return pl86('Faltan ' + _rfPl86.apply(this, arguments)).replace(/^Falta(n)? /, ''); }; }
var _tsPl86 = toast;
toast = function (t) { var a = [].slice.call(arguments); if (typeof t === 'string') a[0] = pl86(t); return _tsPl86.apply(this, a); };

/* 190) (dueño 96 #4) El aviso de taras decía "Cuéntalas en Bodega → Taras" y "Ir" llevaba a Existencias. Ahora dice el nombre real
         y, al tocar Ir desde ese aviso, abre "Comprar cajas o ajustar el conteo" en "Ajuste por conteo". */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('button,[data-act]'); if (!b || S.role !== 'admin') return;
  var c = b.closest('.card,[role="alert"],li,details'); if (!c || String(c.textContent || '').indexOf('Ajuste por conteo') < 0 || !/^\s*Ir\b|Ver|Revisar/i.test(b.textContent || '')) return;
  setTimeout(function () {
    try {
      if (S.tab && S.tab.admin !== 'bodega') return;
      S.dOpen = S.dOpen || {}; S.dOpen.bzcj = true; S.cj = S.cj || {}; S.cj.tipo = 'conteo'; render();
      setTimeout(function () { var d = document.querySelector('details[data-k="bzcj"]'); if (d) { d.open = true; try { d.scrollIntoView({ block: 'center' }); } catch (er) {} } }, 60);
    } catch (er) {}
  }, 80);
}, true);

/* 194) (chofer 0124 #4, dueño 98 #1, 100 #4) Tras recuperar una venta que no alcanzó a guardarse, el contador de notas no avanzaba y
         tres ventas quedaron con el mismo ticket (B-0236). Ahora el número siguiente nunca es menor que el más alto ya usado. Además
         las ventas recuperadas reciben el nombre del cliente (cn). */
function folMax86(se) {
  var mx = 0, re = new RegExp('^' + String(se).replace(/[^A-Za-z0-9]/g, '') + '-(\\d+)$');
  var ver = function (L) { (L || []).forEach(function (l) { var m = l && re.exec(String(l.folio107 || '')); if (m) mx = Math.max(mx, +m[1]); }); };
  try { ver(S.log); (S.rutasHist || []).forEach(function (r) { if (r) ver(r.log); }); Object.keys(S.chSt || {}).forEach(function (i) { ver((S.chSt[i] || {}).log); }); } catch (e) {}
  return mx;
}
var _fN86 = folioNota107;
folioNota107 = function () {
  try { var c = (S.choferes || []).filter(function (x) { return +x.id === +S.chofHoy; })[0]; if (c) { var mx = folMax86(serie107(c)); if (num(c.folio107) < mx) c.folio107 = mx; } } catch (e) {}
  return _fN86.apply(this, arguments);
};
var _jL86n = j86Lee;
j86Lee = function () {
  var r = _jL86n.apply(this, arguments);
  try { if (r) (S.log || []).forEach(function (l, i) { if (l && l.c != null && !l.cn) { var c = cl(+l.c); if (c) l.cn = c.n; } if (l && !l.id) l.id = 'j86_' + Date.now().toString(36) + '_' + i; }); } catch (e) {}
  return r;
};

/* 199) (dueño 99 #1-3) En el costo del viaje, el mayoreo propuesto venía con pérdida (240 con la caja a 273.73) y para subirlo eran
         36 toques de $5. Ahora la propuesta nunca baja del costo, y el número grande se puede tocar para escribir la cantidad. */
var _lpSt86 = lpSt;
lpSt = function (c) {
  var l = _lpSt86.apply(this, arguments);
  try {
    if (l && !l.mFix86 && c) { l.mFix86 = 1; var k = cC(c), cR = num(k.costoCaja), cM = num(k.costoKgM);
      if (cR > 0 && num(l.mR) < cR) l.mR = String(Math.ceil(cR / 5) * 5);
      if (cM > 0 && num(l.mM) < cM) l.mM = String(Math.ceil(cM * 2) / 2); }
  } catch (e) {}
  return l;
};
var _bP86 = bigPrecio;
bigPrecio = function (tit, cost, key) {
  var h = _bP86.apply(this, arguments);
  try { h = h.replace(/<div class="cnt" style="([^"]*)">([^<]*)<\/div>/, function (m, st, v) { return '<input class="cnt" style="' + st + ';width:170px;text-align:center;border:2px solid var(--line,#ccc);border-radius:12px" type="number" inputmode="decimal" step="any" min="0" aria-label="' + esc(String(tit).replace(/<[^>]+>/g, '')) + '" data-bind="lp.' + key + '" value="' + esc(String(num((S.lp || {})[key]))) + '">'; }); } catch (e) {}
  return h;
};

/* 200) (chofer 0138 #1) El tanque de salida del viaje venía en "Lleno" aunque el vehículo regresó en 1/4. Ahora propone el último
         tanque conocido de ese vehículo (al terminar un viaje o una ruta). Se puede cambiar. */
function tk86(id) { try { var t = S.tank76 && S.tank76[String(id)]; return t && t.t && TANK[t.t] != null ? t.t : 'Lleno'; } catch (e) { return 'Lleno'; } }

/* 202) (chofer 0230 #1, dueño 101 #2) El chofer cobró la deuda completa ($450), anotó un abono de $200 y se fue sin ticket. Al
         dueño le llegaba el URGENTE, pero quedaba en el lugar 62 de Pendientes y "Resolver" no dejaba cobrarle al chofer.
         Ahora sale arriba en Inicio con dos botones: "Sí, solo abonó" y "Pagó más: cobrarle la diferencia al chofer". */
var AB86RE = /^URGENTE: (.+) quedó con deuda de \$([\d,.]+) \(abonó \$([\d,.]+), antes debía \$([\d,.]+)\) y se fue SIN ticket.* · entregó (.+)$/;
function ab86Lee(t) { var m = AB86RE.exec(String(t || '')); if (!m) return null; var n = function (x) { return num(String(x).replace(/,/g, '')); }; return { cli: m[1], deb: n(m[2]), ab: n(m[3]), antes: n(m[4]), ch: m[5] }; }
function ab86Lista() { var o = []; (S.avPrecio || []).forEach(function (t, i) { var x = ab86Lee(t); if (x && x.deb > 0.005) { x.i = i; o.push(x); } }); return o; } /* 216 (dueño 108 #1) solo si quedó debiendo */
var _rdAb86 = render;
render = function () {
  var r = _rdAb86.apply(this, arguments);
  try {
    if (S.role !== 'admin' || S.encOn || (S.tab && S.tab.admin !== 'inicio')) return r;
    var m = document.querySelector('main'); if (!m || m.querySelector('[data-x="ab86"]')) return r;
    var L = ab86Lista(); if (!L.length) return r;
    var d = document.createElement('div'); d.dataset.x = 'ab86';
    d.innerHTML = L.map(function (x) {
      return '<div class="card alert" style="border-left:4px solid #b91c1c;margin-bottom:10px"><b>💵 ¿' + esc(x.cli) + ' solo abonó ' + money(x.ab) + '?</b>'
        + '<div style="margin-top:4px">' + esc(x.ch) + ' anotó un abono de <b>' + money(x.ab) + '</b> (debía ' + money(x.antes) + ') y el cliente se fue sin ticket. Quedó debiendo <b>' + money(x.deb) + '</b>. Pregúntale al cliente cuánto pagó.</div>'
        + '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button class="btn" style="flex:1 1 140px;min-height:52px" data-act="ab86si" data-i="' + x.i + '">Sí, solo abonó ' + money(x.ab) + '</button>'
        + '<button class="btn sec" style="flex:1 1 140px;min-height:52px" data-act="ab86mas" data-i="' + x.i + '">Pagó más: cobrarle la diferencia a ' + esc(x.ch) + '</button></div></div>';
    }).join('');
    var h1 = m.querySelector('h1'); if (h1) h1.after(d); else m.prepend(d);
  } catch (e) {}
  return r;
};
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="ab86si"],[data-act="ab86mas"]'); if (!b || S.role !== 'admin') return;
  e.preventDefault(); e.stopImmediatePropagation();
  try {
    var i = +b.dataset.i, x = ab86Lee((S.avPrecio || [])[i]); if (!x) { render(); return; }
    if (b.dataset.act === 'ab86si') { S.avPrecio.splice(i, 1); S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: 'Confirmó con ' + x.cli + ' que solo abonó ' + money(x.ab) }); toast('Listo: ' + x.cli + ' sigue debiendo ' + money(x.deb)); render(); return; }
    var v = window.__pnTest ? window.__ab86 : prompt('¿Cuánto le pagó ' + x.cli + ' en total a ' + x.ch + '?\n(' + x.ch + ' anotó ' + money(x.ab) + '; debía ' + money(r2(x.ab + x.deb)) + ')', String(r2(x.ab + x.deb)));
    if (v == null) return;
    var pag = r2(num(String(v).replace(/[$,\s]/g, ''))), dif = r2(Math.min(x.deb, pag - x.ab));
    if (!(dif > 0.005)) { toast('Eso no es más de lo que anotó (' + money(x.ab) + ')'); return; }
    var c = (S.cli || []).filter(function (z) { return z && z.n === x.cli; })[0], ch = (S.choferes || []).filter(function (z) { return z && z.n === x.ch; })[0];
    if (!ch) { toast('No encontré a ' + x.ch); return; }
    if (!confirm(x.cli + ' pagó ' + money(pag) + ' y ' + x.ch + ' anotó ' + money(x.ab) + '.\n\n• A ' + x.cli + ' se le bajan ' + money(dif) + ' de su deuda (queda en ' + money(r2(Math.max(0, (c ? num(c.cred) : x.deb) - dif))) + ').\n• A ' + x.ch + ' se le anota un faltante de ' + money(dif) + ' (se descuenta de su pago).\n\n¿Lo registro?')) return;
    if (c) c.cred = r2(Math.max(0, num(c.cred) - dif));
    S.faltantes = S.faltantes || []; S.faltantes.push({ ch: +ch.id, m: dif, fecha: iso(TODAY), desc: true, pend: true, ab86: 1, txt: 'Cobró ' + money(pag) + ' a ' + x.cli + ' y anotó ' + money(x.ab) });
    S.rutaAv = S.rutaAv || {}; S.rutaAv[ch.id] = (S.rutaAv[ch.id] || []).concat(['Se te anotó un faltante de ' + money(dif) + ': ' + x.cli + ' dice que te pagó ' + money(pag) + ' y anotaste ' + money(x.ab) + '.']);
    S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: x.cli + ' pagó ' + money(pag) + ' y ' + x.ch + ' anotó ' + money(x.ab) + ': faltante de ' + money(dif) + ' para ' + x.ch + ' y la deuda del cliente baja lo mismo' });
    S.avPrecio.splice(i, 1);
    toast('Listo: se le anotó a ' + x.ch + ' un faltante de ' + money(dif)); render(); try { if (typeof nbEmpuja === 'function') nbEmpuja(); } catch (er) {}
  } catch (er) {}
}, true);

/* 204) (chofer 0315 #1) En la vuelta 2 la lista de ventas empieza de nuevo, pero las paradas de la vuelta 1 seguían apuntando a su
         lugar viejo: "Entregas hechas" ponía a El Jarocho dos veces y "Corregir" en Doña Chela podía cambiar la venta de El Jarocho.
         Ahora una parada que apunta a la venta de otro cliente se busca su venta de verdad, o se suelta (ya no se puede corregir desde ahí). */
function logI86() {
  try {
    var L = S.log || [];
    (S.stops || []).forEach(function (s) {
      if (!s || s.logI == null) return; var l = L[s.logI];
      if (l && +l.c === +s.c) return;
      var j = -1; L.forEach(function (x, k) { if (x && +x.c === +s.c && !x.anul) j = k; });
      var usado = (S.stops || []).some(function (o) { return o !== s && o && o.logI === j; });
      s.logI = j > -1 && !usado ? j : null;
    });
  } catch (e) {}
}
var _rdLi86 = render;
render = function () { try { if (S.role === 'rep') logI86(); } catch (e) {} return _rdLi86.apply(this, arguments); };

/* 206) (dueño 104 #1, chofer 0503 #1 y 0440 #3) "Corregir" una entrega de la vuelta 1 cambiaba la venta de OTRO cliente: la corrección
         guardaba solo la posición en la lista (logI) y la lista empieza de nuevo en cada vuelta. Ahora la corrección guarda el número
         interno de la venta y su cliente; al aprobar se busca por ese número y, si no está o es de otro cliente, no se aplica. */
function corr86Log(x) {
  var L = S.log || [], j = -1;
  if (x && x.lid) L.forEach(function (l, k) { if (l && l.id === x.lid) j = k; });
  else if (x && x.logI != null && L[x.logI] && +L[x.logI].c === +x.c) j = x.logI;
  return j > -1 && +L[j].c === +x.c ? j : -1;
}
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="corrnew"],[data-act="corrsend"],[data-act="corrok"]'); if (!b) return;
  try {
    var a = b.dataset.act;
    if (a === 'corrnew' || a === 'corrsend') {
      var st = a === 'corrnew' ? S.stops[+b.dataset.i] : (S.corr && S.stops[S.corr.i]), l = st && st.logI != null ? (S.log || [])[st.logI] : null;
      if (!st || !l || +l.c !== +st.c) { e.preventDefault(); e.stopImmediatePropagation(); S.corr = null; toast('Esta entrega es de una vuelta que ya se cerró. Pídele al administrador que la corrija al revisar ese cierre.'); render(); return; }
      if (a === 'corrsend') { if (!l.id) l.id = 'e' + Date.now().toString(36); var n0 = (S.corrs || []).length, lid = l.id;
        setTimeout(function () { try { (S.corrs || []).slice(n0).forEach(function (x) { if (x && !x.lid) x.lid = lid; }); } catch (er) {} }, 0); }
      return;
    }
    var x = (S.corrs || [])[+b.dataset.i]; if (!x) return;
    var j = corr86Log(x);
    if (j < 0) { e.preventDefault(); e.stopImmediatePropagation(); x.est = 'no'; x.no86 = 1; toast('No apliqué la corrección: esa venta de ' + ((cl(+x.c) || {}).n || 'ese cliente') + ' ya no está en la ruta de hoy (es de otra vuelta). Revísala en su cierre.'); render(); return; }
    x.logI = j;
  } catch (er) {}
}, true);

/* 207) (dueño 103 #4 y #5, chofer 0440 #1, 0503 #2) Varios avisos y el historial guardaban "Hoy lunes" en lugar de la fecha. Al otro
         día ya no se sabía de cuándo eran, y un aviso de hoy quedaba idéntico al de otro día (la lista no guarda dos textos iguales):
         el gasto con foto negra repetido no avisaba. Ahora lo nuevo se guarda con su fecha real ("lun 23 ago"). */
function fe86(t) {
  var d = fCorta91(iso(TODAY));
  return String(t).replace(/\b(Hoy|Ayer) (lunes|martes|miércoles|jueves|viernes|sábado|domingo)\b/g, function (m, w) {
    if (w === undefined) return m; return m.indexOf('Ayer') === 0 ? (function () { var a = new Date(TODAY.getTime()); a.setDate(a.getDate() - 1); return fCorta91(iso(a)); })() : d;
  });
}
var _rdFe86 = render;
render = function () {
  try {
    var A = S.avPrecio; if (A && A.length !== S.fe86a) { for (var i = Math.max(0, S.fe86a == null ? A.length : S.fe86a); i < A.length; i++) if (typeof A[i] === 'string') A[i] = fe86(A[i]); S.fe86a = A.length; }
    var H = S.hist; if (H && H.length !== S.fe86h) { for (var j = Math.max(0, S.fe86h == null ? H.length : S.fe86h); j < H.length; j++) { var h = H[j]; if (h && typeof h.t === 'string') { if (!h.f) h.f = iso(TODAY); h.t = fe86(h.t); } } S.fe86h = H.length; }
  } catch (e) {}
  return _rdFe86.apply(this, arguments);
};

/* 209) (dueño 103 #1, chofer 0440 #2) "Se vendieron y la app no las guardó (el dinero sí llegó)" se aceptaba aunque el dinero NO
         llegó: el chofer vendía una caja, se quedaba los $450 y nadie se los cobraba. Ahora se compara con el efectivo contado: si no
         sobra el dinero de esas cajas, avisa y se le anota al chofer como faltante. */
var _rAp209 = recAplicar;
recAplicar = function (c, modo) {
  if (modo !== 'vendio86') return _rAp209.apply(this, arguments);
  try {
    var d = recDifs(S.cierre.res, c), R = Math.max(0, -d.dR), Mk = Math.max(0, -d.dM), v = r2(R * num(S.precio && S.precio.R) + Mk * num(S.precio && S.precio.M));
    var D = rcDebe(), E = S.rcv && S.rcv.E != null && S.rcv.E !== '' ? num(S.rcv.E) : null, sobra = E == null ? null : r2(E - D.efe);
    if (v > 0 && sobra != null && sobra < v - 1) {
      var falta = r2(v - Math.max(0, sobra));
      var ok = window.__pnTest ? true : confirm('Según el efectivo que contaste, el dinero de esas cajas no llegó: valen ' + money(v) + ' y ' + (sobra > 0.5 ? 'solo sobran ' + money(sobra) : 'no sobra nada') + '.\n\nAceptar = se le anota a ' + chofN(S.chofHoy) + ' como faltante (' + money(falta) + ').\nCancelar = regresar a revisar.');
      if (!ok) return;
      S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: 'Recepción: dijo que se vendieron ' + R + ' caja' + (R === 1 ? '' : 's') + ' sin anotar, pero el dinero (' + money(v) + ') no llegó: se le anota a ' + chofN(S.chofHoy) });
      return _rAp209.call(this, c, 'chofer');
    }
  } catch (e) {}
  return _rAp209.apply(this, arguments);
};

/* 210) (dueño 103 #3, chofer 0440 #7) El permiso para fiar se crea en el asistente (l63), después del toque, y el arreglo 193 buscaba
         el permiso en el momento del toque: nunca llevaba el monto. Ahora, al dibujar, el permiso de hoy sin monto toma lo de la entrega
         que se está capturando (cuánto quiere fiar, cuánto debe y su límite) y se manda a la nube. */
var _rdPf86 = render;
render = function () {
  try {
    if (S.role === 'rep' && S.permisos && S.permisos.length) {
      var k = null, hoy = iso(TODAY), cam = false;
      S.permisos.forEach(function (p) {
        if (!p || p.est !== 'pend' || p.f !== hoy || p.m86 != null || +p.ch !== +S.chofHoy) return;
        if (!k) { try { k = entregaCalc(); } catch (er) { k = {}; } }
        var c = k && k.c && +k.c.id === +p.c ? k.c : cl(+p.c); if (!c) return;
        p.m86 = k && k.c && +k.c.id === +p.c ? r2(num(k.quedaEntrega)) : 0; p.lim86 = r2(num(c.lim)); p.deb86 = r2(num(c.cred)); cam = true;
      });
      if (cam) setTimeout(function () { try { if (typeof nbEmpuja === 'function') nbEmpuja(); } catch (er) {} }, 0);
    }
  } catch (e) {}
  return _rdPf86.apply(this, arguments);
};

/* 212) (dueño 107 #1 y #5, chofer 0604 #1 y #3) El encargado, con solo "Recibir los cierres", podía tocar "Pagó todo" o "Registrar
         abono": la deuda se borraba, la caja subía con dinero que no existe y al dueño no le llegaba nada. También quitaba el
         "No se le da mayoreo". Ahora cobrar deudas y quitar ese bloqueo necesitan el permiso "Autorizar fiados"; con permiso, cada
         cobro le llega al dueño como URGENTE con cliente y monto. */
window.addEventListener('click', function (e) {
  if (typeof enc83 !== 'function' || !enc83()) return;
  var b = e.target.closest && e.target.closest('[data-act="cobrartodo"],[data-act="cobrar"],[data-act="maysi"]'); if (!b) return;
  var a = b.dataset.act, c = cl(+b.dataset.id);
  if (!encP83('fiar')) { e.preventDefault(); e.stopImmediatePropagation(); toast(a === 'maysi' ? 'Quitar ese bloqueo solo lo hace el administrador.' : 'Tu permiso no incluye cobrar deudas. Si el cliente quiere pagar, avísale al administrador.'); return; }
  if (!c) return; var d0 = num(c.cred), n0 = (S.cobros || []).length;
  setTimeout(function () {
    try {
      var cob = (S.cobros || []).slice(n0), m = r2(sum(cob, function (x) { return num(x.m); })) || r2(d0 - num(c.cred));
      if (a === 'maysi') { encAv86('le volvió a permitir el mayoreo a ' + c.n + '.'); return; }
      if (m > 0) S.avPrecio.push('URGENTE: ' + chofN(+S.enc.ch) + ' (encargado) cobró ' + money(m) + ' de la deuda de ' + c.n + ' (' + fCorta91(iso(TODAY)) + '). Confírmalo con el cliente y pídele ese dinero.');
    } catch (er) {}
  }, 400);
}, true);

/* 213) (dueño 107 #3, chofer 0604 #2) Al regresar de vacaciones, "Pídele cuentas" era solo un letrero: no había dónde anotar cuánto
         regresó el encargado de lo que se le dejó. Ahora la ventana pregunta "¿Cuánto te regresó?". Si falta (después de sus gastos
         anotados), la caja baja lo que no está y se le anota al encargado como faltante, con aviso. */
var _vT86 = vacTermina;
vacTermina = function (auto) {
  var P = S.vacPlan ? JSON.parse(JSON.stringify(S.vacPlan)) : null;
  var r = _vT86.apply(this, arguments);
  try {
    if (P && num(P.efe) > 0 && S.modal) {
      var nm = chofN(P.ch), g = r2(sum((S.gastos || []).filter(function (x) { return x && !x.anul && x.f >= P.desde && x.caja !== false && /\(encargado\)/.test(String(x.q || '')); }), function (x) { return num(x.m); }));
      S.vac86 = { ch: +P.ch, efe: r2(num(P.efe)), g: g };
      S.modal.m += '<div class="field" style="margin-top:8px"><label for="vac86d">¿Cuánto te regresó ' + esc(nm) + ' de los ' + money(P.efe) + '?' + (g > 0 ? ' (anotó gastos por ' + money(g) + ')' : '') + '</label><input id="vac86d" type="number" inputmode="decimal" step="any" min="0" placeholder="$"></div>';
      S.modal.b = [['Guardar lo que regresó', 'vac86ok'], ['Después', 'modalok', '', ' sec']];
    }
  } catch (e) {}
  return r;
};
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="vac86ok"]'); if (!b || !S.vac86) return; e.preventDefault(); e.stopImmediatePropagation();
  try {
    var V = S.vac86, el = document.getElementById('vac86d'), raw = el ? el.value : (window.__pnTest ? window.__vac86 : '');
    if (raw === '' || raw == null) { toast('Escribe cuánto te regresó (si no te dio nada, escribe 0)'); window._faltaSel = '#vac86d'; return; }
    var dv = r2(num(raw)), falta = r2(V.efe - V.g - dv), nm = chofN(V.ch);
    if (falta > 0.5) {
      S.cajaAj86 = S.cajaAj86 || []; S.cajaAj86.push({ f: iso(TODAY), h: hhmm(), m: -falta, q: quien(), mot: 'Faltaron de lo que se le dejó a ' + nm + ' (encargado)' });
      S.faltantes = S.faltantes || []; S.faltantes.push({ ch: V.ch, m: falta, fecha: iso(TODAY), desc: true, pend: true, vac86: 1, txt: 'De los ' + money(V.efe) + ' que se le dejaron de encargado' });
      S.rutaAv = S.rutaAv || {}; S.rutaAv[V.ch] = (S.rutaAv[V.ch] || []).concat(['De los ' + money(V.efe) + ' que te dejaron de encargado faltaron ' + money(falta) + ': se te descuentan de tu pago.']);
      S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: nm + ' regresó ' + money(dv) + ' de los ' + money(V.efe) + ' (gastos ' + money(V.g) + '): faltante de ' + money(falta) });
      toast('Faltaron ' + money(falta) + ': se le anotan a ' + nm);
    } else {
      if (dv > V.efe - V.g + 0.5) { S.cajaAj86 = S.cajaAj86 || []; S.cajaAj86.push({ f: iso(TODAY), h: hhmm(), m: r2(dv - (V.efe - V.g)), q: quien(), mot: 'Sobró de lo que se le dejó a ' + nm }); }
      S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: nm + ' regresó ' + money(dv) + ' de los ' + money(V.efe) + ' (gastos ' + money(V.g) + '): cuadra' });
      toast('Cuadra: ' + nm + ' regresó lo que le dejaste');
    }
    S.vac86 = null; S.modal = null; render();
  } catch (er) {}
}, true);

/* 214) (dueño 105 #1, chofer 0517 #1) Gasolina inventada con el tanque lleno y foto negra: la app la descubría, pero el aviso
         quedaba en el lugar 312 y al recibir decía "Todo cuadra". Ahora, al recibir, junto a cada gasto sale en rojo por qué es
         sospechoso: si no cabían esos litros en el tanque, o si la foto sale negra. */
function rcGxMot86(g) {
  var M = [];
  try {
    if (/^r/.test(g.k)) {
      var rc = (S.recs || [])[+g.k.slice(1)], vh = vehHoy(), cap = num(vh && vh.capL), ini = S.cierre && S.cierre.tankIni;
      if (rc && cap > 0 && TANK[ini] != null) { var cabe = r2(cap * (1 - TANK[ini])), km = Math.max(0, num(S.cierre.odo) - num(S.cierre.odoIni)); if (num(rc.litros) > cabe + km / 4 + 3) M.push('No le cabían: salió con el tanque en ' + ini + ' (le cabían unos ' + Math.round(cabe) + ' L)'); }
    }
    var n = chofN(S.chofHoy), mm = money(g.m);
    (S.avPrecio || []).forEach(function (t) { t = String(t); if (t.indexOf(n) > -1 && t.indexOf(mm) > -1 && /foto(s)? (sale |salió )?negra|foto negra/i.test(t) && M.indexOf('La foto sale negra: no se ve el ticket') < 0) M.push('La foto sale negra: no se ve el ticket'); });
    if (g.f && S.neg86 && S.neg86[g.f.length + '|' + g.f.slice(-40)]) { if (M.indexOf('La foto sale negra: no se ve el ticket') < 0) M.push('La foto sale negra: no se ve el ticket'); }
    if (!g.f) M.push('Sin foto del ticket');
  } catch (e) {}
  return M;
}
var _rcH86m = rcHTML;
rcHTML = function () {
  var h = _rcH86m.apply(this, arguments);
  try {
    if (!h || !S.rcv || S.rcv.p !== 3 || h.indexOf('data-x="rcgx86"') < 0 || h.indexOf('data-x="rcmot86"') > -1) return h;
    rcGx86().forEach(function (g) {
      var M = rcGxMot86(g); if (!M.length) return;
      var pat = '<span>' + esc(g.t) + '</span><b>' + money(g.m) + '</b></div>', i = h.indexOf(pat); if (i < 0) return;
      h = h.slice(0, i + pat.length) + '<div class="neg" data-x="rcmot86" style="font-weight:700;font-size:15px">⚠️ ' + M.map(esc).join(' · ') + '</div>' + h.slice(i + pat.length);
    });
    /* fotos: se revisan en segundo plano y se vuelve a dibujar */
    S.neg86 = S.neg86 || {}; rcGx86().forEach(function (g) { if (!g.f || typeof oscura86 !== 'function') return; var k = g.f.length + '|' + g.f.slice(-40); if (k in S.neg86) return; S.neg86[k] = false; oscura86(g.f, function (neg) { if (neg) { S.neg86[k] = true; try { render(); } catch (er) {} } }); });
    if (/data-x="rcmot86"/.test(h)) h = h.replace(/<div class="q">(Todo cuadra ✓)<\/div>/, '<div class="q">El efectivo cuadra · revisa los gastos marcados</div>');
  } catch (e) {}
  return h;
};

/* 215) (chofer 0650 #1, 0440 #4) Después de un cambio por fruta mala en la vuelta 1, el cierre de la vuelta 2 volvía a restarlo:
         "llenas que regresan 0" (o "−1") cuando traía 1. Ahora, al empezar otra vuelta, los cambios de las vueltas anteriores quedan
         marcados y ya no cuentan en el cierre nuevo (ya se recibieron con su vuelta). */
var _cb86v = cb67Mios;
cb67Mios = function () { return (_cb86v.apply(this, arguments) || []).filter(function (x) { return !(x && x.vPrev86); }); };
var _rdCv86 = render;
render = function () {
  try {
    var n = (S.cierresPrev || []).length;
    if (S.cv86n == null) S.cv86n = n;
    else if (n > S.cv86n) { (S.cambios || []).forEach(function (x) { if (x && !x.vPrev86 && (x.f66 == null || x.f66 === (S.rutaDia80 || iso(TODAY)))) x.vPrev86 = n; }); S.cv86n = n; }
    else if (n < S.cv86n) S.cv86n = n;
  } catch (e) {}
  return _rdCv86.apply(this, arguments);
};
/* (chofer 0650 #2) "Corregir" con S.corr vacío tumbaba la app al dibujar */
var _cF86 = corrForm;
corrForm = function () { try { var x = S.corr; if (!x || x.i == null || !S.stops[x.i] || S.stops[x.i].logI == null || !S.log[S.stops[x.i].logI]) { S.corr = null; return ''; } } catch (e) { S.corr = null; return ''; } return _cF86.apply(this, arguments); };
