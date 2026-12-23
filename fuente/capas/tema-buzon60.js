/* ===================== 60 · Sin señal, el chofer puede registrar las cajas que de verdad sube (pruebas en celulares, 23 dic) =====================
   Reporte 0817 del Claude de la PC: sin señal, el celular del chofer no sabía del último cierre recibido y creía que en bodega había 1 caja
   (había 4). Si escribía 4: "Solo hay 1 caja maduras" y no lo dejaba seguir; si escribía 1, se llevaba 4 sin rastro.
   Ahora, SIN SEÑAL: se pide confirmar ("tu celular no tiene los datos de hoy") y se deja salir con lo que de verdad sube. Al dueño le llega
   un aviso para revisarlo. El inventario se descuenta completo (puede quedar en negativo en ese celular hasta que se junte con la nube).
   Con señal, todo sigue igual (no deja llevar más de lo que hay).
   ============================================================================================ */
function sr60() { try { return (typeof navigator !== 'undefined' && navigator.onLine === false) || (typeof NB !== 'undefined' && NB.fresco56 === 'sinRed'); } catch (e) { return false; } }
function sr60Excede() { var sl = S.salida || {}; return num(sl.R) > num(S.inv.maduras) || num(sl.M) > num(S.inv.kgMaduro); }
var _sf60 = salFalta124;
salFalta124 = function (p) {
  var r = _sf60.apply(this, arguments);
  try { if (p === 5 && r && /^Solo hay /.test(r) && sr60()) return null; } catch (e) {}
  return r;
};
window.addEventListener('click', function (e) {
  try {
    var b = e.target && e.target.closest && e.target.closest('[data-act="iniciar"]'); if (!b || S.role !== 'rep') return;
    var sl = S.salida; if (!sl || sl.ok || !sr60() || !sr60Excede()) return;
    var k = num(sl.R) + '|' + num(sl.M);
    if (sl.conf60 !== k) {
      e.stopImmediatePropagation(); e.preventDefault(); sl.conf60 = k;
      toast('Sin señal, tu celular no tiene los datos de hoy de la bodega (dice ' + num(S.inv.maduras) + ' cajas y ' + num(S.inv.kgMaduro) + ' kg). Si de verdad subes ' + num(sl.R) + ' cajas y ' + num(sl.M) + ' kg, toca otra vez "Iniciar". Se le avisa al administrador.');
      return;
    }
    var o = { R: num(S.inv.maduras), M: num(S.inv.kgMaduro) };
    S.inv.maduras = Math.max(o.R, num(sl.R)); S.inv.kgMaduro = Math.max(o.M, num(sl.M));
    setTimeout(function () {
      try {
        if (S.salida && S.salida.ok) {
          S.inv.maduras = o.R - num(sl.R); S.inv.kgMaduro = r2(o.M - num(sl.M)); sl.sinRed60 = { veia: o, R: num(sl.R), M: num(sl.M), h: hhmm() };
          (S.avPrecio = S.avPrecio || []).push(chofN(S.chofHoy) + ' salió SIN SEÑAL con ' + num(sl.R) + ' cajas y ' + num(sl.M) + ' kg; su celular creía que en bodega había ' + o.R + ' cajas y ' + o.M + ' kg. Revisa que eso sea lo que subió.');
        } else { S.inv.maduras = o.R; S.inv.kgMaduro = o.M; }
        render(); try { if (typeof nbEmpuja === 'function') nbEmpuja(); } catch (er) {}
      } catch (er) {}
    }, 0);
  } catch (er) {}
}, true);
