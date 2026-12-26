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

/* ---------- 4 · Un gasto pagado por transferencia baja el banco (0912 #3) ----------
   Antes: "Retiro del dueño $200 · Transferencia" no bajaba ni la caja ni el banco. Ahora sale del banco; si se corrige o se anula,
   el banco se ajusta con un movimiento de corrección (no se borra nada). */
function bm84Push(m, t, n) { S.bancoMov = S.bancoMov || []; S.bancoMov.push({ f: iso(TODAY), h: hhmm(), m: r2(m), t: t, n: n }); }
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="gsave"]'); if (!b || !S.gsheet || S.role !== 'admin') return;
  var gs = S.gsheet, n0 = S.gastos.length, old = gs.i != null ? S.gastos[gs.i] : null, oldBm = old ? num(old.bm84) : 0;
  setTimeout(function () {
    try {
      var rec = gs.i != null ? S.gastos[gs.i] : (S.gastos.length > n0 ? S.gastos[S.gastos.length - 1] : null);
      if (!rec || rec === old) return;
      var nuevo = (rec.pago === 'Transferencia' || rec.pago === 'Tarjeta') ? r2(num(rec.m)) : 0; /* 85 · tarjeta de débito también sale del banco (1424 #3) */
      if (Math.abs(nuevo - oldBm) > 0.005) bm84Push(-(nuevo - oldBm), oldBm ? 'Corrección de gasto por transferencia' : 'Gasto por transferencia', rec.t + (rec.n ? ' · ' + rec.n : '') + ' · ' + quien());
      if (nuevo) rec.bm84 = nuevo;
    } catch (er) {}
  }, 40);
}, true);
var _aH84b = anularHaz;
anularHaz = function () {
  var f = S.anF, it = f && f.tipo === 'g' ? S.gastos[f.i] : null;
  var r = _aH84b.apply(this, arguments);
  try { if (r && it && num(it.bm84) > 0 && S.gastos.indexOf(it) < 0 && !it.bmAn84) { it.bmAn84 = 1; bm84Push(num(it.bm84), 'Regresa al banco: gasto anulado', it.t + ' · ' + quien()); } } catch (e) {}
  return r;
};

/* ---------- 5 · Un servicio o reparación con costo sale de la caja (0859 #1) ----------
   Antes: Taller → Registrar servicio → Llantas $14,000 quedaba en la ficha del vehículo, pero no salía de la caja ni contaba
   en el Cuadre. Ahora se anota también como gasto del vehículo (de la caja). Si fue por transferencia, se corrige en Gastos. */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="mfsave"],[data-act="rep9save"]'); if (!b || S.role !== 'admin') return;
  var mf = b.dataset.act === 'mfsave' ? S.mf : S.rep9; if (!mf) return;
  var m = r2(num(mf.costo)), v = vehById(+(mf.vid != null ? mf.vid : mf.id)); if (!(m > 0) || !v) return;
  var que = b.dataset.act === 'mfsave' ? mf.tipo : (mf.que || 'Reparación');
  setTimeout(function () {
    try {
      if (b.dataset.act === 'mfsave' ? S.mf : S.rep9) return; /* no se guardó */
      S.gastos.push({ t: 'Vehículo: ' + (b.dataset.act === 'mfsave' ? 'Servicio' : 'Reparación'), m: m, n: v.n + ' · ' + que, f: iso(TODAY), h: hhmm(), q: quien(), veh: v.id, pago: 'Efectivo de caja', caja: true, srv84: 1 });
      toast('Salieron ' + money(m) + ' de la caja por ' + que + '. Si lo pagaste por transferencia, corrígelo en Gastos.'); render();
    } catch (er) {}
  }, 40);
}, true);

