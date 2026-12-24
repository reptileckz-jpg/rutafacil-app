/* ===================== 83 · Bloque de los reportes 0748 a 0756 (24 dic, con la 1.0.108) =====================
   1) El encargado no puede tocar sueldos ni pagos (ni los suyos ni los de otros) y no recibe su propio cierre; al dueño le llega
      aviso de lo que recibe. El historial firma con el nombre del encargado, no con el del chofer que se está viendo.
   2) Tarjeta que "No llegó": el faltante es lo que se cobró completo (no lo de menos la comisión) y la comisión de ese cobro se
      cancela (queda en $0 con la nota; no se borra). El aviso dice "pago con tarjeta", no "transferencia". */
var SZACT83 = /^(adelanto|ag36[a-z]*|bono|desc118|falta118|faltaq118|finiq118|pagarsz|sz9go|szextraviaje|sztipo|prest[a-z0-9]*|pr39[a-z0-9]*)$/;
function enc83() { return !!(S.encOn && S.enc && typeof encVig === 'function' && encVig()); }
window.addEventListener('click', function (e) {
  if (!enc83()) return;
  var b = e.target.closest && e.target.closest('[data-act]'); if (!b) return;
  var a = b.dataset.act;
  if (SZACT83.test(a)) { e.preventDefault(); e.stopImmediatePropagation(); toast('Los sueldos y pagos solo los maneja el administrador.'); return; }
  if (/^(rcabre|rctodo|rcdif|rcfin|regcierre|cierreok0|rcsig)$/.test(a) && +S.chofHoy === +S.enc.ch) {
    e.preventDefault(); e.stopImmediatePropagation(); toast('Tu propio cierre lo recibe el administrador.'); return;
  }
}, true);
['input', 'change'].forEach(function (ev) {
  window.addEventListener(ev, function (e) {
    var t = e.target; if (!enc83() || !t || !t.dataset || !t.dataset.sz) return;
    e.stopImmediatePropagation(); e.preventDefault();
    try { var p = t.dataset.sz.split(':'), c = (S.choferes || []).filter(function (z) { return String(z.id) === p[0]; })[0]; if (c) t.value = c.sz[p[1]] == null ? '' : c.sz[p[1]]; } catch (er) {}
    if (ev === 'change') toast('Los sueldos solo los cambia el administrador.');
  }, true);
});
var _qn83 = quien;
quien = function () {
  try { if (S.role === 'admin' && S.encOn && S.enc && S.enc.ch != null) return chofN(+S.enc.ch) + ' (encargado)'; } catch (e) {}
  return _qn83.apply(this, arguments);
};
/* aviso al dueño cuando el encargado recibe un cierre */
var _rcR83 = typeof rcRegistra === 'function' ? rcRegistra : null;
if (_rcR83) rcRegistra = function () {
  var ch = +S.chofHoy, e83 = enc83(), r = _rcR83.apply(this, arguments);
  try { if (e83 && S.cierreReg) S.avPrecio.push(chofN(+S.enc.ch) + ' (encargado) recibió el cierre de ' + chofN(ch) + ': ' + money(num(S.cierreReg.rec)) + '. Revísalo cuando puedas.'); } catch (er) {}
  return r;
};
/* tarjeta que no llegó */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="tr79no"]'); if (!b || S.role !== 'admin') return;
  var x = (S.bancoMov || [])[+b.dataset.i]; if (!x || x.pend79 !== 1 || x.t !== 'Venta con tarjeta') return;
  setTimeout(function () {
    try {
      if (x.pend79 !== 'no' || !x.falt81 || x.tj83) return; x.tj83 = 1;
      var q = String(x.n || '').split(' · '), cli = q[0];
      var g = (S.gastos || []).filter(function (z) { return z && z.t === 'Comisión de tarjeta' && z.f === x.f && String(z.n || '').indexOf(cli + ' · ') === 0 && num(z.m) > 0 && !z.anul83; }).pop();
      var fee = g ? num(g.m) : 0, bruto = r2(num(x.m) + fee);
      var F = (S.faltantes || []).filter(function (z) { return z && /no llegó/.test(z.txt || '') && Math.abs(num(z.m) - num(x.m)) < 0.01 && z.fecha === iso(TODAY); }).pop();
      if (F) { F.m = bruto; F.txt = 'Pago con tarjeta que no llegó: ' + money(bruto) + ' (' + cli + ')'; }
      if (g) { g.anul83 = { m: g.m, f: iso(TODAY) }; g.m = 0; g.n = g.n + ' (cancelada: el cobro no llegó)'; }
      var c = (S.choferes || []).filter(function (z) { return z && z.n === q[q.length - 1]; })[0];
      if (c && S.rutaAv && S.rutaAv[c.id]) { var L = S.rutaAv[c.id]; for (var i = L.length - 1; i >= 0; i--) if (/transferencia que no llegó/.test(L[i])) { L[i] = 'Se te anotó un faltante de ' + money(bruto) + ' por el pago con tarjeta que no llegó (' + cli + ').'; break; } }
      render();
    } catch (er) { console.error('83 tj', er); }
  }, 20);
}, true);

