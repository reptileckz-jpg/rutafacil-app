/* ===================== 85 · Reportes 1306, 1322 y 1327 del dueño (24 dic, con la 1.0.110) =====================
   1) Abrir un cierre de otro día y salir sin recibirlo ya no quita fruta de la bodega (1306 #1). Al abrirlo, la app aparta lo que
      regresó para contarlo; si se sale sin recibir, ahora se regresa a como estaba. */
var _aA85 = atrasAbre93;
atrasAbre93 = function (k) {
  var inv0 = null; try { if (!S.atr93) inv0 = { maduras: num(S.inv.maduras), kgMaduro: num(S.inv.kgMaduro), vacias: num(S.inv.vacias), verdes: num(S.inv.verdes), kgVerde: num(S.inv.kgVerde) }; } catch (e) {}
  var r = _aA85.apply(this, arguments);
  try { if (S.atr93 && inv0 && !S.atr93.inv85) S.atr93.inv85 = inv0; } catch (e) {}
  return r;
};
var _aS85 = atrasSale93;
atrasSale93 = function (recibido) {
  var x = S.atr93, inv0 = x && x.inv85;
  var r = _aS85.apply(this, arguments);
  try { if (!recibido && inv0) Object.keys(inv0).forEach(function (k) { S.inv[k] = inv0[k]; }); } catch (e) {}
  return r;
};

/* 3) El abono de un cliente pregunta cómo pagó (1306 #4): en efectivo entra a la caja; por transferencia entra al banco. */
try {
  if (WZ.abc && !WZ.abc.f85) {
    WZ.abc.f85 = 1;
    WZ.abc.pasos.splice(WZ.abc.pasos.length - 1, 0, { q: '¿Cómo te pagó?', c: [{ k: 'forma85', t: 'opc', falta: 'Escoge cómo te pagó', o: [['efe', '💵 En efectivo'], ['trans', '🏦 Por transferencia']] }], auto: true });
    var _rv85 = WZ.abc.pasos[WZ.abc.pasos.length - 1].html;
    WZ.abc.pasos[WZ.abc.pasos.length - 1].html = function (d) { var h = _rv85.apply(this, arguments); return h.replace(/<\/div>$/, rw('Cómo pagó', d.forma85 === 'trans' ? 'Transferencia (entra al banco)' : 'Efectivo (entra a la caja)') + '</div>'); };
  }
} catch (e) {}
var _cA85 = cobAdm;
cobAdm = function () { return _cA85.apply(this, arguments) - sum((S.cobros || []).filter(function (x) { return x && x.ban85; }), function (x) { return num(x.m); }); };
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="wz55si"]'); if (!b || !S.wz || S.wz.k !== 'abc') return;
  var d = S.wz.d; if (d.forma85 !== 'trans') return; var n0 = (S.cobros || []).length, cid = +d.id;
  setTimeout(function () {
    try { (S.cobros || []).slice(n0).forEach(function (x) { if (x && +x.c === cid && num(x.m) > 0 && !x.ban85) { x.ban85 = 1; x.forma = 'Transferencia'; bm84Push(num(x.m), 'Abono de cliente (transferencia)', (cl(cid) || {}).n + ' · ' + quien()); } }); render(); } catch (er) {}
  }, 40);
}, true);

/* 4) Descuadres: un faltante que ya se le descontó o se le cobró al chofer sale como resuelto (1327 #4). */
var _cs85 = casos6;
casos6 = function () {
  var L = _cs85.apply(this, arguments);
  try { L.forEach(function (c) { if (c.tipo === 'F' && c.x && c.x.pend === false && c.est !== 'res' && !(c.s && c.s.est)) { c.est = 'res'; c.auto85 = 1; c.s = { est: 'res', res: { como: c.x.desc ? 'Se le descontó del sueldo' : 'Ya se cobró' } }; } }); } catch (e) {}
  return L;
};