/* ---------- 6 · Un bien comprado hoy pregunta si salió de la caja (0859 #2) ----------
   Antes: dar de alta un celular de $2,500 con fecha de hoy no bajaba caja ni banco. Ahora, si es nuevo, tiene costo y la fecha
   es hoy, pregunta: de la caja (se anota el gasto), del banco (baja el banco) o ya lo tenía (no mueve dinero). */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="bfsave"]'); if (!b || S.role !== 'admin' || !S.bf2) return;
  var bf = S.bf2, m = r2(num(bf.costo)); if (bf.id || !(m > 0) || (bf.f && bf.f !== iso(TODAY)) || !String(bf.n || '').trim()) return;
  var caja = confirm('¿Pagaste ' + money(m) + ' por "' + bf.n + '" con efectivo de la caja?\n\nAceptar = sí, de la caja.\nCancelar = te pregunto si fue del banco.');
  var banco = !caja && confirm('¿Lo pagaste del banco (transferencia o tarjeta de débito)?\n\nAceptar = sí, del banco.\nCancelar = ya lo tenía o lo pagó alguien más (no mueve dinero).');
  if (!caja && !banco) return;
  var g = { t: 'Compra de bien', m: m, n: bf.n, f: iso(TODAY), h: hhmm(), q: quien(), pago: caja ? 'Efectivo de caja' : 'Transferencia', caja: caja, bien84: 1 };
  /* 85 · después de la foto de "Deshacer": así Deshacer también regresa el dinero (1424 #2) */
  setTimeout(function () { if (banco) { g.bm84 = m; bm84Push(-m, 'Compra de bien', bf.n + ' · ' + quien()); } S.gastos.push(g); try { render(); } catch (er) {} }, 0);
}, true);
/* la compra de un bien es inversión: sale de la caja pero en el Cuadre va con "fuera de la operación", igual que los abonos a capital */
try { FUERA121 = /^sueldos?$|^retiro del due|abono a capital|^compra de bien$/i; } catch (e) {}

/* ---------- 7 · No se puede duplicar un proveedor o un cliente por mayúsculas, acentos o espacios (0859 #3) ---------- */
function nom84(s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9ñ]+/g, ' ').trim(); }
try {
  WZ.prov.pasos[0].ok = function (d) { var n = nom84(d.n); if (!n) return 'Escribe el nombre'; var y = Object.keys(S.provDir || {}).filter(function (k) { return nom84(k) === n; })[0]; return y ? 'Ya tienes a "' + y + '" como proveedor. Si es el mismo, usa ese.' : ''; };
  ['cli', 'cliCh'].forEach(function (w) { if (WZ[w]) WZ[w].pasos[0].ok = function (d) { var n = nom84(d.n); if (!n) return 'Escribe el nombre'; var y = (S.cli || []).filter(function (c) { return !c.oculto && nom84(c.n) === n; })[0]; return y ? 'Ya tienes a "' + y.n + '" como cliente. Si es el mismo, búscalo en la lista.' : ''; }; });
} catch (e) {}

/* ---------- 8 · Gastos fijos del banco y seguro/multa con confirmación (0859 #8 y #9) ----------
   - Junto a "Pagar" de cada gasto fijo sale "Pagar del banco" (renta, luz e internet suelen ir por transferencia).
   - Registrar en la bitácora del vehículo un seguro, trámite o multa con costo ya pregunta de dónde salió: caja o banco. */
