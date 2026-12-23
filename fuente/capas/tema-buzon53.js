/* ===================== 53 · Reportes urgentes de las pruebas en celulares (23 dic, APK de pruebas 1.0.84–1.0.86) =====================
   1) El dueño quedaba atrapado en "Fija el precio de hoy": el tutorial del segundo día estaba abajo y no dejaba tocar nada que no fuera
      el tutorial (ni la ventana del precio que lo tapaba). Ahora el tutorial espera a que se cierre la ventana del precio.
   2) Los dos celulares escribían en la nube sin parar (y el teclado se cerraba solo): la misma foto tenía una marca distinta en cada
      celular, cada uno creía que había cambiado y la volvía a subir. Ahora los dos usan la misma marca (la más vieja).
   3) "Corregir" mezclaba a dos clientes después de cancelar una entrega (el respaldo de cada entrega quedaba recorrido un lugar).
      Ahora al cancelar se acomodan los respaldos, y "Corregir" no abre si el respaldo no es del mismo cliente.
   4) Al cancelar una entrega de $1,000 a $1,999 el cierre se quedaba sin "Siguiente" ni "Enviar": el "$1" de "$1,060" se tomaba como
      parte del molde del texto. Ahora el dinero se pega tal cual en toda la app.
   5) "No pude tomarla" con el mismo motivo que en la salida se borraba ("eran de un cierre anterior"). Ahora cada una es distinta.
   6) Gasolina: el total pagado tiene que cuadrar con litros × precio (40 L × $24.50 no pueden ser $2,000). Y el aviso de "le cabían"
      usa el tanque con el que salió (antes tomaba el "Lleno" que viene puesto en el cierre).
   No cambia cuentas guardadas ni borra nada.
   ============================================================================================ */
/* ---------- 4) el dinero ($1,060) se pega tal cual en los textos ---------- */
var _rep53 = String.prototype.replace;
String.prototype.replace = function (a, b) {
  if (typeof b === 'string' && b.indexOf('$') > -1) b = _rep53.call(b, /\$(?=\d+(?:[,.]\d|\d))/g, '$$$$');
  return _rep53.call(this, a, b);
};
/* ---------- 1) el tutorial espera a que se cierre la ventana del precio ---------- */
function tut53Espera() {
  try { if (document.getElementById('pr24ov')) return true; if (typeof pr49Debe === 'function' && pr49Debe()) return true; } catch (e) {}
  return false;
}
var _tutH53 = tutHTML;
tutHTML = function () { if (S.tut && tut53Espera()) return ''; return _tutH53.apply(this, arguments); };
window.addEventListener('click', function (e) {
  /* si ya hay un tutorial dibujado debajo de la ventana del precio, el toque en la ventana sí cuenta */
  if (!S.tut || !e.target.closest || !e.target.closest('#pr24ov')) return;
  var o = document.getElementById('tutov'); if (o) { try { o.remove(); } catch (er) {} }
}, true);
/* ---------- 2) la misma foto, la misma marca en todos los celulares ---------- */
function fid53(x, id) { try { if (!x || !id) return; var o = NB._fid[x]; if (!o || id < o) NB._fid[x] = id; NB.subidas[id] = NB.subidas[id] || 1; } catch (e) {} }
nbParse = function (s) {
  return JSON.parse(s, function (k, x) {
    if (typeof x === 'string' && x.slice(0, 3) === FOTO_MARCA) { var id = x.slice(3, -1); if (NB.fotos[id]) { fid53(NB.fotos[id], id); return NB.fotos[id]; } NB.faltan[id] = 1; }
    return x;
  });
};
var _npf53 = nbPonFoto;
nbPonFoto = function (m, url) { try { if (typeof m === 'string' && m.slice(0, 3) === FOTO_MARCA) fid53(url, m.slice(3, -1)); } catch (e) {} return _npf53.apply(this, arguments); };
/* ---------- 3) "Corregir" después de cancelar una entrega ---------- */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="cancelent"]'); if (!b || !b.dataset.ok) return;
  var st = S.stops[+b.dataset.i]; if (!st || st.logI == null) return;
  var li = st.logI, n0 = S.log.length;
  setTimeout(function () {
    try {
      if (S.log.length !== n0 - 1) return;
      var ns = {}; Object.keys(S.entSnap || {}).forEach(function (k) { var n = +k; if (n < li) ns[n] = S.entSnap[k]; else if (n > li) ns[n - 1] = S.entSnap[k]; });
      S.entSnap = ns;
    } catch (er) {}
  }, 0);
}, true);
var _eCo53 = entCorregir;
entCorregir = function (si) {
  try {
    var st = S.stops[si], pre = st && st.logI != null && S.entSnap && S.entSnap[st.logI];
    if (pre && +pre.c !== +st.c) { toast('Esta entrega no se puede corregir desde aquí. Avísale al administrador.'); return; }
  } catch (e) {}
  return _eCo53.apply(this, arguments);
};
/* ---------- 5) "No pude tomarla": cada una es distinta ---------- */
var _sfu53 = sinFotoURL;
sinFotoURL = function () { return _sfu53.apply(this, arguments) + encodeURIComponent('<!--' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7) + '-->'); };
/* ---------- 6) gasolina: el total tiene que cuadrar con litros × precio ---------- */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="recargar"]'); if (!b || !S.rc || !S.rc.manual) return;
  try {
    var pp = num(S.rc.precio) || rcPrecio(), lt = num(S.rc.litros), tt = num(S.rc.total); if (!(pp > 0) || !(lt > 0) || !(tt > 0)) return;
    var dbe = r2(pp * lt);
    if (Math.abs(tt - dbe) > Math.max(5, dbe * 0.03)) { e.preventDefault(); e.stopImmediatePropagation(); toast('El total no cuadra: ' + lt + ' litros × ' + money(pp) + ' = ' + money(dbe) + '. Revisa el ticket (litros, precio o total).'); }
  } catch (er) {}
}, true);
/* ---------- 2b) lo que llega de la nube no redibuja mientras escribes (se cerraba el teclado) ----------
   Se dibuja en cuanto sales del campo. */
var NBR53 = { p: 0 };
function nb53Escribe() { var a = document.activeElement; return a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && !/^(file|checkbox|radio|button|submit)$/.test(a.type || '') ? a : null; }
var _nbR53 = nbRender;
nbRender = function () {
  var a = nb53Escribe();
  if (a) {
    if (NBR53.p !== a) { NBR53.p = a; var f = function () { a.removeEventListener('blur', f); setTimeout(function () { if (NBR53.p === a) NBR53.p = 0; nbRender(); }, 60); }; a.addEventListener('blur', f); }
    return;
  }
  NBR53.p = 0;
  return _nbR53.apply(this, arguments);
};