/* ---------- 3 · "Entendido" del aviso de clientes quitados ya no saca al chofer de la entrega que captura (0748 #7, 0755 #7) ----------
   Pasaba: l90 siempre hace S.tab.rep='ruta' al cerrar el aviso, y al volver a Entregar todo salía en 0. Ahora, si el cliente que
   estaba capturando sigue en su ruta, regresa a esa entrega con lo capturado. */
var AV83 = null;
['pointerdown', 'touchstart', 'mousedown'].forEach(function (ev) {
  window.addEventListener(ev, function (e) {
    var b = e.target.closest && e.target.closest('[data-act="av90x"]'); if (!b) return;
    if (S.role === 'rep' && S.tab && S.tab.rep === 'entrega' && S.stops && S.stops[S.cur] && !S.stops[S.cur].done) AV83 = { c: S.stops[S.cur].c, t: Date.now() };
  }, true);
});
var _rdA83 = render;
render = function () {
  try {
    if (AV83 && Date.now() - AV83.t < 3000 && S.role === 'rep' && !S.av90 && S.tab.rep === 'ruta') {
      var i = (S.stops || []).findIndex(function (s) { return s && s.c === AV83.c && !s.done; });
      if (i > -1) { S.cur = i; S.tab.rep = 'entrega'; }
      AV83 = null;
    }
  } catch (e) {}
  return _rdA83.apply(this, arguments);
};

/* ---------- 4 · "Después" en las ventanas urgentes las deja todas para después (0755 #7) ----------
   Pasaba: "Después" solo pasaba a la siguiente; con 53 avisos había que tocarlo 47 veces. Siguen en Pendientes. */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="popdesp"]'); if (!b) return;
  e.preventDefault(); e.stopImmediatePropagation();
  S.popVisto = S.popVisto || {}; S.popVisto[S.role] = iso(TODAY); S.popI = 0;
  toast('Quedan en Pendientes para cuando puedas'); render();
}, true);

/* ---------- 5 · "Cargó más en bodega" de cada cierre es solo de ese chofer (0812 dueño #3) ----------
   Pasaba: la lista de cargas extra es una sola para todo el negocio y salía igual en los tres cierres ("4 cajas · 10 kg").
   Ahora cada carga extra nueva se marca con quién y qué día la cargó, y el cierre solo enseña las suyas. */
var EX83 = null;
window.addEventListener('click', function () { EX83 = { a: S.extras, n: (S.extras || []).length, ch: S.chofHoy }; setTimeout(function () {
  try { var X = EX83; EX83 = null; if (!X || !S.extras) return; if (S.extras !== X.a) return; var i0 = X.n;
    for (var i = i0; i < S.extras.length; i++) { var e = S.extras[i]; if (e && e.ch83 == null && !e.old83) { e.ch83 = +X.ch; e.f83 = iso(TODAY); } } } catch (er) {}
}, 0); }, true);
(function () { try { (S.extras || []).forEach(function (e) { if (e && e.ch83 == null) e.old83 = 1; }); } catch (e) {} })();
var _cA83 = cierreAdm;
cierreAdm = function () {
  var X = S.extras, ch = +S.chofHoy, hoy = iso(TODAY);
  try { S.extras = (X || []).filter(function (e) { return !e || e.ch83 == null || (+e.ch83 === ch && e.f83 === hoy); }); return _cA83.apply(this, arguments); }
  finally { S.extras = X; }
};

