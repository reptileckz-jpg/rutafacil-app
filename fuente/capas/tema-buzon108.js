/* ===================== TEMA · Buzón 108: una sola cuenta de ganancia (unión Pecas + nube, 1 ene) =====================
   Decisión de Ricardo: no hay porcentaje fijo. Hay UNA cuenta: ventas − costo de la fruta − gastos, con su desglose, y es la misma
   cifra en Inicio, Cuadre y Estadísticas.
   La cuenta oficial es la del Cuadre (cuadreDia121, tema-cuadre.js):
     ventas − costo de la fruta − gastos del día − desgaste de vehículos − sueldos del día − comisiones − merma.
   Estadísticas daba otra porque:
     - restaba los gastos fijos prorrateados Y OTRA VEZ cuando se pagaban (contados dos veces);
     - restaba el pago de sueldos el día que se pagó y no el día que se trabajó;
     - restaba las reparaciones del vehículo, que ya van en el desgaste por kilómetro;
     - no restaba el desgaste ni las comisiones, y redondeaba renglón por renglón.
   Ahora cada día de Estadísticas (hist82 → HIST) toma sus cifras de cuadreDia121. Un gasto fijo cuenta una sola vez: cuando se paga.
   No cambia la caja, las deudas ni ningún registro: solo la forma de sumar. La demo (datos de ejemplo) se queda igual.
   Nombres 108. Va después de buzon107, antes de tema-quieto-fin.js.
   ============================================================================================ */
var SUMA108 = ['gd', 'gs', 'gx', 'ne', 'mt'];
SUMA108.forEach(function (k) { if (GF.indexOf(k) < 0) GF.push(k); });
function real108() { return typeof MODO !== 'undefined' && MODO === 'vacio'; }

/* ---------- la fila de un día, con las cifras del Cuadre ---------- */
function fila108(r, T) {
  var op = r2(num(T.op)), mt = r2(num(T.mant));
  if (r.gt0 == null) { r.gt0 = num(r.gt); r.gm0 = num(r.gm); }
  r.ing = r2(num(T.venta)); r.gan = r2(num(T.gan)); r.ganF = r.gan; r.mv = r2(num(T.merma));
  r.gd = r2(num(T.desg)); r.gs = r2(num(T.suT)); r.gx = r2(num(T.comT)); r.mt = mt;
  /* los gastos del día por tipo; «Otros» es lo que falta para dar exactamente lo que dice el Cuadre */
  r.gm = Math.max(0, r2(num(r.gm0) - mt)); if (r.gm < 1) r.gm = 0;
  r.go = r2(op - num(r.gc) - num(r.gk) - num(r.gv) - r.gm);
  if (r.go < 0) { ['gm', 'gv', 'gk', 'gc'].forEach(function (k) { if (r.go < 0) { var q = Math.min(num(r[k]), -r.go); r[k] = r2(num(r[k]) - q); r.go = r2(r.go + q); } }); }
  r.gt = r2(op + r.gd + r.gs + r.gx);
  r.ne = r2(num(T.neto));
  return r;
}
function vacia108(d) { var r = { d: d, sg108: 1 }; GF.forEach(function (k) { r[k] = 0; }); return r; }
/* velocidad: el Cuadre de un día busca lo de ese día en listas completas; repetido para todo el año trababa cada toque. Mientras
   se calcula se le pasan solo los registros de ese día (misma función, mismos números) y al terminar se regresan las listas. */
var DIA108 = { rutasHist: function (x) { return x.f; }, gastos: function (x) { return x.f || x.f82; }, vlVentas: function (x) { return x.f82; }, cobros: function (x) { return x.f; },
  mermas: function (x) { return x.fecha; }, bancoMov: function (x) { return x.f; }, ventaNoReg86: function (x) { return x.f; } };