var _rdF84 = render;
render = function () {
  var r = _rdF84.apply(this, arguments);
  try {
    if (S.role === 'admin' && !S.encOn) document.querySelectorAll('main [data-act="fijopag"]').forEach(function (b) { if (b.style.display === 'none' || !b.offsetParent && b.parentNode === document.body) return; /* 86 · solo junto a los botones de la pantalla (1736 #3) */
      if (b.parentNode.querySelector('[data-act="fijopag84b"][data-i="' + b.dataset.i + '"]')) return;
      var x = document.createElement('button'); x.className = b.className + ' sec'; x.dataset.act = 'fijopag84b'; x.dataset.i = b.dataset.i; x.textContent = '🏦 Pagar del banco'; x.style.marginLeft = '6px';
      b.insertAdjacentElement('afterend', x);
    });
  } catch (e) {}
  return r;
};
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="fijopag84b"]'); if (!b) return; e.preventDefault(); e.stopImmediatePropagation();
  var fx = (S.fijos || [])[+b.dataset.i]; if (!fx || S.role !== 'admin' || S.encOn) return; if (fx.pag === iso(TODAY)) { toast('Ya está pagado hoy'); return; }
  var m = r2(num(fx.m)), bs = bancoSaldo();
  if (!confirm('¿Pagaste ' + money(m) + ' de ' + fx.n + ' por transferencia (del banco)?' + (m > bs + 0.5 ? '\n\nOjo: en el banco solo tienes anotados ' + money(Math.max(0, bs)) + '.' : ''))) return;
  /* 86 · 201 (dueño 101 #1) con varios meses atrasados, pagar del banco paga el más viejo (antes borraba todos) */
  var L86 = []; try { if (typeof fijoAtras86 === 'function') L86 = fijoAtras86(fx) || []; } catch (er) {}
  var nm86 = L86.length >= 2 && typeof mesC86 === 'function' ? fx.n + ' (' + mesC86(L86[0]) + ')' : fx.n;
  fx.pag = L86.length >= 2 ? iso(L86[0]) : iso(TODAY); S.gastos.push({ t: fx.retiro ? 'Retiro del dueño' : 'Gasto fijo', m: m, n: nm86, f: iso(TODAY), h: hhmm(), q: quien(), pago: 'Transferencia', caja: false, bm84: m });
  bm84Push(-m, fx.retiro ? 'Retiro del dueño' : 'Gasto fijo', nm86 + ' · ' + quien());
  toast(L86.length >= 2 ? 'Pagaste del banco el de ' + mesC86(L86[0]) + '. Faltan ' + (L86.length - 1) + ' pago' + (L86.length - 1 === 1 ? '' : 's') + ' de ' + fx.n : fx.n + ' pagado del banco: ' + money(m)); render();
}, true);
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="vbsave"]'); if (!b || !S.vb || S.role !== 'admin') return;
  var vb = S.vb, co = r2(num(vb.costo)); if (!(co > 0) || (vb.tipo === 'Choque' && vb.seg)) return;
  var v = vehById(+vb.vid), que = vb.tipo + ' de ' + (v ? v.n : 'el vehículo');
  if (confirm('¿Pagaste ' + money(co) + ' de ' + que + ' con efectivo de la caja? (hay ' + money(Math.max(0, cajaEsp())) + ')\n\nAceptar = sí, de la caja.\nCancelar = te pregunto si fue del banco.')) return;
  if (!confirm('¿Lo pagaste del banco (transferencia o tarjeta de débito)?\n\nAceptar = sí, del banco.\nCancelar = no lo registro todavía.')) { e.preventDefault(); e.stopImmediatePropagation(); return; }
  var n0 = S.gastos.length;
  setTimeout(function () {
    try { var g = S.gastos.length > n0 ? S.gastos[S.gastos.length - 1] : null; if (!g || num(g.m) !== co || g.bm84) return;
      g.pago = 'Transferencia'; g.caja = false; g.bm84 = co; g.f = g.f || iso(TODAY); bm84Push(-co, g.t, g.n + ' · ' + quien()); render(); } catch (er) {}
  }, 40);
}, true);

/* ---------- 9 · Viajes de carga (reporte 1223 #1 a #4) ----------
   1) Lo que el dueño le paga a cada proveedor dentro del viaje queda anotado a ESE proveedor (antes se repartía la suma según
      el valor de la fruta: $10,000 al de roatán y $3,900 al de macho salían como $11,175.88 y $2,724.12).
   2) Lo pagado por transferencia desde el viaje baja el banco (desde Proveedores ya bajaba).
   3) El odómetro de salida es el del vehículo escogido (si se cambia de vehículo, se cambia el número) y avisa si es un salto grande.
   4) Si anota más cajas llenas que las vacías que llevó, pregunta antes de seguir (el proveedor pudo prestarle cajas). */
