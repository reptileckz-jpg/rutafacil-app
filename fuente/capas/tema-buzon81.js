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
  try {
    if (p === 5 && S.role === 'rep' && (num(S.inv.reparto) > 0 || num(S.inv.repartoKg) > 0)) {
      var sl = S.salida || {};
      if (num(sl.R) > num(S.inv.maduras)) return 'Solo hay ' + S.inv.maduras + ' cajas maduras en bodega (ya traes ' + S.inv.reparto + ' en el camión)';
      if (num(sl.M) > num(S.inv.kgMaduro)) return 'Solo hay ' + S.inv.kgMaduro + ' kg de macho maduro en bodega (ya traes ' + S.inv.repartoKg + ' kg en el camión)';
      return '';
    }
  } catch (e) {}
  return _sF81.apply(this, arguments);
};
