/* ===================== 74 · Sueldos en "Lo que va a salir" (reporte 0728 #6 y #7, 23 dic) =====================
   - El sueldo de esta semana sale con lo mismo que dice Personal → Sueldos (los días que de verdad va a cobrar), no 6 días fijos.
     Ejemplo del reporte: Gastos decía $1,500 y Sueldos $1,000 (4 días trabajados); ahora los dos dicen $1,000.
   - Si a alguien no se le ha puesto sueldo, ya no sale "$0 · Alcanza bien" callado: dice "falta ponerle su sueldo en Personal".
   Las semanas que siguen se siguen estimando igual. No cambia ningún pago ni la caja.
   ============================================================================================ */
var _sI74 = salirItems;
salirItems = function (dias) {
  var L = _sI74.apply(this, arguments);
  try {
    var visto = {};
    L.forEach(function (x) {
      if (!x || x.g !== 'Sueldos') return;
      var c = S.choferes.filter(function (ch) { return x.t === 'Sueldo de ' + ch.n + ' (estimado)'; })[0]; if (!c) return;
      var z = c.sz || {};
      if (!visto[c.id]) {
        visto[c.id] = 1;
        try { var k = szCalc(c), m = k && k.pagar != null ? num(k.pagar) : num(k && k.br); if (k && !k.vacio && m > 0) { x.m = r2(m); x.t = 'Sueldo de ' + c.n + ' (esta semana, como en Sueldos)'; } } catch (e) {}
      }
      if (!(num(x.m) > 0) && z.tipo !== 'ninguno') { x.t = 'Sueldo de ' + c.n + ': falta ponerle su sueldo en Personal'; x.falta74 = 1; }
    });
  } catch (e) {}
  return L;
};
var _sH74 = salirHTML;
salirHTML = function () {
  var h = _sH74.apply(this, arguments);
  try {
    var P = S.salPer || 'semana', dd = { semana: 7, quincena: 15, mes: 30 }[P] || 7, F = {};
    salirItems(dd).forEach(function (x) { if (x.falta74) F[x.t] = 1; });
    var n = Object.keys(F).length;
    if (n && typeof h === 'string' && h.lastIndexOf('</div>') > 0) {
      var i = h.lastIndexOf('</div>');
      h = h.slice(0, i) + '<div class="lbl neg" style="margin-top:6px">⚠️ A ' + n + (n === 1 ? ' persona le falta' : ' personas les falta') + ' su sueldo: lo que va a salir sale más bajo de lo real. Ponlo en Personal → Sueldos.</div>' + h.slice(i);
    }
  } catch (e) {}
  return h;
};
