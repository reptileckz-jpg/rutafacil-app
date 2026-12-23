/* ===================== 67 · Los cambios por fruta mala solo cuentan en su día y su chofer · fruta mala en el asistente de recepción (23 dic) =====================
   Reporte 1104 URGENTE del Claude de la PC: cierreRes() sumaba TODOS los cambios guardados (de cualquier día y chofer), así que un cambio del 13 ene
   se volvía a restar el 14, el 15… (regresaban 4 cajas en vez de 6, sin aviso). Ahora solo cuentan los cambios de la ruta de ese día y de ese chofer;
   los viejos sin fecha solo cuentan mientras no se hayan devuelto a la bodega (ruta en curso).
   También: el asistente "Recibir el cierre" pide las cajas con fruta mala (antes el campo quedaba tapado atrás).
   ============================================================================================ */
function cb67Mios() {
  var dia = S.rutaDia80 || iso(TODAY), ch = S.chofHoy;
  return (S.cambios || []).filter(function (x) {
    if (!x) return false;
    if (x.f66) return x.f66 === dia && (x.ch66 == null || ch == null || +x.ch66 === +ch);
    return !x.dev;
  });
}
var _cRes67 = cierreRes;
cierreRes = function () {
  var r = _cRes67.apply(this, arguments);
  try {
    var L = cb67Mios(), cR = sum(L, function (x) { return num(x.R); }), cM = r2(sum(L, function (x) { return num(x.M); }));
    if (cR !== r.cbR || cM !== r.cbM) { r.reg = r.reg + r.cbR - cR; r.regK = r2(r.regK + r.cbM - cM); r.cbR = cR; r.cbM = cM; }
  } catch (e) {}
  return r;
};
/* al mandar el cierre, solo los cambios de esta ruta pasan a la bodega como taras */
window.addEventListener('click', function (e) {
  var b = e.target && e.target.closest && e.target.closest('[data-act="enviar"]'); if (!b) return;
  try {
    var mios = cb67Mios(), otros = (S.cambios || []).filter(function (x) { return x && !x.dev && mios.indexOf(x) < 0; });
    otros.forEach(function (x) { x.dev = 1; x.dev67 = 1; });   /* no se vuelven a sumar a las vacías */
    setTimeout(function () { try { if (!(S.cierre && S.cierre.sent)) otros.forEach(function (x) { if (x.dev67) { delete x.dev; delete x.dev67; } }); } catch (er) {} }, 0);
  } catch (er) {}
}, true);
/* asistente de recepción */
var _rcH67 = rcHTML;
rcHTML = function () {
  var h = _rcH67.apply(this, arguments);
  try {
    var N = typeof fm66N === 'function' ? fm66N() : 0, x = S.rcv; if (!h || !x || N <= 0) return h;
    if (x.FM == null) x.FM = String(N);
    if (x.p === 0) h = h.replace('<div class="dbe"><span>Efectivo</span>', '<div class="dbe"><span>Cajas con fruta mala (cambio)</span><b>' + N + '</b></div><div class="dbe"><span>Efectivo</span>');
    if (x.p === 1) h = h.replace('<div class="field"><label for="rcxE">', '<div class="field"><label for="rcxFM">Cajas con fruta mala <span class="lbl">(debe ' + N + ')</span></label><input id="rcxFM" type="number" inputmode="numeric" min="0" data-rc="FM" value="' + esc(x.FM) + '" style="width:130px"></div><div class="field"><label for="rcxE">');
  } catch (e) {}
  return h;
};
var _rcReg67 = rcRegistra;
rcRegistra = function (x, o) {
  var i = null;
  try {
    var N = typeof fm66N === 'function' ? fm66N() : 0;
    if (N > 0 && !document.getElementById('rcFM66')) { i = document.createElement('input'); i.id = 'rcFM66'; i.style.display = 'none'; i.value = String(x && x.FM != null && String(x.FM).trim() !== '' ? num(x.FM) : N); document.body.appendChild(i); }
  } catch (e) {}
  try { return _rcReg67.apply(this, arguments); } finally { try { if (i) setTimeout(function () { i.remove(); }, 20); } catch (e) {} }
};
