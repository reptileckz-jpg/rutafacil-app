/* ===================== 62 · Cajas vacías: la cantidad propuesta se confirma con un toque (Ricardo, 23 dic) =====================
   Reporte 0707 del Claude de la PC: "Cajas vacías que devuelve" venía llenado con lo mismo que se dejaba y nadie las contaba.
   Ricardo escogió: que siga saliendo la cantidad propuesta, pero el chofer tiene que tocar "Sí, me dio X" o cambiarla antes de guardar.
   ============================================================================================ */
function vac62Falta() { try { var d = S.d; if (window.__vac62No) return false; return S.role === 'rep' && S.tab && S.tab.rep === 'entrega' && d && d._vAuto && num(d.V) > 0 && !d.vOk62; } catch (e) { return false; } }
window.addEventListener('click', function (e) {
  try {
    var b = e.target && e.target.closest && e.target.closest('[data-act]'); if (!b) return;
    var a = b.getAttribute('data-act');
    if (a === 'vok62') { e.stopImmediatePropagation(); e.preventDefault(); if (S.d) { S.d.vOk62 = 1; S.d._vAuto = false; } render(); return; }
    if (a === 'guardar' && vac62Falta()) {
      e.stopImmediatePropagation(); e.preventDefault();
      toast('Cuenta las cajas vacías que te dio el cliente: toca "Sí, me dio ' + num(S.d.V) + '" o cambia el número.');
      try { var el = document.getElementById('vok62'); if (el) el.scrollIntoView({ block: 'center' }); } catch (er) {}
    }
  } catch (er) {}
}, true);
var _rdVac62 = render;
render = function () {
  var r = _rdVac62.apply(this, arguments);
  try {
    if (vac62Falta()) {
      var inp = document.getElementById('dV'), card = inp && inp.closest('.card');
      if (card && !document.getElementById('vok62')) {
        var w = document.createElement('div'); w.id = 'vok62w'; w.style.cssText = 'margin-top:8px';
        w.innerHTML = '<div class="lbl" style="font-size:15px">¿Te dio <b>' + num(S.d.V) + '</b> cajas vacías? Cuéntalas.</div>'
          + '<button class="btn sec" id="vok62" data-act="vok62" style="margin-top:6px">✓ Sí, me dio ' + num(S.d.V) + '</button>';
        card.appendChild(w);
      }
    }
  } catch (e) {}
  return r;
};
