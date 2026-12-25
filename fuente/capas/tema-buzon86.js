/* ===================== 86 · Pendientes del bloque 86 (24 dic) =====================
   1) Finiquito con más de una semana debida (1522 #2): si ya tiene fecha de baja y no se le ha pagado el finiquito, su periodo de pago va
      desde el día después de lo último pagado hasta el día de la baja (antes se cortaba en el sábado anterior y solo contaba una semana). */
var _per86 = periodo118;
periodo118 = function (c) {
  var P = _per86.apply(this, arguments);
  try { var hoy = iso(TODAY); if (c && fechaOk118(c.baja118) && c.baja118 <= hoy && !c.finiq118 && P.ini <= c.baja118) { P.fin = c.baja118; P.hasta = c.baja118; } } catch (e) {}
  return P;
};

