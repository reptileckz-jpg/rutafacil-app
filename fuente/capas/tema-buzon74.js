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
        try { var k = szCalc(c), m = k && k.pagar != null ? num(k.pagar) : num(k && k.br); if (k && !k.vacio && m > 0) {
          /* 86 (1841 #1): si lo que dice Sueldos es una semana que ya pasó, ya se debe (hoy) y aparte va la de esta semana */
          var pr = null; try { pr = periodo118(c); } catch (er) {}
          if (pr && pr.fin < iso(TODAY)) { L.push({ d: new Date(TODAY.getTime()), t: 'Sueldo de ' + c.n + ' (atrasado: semana al ' + fCorta91(pr.fin) + ', ya se debe)', m: r2(m), g: 'Sueldos', atr86: 1 }); }
          else { x.m = r2(m); x.t = 'Sueldo de ' + c.n + ' (esta semana, como en Sueldos)'; }
        } } catch (e) {}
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
/* ---------- "Gastos fijos" (reporte 0529 #6: decía $0 con un sueldo del dueño de $9,533 por quincena):
   el total del negocio sigue sin tu sueldo (no es gasto del negocio, decisión de Ricardo), pero ahora se ve aparte cuánto es tu sueldo al mes
   y cuánto sale en total de la caja al mes. ---------- */
function ret74Mes() {
  return sum((S.fijos || []).filter(function (f) { return f && f.retiro; }), function (f) { var fr = f.frec || 'mensual'; return num(f.m) * ({ semanal: 4.33, quincenal: 2, mensual: 1, bimestral: 0.5, anual: 1 / 12 }[fr] || 1); });
}
var _fH74 = fijosHTML;
fijosHTML = function () {
  var h = _fH74.apply(this, arguments);
  try {
    var rm = r2(ret74Mes()); if (!(rm > 0) || typeof h !== 'string') return h;
    var k = 'se restan de la utilidad</span></div>';
    if (h.indexOf(k) > -1) h = h.replace(k, k + '<div class="lbl" style="margin-top:4px">Más tu sueldo: <b>' + money(rm) + '</b> al mes (baja la caja, pero no es gasto del negocio).</div><div style="margin-top:2px">Todo lo que sale de la caja al mes: <b>' + money(r2(fijoMes() + rm)) + '</b></div>');
  } catch (e) {}
  return h;
};
/* ---------- Gastos fijos dados de alta hoy (reporte 0529 #7: la renta dada de alta el 23 dic salía "vencida desde el 28 nov";
   el sueldo del dueño pedía el del 15 dic cuando el negocio empezó el 23): un gasto fijo nuevo empieza a contar desde que se dio de alta
   (o desde que se borraron los datos de prueba). Los que ya existían siguen igual. ---------- */
var _fPr74 = fijoPrev;
fijoPrev = function (f) {
  var p = _fPr74.apply(this, arguments);
  try {
    var ini = f && f.alta74; if (S.borrado68 && (!ini || S.borrado68 > ini)) ini = ini ? S.borrado68 : null;
    if (p && ini && iso(p) < ini) return null;
  } catch (e) {}
  return p;
};
document.addEventListener('click', function (e) {
  var b = e.target && e.target.closest && e.target.closest('[data-act="fijoadd"]'); if (!b) return;
  setTimeout(function () { try { var f = (S.fijos || [])[S.fijos.length - 1]; if (f && !f.alta74 && !f.pag) f.alta74 = iso(TODAY); } catch (er) {} }, 0);
});
if (typeof WZ !== 'undefined' && WZ.suel35 && typeof WZ.suel35.guardar === 'function') {
  var _wzG74 = WZ.suel35.guardar;
  WZ.suel35.guardar = function () {
    var antes = (S.fijos || []).filter(function (x) { return x && x.retiro && x.s35; })[0];
    var r = _wzG74.apply(this, arguments);
    try { if (!antes) { var f = (S.fijos || []).filter(function (x) { return x && x.retiro && x.s35; })[0]; if (f && !f.alta74) f.alta74 = iso(TODAY); } } catch (e) {}
    return r;
  };
}
/* ---------- Descuadres (reporte 0529 #4): si la caja o el banco quedaron en negativo, sale como caso "Por resolver".
   Es solo para verlo y anotar; no cambia ningún número. Se quita solo cuando vuelve a quedar en cero o más. ---------- */