var _vwA84 = vwAvanzar;
vwAvanzar = function () {
  var v = S.vw, k = v && v.k, pre = null;
  try {
    if (v && k === 'tanque') {
      var vh = S.veh.filter(function (x) { return x.id === +v.veh; })[0];
      if (vh && num(v.odoIni) && num(vh.odo) && Math.abs(num(v.odoIni) - num(vh.odo)) > 2000 && v.odo84 !== v.odoIni) { v.odo84 = v.odoIni; toast('El odómetro de ' + vh.n + ' estaba en ' + num(vh.odo).toLocaleString('es-MX') + ' km y escribiste ' + num(v.odoIni).toLocaleString('es-MX') + '. Revísalo; si está bien, toca Siguiente otra vez.'); return false; }
    }
    if (v && /^c\d$/.test(k)) {
      var tot = sum((v.par || []).filter(function (p) { return p && (p.t === 'R' || p.u === 'cajas'); }), function (p) { return Math.round(num(p.cajas)); }), lleva = Math.round(num(v.vacias));
      if (v.vacias != null && tot > lleva && v.caj84 !== tot) { v.caj84 = tot; toast('Llevaste ' + lleva + ' cajas vacías y anotas ' + tot + ' llenas. Revisa el número; si el proveedor te prestó cajas, toca Siguiente otra vez.'); return false; }
    }
    if (v && /^a\d$/.test(k) && vwEsAdm()) { var p2 = v.par[+k[1]]; if (p2 && !p2.pg84 && num(p2.pago) > 0) pre = { p: p2, m: r2(num(p2.pago)), forma: p2.forma || 'Efectivo', prov: p2.prov === '__nuevo' ? String(p2.np || '').trim() : p2.prov }; }
  } catch (e) {}
  var r = _vwA84.apply(this, arguments);
  try {
    if (pre && r !== false && !pre.p.pg84) {
      var c = vwCarga();
      if (c) { pre.p.pg84 = 1; c.pagos = (c.pagos || []).concat([{ prov: pre.prov, m: pre.m, forma: pre.forma, f: iso(TODAY), q: quien(), vw84: 1 }]);
        if (pre.forma === 'Transferencia') bm84Push(-pre.m, 'Pago a proveedor (transferencia)', pre.prov + ' · viaje · ' + quien()); }
    }
  } catch (e) {}
  return r;
};
var _rdO84 = render;
render = function () {
  try {
    var v = S.vw;
    if (v && v.veh != null && v.odoIni != null) {
      if (v.odoV84 != null && +v.odoV84 !== +v.veh) { var vh = S.veh.filter(function (x) { return x.id === +v.veh; })[0]; if (vh) v.odoIni = String(vh.odo || ''); }
      v.odoV84 = +v.veh;
    }
  } catch (e) {}
  return _rdO84.apply(this, arguments);
};

/* ---------- 10 · Encargado (reporte 1245 #1 a #3) ----------
   - No puede registrar "Retiro del dueño" ni "Sueldo del dueño".
   - Cada gasto de la caja que registre le llega como aviso al dueño.
   - Sin el permiso "Programar viajes" no puede armar ni abrir viajes, y sin "Pagar a proveedores" no paga dentro del viaje.
   - Sin "Fijar el precio" tampoco cambia los precios de venta local. */
window.addEventListener('click', function (e) {
  if (typeof enc83 !== 'function' || !enc83()) return; var b = e.target.closest && e.target.closest('[data-act]'); if (!b) return; var a = b.dataset.act;
  var no = function (t) { e.preventDefault(); e.stopImmediatePropagation(); toast(t); };
  if (a === 'gsave' && S.gsheet && /retiro del due|sueldo del due/i.test(String(S.gsheet.tipo || ''))) return no('El retiro del dueño solo lo registra el dueño.');
  if (!encP83('viajes') && /^(vwnew|vwopen|vwnext|vwplantsave)$/.test(a)) return no('Tu permiso no incluye los viajes de carga.');
  if (!encP83('pagos') && a === 'vwnext' && S.vw && /^a\d$/.test(S.vw.k || '')) { var p2 = S.vw.par[+S.vw.k[1]]; if (p2 && num(p2.pago) > 0) return no('Tu permiso no incluye pagar a proveedores.'); }
  if (a === 'gsave' && S.gsheet) { var gs = S.gsheet, m = num(gs.monto); if (m > 0) setTimeout(function () { try { S.avPrecio.push(chofN(+S.enc.ch) + ' (encargado) registró un gasto: ' + gs.tipo + ' ' + money(m) + (gs.pago ? ' · ' + gs.pago : '')); } catch (er) {} }, 30); }
}, true);
['input', 'change'].forEach(function (ev) {
  window.addEventListener(ev, function (e) {
    var t = e.target; if (typeof enc83 !== 'function' || !enc83() || encP83('precio') || !t || !t.dataset) return;
    if (/^vlProd\./.test(t.dataset.bind || '') || /^vlpp/.test(t.id || '')) { e.stopImmediatePropagation(); e.preventDefault(); if (ev === 'change') { toast('Tu permiso no incluye cambiar el precio.'); render(); } }
  }, true);
});
window.addEventListener('click', function (e) {
  if (typeof enc83 !== 'function' || !enc83() || encP83('precio')) return; var b = e.target.closest && e.target.closest('[data-act="vlpadd"],[data-act="vlpdel"]'); if (!b) return;
  e.preventDefault(); e.stopImmediatePropagation(); toast('Tu permiso no incluye cambiar el precio.');
}, true);
