/* ===================== 81 · Bloque de los reportes 0120 (chofer y dueño, 24 dic) ===================== */

/* ---------- 1 · Los clientes que Rutas le dio a un chofer hoy y no están en su ruta se recuperan solos (0120 #1) ----------
   Pasaba: con la 1.0.103 se perdieron 3 clientes: en Rutas son de ese chofer hoy (rutaOv81 · ch), pero no estaban en su lista de
   paradas, así que nadie los visitaba y el dueño no los podía mover. Ahora el celular del chofer, al abrir o al recibir cambios,
   agrega a su ruta de hoy los clientes que Rutas le asignó hoy y que no tiene, y le avisa. */
function rec81() {
  if (S.role !== 'rep' || S.chofHoy == null || S.arOn) return [];
  var f = hoy81(); if (S.rutaDia80 && S.rutaDia80 !== f) return [];
  var o = (S.rutaOv81 || {})[f]; if (!o) return [];
  S.stops = S.stops || []; var add = [];
  Object.keys(o).forEach(function (k) {
    var cid = +k, c = cl(cid); if (!c || c.oculto) return;
    if (ovDe81(f, cid) !== +S.chofHoy) return;
    if (S.stops.some(function (s) { return +s.c === cid; })) return;
    S.stops.push({ c: cid, mv81: 1, rec81: 1 }); add.push(c.n);
  });
  if (add.length) {
    S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: 'Se recuperaron en la ruta de ' + chofN(S.chofHoy) + ': ' + add.join(', ') });
    setTimeout(function () { try { toast('Se agregó a tu ruta: ' + add.join(', ')); } catch (e) {} }, 80);
  }
  return add;
}
var _tm81 = toma81;
toma81 = function () { var r = _tm81.apply(this, arguments); try { if (rec81().length) r = true; } catch (e) { console.error('81 rec', e); } return r; };

/* ---------- 2 · "Ya no vayas con … · lo lleva" decía el nombre del mismo chofer (0120 #2) ----------
   El aviso se arma antes de que llegue el cambio de Rutas a este celular. Ahora busca a quién se le agregó hoy ese cliente;
   si no lo sabe, dice "lo lleva otro chofer" en vez de su propio nombre. */
var _q90b81 = quien90;
quien90 = function (cid) {
  try {
    var Q = (S.rq81 || {})[hoy81()] || {}, best = null;
    Object.keys(Q).forEach(function (k) { var x = Q[k]; if (x && x.op === 'add' && +x.c === +cid && +x.ch !== +S.chofHoy && (!best || num(x.t) > num(best.t))) best = x; });
    if (best) return +best.ch === ADM85 ? 'lo lleva el administrador' : 'lo lleva ' + chofN(best.ch);
  } catch (e) {}
  var r = _q90b81.apply(this, arguments);
  try { if (S.chofHoy != null && r === 'lo lleva ' + chofN(S.chofHoy)) r = 'lo lleva otro chofer'; } catch (e) {}
  return r;
};

/* ---------- 3 · El simulador "Vehículos → Simular venta o compra" ya se cierra (auditoría 1 #1) ----------
   Pasaba: la × la atendía el simulador de viaje (l42) y solo cerraba el suyo; este se quedaba encima de todo, aun al reabrir la app.
   Ahora la × cierra el que esté abierto, y al abrir la app no se queda ningún simulador de vehículo abierto. */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="simx"]'); if (!b) return;
  if (S.sim2) return;
  if (S.sim) { e.preventDefault(); e.stopImmediatePropagation(); S.sim = null; render(); }
}, true);
try { if (S && S.sim) S.sim = null; } catch (e) {}

/* ---------- 4 · "Corregir" + cerrar la app a la fuerza ya no borra la venta (0141 chofer a#1, auditoría 1 #2) ----------
   Pasaba: al corregir, la venta sale del registro mientras se corrige. Si se cerraba la app a la fuerza, al abrir decía
   "se dejó como estaba" pero la venta ya no estaba: lo que llegaba de la nube (subido a media corrección) la volvía a quitar.
   Ahora, al empezar a corregir, se guarda una copia de la venta en el celular (fuera de los datos que se sincronizan). Mientras la
   corrección no se guarde, si la venta no está en el registro y ya no se está corrigiendo, se regresa como estaba. */