/* vendido: se marca al vender, y también se reconoce por la venta en Aportes (1522 #3) */
function vend85(v) { if (!v) return false; if (v.vendido) return true; var x = (S.aportes || []).some(function (a) { return a && a.t === 'Venta de vehículo' && a.de === v.n; }); if (x) v.vendido = true; return x; }
/* 5) Dar de baja un vehículo pide confirmar y se puede deshacer (1327 #3): en Vehículos sale la lista de dados de baja con "Reactivar". */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="vbaja"]'); if (!b) return; var id = +b.dataset.id;
  if (S.vbaja !== id) return; var v = vehById(id); if (!v) return;
  if (!confirm('¿Dar de baja ' + v.n + '? Ya no sale para repartir ni para viajes. Su historial se queda guardado y lo puedes reactivar en Vehículos → "Dados de baja".')) { e.preventDefault(); e.stopImmediatePropagation(); S.vbaja = null; render(); return; }
  setTimeout(function () { try { if (v.baja && !v.bajaF85) { v.bajaF85 = iso(TODAY); S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: 'Dio de baja ' + v.n }); } } catch (er) {} }, 20);
}, true);
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="vreact85"]'); if (!b) return; e.preventDefault(); e.stopImmediatePropagation();
  var v = vehById(+b.dataset.id); if (!v || S.role !== 'admin' || S.encOn) return; if (vend85(v)) { toast(v.n + ' ya se vendió: no se puede reactivar'); return; } if (!confirm('¿Reactivar ' + v.n + '?')) return;
  delete v.baja; delete v.bajaF85; S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: 'Reactivó ' + v.n }); toast(v.n + ' está activo otra vez'); render();
}, true);
var _rdV85 = render;
render = function () {
  var r = _rdV85.apply(this, arguments);
  try {
    if (S.role === 'admin' && S.tab && S.tab.admin === 'vehiculos') {
      var m = document.querySelector('main'), B = (S.veh || []).filter(function (v) { return v && v.baja && !vend85(v); });
      if (m && B.length && !m.querySelector('[data-x="vbaja85"]')) m.insertAdjacentHTML('beforeend', '<div class="card" data-x="vbaja85" style="margin-top:12px"><b>Dados de baja</b>' + B.map(function (v) { return '<div class="row"><span>' + esc(v.n) + (v.bajaF85 ? ' <span class="lbl">· ' + fmtF(v.bajaF85) + '</span>' : '') + '</span><button class="btn sm sec" data-act="vreact85" data-id="' + v.id + '">Reactivar</button></div>'; }).join('') + '</div>');
    }
  } catch (e) {}
  return r;
};

/* 6) "Borrar datos de prueba" (1327 #1 y #2): el personal queda como estaba (una baja sigue siendo baja), los gastos fijos quedan
      sin pagar (ya no sale el urgente falso de "un gasto fijo pagado no salió de la caja") y se abren los meses que estaban cerrados. */
var _bp85 = borrarPrueba;
borrarPrueba = function () {
  var B = {}; try { (S.choferes || []).forEach(function (c) { if (c && c.baja118) B[c.id] = { b: c.baja118, f: c.finiq118 }; }); } catch (e) {}
  var r = _bp85.apply(this, arguments);
  try {
    (S.choferes || []).forEach(function (c) { var x = c && B[c.id]; if (x) { c.baja118 = x.b; if (x.f) c.finiq118 = x.f; } });
    (S.fijos || []).forEach(function (f) { if (f) f.pag = null; });
    S.mesCerr = [];
    render();
  } catch (e) {}
  return r;
};

/* 7) No deja prestarle a un empleado dado de baja (1230 #6). */
try {
  var _pr85 = WZ.prest39.pasos[0].ok;
  WZ.prest39.pasos[0].ok = function (d) { var c = chById118(d.ch); if (c && fechaOk118(c.baja118) && c.baja118 <= iso(TODAY)) return c.n + ' ya está dado de baja: no se le puede prestar.'; return _pr85.apply(this, arguments); };
} catch (e) {}
/* 8) Aviso de sueldos atrasados (1322 #6; 1522 #4): se calcula cada vez que se arman los avisos (antes se guardaba una vez al día y la
      nube lo borraba). */
function szAtr85() { var L = []; try { var hoy = iso(TODAY), lim = iso(new Date(TODAY.getTime() - 9 * 864e5));
  (S.choferes || []).forEach(function (c) {
    if (!c || !c.sz || c.sz.tipo === 'ninguno' || (fechaOk118(c.baja118) && c.baja118 < hoy)) return;
    var k = null; try { k = szCalc(c); } catch (e) {} if (!k || k.vacio || !(num(k.pagar) > 0.5)) return;
    if (c.pagoHasta118 && c.pagoHasta118 < lim) L.push('URGENTE: le debes ' + money(num(k.pagar)) + ' de sueldo a ' + c.n + ' (no se le paga desde el ' + fCorta118(c.pagoHasta118) + '). Págale en Personal.');
  }); } catch (e) {} return L; }
var _av85 = avisos;
avisos = function () { var a = _av85.apply(this, arguments); try { if (S.role === 'admin' && !(typeof enc83 === 'function' && enc83() && !encP83('pagos'))) szAtr85().forEach(function (x) { if (a.indexOf(x) < 0) a.push(x); }); } catch (e) {} return a; };

/* 9) Préstamos que le hacen al negocio (1230 #4 y #5):
      - "＋ Me prestaron dinero": se anota quién, cuánto y si entró a la caja o al banco (sube ese dinero).
      - "Abonar" ya no acepta más de lo que se debe y pregunta si sale de la caja o del banco (baja ese dinero).
      Los préstamos guardados antes de esta versión no cambian la caja. */