var MEMO108 = { g: '', d: {} };
function porDia108(f) {
  var K = Object.keys(DIA108).filter(function (k) { return Array.isArray(S[k]); }), todo = {}, idx = {};
  K.forEach(function (k) { var o = idx[k] = {}; todo[k] = S[k]; S[k].forEach(function (x) { if (!x) return; var d = DIA108[k](x); if (d) (o[d] = o[d] || []).push(x); }); });
  /* un día pasado que no cambió no se vuelve a calcular: se compara TODO lo que entra a su cuenta (sus registros, sueldos, cargas,
     precios, vehículos y ajustes). Si algo cambió, aunque sea un centavo, se calcula de nuevo. Hoy y los días con ruta abierta, siempre */
  var sin = function (k, v) { return typeof v === 'string' && v.length > 300 ? v.length : v; }, sg = '', viva = {}, hoy = iso(TODAY);
  try {
    sg = JSON.stringify([hoy, S.precio, S.cfg, S.cargas, S.vlProd, (S.veh || []).map(function (v) { return v && [v.id, v.n, v.desg]; }), (S.choferes || []).map(function (c) { return c && [c.id, c.n, c.puesto, c.sz, c.ing, c.baja118, c.faltas118, c.vac118, c.descW118, c.desc118, c.comM, c.comP]; }), S.resDia && S.resDia._hasta], sin);
    viva[hoy] = 1; rutaIds120().forEach(function (id) { var r = rutaViva120(id); if (r) viva[r.rutaDia80 || hoy] = 1; });
  } catch (e) { sg = ''; }
  if (sg !== MEMO108.g) { MEMO108.g = sg; MEMO108.d = {}; }
  var firma = function (d) {
    return JSON.stringify([K.map(function (k) {
      return (idx[k][d] || []).map(function (x) { return k === 'rutasHist' ? [x.ch, x.n120, x.parcial120, x.id120, x.enviado, x.rescatado120, x.res, x.corte120, x.cierreReg82, x.log] : (x.foto ? Object.assign({}, x, { foto: 1 }) : x); });
    }), S.resDia && S.resDia[d]]);
  };
  try {
    return f(function (d) {
      var q = sg && !viva[d] ? firma(d) : '', m = q && MEMO108.d[d]; if (m && m.q === q) return m.T;
      K.forEach(function (k) { S[k] = idx[k][d] || []; }); var T = cuadreDia121(d);
      if (q) MEMO108.d[d] = { q: q, T: { venta: T.venta, op: T.op, mant: T.mant, gan: T.gan, merma: T.merma, desg: T.desg, suT: T.suT, comT: T.comT, neto: T.neto } };
      return T;
    });
  } finally { K.forEach(function (k) { S[k] = todo[k]; }); }
}
var _h82U108 = hist82;
hist82 = function () {
  var L = _h82U108.apply(this, arguments); if (!real108()) return L;
  try {
    var hoy = iso(TODAY), a = ini68(), by = {}, out = [];
    L.forEach(function (r) { if (r && r.d && !(a && r.d < a)) by[r.d] = Object.assign({}, r); });
    var D = Object.keys(by).sort(); if (!D.length) return L;
    /* los días sin ventas también cuestan (sueldos): se ponen desde que empieza el año de los primeros datos, igual que el Cuadre */
    var d = D[0].slice(0, 4) + '-01-01', i = 0; if (a && a > d) d = a;
    porDia108(function (cu) { for (; d <= hoy && i < 1500; d = addD121(d, 1), i++) {
      var T = cu(d), r = by[d];
      if (!r) { if (!(num(T.venta) || num(T.op) || num(T.desg) || num(T.suT) || num(T.comT) || num(T.merma) || num(T.mant))) continue; r = vacia108(d); }
      out.push(fila108(r, T));
    } });
    return out;
  } catch (e) { console.error('108 historial', e); return L; }
};
/* la fila que se guarda para siempre (resDia) se calcula con la función de antes; si ya trae lo de aquí, no importa: se vuelve a tomar del Cuadre */

/* ---------- sumar por periodo ---------- */
var _agg108 = agg;
agg = function () { HIST.forEach(function (r) { if (r.ne == null) { r.gd = num(r.gd); r.gs = num(r.gs); r.gx = num(r.gx); r.mt = num(r.mt); r.ne = num(r.gan) - num(r.gt) - num(r.mv); } }); return _agg108.apply(this, arguments); };
/* donde decía «Ganancia» y era la de la fruta sin gastos: mientras se dibuja, la ganancia es la oficial */
function conNeta108(f) {
  var L = HIST.slice(); L.forEach(function (r) { r.b108 = r.gan; r.gan = r.ne; });
  try { return f(); } finally { L.forEach(function (r) { r.gan = r.b108; delete r.b108; }); }
}
function sinFijo108(f) { var k = fijoMes; fijoMes = function () { return 0; }; try { return f(); } finally { fijoMes = k; } }