function cor81K() { return 'pn_cor81_' + (S.chofHoy == null ? 'x' : S.chofHoy); }
function cor81Lee() { try { return JSON.parse(localStorage.getItem(cor81K()) || 'null'); } catch (e) { return null; } }
function cor81Pon(v) { try { if (v) localStorage.setItem(cor81K(), JSON.stringify(v)); else localStorage.removeItem(cor81K()); } catch (e) {} }
function cor81N(c) { return (S.log || []).filter(function (l) { return l && +l.c === +c; }).length; }
var _eCo81 = entCorregir;
entCorregir = function (si) {
  var st = S.stops && S.stops[si], c = st && +st.c, n = c != null ? cor81N(c) : 0;
  var r = _eCo81.apply(this, arguments);
  try { if (S.corrigiendo && c != null && +S.corrigiendo.c === c) cor81Pon({ k: JSON.parse(JSON.stringify(S.corrigiendo)), n: n, f: iso(TODAY), t: Date.now() }); } catch (e) {}
  return r;
};
function cor81Revisa() {
  var B = cor81Lee(); if (!B || !B.k) return;
  try {
    if (S.role !== 'rep' || S.corrigiendo) return;
    if (B.f !== iso(TODAY) || (S.cierre && S.cierre.sent)) { cor81Pon(null); return; }
    var k = B.k;
    if (cor81N(k.c) >= B.n) { cor81Pon(null); return; }   /* ya se guardó la corrección o ya se regresó */
    var si = -1; (S.stops || []).forEach(function (s, j) { if (si < 0 && +s.c === +k.c && !s.done) si = j; });
    if (si < 0) { S.stops = S.stops || []; S.stops.push({ c: +k.c }); si = S.stops.length - 1; }
    k.si = si; k.li = Math.min(+k.li, S.log.length); S.corrigiendo = k;
    entCorrDeshacer();
    cor81Pon(null);
    S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: 'Se regresó la venta a ' + ((cl(k.c) || {}).n || 'un cliente') + ' que se estaba corrigiendo (' + money(num(k.l && k.l.total)) + ')' });
    S.toast = 'La venta que estabas corrigiendo se regresó como estaba';
  } catch (e) { console.error('81 cor', e); }
}
var _rdC81 = render;
render = function () { try { cor81Revisa(); } catch (e) {} return _rdC81.apply(this, arguments); };
var _nbA81 = nbAplica;
nbAplica = function () { var r = _nbA81.apply(this, arguments); try { cor81Revisa(); } catch (e) {} return r; };

/* ---------- 5 · Un viaje de carga asignado ya no impide salir a repartir (0141 chofer b#1, auditoría 1 #3) ----------
   Pasaba: el dueño le asignó al chofer un viaje para mañana; hoy, "Iniciar reparto" decía "Primero haz tu viaje de carga" y no
   lo dejaba salir hasta que el dueño cancelara el viaje. El viaje no tiene día.
   Ahora el primer toque avisa; si vuelve a tocar "Iniciar reparto" (en menos de 1 minuto) sale a repartir y el viaje sigue pendiente. */
var VJ81 = { t: 0 };
var _cvp81 = chofViajePend;
chofViajePend = function (ch) {
  var r = _cvp81.apply(this, arguments);
  try {
    var ev = window.event, b = ev && ev.type === 'click' && ev.target && ev.target.closest && ev.target.closest('[data-act="iniciar"]');
    if (r && b && S.chofHoy != null && +ch === +S.chofHoy) {
      if (Date.now() - VJ81.t < 60000) return false;
      VJ81.t = Date.now();
      setTimeout(function () { try { if (S.salida) { S.salida.err = 'Tienes un viaje de carga asignado. Si es para otro día o lo haces después de tu ruta, toca otra vez "Iniciar reparto".'; render(); } } catch (e) {} }, 0);
    }
  } catch (e) {}
  return r;
};

/* ---------- 6 · Pagar un gasto fijo sin caja ya no anota la deuda con el dueño dos o tres veces (auditoría 2 a#1) ----------
   Pasaba: "Ya lo pagué" (luz $850) con la caja en negativo → "Dinero del dueño" → la confirmación volvía a preguntar de dónde
   sale el dinero, y cada vez anotaba otra deuda: $1,700 por un recibo de $850 (la renta: $4,500 por $1,500). La caja subía de más.
   Ahora, ya escogido de dónde sale, ese mismo pago no se vuelve a preguntar (2 minutos). */