var _cE85 = cajaEsp;
cajaEsp = function () {
  var v = _cE85.apply(this, arguments);
  try { (S.prestamos || []).forEach(function (p) { if (!p) return; if (p.ent85 === 'caja') v += num(p.m); (p.abonos || []).forEach(function (a) { if (a && a.de85 === 'caja') v -= num(a.m); }); }); } catch (e) {}
  return v;
};
var _pH85 = prestamosHTML;
prestamosHTML = function () {
  var h = _pH85.apply(this, arguments);
  if (S.role !== 'admin' || S.encOn) return h;
  return h + '<button class="btn sec" style="margin-top:8px" data-act="prnew85">＋ Me prestaron dinero</button>';
};
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="prab"],[data-act="prnew85"]'); if (!b) return;
  if (b.dataset.act === 'prnew85') {
    e.preventDefault(); e.stopImmediatePropagation();
    var q = prompt('¿Quién te prestó? (nombre o banco)'); if (!q || !q.trim()) return;
    var m = num(prompt('¿Cuánto te prestó? $')); if (!(m > 0)) { toast('Escribe cuánto te prestó'); return; }
    S.pr85 = { k: 'nuevo', q: q.trim(), m: r2(m) };
    abrirModal('¿Cómo te lo dieron?', 'Préstamo de ' + esc(q.trim()) + ': <b>' + money(m) + '</b>. Si te equivocaste, cierra esta ventana y no se anota nada.', [['💵 En efectivo (a la caja)', 'pr85c'], ['🏦 Por transferencia (al banco)', 'pr85b']]); return;
  }
  var i = +b.dataset.i, p2 = (S.prestamos || [])[i]; if (!p2) return;
  var pe = document.getElementById('pra' + i), mp = num(pe && pe.value), pen = r2(num(p2.m) - sum(p2.abonos || [], function (x) { return num(x.m); }));
  if (!(mp > 0)) return; /* el original avisa "Escribe el abono" */
  e.preventDefault(); e.stopImmediatePropagation();
  if (mp > pen + 0.5) { toast('Solo se debe ' + money(pen)); return; }
  S.pr85 = { k: 'abono', i: i, m: mp };
  abrirModal('¿De dónde sale el abono?', 'Abono de <b>' + money(mp) + '</b> a ' + esc(p2.con) + '. En la caja hay ' + money(cajaEsp()) + ' y en el banco ' + money(bancoSaldo()) + '. Si te equivocaste, cierra esta ventana y no se anota nada.', [['💵 De la caja', 'pr85c'], ['🏦 Del banco', 'pr85b']]);
}, true);
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="pr85c"],[data-act="pr85b"]'); if (!b) return; e.preventDefault(); e.stopImmediatePropagation();
  var P = S.pr85; S.pr85 = null; S.modal = null; if (!P) { render(); return; } var ban = b.dataset.act === 'pr85b', H = fmtF(iso(TODAY)) + ' ' + hhmm();
  if (P.k === 'nuevo') {
    var p = { con: 'Préstamo de ' + P.q, m: P.m, abonos: [], f: iso(TODAY), ent85: ban ? 'banco' : 'caja' };
    S.prestamos = S.prestamos || []; S.prestamos.push(p); if (ban) bm84Push(P.m, 'Préstamo recibido', p.con);
    S.hist.push({ t: H, q: quien(), x: 'Anotó ' + p.con + ': ' + money(P.m) + (ban ? ' (al banco)' : ' (a la caja)') }); toast('Préstamo anotado');
  } else {
    var p2 = (S.prestamos || [])[P.i]; if (!p2) { render(); return; }
    if (ban && bancoSaldo() < P.m - 0.5 && !confirm('En el banco solo hay ' + money(bancoSaldo()) + '. ¿Lo registras de todos modos?')) { render(); return; }
    if (!ban && cajaEsp() < P.m - 0.5 && !confirm('En la caja solo hay ' + money(cajaEsp()) + '. ¿Lo registras de todos modos?')) { render(); return; }
    p2.abonos.push({ m: P.m, f: iso(TODAY), de85: ban ? 'banco' : 'caja' }); if (ban) bm84Push(-P.m, 'Abono a préstamo', p2.con);
    S.hist.push({ t: H, q: quien(), x: 'Abonó ' + money(P.m) + ' a ' + p2.con + (ban ? ' (del banco)' : ' (de la caja)') }); toast('Abono registrado');
  }
  render();
}, true);