function suma108(rows) {
  var t = { ing: 0, fr: 0, gc: 0, gk: 0, gv: 0, gm: 0, go: 0, gd: 0, gs: 0, gx: 0, mt: 0, mv: 0, ne: 0, cr: 0, ab: 0, pp: 0, gt: 0 };
  rows.forEach(function (r) { Object.keys(t).forEach(function (k) { t[k] += num(k === 'fr' ? r.ganF : r[k]); }); });
  Object.keys(t).forEach(function (k) { t[k] = r2(t[k]); }); return t;
}
/* centavos solo cuando hacen falta: así el desglose siempre suma lo que dice el total */
function m108(v) { v = r2(v); var s = Math.abs(v), e = Math.abs(s - Math.round(s)) < 0.005; return (v < 0 ? '−' : '') + '$' + s.toLocaleString('es-MX', e ? { maximumFractionDigits: 0 } : { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
function desglose108(t) {
  var me = function (l, v) { return Math.abs(v) < 0.005 ? '' : rw('− ' + l, m108(v), 'neg'); };
  return rw('Ventas', m108(t.ing)) + rw('− Costo de la fruta vendida', m108(r2(t.ing - t.fr)), 'neg')
    + rw('<b>Ganancia de la fruta</b>', m108(t.fr), t.fr < 0 ? 'neg' : '')
    + me('Combustible de reparto', t.gc) + me('Casetas', t.gk) + me('Viáticos', t.gv) + me('Verificación y trámites del vehículo', t.gm) + me('Otros gastos (incluye los fijos que ya pagaste)', t.go)
    + me('Desgaste de vehículos', t.gd) + me('Sueldos por día trabajado', t.gs) + me('Comisiones', t.gx) + me('Merma', t.mv)
    + '<div class="row" data-x="gan108" style="min-height:60px;border-top:2px solid var(--line)"><b>Ganancia</b><span class="mid" style="' + (t.ne < 0 ? 'color:var(--danger)' : 'color:var(--accent)') + '">' + m108(t.ne) + '</span></div>'
    + '<div class="lbl">Ventas menos fruta menos gastos. Es la misma cifra en Inicio, Cuadre y Estadísticas.</div>'
    + (t.mt > 0.005 ? '<div class="lbl">Reparaciones y servicios de vehículos: ' + m108(t.mt) + '. Salen del desgaste; no se restan otra vez.</div>' : '');
}
var NODATA108 = '<div class="lbl">No hay datos en esa fecha.</div>';
var _gnH108 = gananciasHTML;
gananciasHTML = function () {
  if (!real108()) return _gnH108.apply(this, arguments);
  var rows = filtroRows(); return rows.length ? desglose108(suma108(rows)) : NODATA108;
};
var _rsH108 = resumenHTML;
resumenHTML = function () {
  if (!real108()) return _rsH108.apply(this, arguments);
  var rows = filtroRows(); if (!rows.length) return NODATA108;
  var t = suma108(rows), efe = r2(t.ne - t.cr + t.ab + t.pp), pv = sum(provDeb(), function (p) { return p.pen; });
  return desglose108(t)
    + '<details data-k="efe108"' + (S.dOpen && S.dOpen.efe108 ? ' open' : '') + '><summary><b>¿Cuánto de eso ya está en efectivo?</b></summary>'
    + rw('Ganancia', m108(t.ne)) + rw('Menos: lo que se vendió a crédito esos días', '−' + m108(t.cr)) + rw('Más: abonos cobrados', m108(t.ab)) + (t.pp ? rw('Más: fruta que se compró a crédito esos días', m108(t.pp)) : '')
    + rw('<b>Ganancia en efectivo</b>', m108(efe), efe < 0 ? 'neg' : '') + '</details>'
    + '<div class="lbl">Hoy en la app: los clientes te deben ' + money(credTotal()) + ' y tú debes ' + money(pv) + ' a proveedores.</div>';
};

/* ---------- metas, semana pasada y secciones de Estadísticas ---------- */
var _mL108 = metaLinea; metaLinea = function () { var a = arguments, me = this; return real108() ? sinFijo108(function () { return _mL108.apply(me, a); }) : _mL108.apply(me, a); };
var _mM108 = metaMesCard; metaMesCard = function () {
  var a = arguments, me = this; if (!real108()) return _mM108.apply(me, a);
  return sinFijo108(function () { return String(_mM108.apply(me, a)).replace('Ganancia (después de gastos, merma y fijos)', 'Ganancia (ventas menos fruta menos gastos)'); });
};
var _sC108 = semanaCard; semanaCard = function () { var h = _sC108.apply(this, arguments); return real108() ? String(h).replace('Ganancia después de gastos y merma', 'Ganancia') : h; };
var _lH108 = lunesHTML; lunesHTML = function () { var h = _lH108.apply(this, arguments); return real108() ? String(h).replace('Ganancia (después de gastos y merma)', 'Ganancia') : h; };
var EXTRA108 = [['gd', 'Desgaste de vehículos'], ['gs', 'Sueldos por día trabajado'], ['gx', 'Comisiones']], CGM108 = CATG.filter(function (x) { return x[0] === 'gm'; })[0];
var _eS108 = estSec;
estSec = function () {
  var a = arguments, me = this; if (!real108()) return _eS108.apply(me, a);
  var sec = S.st && S.st.sec, n0 = CATG.length, tx = CGM108 && CGM108[1];
  EXTRA108.forEach(function (x) { CATG.push(x); }); if (CGM108) CGM108[1] = 'Verificación y trámites del vehículo';
  try {
    /* un negocio en su primer mes no tiene «meses completos» que comparar */
    if (sec === 'ganancias' && agg(function (r) { return r.d.slice(0, 7); }).length < 2) return '<div class="card"><b>Desempeño financiero</b>' + filtroCtl() + '<div id="anRes" style="margin-top:6px">' + gananciasHTML() + '</div></div><div class="card"><div class="lbl">La comparación entre meses aparece cuando haya un mes completo.</div></div>';
    var h = conNeta108(function () { return _eS108.apply(me, a); });
    if (sec === 'ventas') { /* los promedios por día son de días en que se trabajó, no de días con solo sueldo */
      var M = '<div class="card"><b>Ventas por mes del año', i = h.indexOf(M), V = HIST.slice(), W = V.filter(function (r) { return !r.sg108; });
      if (i > -1 && W.length && W.length < V.length) {
        HIST.length = 0; W.forEach(function (r) { HIST.push(r); });
        try { var h2 = conNeta108(function () { return _eS108.apply(me, a); }), j = h2.indexOf(M); if (j > -1) h = h.slice(0, i) + h2.slice(j); }
        finally { HIST.length = 0; V.forEach(function (r) { HIST.push(r); }); }
      }
    }
    return h;
  } finally { CATG.length = n0; if (CGM108) CGM108[1] = tx; }
};
/* la ganancia por mes que usan «¿me alcanza?» y los préstamos también es la oficial */
var _gP108 = ganMesProm; ganMesProm = function () { if (!real108()) return _gP108.apply(this, arguments); var L = agg(function (r) { return r.d.slice(0, 7); }).slice(-12); return L.length ? sum(L, function (m) { return m.ne; }) / L.length : 0; };
var _lM108 = libreMeses; libreMeses = function () { if (!real108()) return _lM108.apply(this, arguments); return agg(function (r) { return r.d.slice(0, 7); }).slice(-12).map(function (m) { return { k: m.k, v: m.ne }; }); };
/* «cuánto se gastó» (dinero que salió) sigue siendo el gasto registrado, no el desgaste ni el sueldo por día */
function conGasto108(f) { HIST.forEach(function (r) { if (r.gt0 != null) { r.t108 = r.gt; r.gt = r.gt0; } }); try { return f(); } finally { HIST.forEach(function (r) { if (r.t108 != null) { r.gt = r.t108; delete r.t108; } }); } }
var _gPer108 = gPer; gPer = function () { var a = arguments, me = this; return conGasto108(function () { return _gPer108.apply(me, a); }); };
var _gUs108 = gastoUsual; gastoUsual = function () { var a = arguments, me = this; return conGasto108(function () { return _gUs108.apply(me, a); }); };

/* ---------- Inicio: mismos nombres que en el Cuadre ---------- */
var _cC108 = cuadreCard121;
cuadreCard121 = function () {
  return String(_cC108.apply(this, arguments)).replace('<br>Ganancia <b>', '<br>De la fruta <b>').replace('<div class="lbl">Neto</div>', '<div class="lbl">Ganancia de hoy</div>');
};
