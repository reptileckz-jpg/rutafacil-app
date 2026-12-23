/* ===================== 72 · Ticket por WhatsApp: confirmar que sí se mandó (reporte 1011 #2, 23 dic) =====================
   "Mandar por WhatsApp" marcaba el ticket como enviado con solo tocarlo: el chofer podía abrir WhatsApp, regresar sin mandarlo y seguir.
   Ahora, en las notas que necesitan ticket (quedó a deber o dio abono), al regresar pregunta "¿Ya le mandaste el ticket a …?".
   Hasta que diga que sí (o que el cliente no tiene WhatsApp) no puede salir de la nota. Queda en "Lo que pasó hoy" que él dijo que sí.
   ============================================================================================ */
var _rdWa72 = render;
render = function () {
  try {
    var n = S.nota;
    if (n && !window.__wa72No && S.role === 'rep' && n.waOk && !n.wa72 && typeof tkNecesita === 'function' && tkNecesita(n)) { n.waOk = false; n.waPend72 = 1; }
  } catch (e) {}
  var r = _rdWa72.apply(this, arguments);
  try {
    var n2 = S.nota, c = document.querySelector('[data-key="tkcard"]');
    if (n2 && n2.waPend72 && !n2.waOk && c && !c.querySelector('[data-act="wa72si"]')) {
      var d = document.createElement('div'); d.className = 'card note wa72'; d.style.marginTop = '8px';
      d.innerHTML = '<b style="font-size:17px">¿Ya le mandaste el ticket a ' + esc(n2.cli || 'el cliente') + '?</b><div class="lbl">Revisa en WhatsApp que se haya enviado.</div>'
        + '<button class="btn" style="margin-top:8px" data-act="wa72si">✓ Sí, ya se lo mandé</button>'
        + '<button class="btn sec" style="margin-top:6px" data-act="tkwa">No se mandó: mandarlo otra vez</button>';
      c.parentNode.insertBefore(d, c);
    }
  } catch (e) {}
  return r;
};
window.addEventListener('click', function (e) {
  var b = e.target && e.target.closest && e.target.closest('[data-act="wa72si"]'); if (!b) return;
  e.stopImmediatePropagation(); var n = S.nota; if (!n) return;
  n.waOk = true; n.wa72 = 1; n.waPend72 = 0;
  try { if (typeof actAdd === 'function') actAdd(S.chofHoy, chofN(S.chofHoy) + ' dijo que le mandó su ticket por WhatsApp a ' + (n.cli || 'un cliente') + (n.abono > 0 ? ' (abono ' + money(n.abono) + ')' : '') + (n.total - n.pago > 0.005 ? ' (quedó a deber ' + money(r2(n.total - n.pago)) + ')' : '')); } catch (er) {}
  toast('✓ Ticket enviado'); render();
}, true);
/* ---------- PIN en celular chico (reporte 0955 #1: S7 de 616 px, "No soy … · cambiar de usuario" cortado y sin poder bajar) ----------
   La pantalla del PIN se puede deslizar, se centra sin cortar arriba ni abajo, y en pantallas bajas los botones del teclado son más chicos. */
(function () {
  try {
    var st = document.createElement('style'); st.id = 'pin72';
    st.textContent = '#pinov{overflow-y:auto;-webkit-overflow-scrolling:touch;align-items:safe center}'
      + '#pinov>.pw{margin:auto 0;max-height:none}'
      + '@media (max-height:700px){#pinov .kp button{min-height:56px!important;height:56px!important;font-size:24px!important}#pinov h1,#pinov h2{margin:4px 0!important;font-size:22px!important}#pinov .pinmas{margin-top:4px}}'
      + '@media (max-height:600px){#pinov .kp button{min-height:48px!important;height:48px!important}}';
    (document.head || document.documentElement).appendChild(st);
  } catch (e) {}
})();
/* ---------- "Ya recibiste el cierre … día de pago" (reporte 1149): no encima de los avisos urgentes, y no por un cierre de otro día ---------- */
var _sz9A72 = sz9AlRecibir;
sz9AlRecibir = function () {
  try {
    if (S.rutaDia80 && S.rutaDia80 < iso(TODAY)) return;   /* el cierre que está cargado es de ayer: el chofer ya anda en otra ruta */
    if (document.querySelector('#pxov,#rcov,#wzov,#deb109ov,#tar108ov')) return;   /* espera a que se cierren los urgentes */
  } catch (e) {}
  return _sz9A72.apply(this, arguments);
};
/* ---------- 1049 #3: si ya escribió un abono, no preguntar "¿ya se lo pediste?" por el resto de lo que debía ---------- */
['pointerdown', 'touchstart', 'mousedown', 'keydown'].forEach(function (ev) {
  window.addEventListener(ev, function (e) {
    try {
      var b = e.target && e.target.closest && e.target.closest('[data-act="entconf"]'); if (!b || S.role !== 'rep' || !S.d || S.d._deb109) return;
      var x = typeof debAntes109 === 'function' ? debAntes109() : null; if (!x) return;
      var k = entregaCalc() || {}, d = S.d, tar = x.tv > 0 && num(d.V) < x.tv && !d._tar72;
      if (num(k.abono) > 0.005 && !tar) d._deb109 = 'abono72';
    } catch (er) {}
  }, true);
});
/* ---------- 1104 #1: la confirmación del cierre dice lo que ÉL entrega (lo que declaró), y lo que debía si no coincide ---------- */
if (typeof confMsg === 'function') {
  var _cM72 = confMsg;
  confMsg = function (D) {
    var r = _cM72.apply(this, arguments);
    try {
      if (r && D && D.act === 'enviar') {
        var co = S.cierre && S.cierre.corte, deb = num(cierreRes().efectivo);
        if (co && co.ent != null && String(co.ent) !== '') {
          var ent = num(co.ent);
          r.m = '¿Ya revisaste todo? Entregas ' + money(ent) + ' en efectivo' + (Math.abs(ent - deb) >= 0.5 ? ' (debías ' + money(deb) + ')' : '') + '. Después ya no se puede cambiar.';
        }
      }
    } catch (e) {}
    return r;
  };
}
