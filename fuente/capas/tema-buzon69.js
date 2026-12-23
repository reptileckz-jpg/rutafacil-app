/* ===================== 69 · Fruta mala sí llega al dueño · no restaurar un respaldo de otro día si hoy ya hubo movimiento · fecha local del respaldo (23 dic) =====================
   Reportes 1136 y 1149 del Claude de la PC:
   - Al mandar el cierre, l5.js marca el cambio como devuelto (dev) y fm66Pend lo ignoraba: al dueño nunca se le pedía la fruta mala.
     Ahora cuenta aunque esté marcado, y si faltan cajas también se quitan de las vacías de la bodega (se habían sumado al mandar el cierre).
   - Restaurar un respaldo de OTRO día con movimiento de hoy perdía la deuda de lo fiado hoy, abonos, vacías y cambios (los clientes vienen del
     respaldo). Ahora no deja: explica qué hacer (esperar a mañana antes de que salgan, o usar un respaldo de hoy).
   - El respaldo guardaba la fecha en hora UTC (de noche en México quedaba como del día siguiente). Ahora guarda la fecha local.
   ============================================================================================ */
fm66Pend = function (ch) {
  var h = iso(TODAY); ch = ch == null ? S.chofHoy : ch;
  return (S.cambios || []).filter(function (x) { return x && x.ch66 != null && +x.ch66 === +ch && x.f66 === h && x.ok66 == null; });
};
window.addEventListener('click', function (e) {
  var b = e.target && e.target.closest && e.target.closest('[data-act="recep"]'); if (!b) return;
  try {
    var N = fm66N(); if (N <= 0) return;
    var i = document.getElementById('rcFM66'), v = i ? String(i.value).trim() : ''; if (v === '') return;
    var dev = sum(fm66Pend().filter(function (x) { return x.dev && !x.dev67; }), function (x) { return num(x.R); });
    var falt = Math.min(dev, Math.max(0, N - Math.max(0, Math.round(num(v)))));
    if (falt > 0) setTimeout(function () { try { if (S.recep && S.recep.fm66 && !S.recep.fm69) { S.inv.vacias = Math.max(0, num(S.inv.vacias) - falt); S.recep.fm69 = falt; render(); } } catch (er) {} }, 0);
  } catch (er) {}
}, true);
/* restaurar: otro día con movimiento hoy → no */
function rest69Hoy() {
  var hoy = iso(TODAY), L = [];
  try {
    if (S.rutaDia80 === hoy && ((S.salida && S.salida.ok) || (S.log || []).length)) L.push(chofN(S.chofHoy));
    Object.keys(S.chSt || {}).forEach(function (id) { var o = S.chSt[id]; if (o && o.rutaDia80 === hoy && ((o.salida && o.salida.ok) || (o.log || []).length)) L.push(chofN(+id)); });
    (S.rutasHist || []).forEach(function (r) { if (r && r.f === hoy && (r.log || []).length) L.push(chofN(+r.ch)); });
  } catch (e) {}
  return L.filter(function (x, i) { return L.indexOf(x) === i; });
}
var _ra69 = rest65Aplica;
rest65Aplica = function (o) {
  try {
    var fb = String(o && o.fecha || '').slice(0, 10), L = rest69Hoy();
    if (fb && fb < iso(TODAY) && L.length) {
      abrirModal('No se puede restaurar ahorita', 'Ese respaldo es del ' + esc(fCorta91(fb)) + ' y hoy ya hubo ventas o salidas (' + esc(L.join(', ')) + '). Si lo restauras se perderían las deudas, abonos y cajas de hoy.<br><br>Usa un respaldo de hoy, o restáuralo mañana temprano antes de que salgan las rutas.', [['Entendido', 'modalx']]);
      return;
    }
  } catch (e) {}
  return _ra69.apply(this, arguments);
};
var _rt69 = respTxt;
respTxt = function () {
  var t = _rt69.apply(this, arguments);
  try { var o = JSON.parse(t), n = new Date(); o.fecha = iso(n) + 'T' + ('0' + n.getHours()).slice(-2) + ':' + ('0' + n.getMinutes()).slice(-2) + ':00'; return JSON.stringify(o); } catch (e) { return t; }
};
/* la tarjeta "Cambio por fruta en mal estado" cuenta solo los cambios de hoy (decía "1 registrado" por uno de otro día) */
var _cbC69 = cambioCard;
cambioCard = function () {
  var sv = S.cambios;
  try { S.cambios = typeof cb67Mios === 'function' ? cb67Mios() : sv; return _cbC69.apply(this, arguments); } finally { S.cambios = sv; }
};