var FALT81 = null;
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="faltdueno"],[data-act="faltprest2"]'); if (!b || !S.pendFalta) return;
  try { var d = S.pendFalta.ds || {}; FALT81 = { act: d.act, i: d.i, t: Date.now() }; } catch (er) {}
}, true);
var _fc81 = faltaCheck;
faltaCheck = function (m, ds) {
  try {
    if (FALT81 && ds && ds.act === FALT81.act && String(ds.i) === String(FALT81.i) && Date.now() - FALT81.t < 120000) return false;
  } catch (e) {}
  return _fc81.apply(this, arguments);
};
/* cuando el gasto fijo ya se pagó, se olvida la aprobación */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="fijopag"]'); if (!b || !FALT81 || FALT81.act !== 'fijopag') return;
  var i = b.dataset.i, n0 = (S.gastos || []).length;
  setTimeout(function () { try { if ((S.gastos || []).length > n0 && FALT81 && String(FALT81.i) === String(i)) FALT81 = null; } catch (er) {} }, 0);
}, true);

/* ---------- 7 · Aviso falso "El efectivo del chofer no cuadra · Es un error de la app" con transferencias (0142 chofer2 a#1, auditoría 1 #5) ----------
   La revisión comparaba el efectivo del cierre (que ya resta transferencias y tarjeta) contra todo lo cobrado (que las incluye).
   Ahora, durante la revisión, se compara con lo mismo. Y el URGENTE "cierra con más gastos que lo que cobró" usa solo el efectivo. */
var _cRv81 = cuentasRevisar;
cuentasRevisar = function () {
  var o = cierreRes;
  cierreRes = function () { var r = o.apply(this, arguments); if (!r) return r; var x = {}; Object.keys(r).forEach(function (k) { x[k] = r[k]; }); x.efectivo = r2(num(r.efectivo) + num(r.tarj) + num(r.trans)); return x; };
  try { return _cRv81.apply(this, arguments); } finally { cierreRes = o; }
};

/* ---------- 8 · "No llegó" la transferencia ya le cobra al chofer (0142 chofer2 a#2, auditoría 1 #4) ----------
   Pasaba: el dueño tocaba "No llegó" y solo se le avisaba al chofer; no quedaba faltante ni cambiaba nada.
   Ahora queda un faltante del chofer por ese monto (se descuenta de su pago, como los demás faltantes) y se le avisa. */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="tr79no"]'); if (!b || S.role !== 'admin') return;
  var x = (S.bancoMov || [])[+b.dataset.i]; if (!x || x.pend79 !== 1) return;
  setTimeout(function () {
    try {
      if (x.pend79 !== 'no' || x.falt81) return;
      var q = String(x.n || '').split(' · '), chn = q[q.length - 1], c = (S.choferes || []).filter(function (z) { return z && z.n === chn; })[0];
      if (!c) return;
      S.faltantes = S.faltantes || [];
      S.faltantes.push({ ch: +c.id, m: r2(num(x.m)), fecha: iso(TODAY), desc: true, pend: true, txt: 'Transferencia que no llegó: ' + money(x.m) + ' (' + q[0] + ')' });
      x.falt81 = 1;
      S.rutaAv[c.id] = (S.rutaAv[c.id] || []).concat(['Se te anotó un faltante de ' + money(x.m) + ' por la transferencia que no llegó (' + q[0] + ').']);
      S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: 'Faltante de ' + c.n + ' por ' + money(x.m) + ': transferencia que no llegó' });
      toast('No llegó: se le anotó a ' + c.n + ' un faltante de ' + money(x.m));
      render();
    } catch (er) { console.error('81 trno', er); }
  }, 0);
}, true);

/* ---------- 9 · Cierre con efectivo negativo: ya no dice "Debes entregar −$650 · Entrego 650 · ✓ Cuadra" (0141 b#3, 0142 a#3, auditoría 1 #7) ----------
   Cuando el chofer gastó más de lo que cobró en efectivo, no entrega nada: el administrador le regresa la diferencia.
   Ahora el paso dice eso, sin casilla para escribir, y lo que "entrega" es exactamente esa cantidad negativa (así el administrador
   la recibe como "le regresas $X", no como "Sobran $X"). */
