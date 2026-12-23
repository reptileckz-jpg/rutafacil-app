/* ===================== 73 · Textos y botones que confunden (reportes 0951 #4, 1011 #3 y #4, 23 dic) =====================
   - Al chofer ya no le dice "Corrige el conteo en Bodega" (él no tiene Bodega): le dice que avise al administrador.
   - En la nota con la tarjeta del ticket, ya no salen tres botones casi iguales de WhatsApp: queda "Mandar por WhatsApp"
     y, abajo, un enlace chico "Copiar el texto del ticket".
   - El engrane del menú dice "Ajustes".
   - La burbuja "¿Qué sigue?" no sale mientras el menú está abierto.
   ============================================================================================ */
var _cr73 = cuentasRevisar;
cuentasRevisar = function () {
  var R = _cr73.apply(this, arguments);
  try { if (S.role === 'rep') R.forEach(function (x) { if (x && x.det) x.det = String(x.det).replace('. Corrige el conteo en Bodega', '. Avísale al administrador para que revise el conteo'); }); } catch (e) {}
  return R;
};
var _rdTx73 = render;
render = function () {
  var r = _rdTx73.apply(this, arguments);
  try {
    if (document.querySelector('[data-key="tkcard"]')) {
      document.querySelectorAll('[data-act="notawa"]').forEach(function (b) { b.style.display = 'none'; });
      document.querySelectorAll('[data-act="notacopy"]').forEach(function (b) { b.className = 'link'; b.textContent = 'Copiar el texto del ticket'; });
    }
    var g = document.querySelector('.drawer .gear[data-act="ajopen"]');
    if (g && !g.querySelector('.gl73')) { g.insertAdjacentHTML('beforeend', '<span class="gl73" style="font-size:14px;font-weight:700;margin-left:4px">Ajustes</span>'); g.style.display = 'inline-flex'; g.style.alignItems = 'center'; g.style.width = 'auto'; g.style.padding = '0 10px'; }
    if (document.querySelector('.drawer nav')) { var gb = document.getElementById('guiab'); if (gb) gb.remove(); }
  } catch (e) {}
  return r;
};
if (typeof guiaBurbuja === 'function') {
  var _gB73 = guiaBurbuja;
  guiaBurbuja = function () { try { if (document.querySelector('.drawer nav')) return; } catch (e) {} return _gB73.apply(this, arguments); };
}
/* ---------- Aguinaldo antes de noviembre (reporte 0955 #4): ya no dice "Le toca $3,214 · Falta $3,214 · Pagar la mitad" en enero
   a alguien con 11 días. Antes de noviembre dice lo que lleva ganado hasta hoy y lo que le tocaría en diciembre; no ofrece pagar la mitad. */
if (typeof ag36HTML === 'function') {
  var _ag73 = ag36HTML;
  ag36HTML = function (c) {
    var h = _ag73.apply(this, arguments);
    try {
      var an = TODAY.getFullYear(); if (TODAY.getMonth() >= 10) return h;
      if (S.ag36 && +S.ag36.id === +c.id) return h;
      var x = ag36Obj(c, an); if (x.pag > 0.5 || x.aj) return h;
      var i = an + '-01-01'; if (fechaOk118(c.ing) && c.ing > i) i = c.ing;
      var hoy = iso(TODAY), d = i > hoy ? 0 : Math.round((dOf(hoy) - dOf(i)) / 864e5) + 1;
      var fal = (c.faltas118 || []).filter(function (s) { return s >= i && s <= hoy; }).length; d = Math.max(0, d - fal);
      var tot = Math.round((dOf(an + '-12-31') - dOf(an + '-01-01')) / 864e5) + 1, gan = r2(15 * sdLey118(c) * Math.min(1, d / tot));
      return '<div data-x="ag36" style="border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin-top:8px"><b>Aguinaldo ' + an + '</b>'
        + ((h.match(/<div class="lbl" style="margin-top:4px">Cómo se calcula[\s\S]*?<\/div>/) || [''])[0])
        + '<div class="lbl" style="margin-top:4px"><b>Todavía no toca pagarlo.</b></div>'
        + rw('Lleva ganado hasta hoy (' + d + ' día' + (d === 1 ? '' : 's') + ')', money(gan))
        + rw('Si sigue trabajando, en diciembre le tocan', money(x.obj))
        + '<div class="lbl" style="margin-top:4px">La mitad se paga antes del 20 de noviembre y el resto antes del 20 de diciembre. La app te avisa.</div>'
        + '<button class="btn sm sec" style="margin-top:8px" data-act="ag36otra" data-id="' + c.id + '">Adelantarle una parte</button></div>';
    } catch (e) { return h; }
  };
}
/* ---------- Pendientes de una sección (reporte 0955 #3: 37 abiertos arriba de Personal, casi todos fotos): se enseñan los 5 primeros
   (los urgentes van primero) y un botón "Ver los otros N"; así Sueldos queda a la vista. No se quita ningún pendiente. ---------- */
