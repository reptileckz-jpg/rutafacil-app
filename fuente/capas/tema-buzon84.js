/* ===================== 84 · Reportes de apartados del dueño (0859, 0912 · 24 dic, con la 1.0.109) =====================
   1) "Borrar" dentro de un gasto guardado sí lo anula (usaba la acción de gastos del chofer).
   2) El abono a capital de un vehículo no acepta más de lo que se debe.
   3) Anular un abono a capital regresa también la deuda del crédito (el abono pasa a "anulados" del crédito; no se borra). */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="gxdel"]'); if (!b || !S.gsheet) return;
  var i = +b.dataset.i, g = S.gastos[i]; if (!g || S.gsheet.i !== i) return;
  e.preventDefault(); e.stopImmediatePropagation();
  if (typeof mesCerrado === 'function' && mesCerrado(g.f || g.f82)) { S.gsheet = null; S.modal = null; toast('Ese mes ya está cerrado. Si hay que corregir, regístralo con fecha de hoy.'); render(); return; }
  S.gsheet = null; anularPide('g', i, 'el gasto ' + g.t + ' de ' + money(g.m)); render();
}, true);
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="credext"]'); if (!b) return;
  var v = vehById(+b.dataset.id), xe = document.getElementById('cx' + b.dataset.id), mx = num(xe && xe.value); if (!v || !v.cred || !(mx > 0)) return;
  var sd = r2(credInfo(v.cred).saldo);
  if (mx > sd + 0.5) { e.preventDefault(); e.stopImmediatePropagation(); toast('Solo debes ' + money(sd) + '. Si lo vas a liquidar, abona ' + money(sd) + '.'); if (xe) xe.value = sd; }
}, true);
var _aH84 = anularHaz;
anularHaz = function () {
  var f = S.anF, it = f && f.tipo === 'g' ? S.gastos[f.i] : null;
  var r = _aH84.apply(this, arguments);
  try {
    if (r && it && it.t === 'Abono a capital de vehículo' && S.gastos.indexOf(it) < 0) {
      var nm = String(it.n || '').replace(/ \(liquidación al venderlo\)$/, '');
      var v = (S.veh || []).filter(function (x) { return x && x.n === nm && x.cred; })[0];
      if (v) { var E = v.cred.extras || [], k = -1; for (var j = E.length - 1; j >= 0; j--) if (Math.abs(num(E[j].m) - num(it.m)) < 0.01) { k = j; break; }
        if (k > -1) { var x = E.splice(k, 1)[0]; v.cred.extrasAnul84 = (v.cred.extrasAnul84 || []).concat([Object.assign({}, x, { anul: iso(TODAY) })]); if (v.liq82 && v.liq82.ok && x.liq82) { v.liq82.ok = null; } toast('También regresó la deuda: ahora debes ' + money(credInfo(v.cred).saldo)); render(); } }
    }
  } catch (e) {}
  return r;
};
