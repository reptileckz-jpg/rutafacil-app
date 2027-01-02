/* ===================== TEMA · Buzón 96: dos fallas reales de teléfono + mapa (29 dic) =====================
   1) (unión) La corrección de la comisión quedó solo en buzon97 (corrArrastreB97), que ya cubre este caso.
   2) Foto de regreso: la cámara del Moto Z sí se veía (estaba boca abajo), la foto se tomó y quedó
      guardada en S.chSt[4].cierre.fotoReg (texto de 70,331), pero al Enviar regresó al paso 4 con
      «Falta la foto» porque la validación (l13, tema-cierre, l79) lee S.cierre.fotoReg vacío. La
      salida «No pude» de buzon92 sí funcionó y el cierre se envió/recibió exacto.
      Arreglo: antes de dibujar, de confirmar y de enviar se sincroniza la foto (y el motivo
      fotoRegNo92) entre S.cierre y S.chSt del chofer actual, solo si es el mismo cierre (mismo día de
      ruta, mismo enviado/no enviado, mismas cajas que salieron) y la foto es una imagen de verdad
      (data:image/…). No se inventa foto: sin foto y sin motivo el envío sigue bloqueado como antes.
   3) PAGEERROR en Redmi al entrar a Rutas: «Map not found for provided id.» (buzon91, Google inline).
      Causa: el plugin nativo rechaza la promesa cuando se le pide destruir/mover/tocar un mapa cuyo
      id ya no está en su registro (ya destruido por el barrido de l58, o aún no creado). Varias
      llamadas no atrapaban ese rechazo: gmQuita (l57) x.m.destroy() con try/catch solo síncrono,
      gmMueve onScroll/updateMapBounds, el destroy tardío de buzon91 y el del mapa grande (l52).
      El rechazo sin atrapar salía como PAGEERROR y l70 lo anotaba como «error interno» en Problemas.
      Arreglo seguro y angosto: se envuelven los métodos de cada mapa creado y del plugin para atrapar
      SOLO ese mensaje exacto (es una carrera esperada: el mapa ya no existe), se llama al respaldo
      Leaflet (mapaMonta) y no se anota como falla (apErr/console.error de ese mensaje exacto se
      tapan). Si Google de verdad no monta, el camino de antes sigue: l57 marca _gmFail y entra
      Leaflet, buzon91 cuenta fallas y pausa el inline. Otros errores de mapa no se tapan.
   Va después de buzon95, antes de tema-quieto-fin.js. Nombres B96.
   No borra registros ni mueve dinero.
   ============================================================================================ */

