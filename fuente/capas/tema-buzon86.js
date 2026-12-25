/* ===================== 86 · Pendientes del bloque 86 (24 dic) =====================
   1) Finiquito con más de una semana debida (1522 #2): si ya tiene fecha de baja y no se le ha pagado el finiquito, su periodo de pago va
      desde el día después de lo último pagado hasta el día de la baja (antes se cortaba en el sábado anterior y solo contaba una semana). */
var _per86 = periodo118;
periodo118 = function (c) {
  var P = _per86.apply(this, arguments);
  try { var hoy = iso(TODAY); if (c && fechaOk118(c.baja118) && c.baja118 <= hoy && !c.finiq118 && P.ini <= c.baja118) { P.fin = c.baja118; P.hasta = c.baja118; } } catch (e) {}
  return P;
};


/* 3) Remate (1552): ya no acepta más kilos de los que tiene el lote (macho: los kg que se rematan; roatán: hasta ~30 kg por caja). */
var _lv86 = lt53Valida;
lt53Valida = function () {
  var r = _lv86.apply(this, arguments); if (r) return r;
  try { var t = S.lt53, x = lt53Lote(); if (t && x && (t.op === 'remate' || t.sub === 'bodega')) { var R = x.p === 'R', q = num(t.q), kg = num(t.kg), max = R ? q * 30 : q;
    if (kg > max + 0.001) return R ? 'Son ' + n65(q) + ' cajas: no pueden ser ' + n65(kg) + ' kg (máximo ~' + n65(max) + ' kg)' : 'Rematas ' + n65(q) + ' kg: los kilos vendidos no pueden ser más (' + n65(kg) + ' kg)'; } } catch (e) {}
  return '';
};