var _cs74 = casos6;
casos6 = function () {
  var L = _cs74.apply(this, arguments);
  try {
    var hoy = iso(TODAY), C6 = S.casos6 || {};
    var cj = r2(cajaEsp()), bn = typeof bancoSaldo === 'function' ? bancoSaldo() : 0;
    [['N|caja', cj, 'La caja está en negativo: '], ['N|banco', bn, 'El banco está en negativo: ']].forEach(function (x) {
      if (x[1] < -0.5) L.unshift({ k: x[0], tipo: 'E', f: hoy, dif: x[1], tit: x[2] + '−' + money(Math.abs(x[1])), vivo: true, neg74: x[0], s: C6[x[0]] || {}, est: C6[x[0]] && C6[x[0]].est === 'rev' ? 'rev' : 'ab' });
    });
  } catch (e) {}
  return L;
};
var _dc74 = detCaso6;
detCaso6 = function (c) {
  if (c && c.neg74) {
    var cj = c.neg74 === 'N|caja';
    return [card6('Qué pasa', '<div style="font-size:16px">' + (cj ? 'La app calcula que en la caja hay <b>' + money(c.dif) + '</b>. No puede haber menos de cero billetes: se pagó algo con dinero que no estaba, o falta registrar un ingreso.' : 'El banco quedó en <b>' + money(c.dif) + '</b>: se transfirió más de lo que había, o falta registrar un depósito.') + '</div>'),
      card6('Dónde buscar', '<div style="font-size:15px">' + (cj ? 'Revisa los últimos pagos (proveedores, gastos fijos, sueldos) y los cierres sin recibir. Si el dinero salió de tu bolsa, anótalo como préstamo tuyo al negocio.' : 'Revisa las transferencias a proveedores y los depósitos en Caja → Banco.') + '</div>')];
  }
  return _dc74.apply(this, arguments);
};
/* ---------- Estado de cuenta del proveedor (reporte 0529 #5: "Le debes $10,900" y solo listaba una carga de $2,400):
   ahora también lista la deuda anotada a mano (la "deuda vieja") y sus pagos, en efectivo o transferencia. El saldo ya la incluía. ---------- */
var _pE74 = provEstadoHTML;
provEstadoHTML = function (n) {
  var h = _pE74.apply(this, arguments);
  try {
    var D = (S.prov || []).filter(function (d) { return d && d.n === n && num(d.tot) > 0.005; });
    var P = (S.provPag || []).filter(function (p) { return p && p.n === n; }).map(function (p) { return { f: p.f, m: p.m, forma: 'Efectivo' }; })
      .concat((S.provPagT || []).filter(function (p) { return p && p.n === n; }).map(function (p) { return { f: p.f, m: p.m, forma: p.forma || 'Transferencia' }; }));
    if (!D.length && !P.length) return h;
    var add = (D.length ? '<div class="lbl" style="margin-top:6px"><b>Deuda anotada a mano</b></div>' + D.map(function (d) { var pen = r2(num(d.tot) - num(d.ab)); return rw((d.f ? fmtF(d.f) : 'Deuda vieja') + '<br><span class="lbl">' + money(num(d.tot)) + (num(d.ab) > 0.005 ? ' · pagado ' + money(num(d.ab)) : '') + (d.nota || d.n2 ? ' · ' + esc(d.nota || d.n2) : '') + '</span>', pen > 0.005 ? money(pen) : 'Pagada', pen > 0.005 ? 'neg' : ''); }).join('') : '')
      + (P.length ? '<div class="lbl" style="margin-top:6px"><b>Pagos de la deuda anotada</b></div>' + P.slice().reverse().map(function (p) { return rw(fmtF(p.f) + ' · ' + esc(p.forma), money(num(p.m))); }).join('') : '');
    var k = '<div class="row" style="min-height:48px"><b>Saldo</b>';
    if (h && h.indexOf(k) > -1) return h.replace(k, add + k);
    var sal = provSaldo(n), kk = 'pe' + encodeURIComponent(n).replace(/%/g, '');
    return '<details class="card" data-k="' + kk + '"' + (S.dOpen[kk] ? ' open' : '') + ' style="padding:8px 10px;margin:8px 0"><summary><b>Estado de cuenta</b><span class="lbl">' + (sal > 0.005 ? 'Le debes ' + money(sal) : 'Sin deuda') + '</span></summary>'
      + add + '<div class="row" style="min-height:48px"><b>Saldo</b><span class="mid' + (sal > 0.005 ? ' neg' : '') + '">' + money(sal) + '</span></div>' + provPagoForm(n) + '</details>';
  } catch (e) { return h; }
};
/* ---------- Historial contradictorio (reporte 0728 #12): al cerrar un viaje que salió y regresó sin carga quedaban
   "Canceló el viaje… (nunca salió)" y "Cerró el viaje… (regresó sin carga)". La primera línea ahora dice "Se quitó la carga del viaje…".
   No se borra ninguna línea. ---------- */
function hist74Arregla() {
  try {
    var H = S.hist || [];
    for (var i = Math.max(0, H.length - 60); i + 1 < H.length; i++) {
      var a = H[i], b = H[i + 1]; if (!a || !b || a.h74) continue;
      var m = /^Canceló el viaje de carga a (.+) del (.+?) \(nunca salió\)/.exec(String(a.x || ''));
      if (!m) continue;
      var mb = /^Cerró el viaje a (.+) del (.+?) que no llegó \((regresó sin carga|otra cosa)\)/.exec(String(b.x || ''));
      if (mb && mb[1] === m[1] && mb[2] === m[2]) { a.x = String(a.x).replace('Canceló el viaje de carga a', 'Se quitó la carga del viaje a').replace(' (nunca salió)', ''); a.h74 = 1; }
    }
  } catch (e) {}
}
var _rdH74 = render;
render = function () { hist74Arregla(); return _rdH74.apply(this, arguments); };