/* 10) Los gastos fijos que ya traían "(undefined)" en el nombre se limpian (1245 #14). */
try { (S.fijos || []).forEach(function (f) { if (f && typeof f.n === 'string') f.n = f.n.replace(/ \(undefined\)/g, ''); }); } catch (e) {}
var _rdU85 = render;
render = function () { try { if (!S.fu85) { S.fu85 = 1; (S.fijos || []).forEach(function (f) { if (f && typeof f.n === 'string') f.n = f.n.replace(/ \((undefined|null)\)/g, ''); }); } } catch (e) {} return _rdU85.apply(this, arguments); };

/* 11) Ajustes (1245 #9): un número negativo, o un porcentaje de más de 100, no se guarda; se regresa al valor de antes y lo explica.
       Lo que sí se guarda queda en el historial y avisa "Guardado". */
var AJ85 = { v: {} };
function aj85Get(p) { try { return p.split('.').reduce(function (o, k) { return o == null ? o : o[k]; }, S); } catch (e) { return undefined; } }
function aj85Set(p, v) { try { var k = p.split('.'), o = S; for (var i = 0; i < k.length - 1; i++) o = o[k[i]]; o[k[k.length - 1]] = v; } catch (e) {} }
document.addEventListener('focusin', function (e) { var t = e.target, p = t && t.dataset && t.dataset.bind; if (p && /^cfg\./.test(p)) { AJ85.v[p] = aj85Get(p); t._neg85 = 0; } }, true);
window.addEventListener('input', function (e) { var t = e.target, p = t && t.dataset && t.dataset.bind; if (p && /^cfg\./.test(p) && /^\s*[-−]/.test(String(t.value))) t._neg85 = 1; }, true);
window.addEventListener('change', function (e) {
  var t = e.target, p = t && t.dataset && t.dataset.bind; if (!p || !/^cfg\./.test(p) || S.role !== 'admin') return;
  var old = AJ85.v[p], f = t.closest && t.closest('.field'), lab = f ? (f.textContent || '') : '', mal = '';
  var esN = t.type === 'number' || (t.dataset && t.dataset.num != null) || /decimal|numeric/.test(t.inputMode || ''); if (esN && t._neg85) { t._neg85 = 0; mal = 'No puede ser negativo.'; } else if (esN && String(t.value).trim() !== '') { var n = Number(String(t.value).replace(/[,$\s]/g, '')); if (!isFinite(n) || n < 0) mal = 'No puede ser negativo.'; else if (/%/.test(lab) && n > 100) mal = 'Un porcentaje no puede pasar de 100.'; }
  if (mal) { aj85Set(p, old); t.value = old == null ? '' : old; toast('No se guardó: ' + mal); return; }
  if (String(old == null ? '' : old) !== String(aj85Get(p) == null ? '' : aj85Get(p))) {
    var nom = (lab.split('\n')[0] || p).replace(/\s+/g, ' ').trim().slice(0, 60);
    AJ85.last = 'Ajustes · ' + nom + ': de ' + (old == null || old === '' ? '(vacío)' : old) + ' a ' + (aj85Get(p) === '' ? '(vacío)' : aj85Get(p));
    AJ85.v[p] = aj85Get(p); setTimeout(function () { toast('Guardado'); }, 0);
  }
}, true);

/* 12) Encargado (1245 #4): no ve Cuadre ni Estadísticas (ganancias y neto); Personal solo si tiene permiso de pagos. */
var _rdE85 = render;
render = function () {
  try {
    if (S.role === 'admin' && typeof enc83 === 'function' && enc83() && S.tab) {
      var t = S.tab.admin;
      if (t === 'cuadre121' || t === 'estadisticas' || (t === 'personal' && !encP83('pagos'))) { S.tab.admin = 'inicio'; setTimeout(function () { toast('Eso solo lo ve el dueño'); }, 0); }
    }
  } catch (e) {}
  return _rdE85.apply(this, arguments);
};

/* 13) "Lo que va a salir" (1322 #1): el sueldo de la semana cuenta la semana completa (no solo lo ganado hasta hoy), no cuenta a
       los dados de baja y suma lo que se les debe a los proveedores. */
var _sI85 = salirItems;
salirItems = function (dias) {
  var W = {}; try { (S.choferes || []).forEach(function (c) { var z = c && c.sz; if (!z || z.tipo === 'ninguno') return; W[c.n] = z.tipo === 'semana' ? num(z.monto) : (z.tipo === 'dia' ? 6 * num(z.porDia) : Math.max(num(z.base), num((szCalc(c) || {}).br))); }); } catch (e) {}
  var L = _sI85.apply(this, arguments);
  try {
    var hoy = iso(TODAY);
    L = L.filter(function (x) {
      if (!x || x.g !== 'Sueldos') return true;
      var c = (S.choferes || []).filter(function (ch) { return x.t.indexOf('Sueldo de ' + ch.n) === 0; })[0];
      if (c && fechaOk118(c.baja118) && c.baja118 <= hoy) return false;
      if (c && W[c.n] != null && num(x.m) < W[c.n] && /esta semana/.test(x.t)) { var g = num(x.m); x.m = r2(Math.max(g, W[c.n])); x.t = 'Sueldo de ' + c.n + ' (semana completa; lleva ganado ' + money(g) + ')'; }
      return true;
    });
    var dp = sum(provDeb(), function (p) { return Math.max(0, num(p && p.pen)); });
    if (dp > 0.5 && !L.some(function (x) { return x && x.g === 'Proveedores'; })) L.push({ d: new Date(TODAY.getTime()), t: 'Lo que les debes a tus proveedores', m: r2(dp), g: 'Proveedores' });
  } catch (e) {}
  return L;
};

