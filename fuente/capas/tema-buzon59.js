/* ===================== 59 · El ticket de un abono o una deuda ya no se puede saltar (pruebas en celulares, 23 dic) =====================
   Reporte 0707 del Claude de la PC: el cliente pagaba todo, el chofer anotaba solo la mitad como abono y salía con "← Volver a la ruta"
   (o la barra de abajo, o el botón de atrás) SIN mandar el ticket. El cierre cuadraba y al dueño no le llegaba nada.
   Ahora: mientras falte el ticket, "Volver a la ruta" y la barra de abajo no dejan salir (dicen qué hacer). Si de todos modos sale
   (botón de atrás, cerrar la app), al dueño le llega un aviso URGENTE con el cliente, lo que pagó y lo que quedó debiendo.
   ============================================================================================ */
var TK59 = { n: null };
function tk59Pend() { try { var n = S.nota; return S.role === 'rep' && S.tab && S.tab.rep === 'nota' && n && tkNecesita(n) && !tkHecho(n) ? n : null; } catch (e) { return null; } }
function tk59Avisa(n) {
  try {
    if (!n || tkHecho(n) || n.av59) return;
    n.av59 = 1; n.sinTk = true;
    S.avPrecio = S.avPrecio || [];
    S.avPrecio.push('URGENTE: ' + chofN(S.chofHoy) + ' salió de la nota de ' + (n.cli || 'un cliente') + ' SIN mandarle su ticket · pagó ' + money(num(n.pago) + num(n.abono)) + ' y quedó debiendo ' + money(num(n.cred)) + '. Llámale al cliente para confirmar cuánto pagó.');
    try { if (typeof nbEmpuja === 'function') setTimeout(nbEmpuja, 0); } catch (e) {}
  } catch (e) {}
}
window.addEventListener('click', function (e) {
  try {
    var n = tk59Pend(); if (!n) return;
    var b = e.target && e.target.closest && e.target.closest('[data-act]'); if (!b) return;
    var a = b.getAttribute('data-act');
    if (a === 'entvolver' || (a === 'tab' && b.getAttribute('data-t') !== 'nota')) {
      e.stopImmediatePropagation(); e.preventDefault();
      toast('Primero mándale su ticket al cliente (o toca "El cliente no tiene WhatsApp"). Es obligatorio cuando queda debiendo o da un abono.');
      try { var c = document.getElementById('tkcard'); if (c) c.scrollIntoView({ block: 'center' }); } catch (er) {}
    }
  } catch (er) {}
}, true);
/* si sale por otro lado, se avisa */
var _rdTk59 = render;
render = function () {
  try {
    var p = TK59.n;
    if (p && (p !== S.nota || !(S.tab && S.tab.rep === 'nota')) && !tkHecho(p)) tk59Avisa(p);
    TK59.n = tk59Pend();
  } catch (e) {}
  return _rdTk59.apply(this, arguments);
};
