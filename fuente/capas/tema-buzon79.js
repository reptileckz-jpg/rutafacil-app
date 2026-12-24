/* ===================== 79 · Bloque de los reportes 1515 a 1559 del Claude de la PC (23 dic) =====================
   Cada parte dice qué pasaba y qué hace ahora. No cambia cuentas guardadas ni borra registros.
   ============================================================================================ */

/* ---------- 1 · El dueño sale a repartir mientras ve la ruta de un chofer (1515/1516) ----------
   Pasaba: al entrar a su ruta, el celular del dueño guardaba aparte la ruta del chofer que tenía abierta y, mientras repartía, a la nube se subía
   una en blanco (al chofer se le reiniciaba la salida); al regresar, cargaba la copia vieja encima (se borraba la venta que el chofer hizo mientras).
   Ahora: al entrar, la ruta de ese chofer queda con las demás (sigue recibiendo lo que manda su celular) y al regresar se abre la que está al día. */
var AR79 = { id: null };
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="arentrar"]'); if (!b || S.arOn) return;
  try {
    AR79.id = null;
    if (S.chofHoy != null && +S.chofHoy !== ADM85 && !S.atr93) { S.chSt = S.chSt || {}; S.chSt[S.chofHoy] = arPack(); AR79.id = +S.chofHoy; }
  } catch (er) {}
}, true);
var _arS79 = arSalir;
arSalir = function () {
  try {
    var id = AR79.id != null ? AR79.id : (S.arSaved && S.arSaved.chofHoy != null ? +S.arSaved.chofHoy : null);
    var o = id != null && +id !== ADM85 ? (S.chSt || {})[id] : null;
    if (o) { S.arSaved = JSON.parse(JSON.stringify(o)); S.arSaved.chofHoy = id; }
  } catch (e) {}
  var r = _arS79.apply(this, arguments);
  try { if (AR79.id != null && +S.chofHoy === AR79.id && S.chSt) delete S.chSt[AR79.id]; } catch (e) {}
  AR79.id = null;
  return r;
};

/* ---------- 2 · La recepción de un cierre ya no se queda pegada al siguiente (1542, 1554, 1559) ----------
   Pasaba: lo que el dueño contó al recibir un cierre (cajas, kilos, vacías) se quedaba guardado y, en el siguiente cierre (segunda vuelta o el
   día siguiente), la app creía que ya estaba contado: no se anotaba el faltante, ni lo que regresó.
   Ahora cada cierre enviado lleva su número y la recepción el del cierre que contó; si no coinciden (o el cierre ya no está enviado), esa
   recepción ya no cuenta para el cierre nuevo. */
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="enviar"]'); if (!b) return;
  try { var c = S.cierre; if (c && !c.sent && !c.id79) c.id79 = Date.now().toString(36) + '-' + (S.chofHoy == null ? 'x' : S.chofHoy); } catch (er) {}
}, true);
function rec79Revisa() {
  try {
    var R = S.recep, c = S.cierre; if (!R || !c || S.rcv) return false;
    var vieja = !c.sent || (R.k79 && c.id79 && R.k79 !== c.id79);
    if (vieja) { S.recep = null; S._recC = null; return true; }
    if (!R.k79 && c.id79 && S.cierreReg) R.k79 = c.id79;
  } catch (e) {}
  return false;
}
var _rdR79 = render;
render = function () { rec79Revisa(); return _rdR79.apply(this, arguments); };
var _rcR79 = rcRegistra;
rcRegistra = function () { rec79Revisa(); var r = _rcR79.apply(this, arguments); try { if (S.recep && S.cierre && S.cierre.id79) S.recep.k79 = S.cierre.id79; } catch (e) {} return r; };
var _arL79 = arLoad;
arLoad = function (o) { var r = _arL79.apply(this, arguments); try { if (o && !('recep' in o)) S.recep = null; } catch (e) {} return r; };