var PN73 = { abierto: {} };
function pn73Corta() {
  try {
    var t = S.tab.admin, d = document.querySelector('main [data-x="pnd86"]'); if (!d || d.querySelector('[data-act="pn73mas"]')) return;
    var its = d.querySelectorAll('.it88, button.it'); if (its.length <= 6 || PN73.abierto[t]) return;
    for (var i = 5; i < its.length; i++) its[i].style.display = 'none';
    var b = document.createElement('button'); b.className = 'btn sm sec'; b.style.marginTop = '6px'; b.dataset.act = 'pn73mas'; b.textContent = 'Ver los otros ' + (its.length - 5) + ' pendientes';
    its[its.length - 1].after(b);
  } catch (e) {}
}
var _rdPn73 = render;
render = function () { var r = _rdPn73.apply(this, arguments); pn73Corta(); return r; };
window.addEventListener('click', function (e) {
  var b = e.target && e.target.closest && e.target.closest('[data-act="pn73mas"]'); if (!b) return;
  e.stopImmediatePropagation(); PN73.abierto[S.tab.admin] = 1;
  var d = b.closest('[data-x="pnd86"]'); if (d) d.querySelectorAll('.it88, button.it').forEach(function (x) { x.style.display = ''; }); b.remove();
}, true);
/* ---------- Avisos al abrir el día (reporte 0951 #3: 11 seguidos y el del ticket, que es de dinero, en el lugar 10):
   los de dinero (efectivo, ticket, deuda, faltante, pago, caja, banco) van primero; luego cajas y fruta; luego lo demás (fotos, visitas). ---------- */
function pri73(o) {
  var t = String((o && (o.t + ' ' + (o.d || ''))) || '');
  if (/sin señal|última ubicación/i.test(t)) return 3;
  if (/\$|efectivo|ticket|debe|deuda|faltante|faltaron|pag[oóa]|cobr|caja|banco|abono|crédito/i.test(t)) return 2;
  if (/cajas|taras|vac[ií]as|fruta|merma|kilos|bodega/i.test(t)) return 1;
  return 0;
}
if (typeof c30Items === 'function') {
  var _c30I73 = c30Items;
  c30Items = function () {
    var L = _c30I73.apply(this, arguments);
    try { L = L.map(function (o, i) { return [o, i]; }).sort(function (a, b) { return (pri73(b[0]) - pri73(a[0])) || (a[1] - b[1]); }).map(function (x) { return x[0]; }); } catch (e) {}
    return L;
  };
}
/* ---------- Teclado abierto (reporte 0951 #5: en el paso 1 de la entrega la barra "Siguiente" y el menú de abajo tapaban cajas y kilos):
   mientras el teclado está abierto, se esconde la barra de abajo y la de "Atrás / Siguiente" deja de flotar (queda en su lugar, al final). ---------- */
(function () {
  try {
    var st = document.createElement('style'); st.id = 'kb73';
    st.textContent = 'html.kbopen nav.tabs,html.kbopen .tabs.bottom,html.kbopen #fab88,html.kbopen .fabbar{display:none!important}'
      + 'html.kbopen .wz-nav{position:static!important}';
    (document.head || document.documentElement).appendChild(st);
  } catch (e) {}
})();
/* ---------- Si lo que falta es una foto o un botón (reporte 1039 #2), se cierra el teclado para que se vea el botón de la foto ---------- */
if (typeof faltaPon === 'function') {
  var _fP73 = faltaPon;
  faltaPon = function (sel) {
    var r = _fP73.apply(this, arguments);
    try {
      var el = typeof faltaEl === 'function' ? faltaEl() : null, a = document.activeElement;
      if (el && el.tagName !== 'INPUT' && el.tagName !== 'SELECT' && el.tagName !== 'TEXTAREA' && a && /^(INPUT|TEXTAREA)$/.test(a.tagName)) a.blur();
    } catch (e) {}
    return r;
  };
}
/* ---------- "Borrar datos de prueba" también borra la copia de los cierres recibidos (58), para que no regresen ventas viejas ---------- */
var _bp73 = borrarPrueba;
borrarPrueba = function () {
  var r = _bp73.apply(this, arguments);
  try { if (typeof REC58 !== 'undefined') { REC58.m = {}; try { localStorage.removeItem(REC58.k); } catch (e) {} } } catch (e) {}
  return r;
};