/* 14) Pagar la semana (1448 #1 y #2):
       - Si la caja no alcanza, lo dice y deja pagar por transferencia (sale del banco).
       - Anular ese sueldo en Gastos regresa todo: el empleado vuelve a salir con su semana por pagar, sus adelantos y faltantes
         vuelven a estar pendientes. El pago anulado queda guardado en "Anulados". */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="pagarsz"]'); if (!b || S.role !== 'admin' || b.dataset.ok !== '1') return;
  var c = chById118(b.dataset.id); if (!c) return; var k = null; try { k = szCalc(c); } catch (er) {} if (!k || k.vacio || !(num(k.pagar) > 0)) return;
  var ban = false;
  if (cajaEsp() < num(k.pagar) - 0.5) {
    ban = confirm('En la caja solo hay ' + money(cajaEsp()) + ' y la semana de ' + c.n + ' es de ' + money(k.pagar) + '.\n\nAceptar = pagarle por transferencia (sale del banco, hay ' + money(bancoSaldo()) + ')\nCancelar = no pagar ahorita');
    if (!ban) { e.preventDefault(); e.stopImmediatePropagation(); toast('No se pagó. Mete dinero a la caja o págale por transferencia.'); return; }
    if (bancoSaldo() < num(k.pagar) - 0.5 && !confirm('En el banco tampoco alcanza: hay ' + money(bancoSaldo()) + ' y son ' + money(k.pagar) + '. El banco quedaría en ' + money(r2(bancoSaldo() - num(k.pagar))) + '.\n\n¿Lo pagas de todos modos?')) { e.preventDefault(); e.stopImmediatePropagation(); toast('No se pagó'); return; } /* 86 · 1736 #5 */
  }
  var snap = { ch: c.id, hasta: c.pagoHasta118 || null, dias: c.sz ? [c.sz.dias, c.sz.cv, c.sz.kv] : null,
    ad: (S.adelantos || []).map(function (x) { return x.pend; }), bo: (S.bonos || []).map(function (x) { return x.pend; }), fa: (S.faltantes || []).map(function (x) { return x.pend; }) };
  var nG = S.gastos.length, nP = S.pagosSueldo.length, nF = (S.faltantes || []).length;
  setTimeout(function () {
    try {
      var g = S.gastos.slice(nG).filter(function (x) { return x && x.t === 'Sueldos'; })[0], p = S.pagosSueldo.slice(nP)[0]; if (!g || !p) return;
      snap.p = p; snap.nF = nF; g.sz85 = snap;
      if (ban) { g.pago = 'Transferencia'; g.caja = false; g.bm84 = r2(num(g.m)); bm84Push(-num(g.m), 'Sueldo por transferencia', g.n + ' · ' + quien()); }
      render();
    } catch (er) {}
  }, 60);
}, true);
var _aH85 = anularHaz;
anularHaz = function () {
  var f = S.anF, it = f && f.tipo === 'g' ? S.gastos[f.i] : null;
  if (it && S.role === 'admin' && typeof enc83 === 'function' && enc83()) { toast('El encargado no puede anular gastos. Avísale al dueño.'); S.modal = null; S.anF = null; render(); return false; } /* 1424 #1 */
  var r = _aH85.apply(this, arguments);
  try {
    var z = it && it.sz85;
    if (r && z && S.gastos.indexOf(it) < 0 && !z.anul) {
      z.anul = iso(TODAY); var c = chById118(z.ch);
      if (c) { if (z.hasta) c.pagoHasta118 = z.hasta; else delete c.pagoHasta118; if (z.dias && c.sz) { c.sz.dias = z.dias[0]; c.sz.cv = z.dias[1]; c.sz.kv = z.dias[2]; } }
      z.ad.forEach(function (v, i) { if (S.adelantos[i]) S.adelantos[i].pend = v; }); z.bo.forEach(function (v, i) { if (S.bonos[i]) S.bonos[i].pend = v; }); z.fa.forEach(function (v, i) { if (S.faltantes[i]) S.faltantes[i].pend = v; });
      (S.faltantes || []).slice(z.nF).forEach(function (x) { if (x && x.arrastre && +x.ch === +z.ch && x.pend) { x.pend = false; x.anul85 = 1; } });
      var k = S.pagosSueldo.indexOf(z.p); if (k > -1) { var pp = S.pagosSueldo.splice(k, 1)[0]; var a = S.anulados[S.anulados.length - 1]; if (a && a.item === it) a.pago85 = pp; }
      toast('Se anuló el pago: ' + (c ? c.n : '') + ' vuelve a tener su semana por pagar'); render();
    }
  } catch (e) {}
  return r;
};