var _efE81 = efEntrega;
efEntrega = function (c) {
  try { var r = cierreRes(); if (r && num(r.efectivo) < -0.005 && !(c || S.cierre || {}).billOn) return num(r.efectivo); } catch (e) {}
  return _efE81.apply(this, arguments);
};
var _efP81 = efPasoHTML;
efPasoHTML = function () {
  try {
    var r = cierreRes(), deb = num(r && r.efectivo);
    if (deb < -0.005) {
      if (S.cierre) S.cierre.entrega = '';
      return '<div class="card" data-key="efpaso"><b style="font-size:18px">No entregas dinero hoy</b><div style="font-size:16px;margin-top:6px">Gastaste <b>' + money(-deb) + '</b> más de lo que cobraste en efectivo.</div><div class="lbl" style="margin-top:4px">El administrador revisa tus tickets y te regresa ' + money(-deb) + ' de la caja.</div></div>';
    }
  } catch (e) {}
  return _efP81.apply(this, arguments);
};

/* ---------- 10 · Otra vuelta: la fruta que ya iba en el camión ya no desaparece al iniciar el reparto (0151 chofer a#1, auditoría 2 a#2) ----------
   Pasaba: en "Iniciar otra vuelta" el chofer cargaba 1 caja y 10 kg (bodega → camión). Luego "Antes de salir" volvía a pedir la carga y
   "Iniciar reparto" ponía el camión en lo que escribiera ahí (0 cajas y 5 kg): la primera carga ya no estaba en ningún lado, la traía él
   y el cierre decía "Todo cuadra". Ahora lo que ya iba en el camión se suma a lo que carga al salir, y el cierre lo espera de regreso.
   Si no puede salir (falta una foto, etc.), todo se queda como estaba. */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="iniciar"]'); if (!b || S.role !== 'rep') return;
  var sl = S.salida; if (!sl || sl.ok) return;
  var xR = Math.max(0, Math.round(num(S.inv.reparto))), xM = Math.max(0, r2(num(S.inv.repartoKg))); if (!xR && !xM) return;
  var R0 = num(sl.R), M0 = num(sl.M);
  S.inv.maduras = num(S.inv.maduras) + xR; S.inv.kgMaduro = r2(num(S.inv.kgMaduro) + xM); S.inv.reparto = 0; S.inv.repartoKg = 0;
  sl.R = R0 + xR; sl.M = r2(M0 + xM);
  setTimeout(function () {
    try {
      if (sl.ok) {
        S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: chofN(S.chofHoy) + ' salió con ' + sl.R + ' cajas y ' + sl.M + ' kg (ya traía ' + xR + ' cajas y ' + xM + ' kg en el camión)' });
        S.toast = 'Sales con ' + sl.R + ' cajas y ' + sl.M + ' kg (ya traías ' + xR + ' y ' + xM + ' kg en el camión)';
      } else {
        S.inv.maduras = num(S.inv.maduras) - xR; S.inv.kgMaduro = r2(num(S.inv.kgMaduro) - xM); S.inv.reparto = xR; S.inv.repartoKg = xM;
        sl.R = R0; sl.M = M0;
        if (sl.err && /Agrega las cajas/.test(sl.err)) sl.err = '';
      }
      render();
    } catch (er) { console.error('81 vuelta', er); }
  }, 0);
}, true);
/* y "Antes de salir" ya no exige volver a escribir una carga si ya trae fruta en el camión */
var _sF81 = salFalta124;
salFalta124 = function (p) {
  var m = _sF81.apply(this, arguments);
  try { if (p === 5 && m && /^Agrega las cajas/.test(m) && S.role === 'rep' && (num(S.inv.reparto) > 0 || num(S.inv.repartoKg) > 0)) return ''; } catch (e) {}
  return m;
};

/* ---------- 11 · Recibir el cierre con la guía cuando hubo fruta mala: ya entran las cajas y el faltante (0217 dueño #1, 0221 C#9) ----------
   Pasaba: la guía pasaba "Cajas con fruta mala" en un cuadro escondido solo si no existía; pero la página del cierre ya tenía ese
   cuadro vacío, la recepción lo leía vacío y se detenía, y aun así decía "Cierre recibido": solo entraba el dinero.
   Ahora, si el cuadro ya está y está vacío, la guía le pone lo que contó. */
