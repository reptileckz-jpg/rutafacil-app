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
/* ---------- "Toca pagarle su semana: $0" sin explicar (reporte 0512 b8): si sale $0 (o menos que su sueldo) por adelantos o
   faltantes, el aviso dice de cuánto era la semana y cuánto se le descontó. Solo texto. ---------- */
function sz77Expl(k) {
  try {
    var ad = num(k.ad), fa = num(k.fa); if (!(ad + fa > 0.5)) return '';
    return ' (semana ' + money(k.br) + ' − ' + [ad > 0.5 ? 'adelantos ' + money(ad) : '', fa > 0.5 ? 'faltantes ' + money(fa) : ''].filter(Boolean).join(' − ') + (num(k.resto) > 0.5 ? '; todavía debe ' + money(k.resto) : '') + ')';
  } catch (e) { return ''; }
}
var _sz9T77 = sz9Txt;
sz9Txt = function (x) { var t = _sz9T77.apply(this, arguments); try { t += sz77Expl(x.k); } catch (e) {} return t; };
var _abM77 = abrirModal;
abrirModal = function (t, m) {
  try {
    var mm = /^Ya recibiste el cierre de (.+)$/.exec(String(t || ''));
    if (mm) { var c = (S.choferes || []).filter(function (ch) { return esc(ch.n) === mm[1]; })[0]; if (c) { var e2 = sz77Expl(szCalc(c)); if (e2) { var a = [].slice.call(arguments); a[1] = String(m || '').replace(/\.$/, '') + e2 + '.'; return _abM77.apply(this, a); } } }
  } catch (e) {}
  return _abM77.apply(this, arguments);
};
/* ---------- "Todo cuadra ✓ · Recibiste −$1,460" (reporte 0512 b6): cuando lo que debía entregar es negativo (gastó más de lo que
   cobró), ya no dice "Recibiste −$…": explica que el chofer puso ese dinero de su bolsa y que se le debe. Solo texto. ---------- */
var _rcH77 = rcHTML;
rcHTML = function () {
  var h = _rcH77.apply(this, arguments);
  try {
    if (typeof h === 'string' && /Recibiste (?:[−-]\$|\$[−-])/.test(h)) {
      h = h.replace(/<div class="card good">Recibiste (?:[−-]\$|\$[−-])([0-9.,]+)\.<\/div>/, function (all, m0) { var m = '$' + m0;
        return '<div class="card note"><b>No recibiste dinero.</b><div style="margin-top:4px">' + esc(chofN(S.chofHoy)) + ' gastó ' + m + ' más de lo que cobró: los puso de su bolsa. <b>Dale ' + m + ' de la caja</b>: al tocar Terminar, la caja baja ' + m + '.</div></div>';
      });
    }
  } catch (e) {}
  return h;
};