/* 15) Batería (1448 #3): los dibujos que flotaban sin parar en Inicio (íconos de avisos y los de la tarjeta de Inicio) ahora se
       mueven 2 veces y se quedan quietos. Así la pantalla deja de redibujarse 120 veces por segundo cuando nadie la toca. */
(function () { try { var st = document.createElement('style'); st.id = 'anim85';
  st.textContent = '.a42-r>.a42i,.a42row.a42-r .a42i,.ini167 .float3d167,.ini167 .drive3d167,.ini167 .spark3d167{animation-iteration-count:2!important}#pinov~* *,body.pin85 main *{animation-play-state:paused!important}';
  document.head.appendChild(st); } catch (e) {} })();
var _rdA85 = render;
render = function () {
  var r = _rdA85.apply(this, arguments);
  try { setTimeout(function () { try { (document.getAnimations ? document.getAnimations() : []).forEach(function (a) { var t = a.effect && a.effect.getComputedTiming && a.effect.getComputedTiming(); if (t && t.iterations === Infinity && !/spin|load|gira|rot/i.test(a.animationName || '')) a.effect.updateTiming({ iterations: 3 }); }); } catch (e) {} }, 50); } catch (e) {}
  return r;
};

/* 16) El letrero "cambios sin subir" ya no tapa botones (1424 #4): los toques pasan a través, y cuando hay una ventana o pasos
       abiertos se sube arriba de la pantalla. */
(function () { try { var st = document.createElement('style'); st.id = 'pend85';
  st.textContent = '.pend80{pointer-events:none}body:has(#wzov) .pend80,body:has(.fsform) .pend80,body:has(#mov) .pend80,body:has(.modal) .pend80{bottom:auto;top:calc(8px + env(safe-area-inset-top,0px))}';
  document.head.appendChild(st); } catch (e) {} })();

/* 17) Un vehículo de gasolina no usa DEF (1424 #11): si quedó marcado (p. ej. comprado desde el simulador), el viaje ya no pide su nivel. */
function def85() { try { (S.veh || []).forEach(function (v) { if (v && v.def && v.comb && !/di[ée]sel/i.test(v.comb)) { v.def = false; v.def85 = 1; } }); } catch (e) {} }
var _rdD85 = render;
render = function () { def85(); return _rdD85.apply(this, arguments); };

/* 18) Encargado (1424 #8): ya no le salen botones que no puede usar: "Armar viaje" sin permiso de viajes, "Retiro del dueño"
       y "Sueldo del dueño", ni lo de proveedores ("Registrar lo que le debo", pagos) sin permiso de pagos. */
var _rdQ85 = render;
render = function () {
  var r = _rdQ85.apply(this, arguments);
  try {
    if (S.role === 'admin' && typeof enc83 === 'function' && enc83()) {
      var m = document.querySelector('main'); if (m) {
        var q = function (sel) { Array.prototype.forEach.call(m.querySelectorAll(sel), function (x) { x.style.display = 'none'; x.dataset.enc85 = '1'; }); };
        if (!encP83('viajes')) q('[data-act="vwnew"],[data-act="vwopen"],[data-act="vwplant"]');
        if (!encP83('pagos')) q('[data-act="abonoprov"],[data-act="provpagar"],[data-act="provdebo"],[data-act="pdnew"],[data-act="pdnuevo"]');
        Array.prototype.forEach.call(m.querySelectorAll('button,[data-act]'), function (x) { if (/^\s*(Retiro|Sueldo) del dueño/.test(x.textContent || '')) { x.style.display = 'none'; x.dataset.enc85 = '1'; } });
      }
    }
  } catch (e) {}
  return r;
};

/* 19) URGENTE (1532 #1): el cierre que mandó el dueño de su propia ruta y que nadie recibió (porque no tocó "Volver a administrador"
       antes de cambiar de día) se perdía: la caja nunca recibía ese efectivo. Ahora, al abrir la app, todo cierre enviado y sin recibir
       que esté en el historial pasa a "📥 Cierre atrasado · Recibir", igual que el de un chofer. */
