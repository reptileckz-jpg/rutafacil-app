/* ===================== 76 · Tanque "Lleno" de mentira (reporte 0512 a5, 23 dic) =====================
   Ayer cerró en 3/8 y al salir hoy la app proponía "Lleno" y no comparaba.
   - Al mandar su cierre se guarda con qué tanque regresó cada vehículo (se comparte en la nube).
   - Al día siguiente, la salida propone ese mismo tanque (no "Lleno").
   - Si confirma la salida con más tanque que con el que cerró y no registró gasolina, al dueño le llega URGENTE y al chofer
     se le pide que registre la carga de gasolina si la hizo.
   No cambia ningún número de dinero ni de inventario.
   ============================================================================================ */
try { if (NB_SH.indexOf('tank76') < 0) NB_SH.push('tank76'); } catch (e) {}
function tank76Veh() { try { var v = vehHoy(); return v ? String(v.id) : null; } catch (e) { return null; } }
document.addEventListener('click', function (e) {
  var b = e.target && e.target.closest && e.target.closest('[data-act="enviar"]'); if (!b || S.role !== 'rep') return;
  var vid = tank76Veh(), t = S.cierre && S.cierre.tank;
  setTimeout(function () { try { if (vid && t && S.cierre && S.cierre.sent) { S.tank76 = S.tank76 && typeof S.tank76 === 'object' ? S.tank76 : {}; S.tank76[vid] = { t: t, f: iso(TODAY), ch: S.chofHoy }; } } catch (er) {} }, 0);
});
var _rdT76 = render;
render = function () {
  try {
    if (S.role === 'rep' && S.salida && !S.salida.ok && !S.salida.tankOk && S.cierre && !S.cierre.t76) {
      var vid = tank76Veh(), u = vid && S.tank76 && S.tank76[vid];
      if (u && u.t && u.f < iso(TODAY) && TANK[u.t] != null) { S.cierre.tankIni = u.t; S.cierre.t76 = 1; }
    }
  } catch (e) {}
  return _rdT76.apply(this, arguments);
};
window.addEventListener('click', function (e) {
  var b = e.target && e.target.closest && e.target.closest('[data-act="saltankok"]'); if (!b || S.role !== 'rep') return;
  try {
    var vid = tank76Veh(), u = vid && S.tank76 && S.tank76[vid], ini = S.cierre && S.cierre.tankIni;
    if (!u || !u.t || u.f >= iso(TODAY) || TANK[u.t] == null || TANK[ini] == null) return;
    var carg = (S.recs || []).length > 0;
    if (TANK[ini] > TANK[u.t] + 0.01 && !carg && !(S.salida && S.salida.t76av)) {
      S.salida.t76av = 1;
      S.avPrecio.push('URGENTE: ' + chofN(S.chofHoy) + ' salió con el tanque en ' + ini + ' y ' + (String(u.ch) === String(S.chofHoy) ? 'ayer' : 'el ' + fmtF(u.f)) + ' regresó en ' + u.t + ', sin registrar gasolina (' + (vehHoy() || {}).n + ')');
      toast('Ayer regresó en ' + u.t + '. Si le pusiste gasolina, regístrala en "Gasto"');
    }
  } catch (er) {}
}, true);
