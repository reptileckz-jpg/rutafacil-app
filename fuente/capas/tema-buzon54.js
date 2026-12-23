/* ===================== 54 · Reportes urgentes del día 3 y 4 (pruebas en celulares, APK de pruebas 1.0.87–1.0.88) =====================
   1) URGENTÍSIMO · Un cierre ya recibido regresaba como "Sin recibir" al día siguiente (la marca de recibido se perdía en la nube):
      la caja perdía el efectivo recibido, las taras brincaban y se podía recibir dos veces (duplicando cajas, kilos y faltantes).
      Ahora: a) el celular del chofer ya no puede cambiar ni borrar en la nube un cierre guardado ni los cierres de caja que ya existen
      (solo agregar nuevos); b) el celular del administrador se acuerda de lo que recibió: si la marca se pierde, la regresa (con su
      efectivo en la caja) y no deja recibir el mismo cierre dos veces.
   2) El dueño se atoraba con la ventana de pago (igual que con la del precio): el tutorial ahora espera a que se cierre CUALQUIER
      ventana, no solo la del precio.
   3) Gasolina a $50 el litro pasaba: ahora más de $40 por litro no se acepta, y si el precio es muy distinto del último (15 % o más)
      se registra pero le llega un aviso al dueño.
   ============================================================================================ */
/* ---------- 1a) el chofer solo agrega, no cambia lo que ya está en la nube ---------- */
var NB54_PROT = ['atras93', 'cierresPrev'];
var _nbCod54 = nbCodifica;
nbCodifica = function (u, v) {
  var L = _nbCod54.apply(this, arguments);
  try {
    if (L && u && u.ruta == null && NB54_PROT.indexOf(u.k) > -1 && S.role === 'rep') {
      var C = NB.C[u.id] || {};
      Object.keys(C).forEach(function (f) { if (f[0] === 'e' || f[0] === 'o') L[f] = C[f]; });
    }
  } catch (e) {}
  return L;
};
/* ---------- 1b) el administrador se acuerda de lo que recibió ---------- */
var REC54 = { k: 'rec54', m: null };
function rec54() { if (!REC54.m) { try { REC54.m = JSON.parse(localStorage.getItem(REC54.k) || '{}') || {}; } catch (e) { REC54.m = {}; } } return REC54.m; }
function rec54Guarda() { try { localStorage.setItem(REC54.k, JSON.stringify(REC54.m || {})); } catch (e) {} }
var _atS54 = atrasSale93;
atrasSale93 = function (recibido) {
  var x = S.atr93, k = x && x.k, n0 = (S.cierresPrev || []).length;
  var r = _atS54.apply(this, arguments);
  try {
    var e = k && (S.atras93 || {})[k];
    if (recibido && e && e.hecho) {
      var cp = (S.cierresPrev || []).length > n0 ? JSON.parse(JSON.stringify(S.cierresPrev[S.cierresPrev.length - 1])) : null;
      rec54()[k] = { rec: e.rec || { f: iso(TODAY), h: hhmm() }, cp: cp };
      rec54Guarda();
    }
  } catch (er) {}
  return r;
};
function rec54Revisa() {
  try {
    if (S.role !== 'admin' || S.atr93) return false;
    var M = rec54(), A = S.atras93 || {}, cambio = false;
    Object.keys(M).forEach(function (k) {
      var e = A[k], m = M[k]; if (!e || !m) return;
      if (!e.hecho) { e.hecho = 1; e.rec = m.rec; cambio = true; S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: 'La app', x: 'El cierre del ' + fCorta91(e.f) + ' de ' + chofN(+e.id) + ' ya estaba recibido: se regresó la marca de recibido' }); }
      if (m.cp) {
        var P = S.cierresPrev = S.cierresPrev || [];
        var ya = P.some(function (c) { return c && c.atras94 && +c.ch === +m.cp.ch && c.f === m.cp.f; });
        if (!ya) { var c2 = JSON.parse(JSON.stringify(m.cp)); c2.n = P.length + 1; c2.rest54 = 1; P.push(c2); cambio = true; }
      }
    });
    return cambio;
  } catch (e) { return false; }
}
var _atA54 = atrasAbre93;
atrasAbre93 = function (k) {
  try {
    var m = rec54()[k], e = (S.atras93 || {})[k];
    var hist = e && (S.rutasHist || []).some(function (h) { return h && h.f === e.f && +h.ch === +e.id && h.recibido94; });
    if (m || (e && e.rec) || hist) {
      if (e && !e.hecho) { e.hecho = 1; e.rec = (m && m.rec) || e.rec || { f: iso(TODAY), h: hhmm() }; }
      toast('Ese cierre ya lo recibiste' + (m && m.rec && m.rec.f ? ' el ' + fCorta91(m.rec.f) : '') + '. No se recibe dos veces.');
      try { render(); } catch (er) {}
      return;
    }
  } catch (er) {}
  return _atA54.apply(this, arguments);
};
var _rdRec54 = render;
render = function () {
  try { if (rec54Revisa()) { try { if (typeof nbEmpuja === 'function') setTimeout(nbEmpuja, 0); } catch (er) {} } } catch (e) {}
  return _rdRec54.apply(this, arguments);
};
/* ---------- 2) el tutorial espera a que se cierre cualquier ventana ---------- */
var _te54 = tut53Espera;
tut53Espera = function () {
  if (_te54.apply(this, arguments)) return true;
  try {
    if (S.modal) return true;
    var D = document.querySelectorAll('[role="dialog"]');
    for (var i = 0; i < D.length; i++) { var d = D[i]; if (d.id === 'tutov' || d.closest('#tutov')) continue; if (d.getClientRects().length) return true; }
  } catch (e) {}
  return false;
};
var _rdTut54 = render;
render = function () {
  var r = _rdTut54.apply(this, arguments);
  /* si una ventana se abrió después del tutorial, se quita el tutorial (regresa cuando se cierre la ventana) */
  try { if (S.tut && document.getElementById('tutov') && tut53Espera()) { var o = document.getElementById('tutov'); o.remove(); clearTimeout(REC54.t); REC54.t = setTimeout(function () { try { if (S.tut && !tut53Espera()) render(); } catch (e) {} }, 400); } } catch (e) {}
  return r;
};
/* ---------- 3) gasolina: precio por litro creíble ---------- */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="recargar"]'); if (!b || !S.rc) return;
  try {
    var pp = num(S.rc.precio) || rcPrecio(), lt = num(S.rc.litros); if (!(pp > 0) || !(lt > 0)) return;
    if (pp > 40) { e.preventDefault(); e.stopImmediatePropagation(); toast('¿' + money(pp) + ' el litro? Revisa el precio del ticket.'); return; }
    var v = vehHoy(), ult = num(v && v.precio);
    if (ult > 0 && Math.abs(pp - ult) / ult >= 0.15) { S.avPrecio = S.avPrecio || []; S.avPrecio.push('Revisa la gasolina de ' + chofN(S.chofHoy) + ': anotó ' + money(pp) + ' el litro; la última vez fue ' + money(ult) + ' (' + (v.n || '') + ')'); }
  } catch (er) {}
}, true);
