/* ===================== 66 · Cambio por fruta mala: las cajas con fruta mala se tienen que traer a la bodega (pruebas en celulares, 23 dic) =====================
   Reporte 1039 del Claude de la PC: el chofer registraba un "cambio por fruta en mal estado" (con foto negra) y nadie le pedía esas cajas;
   podía venderlas por su cuenta y quedarse las taras. Al recibir decía "Todo cuadra ✓".
   Ahora: cada cambio queda a nombre del chofer y del día. En su cierre ve "Fruta mala que debes traer: N cajas". Al recibir, el dueño
   cuenta cuántas cajas con fruta mala trajo (no deja confirmar sin ese número). Si trajo menos: se le anota faltante al precio de venta
   (lo pudo vender), faltan esas taras y le llega un aviso al dueño. La merma de la fruta mala ya se había registrado al hacer el cambio.
   ============================================================================================ */
function fm66Pend(ch) {
  var h = iso(TODAY); ch = ch == null ? S.chofHoy : ch;
  return (S.cambios || []).filter(function (x) { return x && !x.dev && x.ch66 != null && +x.ch66 === +ch && x.f66 === h && x.ok66 == null; });
}
function fm66N(ch) { return sum(fm66Pend(ch), function (x) { return num(x.R); }); }
/* marcar cada cambio nuevo con chofer y día */
window.addEventListener('click', function (e) {
  var b = e.target && e.target.closest && e.target.closest('[data-act="cambio"]'); if (!b) return;
  var n0 = (S.cambios || []).length, ch = S.chofHoy;
  setTimeout(function () { try { (S.cambios || []).slice(n0).forEach(function (x) { x.ch66 = ch; x.f66 = iso(TODAY); }); render(); } catch (er) {} }, 0);
}, true);
/* recepción: contar las cajas con fruta mala */
window.addEventListener('click', function (e) {
  var b = e.target && e.target.closest && e.target.closest('[data-act="recep"]'); if (!b) return;
  try {
    var N = fm66N(); if (N <= 0) return;
    var i = document.getElementById('rcFM66'), v = i ? String(i.value).trim() : '';
    if (v === '') { e.stopImmediatePropagation(); e.preventDefault(); toast('Cuenta las cajas con fruta mala que trajo (debía traer ' + N + ')'); try { i && i.focus(); } catch (er) {} return; }
    var t = Math.max(0, Math.round(num(v))), L = fm66Pend(), ch = S.chofHoy, falt = Math.max(0, N - t);
    setTimeout(function () {
      try {
        var q = t; L.forEach(function (x) { var k = Math.min(num(x.R), q); x.ok66 = k; q -= k; });
        /* 86 · 181 (dueño 95 #1) ya no se crea S.recep aquí: con S.recep puesto, "No, llegó diferente" ya no guardaba el conteo */ S.fm66P = { debe: N, trajo: t, ch: +ch, d: iso(TODAY) }; if (S.recep) S.recep.fm66 = S.fm66P;
        if (falt > 0) {
          var pr = num(S.precio && S.precio.R) || costoCajaAct(), m = r2(falt * pr);
          S.faltantes = S.faltantes || []; S.faltantes.push({ ch: +ch, m: m, fecha: iso(TODAY), desc: true, pend: true, fm66: 1, txt: 'No trajo ' + falt + ' cajas con fruta mala del cambio a cliente' });
          S.cajasMov = S.cajasMov || []; S.cajasMov.push({ t: 'Faltaron cajas de fruta mala (' + chofN(ch) + ')', f: iso(TODAY), n: -falt, fm66: 1 });
          S.hist = S.hist || []; S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: 'La app', x: chofN(ch) + ' no trajo ' + falt + ' de ' + N + ' cajas con fruta mala del cambio: faltante de ' + money(m) + ' y ' + falt + ' taras' });
          try { S.avPrecio = S.avPrecio || []; S.avPrecio.push('URGENTE: ' + chofN(ch) + ' no trajo ' + falt + ' cajas con fruta mala del cambio a cliente · se le anotó faltante de ' + money(m)); } catch (er) {}
        }
        render(); try { if (typeof nbEmpuja === 'function') nbEmpuja(); } catch (er) {}
      } catch (er) {}
    }, 0);
  } catch (er) {}
}, true);
var _rdFm66 = render;
render = function () {
  var r = _rdFm66.apply(this, arguments);
  try {
    var N = fm66N(); if (N <= 0) return r;
    if (S.role === 'admin') {
      var bt = document.querySelector('[data-key="recep"] [data-act="recep"]');
      if (bt && !document.getElementById('rcFM66')) {
        var fotos = fm66Pend().filter(function (x) { return x.foto; }).map(function (x) { return '<img src="' + x.foto + '" alt="Foto de la fruta mala" style="width:64px;height:64px;object-fit:cover;border-radius:8px;margin:4px 4px 0 0">'; }).join('');
        var d = document.createElement('div'); d.className = 'field fm66';
        d.innerHTML = '<label for="rcFM66">Cajas con fruta mala (cambio a cliente) · debía traer ' + N + '</label><input id="rcFM66" type="number" inputmode="numeric" min="0" value="" placeholder="Cuéntalas">' + (fotos ? '<div>' + fotos + '</div>' : '');
        bt.parentNode.insertBefore(d, bt);
      }
    } else if (S.role === 'rep') {
      var en = document.querySelector('button[data-act="enviar"]');
      if (en && !document.querySelector('.fm66r')) {
        var c = document.createElement('div'); c.className = 'card alert fm66r';
        c.innerHTML = '<b>Fruta mala que debes traer: ' + N + ' caja' + (N === 1 ? '' : 's') + '</b><div class="lbl">Del cambio por fruta en mal estado. Tráelas a la bodega: el dueño las va a contar al recibir.</div>';
        var card = en.closest('.card'); (card || en).parentNode.insertBefore(c, card || en);
      }
    }
  } catch (e) {}
  return r;
};