/* ---------- 6 · Lo contado en "Confirma lo que regresó a bodega" no se borra al registrar el efectivo (0812 dueño #6) ----------
   Pasaba: esos cuadros no se guardaban en ningún lado; al tocar "Registrar efectivo recibido" la pantalla se volvía a dibujar
   y regresaban a lo que reportó el chofer. Ahora lo escrito se guarda en borrador (por chofer) hasta confirmar la recepción. */
var RC83 = {};
window.addEventListener('input', function (e) {
  var t = e.target; if (!t || !/^rc[RMV]$/.test(t.id || '')) return;
  var k = String(S.chofHoy); RC83[k] = RC83[k] || {}; RC83[k][t.id] = t.value;
}, true);
var _rdR83 = render;
render = function () {
  var r = _rdR83.apply(this, arguments);
  try {
    var D = RC83[String(S.chofHoy)];
    if (S.recep) delete RC83[String(S.chofHoy)];
    else if (D) ['rcR', 'rcM', 'rcV'].forEach(function (id) { var el = document.getElementById(id); if (el && D[id] != null && document.activeElement !== el) el.value = D[id]; });
  } catch (e) {}
  return r;
};

/* ---------- 7 · Si se saltó la inspección, no dice "Revisión lista · Todo está bien" (0812 dueño #7) ---------- */
var _iR83 = inspRepHTML;
inspRepHTML = function () {
  var h = _iR83.apply(this, arguments), r = S.inspR;
  try { if (h && r && r.skip) h = h.replace('class="card good" data-act="inspver"', 'class="card note" data-act="inspver"').replace('<span style="font-size:22px">✓</span>', '<span style="font-size:22px">⚠️</span>').replace('Revisión del vehículo lista', 'Inspección saltada').replace('>Todo está bien<', '>Nadie revisó el vehículo hoy<'); } catch (e) {}
  return h;
};

/* ---------- 8 · El finiquito ya no perdona lo que el empleado debe (0824 dueño #3) ----------
   Pasaba: con $1,868.63 de faltantes y adelantos y una semana de $1,500, daba $782.22 de aguinaldo y vacaciones sin restar los
   $368.63 que seguían debiéndose, y al pagarlo marcaba todos sus faltantes como cobrados. Ahora lo que debe se resta del finiquito;
   si no alcanza, lo que falta queda anotado como deuda (no se borra). */
var _fq83 = finiq118;
finiq118 = function (c) {
  var F = _fq83.apply(this, arguments);
  try {
    if (F && !c.finiq118) {
      var k = szCalc(c), deu = r2(num(k.resto)), d = r2(Math.min(deu, Math.max(0, num(F.tot))));
      F.deu83 = d; F.tot = r2(F.tot - d); c._fq83 = { queda: r2(deu - d), f: iso(TODAY) };
    }
  } catch (e) {}
  return F;
};
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="finiq118"]'); if (!b) return;
  var c = chById118(b.dataset.id); if (!c) return;
  setTimeout(function () {
    try {
      var q = c._fq83; if (!c.finiq118 || c.finiq118 !== iso(TODAY) || !q || q.puesto || !(q.queda > 0.005)) return;
      q.puesto = 1; S.faltantes.push({ ch: c.id, m: q.queda, fecha: iso(TODAY), desc: true, pend: true, arrastre: true, txt: 'Quedó debiendo después del finiquito' });
      S.avPrecio.push(c.n + ' quedó debiendo ' + money(q.queda) + ' después de su finiquito (no alcanzó para descontarlo todo).'); render();
    } catch (er) {}
  }, 30);
}, true);
var _sD83 = szDesg;
szDesg = function (c) {
  var h = _sD83.apply(this, arguments);
  try { var F = c && fechaOk118(c.baja118) && !c.finiq118 ? finiq118(c) : null; if (h && F && F.deu83 > 0) h = h.replace(/(<\/div>)\s*$/, '<div class="lbl" style="margin-top:6px">Del finiquito se descuentan <b>' + money(F.deu83) + '</b> que todavía debía.</div>$1'); } catch (e) {}
  return h;
};

/* ---------- 9 · El encargado solo puede lo que dice su permiso (0824 dueño #1, 0830 chofer) ----------
   Pasaba: con el permiso "solo recibir cierres" cambió el precio de 290 a 291 sin aviso. Ahora:
   - sin el permiso "Fijar el precio del día" no puede tocar precios ni mayoreo (y con permiso, al dueño le llega aviso);
   - sin "Recibir los cierres" no puede recibirlos;  - sin "Pagar a proveedores" no paga proveedores. */
