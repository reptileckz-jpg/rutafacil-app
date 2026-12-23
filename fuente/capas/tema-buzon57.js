/* ===================== 57 · Copias viejas de una ruta ya no pisan el día de ayer + Gastos sin contar dos veces lo de hoy (pruebas en celulares, 23 dic) =====================
   Reporte 0802 del Claude de la PC:
   - En el "cambio de día", las rutas guardadas (S.chSt) se archivaban con la fecha de AYER aunque fueran de un día anterior. Una copia vieja
     del chofer (del 1 ene, sin cierre) se guardaba como si fuera del 2 ene y en la nube pisaba la ruta buena (con su cierre).
     Ahora: cada ruta se archiva con SU fecha; si ya hay una ruta guardada de esa fecha y chofer con su cierre, no se le encima una sin cierre;
     y la copia vieja del mismo chofer que trae la raíz se quita de las guardadas después de archivarla (no se pierde: queda en el historial).
   - Gastos: "Semana" y "Mes" sumaban dos veces los gastos de hoy.
   ============================================================================================ */
function h57Bueno(h) { return !!(h && !h.parcial120 && (h.res || h.enviado)); }
var _cdd57 = cambioDeDia;
cambioDeDia = function (viejo) {
  var hoy = iso(TODAY);
  if (!viejo || viejo === hoy) return _cdd57.apply(this, arguments);
  var viejas = {};
  try {
    Object.keys(S.chSt || {}).forEach(function (id) {
      var o = S.chSt[id];
      if (o && o.rutaDia80 && o.rutaDia80 < viejo) { viejas[id] = o; delete S.chSt[id]; }
    });
  } catch (e) { console.error('57 antes', e); }
  var n0 = (S.rutasHist || []).length, r, p0 = (typeof NB !== 'undefined') ? NB.dia56 : null;
  try { r = _cdd57.apply(this, arguments); }
  finally {
    /* si el cambio de día se dejó para cuando llegue la nube (56), las copias regresan tal cual */
    var esp = typeof NB !== 'undefined' && NB.dia56 === viejo && p0 !== viejo;
    if (esp) { try { S.chSt = S.chSt || {}; Object.keys(viejas).forEach(function (id) { S.chSt[id] = viejas[id]; }); } catch (e) {} viejas = {}; }
    else try {
      S.rutasHist = S.rutasHist || [];
      /* lo recién archivado no pisa una ruta de la misma fecha y chofer que ya tenía su cierre */
      var antes = S.rutasHist.slice(0, n0), nuevos = S.rutasHist.slice(n0).filter(function (h) {
        if (!h || h.parcial120 || h.res || h.enviado) return true;
        return !antes.some(function (a) { return a && a.f === h.f && +a.ch === +h.ch && h57Bueno(a); });
      });
      S.rutasHist = antes.concat(nuevos);
      /* las copias de días anteriores se archivan con su propia fecha */
      Object.keys(viejas).forEach(function (id) {
        var o = viejas[id], f = o.rutaDia80, env = !!(o.cierre && o.cierre.sent);
        var ya = S.rutasHist.filter(function (h) { return h && h.f === f && +h.ch === +id && !h.parcial120; })[0];
        if (!ya && (o.log || []).length) S.rutasHist.push({ f: f, ch: +id, log: o.log, res: o.cierre && o.cierre.res || null, enviado: env, copia57: 1, fotos121: (typeof fotosRuta121 === 'function' ? fotosRuta121(o) : null) });
        else if (ya && !h57Bueno(ya) && (o.log || []).length > (ya.log || []).length) { ya.log = o.log; ya.copia57 = 1; }
        var raiz = S.chofHoy != null && +id === +S.chofHoy;
        if (!raiz && !env) { S.chSt = S.chSt || {}; if (!S.chSt[id]) S.chSt[id] = o; }   /* la de otro chofer sin cierre se sigue esperando, como siempre */
        else S.hist.push({ t: fmtF(hoy) + ' ' + hhmm(), q: 'La app', x: 'Se guardó en el historial una copia vieja de la ruta del ' + fCorta91(f) + ' de ' + chofN(+id) + ' (no se encimó a la de otro día)' });
      });
    } catch (e) { console.error('57 después', e); }
  }
  return r;
};
/* Gastos: hoy se cuenta una sola vez */
var _gPer57 = gPer;
gPer = function (desde) {
  try { var h = iso(TODAY); return sum(HIST.filter(function (r) { return r.d >= desde && r.d !== h; }), function (r) { return r.gt; }) + gHoy(); }
  catch (e) { return _gPer57.apply(this, arguments); }
};
