/* ===================== 50 · Ventana del precio a prueba de toques + rastro de toques en el reporte (23 dic) =====================
   Ricardo (captura del celular): con "Fija el precio de hoy" encima del aviso "Urgente", los botones del precio no respondían y lo que
   cambiaba era lo de atrás. En la computadora (con toques de celular) los botones sí responden, así que además de blindar se deja un rastro.
   1) Mientras está la pantalla del precio, TODO lo de atrás queda bloqueado (inert): ningún toque puede llegar a lo de atrás y la
      página de atrás no se mueve.
   2) Si el celular no manda el "click" después del toque (algunos Android se lo comen), el botón del precio responde con el toque mismo.
   3) Rastro de los últimos toques (qué se tocó, qué había encima y qué ventanas estaban abiertas, sin datos del negocio). Va pegado al
      reporte que se manda sacudiendo el celular, para ver en el celular real qué pasa.
   ============================================================================================ */
var T50 = { L: [], pend: null };
function t50Des(el) {
  try {
    if (!el || !el.tagName) return '-';
    var b = el.closest && el.closest('[data-act]'), s = el.tagName.toLowerCase() + (el.id ? '#' + el.id : '');
    if (b) s += '→' + b.dataset.act;
    var ov = el.closest && el.closest('[id$="ov"],#root,[role="dialog"]'); if (ov) s += ' en ' + (ov.id || ov.getAttribute('aria-label') || ov.tagName.toLowerCase());
    return s;
  } catch (e) { return '?'; }
}
function t50Ovs() {
  try {
    return Array.prototype.slice.call(document.querySelectorAll('body > [id], [role="dialog"]')).filter(function (x) {
      var c = getComputedStyle(x); return (c.position === 'fixed' || x.getAttribute('role') === 'dialog') && c.display !== 'none' && x.offsetWidth > 100;
    }).map(function (x) { return (x.id || x.getAttribute('aria-label') || '?') + ':' + getComputedStyle(x).zIndex; }).join(',');
  } catch (e) { return '?'; }
}
function t50Pon(s) { T50.L.push(new Date().toTimeString().slice(0, 8) + ' ' + s); if (T50.L.length > 14) T50.L.shift(); }
window.addEventListener('pointerdown', function (e) {
  try {
    var top = document.elementFromPoint(e.clientX, e.clientY);
    t50Pon('toque ' + Math.round(e.clientX) + ',' + Math.round(e.clientY) + ' en ' + t50Des(e.target) + (top !== e.target ? ' (encima: ' + t50Des(top) + ')' : '') + ' · ventanas ' + t50Ovs());
  } catch (er) {}
}, true);
window.addEventListener('click', function (e) { try { t50Pon('click ' + t50Des(e.target) + (e.isTrusted ? '' : ' (app)')); } catch (er) {} }, true);
function t50Txt() { return T50.L.length ? '\n\n— Últimos toques (app ' + (typeof APP_VER !== 'undefined' ? APP_VER : '?') + ') —\n' + T50.L.join('\n') : ''; }

/* ---------- 1) lo de atrás bloqueado mientras está el precio ---------- */
function t50Bloqueo() {
  try {
    var ov = document.getElementById('pr24ov'), on = !!ov;
    Array.prototype.forEach.call(document.body.children, function (x) {
      if (x === ov || x.tagName === 'SCRIPT' || x.tagName === 'STYLE') return;
      if (on) { if (!x.hasAttribute('inert')) { x.setAttribute('inert', ''); x.setAttribute('data-inert50', '1'); } }
      else if (x.getAttribute('data-inert50')) { x.removeAttribute('inert'); x.removeAttribute('data-inert50'); }
    });
    document.documentElement.classList.toggle('bloq50', on);
  } catch (e) {}
}
(function () {
  var st = document.createElement('style');
  st.textContent = 'html.bloq50,html.bloq50 body{overflow:hidden!important;overscroll-behavior:none}#pr24ov{touch-action:manipulation;overscroll-behavior:contain}';
  document.head.appendChild(st);
  try { new MutationObserver(t50Bloqueo).observe(document.body, { childList: true }); } catch (e) {}
})();
var _rdToq50 = render;
render = function () { var r = _rdToq50.apply(this, arguments); t50Bloqueo(); return r; };

/* ---------- 2) el botón del precio responde aunque el celular no mande el click ---------- */
window.addEventListener('pointerup', function (e) {
  var b = e.target.closest && e.target.closest('#pr24ov [data-act]'); if (!b) return;
  T50.pend = b;
  setTimeout(function () { if (T50.pend === b && document.body.contains(b)) { T50.pend = null; t50Pon('sin click: lo hago yo ' + b.dataset.act); b.click(); } }, 350);
}, true);
window.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('#pr24ov [data-act]'); if (b && T50.pend === b) T50.pend = null; }, true);

/* ---------- 3) el rastro va en el reporte ---------- */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="rp56ok"]'); if (!b || !S.rp56) return;
  var tx = t50Txt(), n0 = (S.probs || []).length;
  setTimeout(function () {
    try {
      var p = (S.probs || [])[n0]; if (p && tx) p.toq50 = tx.trim();
      if (S.wa37x && tx) S.wa37x.texto += tx;
    } catch (er) {}
  }, 80);
}, true);
