/* ===================== 58 · Reparar días que una copia vieja dañó + "Buscando los datos de hoy" (pruebas en celulares, 23 dic) =====================
   Reportes 0817 y 0822 del Claude de la PC:
   - El dueño ahora guarda en su celular, de cada cierre que recibe, lo recibido, el resumen y las ventas. Si después una ruta guardada de ese
     día y chofer aparece SIN su cierre (la pisó una copia vieja), se le regresan las ventas, el cierre y el dinero recibido (la caja vuelve a
     cuadrar). Solo repara cierres recibidos con esta versión o después: los días dañados antes no se pueden rehacer.
   - Al chofer, mientras espera los datos de la nube en la mañana, ya no le sale "Jornada finalizada" de ayer: sale "Buscando los datos de hoy…".
   ============================================================================================ */
var REC58 = { k: 'rec58', m: null, max: 70 };
function rec58() { if (!REC58.m) { try { REC58.m = JSON.parse(localStorage.getItem(REC58.k) || '{}') || {}; } catch (e) { REC58.m = {}; } } return REC58.m; }
function rec58Guarda() {
  try {
    var M = REC58.m || {}, ks = Object.keys(M).sort(function (a, b) { return String(M[a].f).localeCompare(String(M[b].f)); });
    while (ks.length > REC58.max) delete M[ks.shift()];
    localStorage.setItem(REC58.k, JSON.stringify(M));
  } catch (e) {}
}
function rec58Anota() {
  try {
    if (S.role !== 'admin' || S.atr93) return false;
    var M = rec58(), nuevo = false;
    function ve(o, id) {
      if (!o || o.cierreReg == null || !o.cierre || !o.cierre.sent || !o.cierre.res || !o.rutaDia80) return;
      var k = (+id) + '|' + o.rutaDia80, m = M[k], n = (o.log || []).length;
      if (m && m.n >= n && JSON.stringify(m.reg) === JSON.stringify(o.cierreReg)) return;
      M[k] = { f: o.rutaDia80, ch: +id, n: n, reg: JSON.parse(JSON.stringify(o.cierreReg)), res: JSON.parse(JSON.stringify(o.cierre.res)), log: JSON.parse(JSON.stringify(o.log || [])), recep: o.recep ? JSON.parse(JSON.stringify(o.recep)) : null };
      nuevo = true;
    }
    if (S.chofHoy != null && !S.arOn) ve({ cierreReg: S.cierreReg, cierre: S.cierre, rutaDia80: S.rutaDia80, log: S.log, recep: S.recep }, S.chofHoy);
    Object.keys(S.chSt || {}).forEach(function (id) { ve(S.chSt[id], id); });
    if (nuevo) rec58Guarda();
    return nuevo;
  } catch (e) { return false; }
}
function rec58Repara() {
  try {
    if (S.role !== 'admin' || S.atr93) return false;
    var M = rec58(), cambio = false;
    (S.rutasHist || []).forEach(function (h) {
      if (!h || h.parcial120 || h.recibido94 || h.cierreReg82) return;
      var m = M[(+h.ch) + '|' + h.f]; if (!m || !m.reg) return;
      /* un cierre recibido no se recibe dos veces: si ya está como atrasado recibido, no se suma aquí */
      /* 58b · solo se salta si su dinero de verdad entró por "cierre atrasado" (cierresPrev); las marcas de la memoria no suman dinero */
      var porAtr = (S.cierresPrev || []).some(function (c) { return c && c.atras94 && +c.ch === +h.ch && c.f === h.f; })
        || (S.rutasHist || []).some(function (x) { return x && x !== h && x.recibido94 && +x.ch === +h.ch && x.f === h.f; });
      if (porAtr) return;
      h.log = JSON.parse(JSON.stringify(m.log || [])); h.res = JSON.parse(JSON.stringify(m.res)); h.enviado = true;
      h.cierreReg82 = JSON.parse(JSON.stringify(m.reg)); if (m.recep && !h.recep82) h.recep82 = JSON.parse(JSON.stringify(m.recep)); h.rep58 = 1;
      S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: 'La app', x: 'La ruta guardada del ' + fCorta91(h.f) + ' de ' + chofN(+h.ch) + ' había perdido su cierre: se regresaron sus ' + (m.log || []).length + ' venta(s) y lo recibido (' + money(num(m.reg.rec)) + ')' });
      cambio = true;
    });
    return cambio;
  } catch (e) { console.error('58 repara', e); return false; }
}
var _rdRec58 = render;
render = function () {
  try { rec58Anota(); if (rec58Repara()) { try { if (typeof nbEmpuja === 'function') setTimeout(nbEmpuja, 0); } catch (er) {} } } catch (e) {}
  return _rdRec58.apply(this, arguments);
};
/* el chofer en la mañana, mientras llega la nube */
var _ru58 = ruta;
ruta = function () {
  try {
    if (S.role === 'rep' && typeof nb55Espera === 'function' && nb55Espera() && S.rutaDia80 && S.rutaDia80 !== iso(TODAY))
      return '<div class="card" style="padding:22px 16px;text-align:center"><div style="font-size:20px;font-weight:800">Buscando los datos de hoy…</div>'
        + '<div class="lbl" style="margin-top:8px;font-size:15px">Espera unos segundos mientras llegan de la nube. Si no tienes señal, en menos de un minuto puedes empezar tu día.</div></div>';
  } catch (e) {}
  return _ru58.apply(this, arguments);
};