function atr85() {
  try {
    if (S.role !== 'admin' || S.encOn || typeof atrasGuarda93 !== 'function') return; var hoy = iso(TODAY), A = S.atras93 || {};
    (S.rutasHist || []).forEach(function (e) {
      if (!e || !e.enviado || !e.res || e.f >= hoy || e.cierreReg82 != null || e.recep82 || e.atr85 || e.parcial120) return;
      var k = (+e.ch) + '|' + e.f; if (A[k]) { e.atr85 = 1; return; }
      var ya = (S.cajaCierres || []).some(function (c) { return c && +c.ch === +e.ch && c.f === e.f; }); if (ya) { e.atr85 = 1; return; }
      var o = { log: e.log || [], cierre: { sent: true, res: e.res }, cierreReg: null, stops: [], recs: [], gch: [], vehHoy: null };
      if (atrasGuarda93(o, +e.ch, e.f, 'cierre')) { e.atr85 = 1; try { S.hist.push({ t: fmtF(hoy) + ' ' + hhmm(), q: 'La app', x: 'Quedó por recibir el cierre del ' + fCorta91(e.f) + ' de ' + chofN(+e.ch) }); } catch (er) {} }
    });
  } catch (e) {}
}
var _rdT85 = render;
render = function () { if (S.atrC85 !== iso(TODAY) + (S.role || '')) { S.atrC85 = iso(TODAY) + (S.role || ''); atr85(); } return _rdT85.apply(this, arguments); };

/* 20) Bloque 1522:
   #1  el finiquito ya incluye el aguinaldo: después de pagarlo ya no sale "Pagar lo que falta" del aguinaldo.
   #9  el encargado sin permiso de pagos no ve los sueldos en la lista de Gastos.
   #10 Gastos: un gasto con fecha guardada en f82 (sueldos, gastos de cierres) ya no se pone bajo "Hoy".
   #11 "(undefined)" se limpia cada vez (también en el nombre guardado de los gastos), no solo una vez. */
var _a36o85 = ag36Obj;
ag36Obj = function (c, an) { var o = _a36o85.apply(this, arguments); try { if (c && c.finiq118 && String(c.finiq118).slice(0, 4) === String(an)) { o.pag = o.obj; o.falta = 0; o.fin85 = 1; } } catch (e) {} return o; };
var _rdG85 = render;
render = function () {
  try {
    (S.gastos || []).forEach(function (g) { if (g && !g.f && g.f82) g.f = g.f82; if (g && typeof g.n === 'string' && / \((undefined|null)?\)/.test(g.n)) g.n = g.n.replace(/ \((undefined|null)?\)/g, ''); });
    (S.fijos || []).forEach(function (f) { if (f && typeof f.n === 'string' && / \((undefined|null)?\)/.test(f.n)) f.n = f.n.replace(/ \((undefined|null)?\)/g, ''); });
  } catch (e) {}
  var r = _rdG85.apply(this, arguments);
  try {
    if (S.role === 'admin' && typeof enc83 === 'function' && enc83() && !encP83('pagos') && S.tab && S.tab.admin === 'gastos') {
      var m = document.querySelector('main'); if (m) Array.prototype.forEach.call(m.querySelectorAll('.row,[data-act="gopen"],[data-act="gedit"]'), function (x) { if (/^\s*(Sueldos?|Sueldo de|Aguinaldo|Finiquito|Adelanto)/.test(x.textContent || '')) x.style.display = 'none'; });
    }
  } catch (e) {}
  return r;
};

/* 21) Cierre atrasado abierto (1541 #1): salirse tocando el menú de abajo (Inicio, Bodega, Más…) hace lo mismo que "Salir sin recibirlo":
       la bodega regresa a como estaba. Antes cada vez que se abría y se salía por el menú se perdían cajas. */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="tab"],[data-act="menux"]'); if (!b || !S.atr93 || S.role !== 'admin') return;
  if (b.dataset.act === 'tab' && (b.dataset.t || b.dataset.v) === 'cierreadm') return;
  try { atrasSale93(false); } catch (er) {}
}, true);