/* ---------- 2) foto de regreso guardada en chSt del chofer actual ---------- */
function fotoOkB96(v) { return typeof v === 'string' && /^data:image\//.test(v) && v.length > 30; }
function fotoSyncB96() {
  try {
    if (!S.cierre || S.chofHoy == null) return !!(S.cierre && fotoOkB96(S.cierre.fotoReg));
    var o = (S.chSt || {})[S.chofHoy], oc = o && o.cierre;
    if (!oc) return fotoOkB96(S.cierre.fotoReg);
    /* solo si es el mismo cierre: mismo día de ruta, mismo enviado/no enviado, mismas cajas que salieron.
       Así una foto de un cierre anterior no se resucita en uno nuevo. */
    if (o.rutaDia80 && S.rutaDia80 && o.rutaDia80 !== S.rutaDia80) return fotoOkB96(S.cierre.fotoReg);
    if (!!oc.sent !== !!S.cierre.sent) return fotoOkB96(S.cierre.fotoReg);
    if (oc.salioR != null && S.cierre.salioR != null && Math.abs(num(oc.salioR) - num(S.cierre.salioR)) > 0.005) return fotoOkB96(S.cierre.fotoReg);
    if (oc.salioM != null && S.cierre.salioM != null && Math.abs(num(oc.salioM) - num(S.cierre.salioM)) > 0.005) return fotoOkB96(S.cierre.fotoReg);
    if (fotoOkB96(oc.fotoReg) && !fotoOkB96(S.cierre.fotoReg)) S.cierre.fotoReg = oc.fotoReg;
    else if (fotoOkB96(S.cierre.fotoReg) && !fotoOkB96(oc.fotoReg)) oc.fotoReg = S.cierre.fotoReg;
    if (!fotoOkB96(S.cierre.fotoReg)) {
      /* el motivo «No pude» (buzon92) también puede haber quedado en chSt */
      if (oc.fotoRegNo92 && !S.cierre.fotoRegNo92) S.cierre.fotoRegNo92 = oc.fotoRegNo92;
      else if (S.cierre.fotoRegNo92 && !oc.fotoRegNo92) oc.fotoRegNo92 = S.cierre.fotoRegNo92;
    }
    return fotoOkB96(S.cierre.fotoReg);
  } catch (e) { return false; }
}
if (typeof confMsg === 'function') {
  var _confMB96 = confMsg;
  confMsg = function () { fotoSyncB96(); return _confMB96.apply(this, arguments); };
}
/* antes de la guarda de l13 (documento) y de la revisión del vehículo de l79: sincronizar, sin detener nada */
window.addEventListener('click', function (e) {
  var b = e.target && e.target.closest && e.target.closest('[data-act="enviar"]');
  if (b) fotoSyncB96();
}, true);

/* ---------- 3) «Map not found for provided id»: carrera esperada, no falla; respaldo si no monta ---------- */
function esMapNotFoundB96(e) {
  var m = e && (e.message || e);
  return /Map not found for provided id/i.test(String(m || ''));
}
var _respaldoB96 = 0;
function respaldoB96() {
  var ahora = Date.now();
  if (ahora - _respaldoB96 < 1000) return;
  _respaldoB96 = ahora;
  try { if (typeof mapaMonta === 'function') mapaMonta(); } catch (e) {}
}
function notaMapaB96(er) {
  try { if (typeof apErr === 'function') apErr('mapas', 'Google Maps: ' + String((er && er.message) || er).slice(0, 160), 'mapas'); } catch (e) {}
}
/* métodos de casa (destruir/mover/tocar): un error ahí no debe salir como falla interna */
var METODOS_CASA_B96 = { destroy: 1, updateMapBounds: 1, enableCurrentLocation: 1, enableTrafficLayer: 1 };
var METODOS_MAPA_B96 = ['destroy', 'updateMapBounds', 'enableCurrentLocation', 'enableTrafficLayer',
  'addMarkers', 'removeMarkers', 'addPolylines', 'removePolylines', 'setCamera'];
function envuelveMapaB96(m) {
  if (!m || m._pn96) return m;
  try { m._pn96 = 1; } catch (e) { return m; }
  METODOS_MAPA_B96.forEach(function (nom) {
    if (typeof m[nom] !== 'function') return;
    var orig = m[nom];
    m[nom] = function () {
      var p;
      try { p = orig.apply(m, arguments); } catch (er) {
        if (esMapNotFoundB96(er)) { respaldoB96(); return Promise.resolve(nom.indexOf('add') === 0 ? [] : undefined); }
        if (METODOS_CASA_B96[nom]) { notaMapaB96(er); return Promise.resolve(undefined); }
        throw er;
      }
      if (!p || typeof p.catch !== 'function') return p;
      return p.catch(function (er) {
        if (esMapNotFoundB96(er)) { respaldoB96(); return nom.indexOf('add') === 0 ? [] : undefined; }
        if (METODOS_CASA_B96[nom]) { notaMapaB96(er); return undefined; }
        throw er; /* datos del mapa: que lo vea el camino de antes (gmDatos) */
      });
    };
  });
  return m;
}
function envuelveCreateB96() {
  if (!window.GMAPA || window.GMAPA._pn96 || typeof window.GMAPA.create !== 'function') return;
  var crear = window.GMAPA.create;
  window.GMAPA.create = function () {
    var p = crear.apply(this, arguments);
    if (!p || typeof p.then !== 'function') return p;
    /* si no monta, el rechazo sigue su camino (l57 marca _gmFail y entra Leaflet; buzon91 pausa) */
    return p.then(function (m) { return envuelveMapaB96(m); });
  };
  window.GMAPA._pn96 = 1;
}
function envuelvePLB96() {
  var pl = window.GMAPA_PL;
  if (!pl || pl._pn96) return;
  try { pl._pn96 = 1; } catch (e) { return; }
  ['destroy', 'onScroll', 'enableTouch', 'disableTouch'].forEach(function (nom) {
    if (typeof pl[nom] !== 'function') return;
    var orig = pl[nom];
    pl[nom] = function () {
      var p;
      try { p = orig.apply(pl, arguments); } catch (er) {
        if (esMapNotFoundB96(er)) { respaldoB96(); return Promise.resolve(undefined); }
        notaMapaB96(er); return Promise.resolve(undefined);
      }
      if (!p || typeof p.catch !== 'function') return p;
      return p.catch(function (er) {
        if (esMapNotFoundB96(er)) { respaldoB96(); return undefined; }
        notaMapaB96(er); return undefined;
      });
    };
  });
}
envuelveCreateB96(); envuelvePLB96();
var intentosB96 = 0;
var ivB96 = setInterval(function () {
  envuelveCreateB96(); envuelvePLB96();
  if (((window.GMAPA && window.GMAPA._pn96) && (window.GMAPA_PL && window.GMAPA_PL._pn96)) || ++intentosB96 > 20) clearInterval(ivB96);
}, 500);
if (typeof gmQuita === 'function') {
  var _gmQuitaB96 = gmQuita;
  gmQuita = function (x) {
    try { if (x && x.m) envuelveMapaB96(x.m); } catch (e) {}
    return _gmQuitaB96.apply(this, arguments);
  };
}
/* red de seguridad angosta: solo ese mensaje exacto, en las tres vías por las que salía como falla */
if (typeof apErr === 'function') {
  var _apErrB96 = apErr;
  apErr = function (tipo, txt, donde) {
    if (esMapNotFoundB96(txt)) { respaldoB96(); return; }
    return _apErrB96.apply(this, arguments);
  };
}
(function () {
  var ce = console.error;
  console.error = function () {
    for (var i = 0; i < arguments.length; i++) {
      if (esMapNotFoundB96(arguments[i])) { respaldoB96(); return; }
    }
    return ce.apply(console, arguments);
  };
})();
window.addEventListener('unhandledrejection', function (e) {
  if (e && esMapNotFoundB96(e.reason)) {
    try { e.preventDefault(); } catch (er) {}
    respaldoB96();
  }
});

/* ---------- dibujo: foto sincronizada ---------- */
var _rdB96 = render;
render = function () {
  try {
    fotoSyncB96();
  } catch (e) {}
  return _rdB96.apply(this, arguments);
};
