/* ===================== 70 · Bloque de la tarde (reporte 1231 del Claude de la PC, 23 dic) =====================
   1. Recibir con fruta mala faltante decía "Todo cuadra ✓ · Recibiste $0". Ahora dice cuántas cajas faltan y cuánto se le anota al chofer.
   2. Restaurar un respaldo de otro día con movimiento hoy: el aviso sale ANTES (ya no promete "su ruta de hoy se conserva" y luego no deja).
   3. "Lo que pasó hoy" repetía el cambio por fruta mala: actAdd comparaba el texto sin limpiar contra el guardado ya limpio.
   ============================================================================================ */
/* 3 · sin repetidos en "Lo que pasó hoy" */
actAdd = function (ch, x, f, h) {
  S.actDia = S.actDia || []; var d = f || iso(TODAY), hh = h || hhmm(), lx = avLimpio(x);
  if (S.actDia.some(function (a) { return a.f === d && (a.x === x || a.x === lx) && (ch == null || a.ch == null || +a.ch === +ch); })) return;
  S.actDia.push({ f: d, h: hh, ch: ch == null ? null : +ch, x: lx });
  if (S.actDia.length > 1500) { var lim = iso(new Date(TODAY.getTime() - 60 * 864e5)); S.actDia = S.actDia.filter(function (a) { return a.f >= lim; }); }
};
var _ac70 = actCierre141;
actCierre141 = function () {
  var L = _ac70.apply(this, arguments), vis = {};
  return L.filter(function (a) { var k = String(a.x || ''); if (vis[k]) return false; vis[k] = 1; return true; });
};
/* 1 · el último paso de "Recibir el cierre" no dice "Todo cuadra" si faltó fruta mala */
var _rcH70 = rcHTML;
rcHTML = function () {
  var h = _rcH70.apply(this, arguments);
  try {
    var x = S.rcv, N = typeof fm66N === 'function' ? fm66N() : 0;
    if (!h || !x || x.p !== 3 || N <= 0) return h;
    var t = Math.max(0, Math.round(num(x.FM != null && String(x.FM).trim() !== '' ? x.FM : N))), f = Math.max(0, N - t);
    if (!f) return h;
    var pr = num(S.precio && S.precio.R) || costoCajaAct(), m = r2(f * pr), nm = esc(chofN(+S.chofHoy));
    var aviso = '<div class="card alert" style="margin-top:8px"><b>Faltan ' + f + ' caja' + (f === 1 ? '' : 's') + ' con fruta mala</b><div class="lbl">Del cambio a cliente. Se le anota a ' + nm + ' un faltante de ' + money(m) + ' (al precio de venta) y faltan ' + f + ' taras.</div></div>';
    h = h.replace('<div class="q">Todo cuadra ✓</div>', '<div class="q">El efectivo cuadra · faltó fruta mala</div>' + aviso);
    if (h.indexOf(aviso) < 0) h = h.replace(/(<div class="q">[^<]*<\/div>)/, '$1' + aviso);
  } catch (e) {}
  return h;
};
/* 2 · restaurar: la revisión ANTES de preguntar está en tema-buzon65.js (su listener es el que recibe el archivo) */
