/* ===================== 77 · "Tiempo en ruta −1:−3 h" en el cierre (reporte 0512 b9, 23 dic) =====================
   El cierre contaba el tiempo desde las 8:00 fijas; si salió antes (o el reloj de la ruta quedó raro) salía negativo.
   Ahora, si sale negativo, se cuenta desde la llegada al primer cliente hasta que salió del último. Solo cambia el texto.
   ============================================================================================ */
function t77Dur() {
  var L = (S.stops || []).filter(function (x) { return x && x.sal != null && x.lleg != null; }); if (!L.length) return null;
  var a = Math.min.apply(null, L.map(function (x) { return num(x.lleg); })), b = Math.max.apply(null, L.map(function (x) { return num(x.sal); }));
  return Math.max(0, b - a);
}
function t77Arregla() {
  try {
    document.querySelectorAll('main .row').forEach(function (rw0) {
      var s = rw0.firstElementChild, v = rw0.lastElementChild; if (!s || !v || s.textContent !== 'Tiempo en ruta') return;
      var tx = v.textContent; if (!/^\s*[−-]|:[−-]|[−-]\d+:/.test(tx)) return;
      var d = t77Dur(); if (d == null) return;
      v.textContent = tx.replace(/^[^·]*h/, durTxt(d) + ' (del primer al último cliente)');
    });
  } catch (e) {}
}
var _rdT77 = render;
render = function () { var r = _rdT77.apply(this, arguments); t77Arregla(); return r; };
