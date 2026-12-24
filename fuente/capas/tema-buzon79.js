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
