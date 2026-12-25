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

/* 4) Las revisiones "una vez al día" corrían al abrir, antes de que bajaran los datos de la nube; la nube las pisaba y ya no se repetían
      (1736 #2, 1748 #1, 1806 #1). Ahora se revisan otra vez cada pocos segundos, y cada una sabe si ya hizo su trabajo:
      - el cierre del dueño sin recibir sale en Rutas (aunque la marca del día ya estuviera puesta);
      - el descuento de taras se vuelve a anotar si el cliente quedó marcado pero el descuento no está en los faltantes.
      El dueño que reparte no tiene sueldo: a él no se le descuentan taras. */
var T86 = 0;
function rev86() {
  if (S.role !== 'admin' || S.encOn) return;
  try { if (typeof atr85 === 'function') atr85(); } catch (e) {}
  try {
    var hoy = iso(TODAY), F = S.faltantes || [], re = false;
    (S.cli || []).forEach(function (c) {
      if (!c || !c.tarDesc72 || c.tarDesc72 !== c.vacDesde) return;
      if (+c.chofer === +ADM85) return;
      var ya = F.some(function (x) { return x && x.tar72 === c.id && (x.fecha || '') >= (c.vacDesde || ''); });
      if (!ya) { c.tarDesc72 = null; re = true; }
    });
    if (re) { S.tarRev72 = null; tarBuro72(); }
  } catch (e) {}
}
var _rdR86 = render;
render = function () { var r = _rdR86.apply(this, arguments); if (Date.now() - T86 > 3000) { T86 = Date.now(); var n = (S.hist || []).length, a = JSON.stringify(Object.keys(S.atras93 || {})); try { rev86(); } catch (e) {} if ((S.hist || []).length !== n || JSON.stringify(Object.keys(S.atras93 || {})) !== a) setTimeout(function () { try { render(); } catch (e) {} }, 0); } return r; };
var _tb86 = tarBuro72;
tarBuro72 = function () {
  var M = [];
  try { (S.cli || []).forEach(function (c) { if (c && +c.chofer === +ADM85 && c.tarDesc72 !== c.vacDesde) { M.push(c); c.tarDesc72 = c.vacDesde; } }); } catch (e) {}
  try { return _tb86.apply(this, arguments); } finally { M.forEach(function (c) { c.tarDesc72 = c.tarDesc72; }); }
};