function encP83(k) { return !!(S.enc && S.enc.p && S.enc.p[k]); }
var PRB83 = /^(precio\.(R|M)|mayMin\.(R|M))$/;
['input', 'change', 'keydown'].forEach(function (ev) {
  window.addEventListener(ev, function (e) {
    var t = e.target; if (!enc83() || !t || !t.dataset || !PRB83.test(t.dataset.bind || '')) return;
    if (ev === 'keydown' && e.key !== 'Enter') return;
    if (!encP83('precio')) { e.stopImmediatePropagation(); e.preventDefault(); try { var p = t.dataset.bind.split('.'); t.value = S[p[0]][p[1]]; } catch (er) {} if (ev === 'change') toast('Tu permiso no incluye cambiar el precio.'); return; }
    if (ev === 'change') setTimeout(function () { try { var p = t.dataset.bind.split('.'); S.avPrecio.push(chofN(+S.enc.ch) + ' (encargado) cambió ' + (p[0] === 'precio' ? 'el precio' : 'el mayoreo mínimo') + ' de ' + (p[1] === 'R' ? 'roatán' : 'macho') + ' a ' + money(num(S[p[0]][p[1]]))); } catch (er) {} }, 50);
  }, true);
});
window.addEventListener('click', function (e) {
  if (!enc83()) return; var b = e.target.closest && e.target.closest('[data-act]'); if (!b) return; var a = b.dataset.act;
  if (!encP83('cierres') && /^(rcabre|rctodo|rcdif|rcfin|regcierre|cierreok0|rcsig)$/.test(a)) { e.preventDefault(); e.stopImmediatePropagation(); toast('Tu permiso no incluye recibir cierres.'); return; }
  if (!encP83('pagos') && /^(abonoprov|pagoprov[a-z0-9]*|provpag[a-z0-9]*)$/.test(a)) { e.preventDefault(); e.stopImmediatePropagation(); toast('Tu permiso no incluye pagar a proveedores.'); }
}, true);

/* ---------- 10 · El chofer ve su préstamo (0824 dueño #5, 0826 chofer 2) ----------
   Pasaba: al dueño le salía "pago 1 de 2 · $300", pero el chofer no veía nada ni recibía aviso. Ahora le llega aviso cuando
   se le presta y en su Ruta ve cuánto debe y cuánto se le descuenta por semana. */
var _rdP83 = render;
render = function () {
  try {
    if (S.role === 'admin' && !S.encOn) pr39L().forEach(function (p) {
      if (!p || p.av83 || p.ch == null) return; p.av83 = 1;
      S.rutaAv = S.rutaAv || {}; S.rutaAv[p.ch] = (S.rutaAv[p.ch] || []).concat(['Te prestaron ' + money(num(p.m)) + (p.forma === 'sueldo' ? ': se te descuenta ' + money(num(p.cuota) || num(p.m)) + ' por semana de tu pago' + (num(p.n) > 1 ? ' (' + num(p.n) + ' pagos)' : '') : '') + '.']);
    });
  } catch (e) {}
  var r = _rdP83.apply(this, arguments);
  try {
    if (S.role === 'rep' && S.tab && S.tab.rep === 'ruta') {
      var c = (S.choferes || []).filter(function (z) { return +z.id === +S.chofHoy; })[0], m = document.querySelector('main');
      var L = c ? pr39De(c) : [];
      if (m && L.length && !m.querySelector('[data-x="pr83"]')) {
        var h = '<div class="card note" data-x="pr83" style="margin:8px 0"><b>Tu préstamo: debes ' + money(pr39Debe(c)) + '</b>' + L.map(function (p) {
          var hechos = (p.abonos || []).length; return '<div class="lbl">' + money(num(p.m)) + ' · ' + fmtF(p.f || iso(TODAY)) + ' · llevas ' + hechos + (num(p.n) > 1 ? ' de ' + num(p.n) : '') + ' pago' + (hechos === 1 ? '' : 's') + (p.forma === 'sueldo' ? ' · se descuenta ' + money(num(p.cuota) || pr39Saldo(p)) + ' por semana' : '') + '</div>';
        }).join('') + '</div>';
        var h1 = m.querySelector('h1'); if (h1) h1.insertAdjacentHTML('afterend', h); else m.insertAdjacentHTML('afterbegin', h);
      }
    }
  } catch (e) {}
  return r;
};
