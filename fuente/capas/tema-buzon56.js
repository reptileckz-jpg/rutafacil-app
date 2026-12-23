/* ===================== 56 · Esperar los datos de la NUBE (no los guardados en el celular) antes de cambiar de día (pruebas en celulares, 23 dic) =====================
   Lo que pasaba (reportes 0621, 0707 y 0709 del Claude de la PC):
   - Al abrir, la nube primero entrega lo que el celular tenía guardado (caché) y un momento después lo de verdad. La app tomaba lo guardado
     como si fuera lo de la nube: el dueño hacía el "cambio de día" con la ruta VIEJA del chofer y se la reiniciaba (salida en 0); el chofer
     renovaba su ruta sin saber que su cierre ya se había recibido (el cierre revivía).
     Ahora: el cambio de día y la ruta nueva del chofer esperan la primera respuesta de la nube. Si el chofer no tiene señal, a los 30 s sigue
     con lo que tiene (no se queda atorado) y el dueño corrige lo que haya revivido con su memoria de cierres recibidos.
   - El dueño ahora recuerda también los cierres que recibe el MISMO día (no solo los atrasados): no se reciben dos veces.
   - "Borrar datos de prueba" también borra los cierres guardados y esa memoria (antes la caja volvía a subir sola).
   ============================================================================================ */
var NB56 = { espera: 30000 };
function nb56Fresco(v) {
  if (NB.fresco56 === true) return;
  NB.fresco56 = v || true;
  try {
    var d = NB.fresco56 === true ? NB.dia56 : null; if (d) NB.dia56 = null;
    if (d && NB.listo) {
      if (S.diaNube === d && d !== iso(TODAY)) { _nbDiaOk = true; try { cambioDeDia(d); } catch (e) { console.error('56 día', e); } S.diaNube = iso(TODAY); }
      try { nbRender(); } catch (e) {} try { nbEmpuja(); } catch (e) {}
    } else if (NB.listo) { try { nbRender(); } catch (e) {} }
  } catch (e) { console.error('56', e); }
}
var _nes56 = nbEmpezarSync;
nbEmpezarSync = function () {
  try {
    if (NB.ad && !NB.ad._w56) {
      var w = NB.ad.watch; NB.ad._w56 = 1;
      NB.ad.watch = function (path, cb) {
        if (path !== nbP('d')) return w.apply(this, arguments);
        NB.fresco56 = undefined; clearTimeout(NB56.t);
        return w.call(this, path, function (docs, cache) {
          /* la primera respuesta viene de lo guardado en el celular: se espera a la de la nube (30 s máximo para el chofer sin señal) */
          if (cache && NB.fresco56 === undefined) { NB.fresco56 = false; clearTimeout(NB56.t); NB56.t = setTimeout(function () { if (NB.fresco56 === false) nb56Fresco('sinRed'); }, NB56.espera); }
          var r = cb.apply(this, arguments);
          if (!cache && NB.fresco56 !== true && NB.fresco56 !== undefined) nb56Fresco(true); else if (!cache && NB.fresco56 === undefined) NB.fresco56 = true;
          return r;
        });
      };
    }
  } catch (e) { console.error('56 watch', e); }
  return _nes56.apply(this, arguments);
};
/* el cambio de día con lo guardado en el celular se deja para cuando llegue la nube */
var _cdd56 = cambioDeDia;
cambioDeDia = function (viejo) {
  try {
    if (NB.on && (NB.fresco56 === false || NB.fresco56 === 'sinRed') && _nbDiaOk && viejo && viejo !== iso(TODAY)) {
      _nbDiaOk = false; NB.dia56 = viejo; NB.dia56v = viejo; return;
    }
  } catch (e) {}
  return _cdd56.apply(this, arguments);
};
var _nbPr56 = nbPrimera;
nbPrimera = function () {
  NB.dia56v = null;
  var r = _nbPr56.apply(this, arguments);
  try { if (NB.dia56v && NB.dia56) S.diaNube = NB.dia56v; } catch (e) {}
  return r;
};
/* el chofer: su ruta nueva espera a la nube (o 30 s sin señal) */
nb55Espera = function () { try { return typeof NB !== 'undefined' && NB.on && (!NB.listo || NB.fresco56 === false); } catch (e) { return false; } };
/* el dueño recuerda los cierres que recibe el mismo día */
function rec56Anota() {
  try {
    if (S.role !== 'admin' || S.atr93) return false;
    var M = rec54(), nuevo = false;
    function ve(o, id) {
      if (!o || o.cierreReg == null || !o.cierre || !o.cierre.sent || !o.rutaDia80) return;
      var k = (+id) + '|' + o.rutaDia80; if (M[k]) return;
      M[k] = { rec: { f: iso(TODAY), h: o.cierreReg.h || hhmm() }, cp: null, dia56: 1 }; nuevo = true;
    }
    if (S.chofHoy != null && !S.arOn) ve({ cierreReg: S.cierreReg, cierre: S.cierre, rutaDia80: S.rutaDia80 }, S.chofHoy);
    Object.keys(S.chSt || {}).forEach(function (id) { ve(S.chSt[id], id); });
    if (nuevo) rec54Guarda();
    return nuevo;
  } catch (e) { return false; }
}
var _rdRec56 = render;
render = function () { try { rec56Anota(); } catch (e) {} return _rdRec56.apply(this, arguments); };
/* borrar datos de prueba: también los cierres guardados y la memoria de recibidos */
var _bp56 = borrarPrueba;
borrarPrueba = function () {
  var r = _bp56.apply(this, arguments);
  try { S.atras93 = {}; S.cierresPrev = []; REC54.m = {}; rec54Guarda(); } catch (e) {}
  return r;
};