var _rcReg81 = rcRegistra;
rcRegistra = function (x, o) {
  var N = 0, gid = null;
  try { N = typeof fm66N === 'function' ? fm66N() : 0; } catch (e) {}
  if (N > 0) {
    var v = String(x && x.FM != null && String(x.FM).trim() !== '' ? num(x.FM) : N), fake = { value: v, focus: function () {}, remove: function () {} };
    gid = document.getElementById;
    document.getElementById = function (id) { if (id === 'rcFM66') { var el = gid.call(document, id); if (!el || String(el.value).trim() === '') return fake; return el; } return gid.call(document, id); };
  }
  try { return _rcReg81.apply(this, arguments); } finally { if (gid) document.getElementById = gid; }
};

/* ---------- 12 · El chofer ve lo que se le anotó como faltante (0151 b#3, 0218 #2, 0221 C#11) ----------
   Pasaba: se le cargaban faltantes (carga que pesó menos, caja mala que no trajo, transferencia que no llegó) y él no lo veía en
   ninguna pantalla. Ahora, en su Ruta, sale "Lo que se te descuenta" con cada faltante pendiente, su fecha y el total. */
function falt81HTML() {
  if (S.role !== 'rep' || S.chofHoy == null || S.arOn) return '';
  var L = (S.faltantes || []).filter(function (x) { return x && +x.ch === +S.chofHoy && x.desc && x.pend && num(x.m) > 0; });
  if (!L.length) return '';
  var t = r2(sum(L, function (x) { return num(x.m); }));
  return '<details class="card alert" data-x="falt81" style="margin:8px 0"><summary><b>Se te descuentan ' + money(t) + '</b> <span class="lbl">· ' + L.length + ' faltante' + (L.length > 1 ? 's' : '') + ' · toca para ver</span></summary>'
    + L.map(function (x) { return '<div class="row" style="margin-top:6px"><span style="font-size:14px">' + esc(x.txt || 'Faltante') + '<br><span class="lbl">' + (x.fecha ? fmtF(x.fecha) : '') + '</span></span><b>' + money(num(x.m)) + '</b></div>'; }).join('')
    + '<div class="lbl" style="margin-top:6px">Se descuenta de tu próximo pago. Si no estás de acuerdo, habla con el administrador.</div></details>';
}
var _ru81 = ruta;
ruta = function () {
  var h = _ru81.apply(this, arguments);
  try { var a = falt81HTML(); if (a) { var i = h.indexOf('</h1>'); h = i > -1 ? h.slice(0, i + 5) + a + h.slice(i + 5) : a + h; } } catch (e) {}
  return h;
};

/* ---------- 13 · Dos choferes le venden al mismo cliente el mismo día: ahora se avisa (0217 dueño #2, 0218 #1) ----------
   En la entrega sale arriba "Hoy ya le vendió X: N cajas…"; si aun así guarda la venta, al dueño le llega URGENTE (una vez por cliente). */