/* 22) Pagar la mensualidad de un vehículo (1547 #1): pregunta si sale de la caja o del banco y avisa si no alcanza. */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="credpag"]'); if (!b || S.role !== 'admin' || b.dataset.ok !== '1' || b.dataset.pay85) return;
  var v = vehById(+b.dataset.id); if (!v || !v.cred) return; var m = num(v.cred.mens);
  e.preventDefault(); e.stopImmediatePropagation();
  S.pay85 = { act: 'credpag', id: b.dataset.id, m: m };
  abrirModal('¿De dónde sale la mensualidad?', 'Mensualidad de ' + esc(v.n) + ': <b>' + money(m) + '</b>.<br>En la caja hay ' + money(cajaEsp()) + (cajaEsp() < m - 0.5 ? ' <b class="neg">(no alcanza)</b>' : '') + ' y en el banco ' + money(bancoSaldo()) + (bancoSaldo() < m - 0.5 ? ' <b class="neg">(no alcanza)</b>' : '') + '. Si te equivocaste, cierra esta ventana.', [['💵 De la caja', 'pay85c'], ['🏦 Del banco', 'pay85b']]);
}, true);
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="pay85c"],[data-act="pay85b"]'); if (!b) return; e.preventDefault(); e.stopImmediatePropagation();
  var P = S.pay85; S.pay85 = null; S.modal = null; if (!P) { render(); return; } var ban = b.dataset.act === 'pay85b';
  if (!ban && cajaEsp() < P.m - 0.5 && !confirm('En la caja solo hay ' + money(cajaEsp()) + '. La caja quedaría en negativo. ¿Lo registras de todos modos?')) { render(); return; }
  if (ban && bancoSaldo() < P.m - 0.5 && !confirm('En el banco solo hay ' + money(bancoSaldo()) + '. ¿Lo registras de todos modos?')) { render(); return; }
  var n0 = S.gastos.length, x = document.createElement('button'); x.dataset.act = P.act; x.dataset.id = P.id; x.dataset.ok = '1'; x.dataset.pay85 = '1'; x.style.display = 'none'; document.body.appendChild(x);
  try { x.click(); } finally { x.remove(); }
  try { var g = S.gastos.slice(n0)[0]; if (g && ban) { g.pago = 'Transferencia'; g.caja = false; g.bm84 = r2(num(g.m)); bm84Push(-num(g.m), 'Mensualidad por transferencia', g.n + ' · ' + quien()); } if (g) g.pago = g.pago || 'Efectivo de caja'; } catch (er) {}
  render();
}, true);

/* 23) "Dinero del dueño" para pagar un gasto fijo y luego "Regresar" (1552 #1): ya no deja dinero inventado en la caja ni una deuda con el
       dueño. El préstamo del dueño se queda solo si el pago se hizo. */
var FD85 = null;
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="faltdueno"]'); if (!b || !S.pendFalta) return;
  FD85 = { a0: (S.aportes || []).length, g0: (S.gastos || []).length, t: Date.now() };
}, true);
var _rdF85 = render;
render = function () {
  try {
    if (FD85 && !FD85.w && !S.confirm && !S.modal && !S.pendFalta && Date.now() - FD85.t > 50) {
      FD85.w = 1;
      setTimeout(function () { try { var F = FD85; if (!F) return; if (S.confirm || S.modal || S.pendFalta) { F.w = 0; return; } FD85 = null;
        if ((S.gastos || []).length === F.g0) {
          var q = (S.aportes || []).splice(F.a0).filter(function (a) { return !(a && a.deuda && a.t === 'Dueño'); });
          S.aportes = S.aportes.concat(q); try { FALT81 = null; } catch (er2) {} toast('No se pagó: no se anotó nada'); render(); /* 86 · y la próxima vez vuelve a preguntar (1736 #4) */
        } } catch (er) {} }, 30);
    }
  } catch (e) {}
  return _rdF85.apply(this, arguments);
};

/* 24) Bloque 1541/1547:
   - Contar bodega: si SOBRA fruta ya se puede escoger "Regresó de una ruta y no se anotó".
   - Cerrar el mes: el primer paso avisa de cierres sin recibir y sueldos sin pagar antes de cerrar.
*/
try { if (typeof MOT82 !== 'undefined' && MOT82.indexOf('Regresó de una ruta y no se anotó') < 0) MOT82.splice(MOT82.length - 1, 0, 'Regresó de una ruta y no se anotó', 'Sobró: se contó mal antes'); } catch (e) {}
try {
  var _mes85 = WZ.mes.pasos[0].html;
  WZ.mes.pasos[0].html = function (d) {
    var h = _mes85.apply(this, arguments), L = [];
    try { var A = atrasLista93(); if (A.length) L.push('Hay ' + A.length + ' cierre' + (A.length === 1 ? '' : 's') + ' sin recibir (' + money(A.reduce(function (s, x) { return s + num(x.ef); }, 0)) + ' en efectivo). Recíbelo' + (A.length === 1 ? '' : 's') + ' en Rutas.'); } catch (e) {}
    try { var Z = szAtr85(); if (Z.length) L.push('Debes sueldos a ' + Z.length + ' persona' + (Z.length === 1 ? '' : 's') + '. Págalos en Personal.'); } catch (e) {}
    return (L.length ? '<div class="card alert"><b>⚠️ Antes de cerrar</b>' + L.map(function (x) { return '<div class="lbl" style="margin-top:4px">' + esc(x) + '</div>'; }).join('') + '</div>' : '<div class="card"><div class="lbl">✓ No hay cierres sin recibir ni sueldos atrasados.</div></div>') + h;
  };
} catch (e) {}
/* (el aviso del cierre atrasado ya existía en avisos) */
