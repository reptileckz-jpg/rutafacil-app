/* ===================== 55 · Cambio de día: el celular del dueño ya no deshace la ruta de hoy del chofer (pruebas en celulares, 23 dic) =====================
   Lo que pasaba (reportes 0526, 0539, 0542, 0552, 0556 y 0607 del Claude de la PC):
   - El chofer abría y salía a su ruta temprano; después abría el dueño. El celular del dueño hacía el "cambio de día" con la ruta que ya
     era DE HOY (la que le acababa de bajar de la nube): la guardaba como si fuera la de ayer (por eso "ayer" quedaba sin ventas, log: [])
     y le armaba una ruta nueva al chofer (al chofer se le reiniciaba la salida y la carga se descontaba dos veces).
     Ahora: en el cambio de día, una ruta que ya es de hoy no se archiva ni se reinicia.
   - El celular del chofer, al abrir al día siguiente, renovaba su ruta ANTES de que le llegara de la nube que el dueño ya había recibido
     su cierre: lo volvía a guardar como "sin recibir" (el cierre revivía, se podía recibir dos veces y la caja perdía lo recibido).
     Ahora el celular del chofer espera a tener los datos de la nube antes de renovar su ruta.
   No cambia cuentas guardadas ni borra nada.
   ============================================================================================ */
var _cdd55 = cambioDeDia;
cambioDeDia = function (viejo) {
  var hoy = iso(TODAY);
  if (!viejo || viejo === hoy) return _cdd55.apply(this, arguments);
  var raiz = null, chs = {};
  try {
    if (S.chofHoy != null && S.rutaDia80 === hoy) { raiz = { id: +S.chofHoy, o: arPack() }; arLoad(chNuevo(+S.chofHoy)); S.rutaDia80 = hoy; }
    Object.keys(S.chSt || {}).forEach(function (id) { var o = S.chSt[id]; if (o && o.rutaDia80 === hoy) { chs[id] = o; delete S.chSt[id]; } });
  } catch (e) { console.error('55 antes', e); }
  var nHist = (S.rutasHist || []).length, r;
  try { r = _cdd55.apply(this, arguments); }
  finally {
    try {
      if (raiz) {
        /* lo que el cambio de día haya archivado de la ruta en blanco (nada) se quita; la de hoy regresa tal cual */
        if (S.rutasHist && S.rutasHist.length > nHist) S.rutasHist = S.rutasHist.slice(0, nHist).concat(S.rutasHist.slice(nHist).filter(function (h) { return !(h && +h.ch === raiz.id && !(h.log || []).length && !h.res); }));
        S.chofHoy = raiz.id; arLoad(raiz.o);
      }
      S.chSt = S.chSt || {}; Object.keys(chs).forEach(function (id) { S.chSt[id] = chs[id]; });
      if (raiz || Object.keys(chs).length) S.hist.push({ t: fmtF(hoy) + ' ' + hhmm(), q: 'La app', x: 'Cambio de día: la ruta de hoy que ya estaba en curso se dejó como estaba' });
    } catch (e) { console.error('55 después', e); }
  }
  return r;
};
/* el chofer renueva su ruta solo cuando ya tiene lo de la nube */
function nb55Espera() { try { return typeof NB !== 'undefined' && NB.on && !NB.listo; } catch (e) { return false; } }
var _rr55 = rutaRenueva80;
rutaRenueva80 = function () { if (nb55Espera()) return false; return _rr55.apply(this, arguments); };
var _c7a55 = cero7Aplica;
cero7Aplica = function () { if (nb55Espera()) return false; return _c7a55.apply(this, arguments); };