function ya81(cid) {
  var f = hoy81(), L = [];
  try {
    Object.keys(S.chSt || {}).forEach(function (id) {
      var o = S.chSt[id]; if (!o || +id === +S.chofHoy || (o.rutaDia80 && o.rutaDia80 !== f)) return;
      (o.log || []).forEach(function (l) { if (l && +l.c === +cid && (num(l.R) > 0 || num(l.M) > 0)) L.push({ q: +id === ADM85 ? 'el administrador' : chofN(+id), R: num(l.R), M: num(l.M), t: num(l.total) }); });
    });
  } catch (e) {}
  return L;
}
function ya81Txt(L) { return L.map(function (x) { return x.q + ': ' + (x.R ? x.R + ' caja' + (x.R > 1 ? 's' : '') : '') + (x.R && x.M ? ' y ' : '') + (x.M ? x.M + ' kg' : '') + ' (' + money(x.t) + ')'; }).join('; '); }
var _rdY81 = render;
render = function () {
  var r = _rdY81.apply(this, arguments);
  try {
    if (S.role === 'rep' && S.tab && S.tab.rep === 'entrega') {
      var st = S.stops && S.stops[S.cur], m = document.querySelector('main');
      if (st && !st.done && m && !m.querySelector('[data-x="ya81"]')) {
        var L = ya81(st.c);
        if (L.length) m.insertAdjacentHTML('afterbegin', '<div class="card alert" data-x="ya81" role="alert" style="margin-bottom:8px"><b>⚠️ Hoy ya le vendieron a este cliente</b><div style="margin-top:4px">' + esc(ya81Txt(L)) + '</div><div class="lbl" style="margin-top:4px">Pregúntale si de verdad quiere más. Si le vendes, se le avisa al administrador.</div></div>');
      }
    }
  } catch (e) {}
  return r;
};
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="guardar"]'); if (!b || S.role !== 'rep') return;
  var st = S.stops && S.stops[S.cur]; if (!st || st.done) return;
  var cid = +st.c, L = ya81(cid); if (!L.length) return;
  setTimeout(function () {
    try {
      if (!st.done) return;
      S.y81 = S.y81 || {}; var k = hoy81() + '|' + cid; if (S.y81[k]) return; S.y81[k] = 1;
      var c = cl(cid);
      u79Push(chofN(S.chofHoy) + ' le vendió a ' + (c ? c.n : 'un cliente') + ' y hoy ya le había vendido ' + ya81Txt(L) + '. Revisa que no sea venta doble.');
    } catch (er) {}
  }, 0);
}, true);

/* ---------- 14 · Ganancias: el año ya no está fijo en 2026 y 2025 (0221 A#1, auditoría 1 b#4) ----------
   La lista de años va del año de hoy hacia atrás hasta 2025 (y cualquier año con movimientos). */
var _rdA81 = render;
render = function () {
  var r = _rdA81.apply(this, arguments);
  try {
    var sel = document.querySelectorAll('select[data-bind="an.anio"]'); if (!sel.length) return r;
    var hoyA = TODAY.getFullYear(), A = {}; for (var y = hoyA; y >= 2025; y--) A[y] = 1;
    try { (S.log || []).concat(S.gastos || []).forEach(function (x) { var f = String(x && (x.f || x.fecha) || ''); if (/^\d{4}-/.test(f)) A[+f.slice(0, 4)] = 1; }); } catch (e) {}
    var ys = Object.keys(A).map(Number).sort(function (a, b) { return b - a; });
    sel.forEach(function (s) {
      var v = (S.an && S.an.anio) || s.value;
      if (ys.join() === [].map.call(s.options, function (o) { return o.text; }).join()) return;
      s.innerHTML = ys.map(function (y) { return '<option' + (String(y) === String(v) ? ' selected' : '') + '>' + y + '</option>'; }).join('');
    });
  } catch (e) {}
  return r;
};

/* ---------- 15 · La caja ya no pierde un cierre recibido cuando el celular del chofer sube su ruta vacía del mismo día (0222 y 0238 URGENTE) ----------
   Pasaba: el chofer dejaba su app abierta de un día para otro (o "Corregir" y cerrar la app); su celular subía su ruta de ayer, ya vacía y
   sin la marca de recibido. La caja tomaba esa ruta como "viva" y se saltaba el cierre bueno que ya estaba guardado en el historial:
   la caja bajaba sola lo que el chofer había entregado ($1,000, $550).
   Ahora una ruta "viva" solo tapa el cierre del historial si ella misma ya fue recibida. Si está vacía, cuenta el que se recibió. */
cierresCaja = function () {
  var t = sum(S.cierresPrev || [], function (x) { return num(x.rec); }), vivos = {};
  rutaIds120().forEach(function (id) { var r = rutaViva120(id); if (!r) return; if (r.cierreReg) { t += num(r.cierreReg.rec); vivos[id + '|' + (r.rutaDia80 || hoy120())] = 1; } });
  var vis = {};
  (S.rutasHist || []).forEach(function (e) { if (!e || e.parcial120 || e.recibido94 || !e.cierreReg82) return; var k = e.ch + '|' + e.f; if (vis[k] || vivos[k]) return; vis[k] = 1; t += num(e.cierreReg82.rec); });
  t += sum((S.rutasHist || []).filter(function (e) { return e && e.arr122; }), function (e) { return num(e.rec); });
  return r2(t);
};
