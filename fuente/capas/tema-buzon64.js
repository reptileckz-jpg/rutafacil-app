/* ===================== 64 · Periodo de arranque: el conteo de cajas llenas también cuadra las taras (pruebas en celulares, 23 dic) =====================
   Reporte 1011 del Claude de la PC: con la base limpia, el primer conteo de cajas llenas (60 y 20) sacaba "Las taras no cuadran: sobran 80".
   En el periodo de arranque, lo que se cuenta de más (o de menos) en cajas llenas ahora se suma (o resta) al saldo de taras,
   con un movimiento "Conteo de arranque" (igual que el botón de saldo inicial). Fuera del arranque no cambia nada.
   ============================================================================================ */
window.addEventListener('click', function (e) {
  try {
    var b = e.target && e.target.closest && e.target.closest('[data-act="registrarcnt"]');
    if (!b || typeof arr33Activo !== 'function' || !arr33Activo()) return;
    var r = cntCalc(), n0 = (S.mermas || []).length;
    var dc = 0; r.d.forEach(function (x) { if (x.u === 'cajas') dc += num(x.fis) - num(x.esp); });
    if (!dc) return;
    setTimeout(function () {
      try {
        if ((S.mermas || []).length <= n0) return;   /* no se registró (pidió motivo, volver a contar…) */
        S.cajasMov = S.cajasMov || [];
        S.cajasMov.push({ t: 'Conteo de arranque: cajas llenas contadas (' + (dc > 0 ? '+' : '') + dc + ')', f: iso(TODAY), n: dc, arr64: 1 });
        render(); try { if (typeof nbEmpuja === 'function') nbEmpuja(); } catch (er) {}
      } catch (er) {}
    }, 60);
  } catch (er) {}
}, true);
