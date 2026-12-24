/* ===================== 65 · Restaurar un respaldo de otro día sin borrar la ruta de hoy (pruebas en celulares, 23 dic) =====================
   Reporte 1030 del Claude de la PC: con el chofer en ruta, restaurar el respaldo de AYER dejaba la ruta de ayer como si fuera de hoy;
   al reabrir, ayer quedaba sin ventas y al chofer se le borraban su salida y su venta (4 cajas y 20 kg volvían a la bodega). No quedaba huella.
   Ahora: si el respaldo es de otro día, primero se hace el cambio de día sobre el respaldo (ayer queda guardado con sus ventas) y la ruta
   de HOY de cada chofer se conserva tal cual. Antes de restaurar avisa quién está en ruta, y queda la línea "Restauró el respaldo del …".
   ============================================================================================ */
function rest65EnRuta() {
  var hoy = iso(TODAY), L = [];
  try {
    if (S.chofHoy != null && S.rutaDia80 === hoy && S.salida && S.salida.ok && !(S.cierre && S.cierre.sent)) L.push(chofN(S.chofHoy));
    Object.keys(S.chSt || {}).forEach(function (id) { var o = S.chSt[id]; if (o && o.rutaDia80 === hoy && o.salida && o.salida.ok && !(o.cierre && o.cierre.sent)) L.push(chofN(+id)); });
  } catch (e) {}
  return L;
}
function rest65Aplica(o) {
  var hoy = iso(TODAY), fb = String(o.fecha || '').slice(0, 10), d = o.datos, f2 = fresh();
  Object.keys(f2).forEach(function (k) { if (!(k in d)) d[k] = f2[k]; });
  /* la ruta de hoy de cada chofer se guarda aparte */
  var raiz = null, chs = {};
  try {
    if (S.chofHoy != null && S.rutaDia80 === hoy) raiz = { id: +S.chofHoy, o: arPack() };
    Object.keys(S.chSt || {}).forEach(function (id) { var x = S.chSt[id]; if (x && x.rutaDia80 === hoy) chs[id] = JSON.parse(JSON.stringify(x)); });
  } catch (e) {}
  var keep = { pinOk: S.pinOk, role: S.role, adminYo: S.adminYo };
  S = d; Object.keys(keep).forEach(function (k) { S[k] = keep[k]; });
  try {
    var viejo = fb && fb < hoy ? fb : null;
    if (viejo) {
      if (!S.rutaDia80) S.rutaDia80 = viejo;
      var fr = (typeof NB !== 'undefined') ? NB.fresco56 : undefined; if (typeof NB !== 'undefined') NB.fresco56 = true;
      try { _nbDiaOk = true; cambioDeDia(viejo); } finally { if (typeof NB !== 'undefined') NB.fresco56 = fr; }
      S.diaNube = hoy;
    }
    S.chSt = S.chSt || {};
    Object.keys(chs).forEach(function (id) { S.chSt[id] = chs[id]; });
    if (raiz) {
      if (S.chofHoy != null && +S.chofHoy !== raiz.id) { try { S.chSt[S.chofHoy] = arPack(); } catch (e) {} }
      S.chofHoy = raiz.id; arLoad(raiz.o); if (S.chSt[raiz.id]) delete S.chSt[raiz.id];
    }
    /* el respaldo es de antes de que salieran hoy: lo que cargaron hoy sale de la bodega */
    if (viejo) {
      var R = 0, M = 0;
      if (raiz && raiz.o.salida && raiz.o.salida.ok) { R += num(raiz.o.salida.R); M += num(raiz.o.salida.M); }
      Object.keys(chs).forEach(function (id) { var x = chs[id]; if (x.salida && x.salida.ok) { R += num(x.salida.R); M += num(x.salida.M); } });
      if (R || M) { S.inv.maduras = num(S.inv.maduras) - R; S.inv.kgMaduro = r2(num(S.inv.kgMaduro) - M); S.hist.push({ t: fmtF(hoy) + ' ' + hhmm(), q: 'La app', x: 'Al restaurar: se descontó de la bodega lo que los choferes cargaron hoy (' + R + ' cajas y ' + M + ' kg)' }); }
    }
  } catch (e) { console.error('65 restaurar', e); }
  try { S.hist = S.hist || []; S.hist.push({ t: fmtF(hoy) + ' ' + hhmm(), q: quien(), x: 'Restauró el respaldo del ' + (fb ? fCorta91(fb) : '?') + (raiz || Object.keys(chs).length ? ' (se conservó la ruta de hoy de los choferes)' : '') }); } catch (e) {}
  try { guardarYa(); } catch (er) {}
  try { render(); } catch (er) {}
  try { if (typeof nbEmpuja === 'function') nbEmpuja(); } catch (er) {}
  toast('✓ Respaldo restaurado');
}
window.addEventListener('change', function (e) {
  var t = e.target; if (!t || t.id !== 'respin') return;
  e.stopImmediatePropagation();
  var f = t.files && t.files[0]; if (!f) return;
  var fr = new FileReader();
  fr.onload = function () {
    var o = null; try { o = JSON.parse(fr.result); } catch (er) {} t.value = '';
    if (!o || !o.datos || o.app !== 'Ruta Fácil') { toast('Ese archivo no es un respaldo de Ruta Fácil'); return; }
    var fb = (function () { var x = String(o.fecha || ''), d = /T\d/.test(x) ? new Date(x) : null; return d && !isNaN(d) ? iso(d) : x.slice(0, 10); })() /* 85 · día de México, no el de la hora universal (1448 #5) */, er = rest65EnRuta();
    /* 70: si es de otro día y hoy ya hubo movimiento, avisar desde el principio (antes decía "su ruta se conserva" y luego no dejaba) */
    var L69 = typeof rest69Hoy === 'function' ? rest69Hoy() : [];
    if (fb && fb < iso(TODAY) && L69.length) {
      abrirModal('No se puede restaurar ahorita', 'Ese respaldo es del ' + esc(fCorta91(fb)) + ' y hoy ya hubo ventas o salidas (' + esc(L69.join(', ')) + '). Si lo restauras se perderían las deudas, abonos y cajas de hoy.<br><br>Usa un respaldo de hoy, o restáuralo mañana temprano antes de que salgan las rutas.', []);
      return;
    }
    wzSeguro('Se reemplaza todo lo de este celular por el respaldo del ' + esc(fb) + '. Lo que hiciste después se pierde. Si hay nube, también se sube.'
      + (er.length ? ' Están en ruta: ' + esc(er.join(', ')) + '. Su ruta de hoy se conserva.' : ''), function () { rest65Aplica(o); }, 'Sí, restaurar');
  };
  fr.readAsText(f);
}, true);
