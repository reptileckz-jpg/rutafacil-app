/* ===================== 49 · Precio de hoy + aviso urgente: una ventana a la vez (23 dic) =====================
   Ricardo mandó captura: en Inicio salían DOS ventanas encimadas, "⚠️ Urgente 1 de 1" abajo y "💲 Fija el precio de hoy"
   arriba, y "ya ni puedo avanzar de ahí". Qué pasaba:
   - "Cambiar el precio" abría la tarjeta del precio en Inicio, pero quedaba DETRÁS del aviso urgente: parecía que no hacía nada.
   - "Está bien, el de ayer" brincaba sin querer el aviso urgente (el precio ya no es un aviso de esa lista, pero seguía
     avanzando la lista).
   Ahora:
   1) Mientras está (o debe salir) la pantalla del precio, el aviso urgente espera; sale en cuanto la cierras.
   2) "Cambiar el precio": el aviso urgente espera también mientras tienes abierta la tarjeta del precio, y la tarjeta se
      pone a la vista.
   3) "Está bien, el de ayer" ya no se salta ningún aviso urgente.
   ============================================================================================ */
function pr49Debe() {
  try {
    if (document.getElementById('pr24ov')) return true;
    if (window.__pnTest && !window.__pr24Test) return false;
    return S.role === 'admin' && pr24Falta() && !pr24Visto() && !S.modal && !(S.setup && !S.setup.fin);
  } catch (e) { return false; }
}
var _popH49 = popHTML;
popHTML = function () {
  try {
    if (pr49Debe()) return '';
    if (S.role === 'admin' && S.dOpen && S.dOpen.preciodia && S.tab.admin === 'inicio' && S.precio && S.precio.conf !== iso(TODAY)) return '';
  } catch (e) {}
  return _popH49.apply(this, arguments);
};
/* "Está bien, el de ayer": la lista de urgentes se queda donde estaba */
var PR49 = null;
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="precioayer"]'); if (!b || b.dataset.pop) return;
  PR49 = 1;
  setTimeout(function () { PR49 = null; }, 0);
}, true);
var _popS49 = popSig;
popSig = function () {
  if (PR49) return;
  return _popS49.apply(this, arguments);
};
/* "Cambiar el precio": la tarjeta del precio a la vista */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="pr24cam"]'); if (!b) return;
  setTimeout(function () { try { var c = document.querySelector('main [data-act="precioconf"]'); c = c && (c.closest('.card') || c); if (c) c.scrollIntoView({ block: 'center' }); } catch (er) {} }, 60);
}, true);
