/* ===================== TEMA · Buzón 102: ventanita NATIVA embebida (29 dic, 22:47) =====================
   Ricardo decidió: «Haz la ventanita nativa embebida en la pantalla», tras el veredicto de
   que funciona mejor que el mapa en capa web (fluidez tipo Uber, Maps SDK Android gratis,
   reutiliza la pantalla nativa ya vista en Redmi, mejor sin internet).
   Antes: el mapa chico era vista nativa DEBAJO del WebView por un hueco transparente; su
   posición se mandaba desde JS por cuadro (buzon91 rAF + buzon100 scroll) y en scroll
   rápido iba atrasada: se veía horrible y a veces negro vacío (captura b102-redmi-antes).
   Ahora: VentanitaNativa (Android) dibuja una vista nativa OPACA en su propio layout,
   encima del WebView, ocupando el espacio reservado de la tarjeta; Android la sincroniza
   con el scroll del WebView en el mismo cuadro, recortada entre encabezado y barra
   inferior. Botón nativo «⤢ Ver en grande» abre MapaNativoActivity (buzon100/101).
   Esta capa: reserva el espacio, apaga el Google en línea bajo WebView (gmRevisa no crea
   nada y se quita lo montado; gmInHay sigue verdadero para que Leaflet no monte encima),
   pasa pines/ruta/bodega ya calculados y el rectángulo, y oculta la ventanita cuando hay
   ventana/modal/tutorial encima o la tarjeta sale de pantalla. Si el nativo falla (evento
   mapaEmbebidoFallo) o no existe el método (APK vieja), entra el respaldo Leaflet con
   letrero de buzon100 y la ventanita se apaga 10 minutos para no pelear.
   No mueve dinero ni borra registros: solo dibuja. Va después de buzon101, antes de
   tema-quieto-fin.js. Si la 1.0.136 ya trae buzon102/B102, renombrar. */
(function () {
  var PAUSA102 = 10 * 60 * 1000;
  var STATS102 = { mostradas: 0, ocultadas: 0, fallos: 0, inlineQuitados: 0 };
  var pausadoHasta102 = 0;
  var firma102 = '';
  var visible102 = false;

  function plugin102() {
    try {
      var C = typeof window !== 'undefined' && window.Capacitor;
      var n = C && C.Plugins && C.Plugins.RutaNativa;
      return (n && typeof n.mapaEmbebidoMostrar === 'function') ? n : null;
    } catch (e) { return null; }
  }
  /* (unión) Google solo si se puede: hay llave (PN_GMAPS), no está apagado en Ajustes y la pantalla no está bloqueada.
     Sin esto la ventanita salía en blanco sin llave y tapaba la pantalla de bloqueo. */
  function permiso102() {
    try {
      if (typeof gmHay !== 'function' || !gmHay()) return false;
      return localStorage.getItem('gmapsNo') !== '1';
    } catch (e) { return false; }
  }
  function oscuro102() {
    try {
      var t = document.documentElement.getAttribute('data-theme');
      if (t) return t === 'dark';
      return !!(window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
    } catch (e) { return false; }
  }
  /* decisión pura (arnés): ¿la ventanita debe verse con esta geometría/estado? */
  function debeVerse102(g) {
    if (!g || g.pausado || g.oculto || g.tapado) return false;
    if (!(g.w > 40 && g.h > 40)) return false;
    return g.abajo > g.clipArriba && g.arriba < g.clipAbajo;
  }
  function firmaDe102(g) {
    return [g.id, g.oscuro ? 1 : 0, Math.round(g.x), Math.round(g.yDoc),
      Math.round(g.w), Math.round(g.h), Math.round(g.clipArriba),
      Math.round(g.clipAbajo), g.json].join('|');
  }
  function payload102(d) {
    return {
      pts: (d.pts || []).concat(d.marks || []),
      line: d.line || [],
      bod: d.bod === false ? null :
        (typeof BOD !== 'undefined' && BOD ? { lat: BOD.lat, lng: BOD.lng } : null)
    };
  }

  var CSS102 = [
    /* espacio reservado: la tarjeta conserva su alto; la ventanita nativa lo ocupa encima */
    '[data-vivo].b102-reserva{background:var(--surface)!important;border-radius:16px;overflow:hidden}',
    '[data-vivo].b102-reserva>*{display:none!important}',
    /* el botón web sobra: el nativo trae el suyo, uno solo y claro */
    '.b102-card [data-act="gmabre"]{display:none!important}',
    '.b102-card{background:var(--surface)!important;box-shadow:none!important}'
  ].join('\n');
  function css102() {
    if (typeof document === 'undefined' || document.getElementById('b102css')) return;
    var st = document.createElement('style');
    st.id = 'b102css'; st.textContent = CSS102;
    (document.head || document.documentElement).appendChild(st);
  }

  /* apagar el Google en línea bajo WebView: gmRevisa ya no crea nada mientras la
     ventanita nativa sea el mapa chico; lo montado se quita una vez. gmInHay se deja
     verdadero a propósito: así mapaMonta no monta Leaflet encima de la reserva. */
  var inlineApagado102 = false;
  function apagaInline102() {
    if (inlineApagado102 || !plugin102()) return;
    inlineApagado102 = true;
    try {
      if (typeof GMI !== 'undefined' && typeof gmQuita === 'function' && GMI.length) {
        STATS102.inlineQuitados += GMI.length;
        GMI.slice().forEach(function (x) { try { gmQuita(x); } catch (e) {} });
      }
    } catch (e) {}
    if (typeof gmRevisa === 'function' && !gmRevisa._pn102) {
      var _gmRevisa102 = gmRevisa;
      gmRevisa = function () {
        if (Date.now() < pausadoHasta102) return _gmRevisa102.apply(this, arguments);
        return undefined; /* la ventanita nativa es el mapa chico */
      };
      gmRevisa._pn102 = true;
    }
  }

  function tapado102(el) {
    try {
      if (typeof S !== 'undefined' && S.modal) return true;
      var ov = document.querySelector('#wzov,#rcov,#cmov,#cxov,#faov,#blov,#eqov,#gmov,[role="dialog"],#guiab');
      if (ov) {
        var c = getComputedStyle(ov);
        if (c.display !== 'none' && c.visibility !== 'hidden' && ov.offsetWidth > 40) return true;
      }
      var r = el.getBoundingClientRect();
      var cx = Math.min(innerWidth - 2, Math.max(1, r.left + r.width / 2));
      var cy = Math.min(innerHeight - 2, Math.max(1, r.top + r.height / 2));
      var encima = document.elementFromPoint(cx, cy);
      if (encima && encima !== el && !el.contains(encima)) {
        var card = el.closest('.card');
        if (!card || !card.contains(encima)) return true;
      }
      return false;
    } catch (e) { return false; }
  }

  function oculta102() {
    if (!visible102) return;
    visible102 = false; firma102 = '';
    STATS102.ocultadas++;
    var n = plugin102();
    if (n && n.mapaEmbebidoOcultar) n.mapaEmbebidoOcultar().catch(function () {});
  }

  function sueltaReserva102() {
    var habia = false;
    Array.prototype.forEach.call(document.querySelectorAll('[data-vivo].b102-reserva'), function (el) {
      habia = true; el.classList.remove('b102-reserva');
      var card = el.closest('.card'); if (card) card.classList.remove('b102-card');
    });
    if (habia && typeof mapaMonta === 'function') try { mapaMonta(); } catch (e) {}
  }

  function barre102() {
    try {
      if (typeof document === 'undefined') return;
      css102();
      var n = plugin102();
      if (!n) return; /* APK vieja: se queda el comportamiento de buzon100/101 */
      if (!permiso102()) { oculta102(); sueltaReserva102(); return; }
      apagaInline102();
      if (Date.now() < pausadoHasta102) { oculta102(); return; }
      /* primera tarjeta de mapa con datos y tamaño real */
      var elegido = null;
      Array.prototype.forEach.call(document.querySelectorAll('[data-vivo]'), function (el) {
        if (elegido) return;
        var id = el.getAttribute('data-vivo');
        var dd = document.querySelector('[data-mapdata="' + id + '"]');
        if (!dd) return;
        var r = el.getBoundingClientRect();
        if (r.width > 40 && r.height > 40) elegido = { el: el, id: id, dd: dd, r: r };
      });
      if (!elegido) { oculta102(); return; }
      var el = elegido.el, r = elegido.r;
      /* reserva: sin Leaflet ni Google web dentro; la tarjeta recupera fondo */
      if (el._m) { try { el._m.remove(); } catch (e) {} el._m = null; el._j = null; }
      el.classList.remove('gnat', 'leaflet-container');
      el.classList.add('b102-reserva');
      var card = el.closest('.card');
      if (card) { card.classList.add('b102-card'); card.classList.remove('b100-gmanc'); }
      var head = document.querySelector('header.top') || document.querySelector('header');
      var nav = document.querySelector('nav.floating-nav') || document.querySelector('nav');
      var clipArriba = head ? Math.max(0, head.getBoundingClientRect().bottom) : 0;
      var clipAbajo = nav ? nav.getBoundingClientRect().top : innerHeight;
      var g = {
        id: elegido.id, oscuro: oscuro102(),
        x: r.left, yDoc: r.top + (window.scrollY || 0),
        w: r.width, h: r.height,
        arriba: r.top, abajo: r.bottom,
        clipArriba: clipArriba, clipAbajo: clipAbajo,
        oculto: document.visibilityState === 'hidden',
        tapado: tapado102(el),
        pausado: false, json: ''
      };
      if (!debeVerse102(g)) { oculta102(); return; }
      var d;
      try { d = JSON.parse(elegido.dd.getAttribute('data-j')); } catch (e) { oculta102(); return; }
      g.json = JSON.stringify(payload102(d));
      var f = firmaDe102(g);
      if (f === firma102 && visible102) return; /* el scroll lo sigue Android, no JS */
      firma102 = f; visible102 = true;
      STATS102.mostradas++;
      n.mapaEmbebidoMostrar({
        id: g.id, json: g.json, oscuro: g.oscuro,
        x: r.left, y: r.top, w: r.width, h: r.height,
        scrollY: window.scrollY || 0,
        clipArriba: clipArriba, clipAbajo: clipAbajo,
        dpr: window.devicePixelRatio || 1
      }).catch(function () { fallo102('No se pudo mostrar la ventanita nativa.'); });
    } catch (e) {}
  }

  /* si el nativo falla: respaldo Leaflet con letrero (buzon100) y pausa 10 min */
  function fallo102(motivo) {
    try {
      STATS102.fallos++;
      pausadoHasta102 = Date.now() + PAUSA102;
      oculta102();
      Array.prototype.forEach.call(document.querySelectorAll('[data-vivo].b102-reserva'), function (el) {
        el.classList.remove('b102-reserva');
        var card = el.closest('.card');
        if (card) card.classList.remove('b102-card');
        el._gmFail = true;
        if (typeof window !== 'undefined' && window.B100 && window.B100.aRespaldo100) {
          window.B100.aRespaldo100(el, motivo);
        } else if (typeof mapaMonta === 'function') {
          mapaMonta();
        }
      });
      if (motivo && typeof apErr === 'function') try { apErr('mapas', motivo, 'mapas'); } catch (e) {}
    } catch (e) {}
  }
  try {
    var n0 = plugin102();
    if (n0 && n0.addListener) {
      n0.addListener('mapaEmbebidoFallo', function (ev) {
        fallo102((ev && ev.motivo) || 'Google Maps embebido no cargó; se usa el mapa de respaldo.');
      });
    }
  } catch (e) {}

  if (typeof render === 'function') {
    var _rd102 = render;
    render = function () {
      var r = _rd102.apply(this, arguments);
      try { barre102(); } catch (e) {}
      if (typeof requestAnimationFrame === 'function') {
        requestAnimationFrame(function () { try { barre102(); } catch (e) {} });
      }
      return r;
    };
  }
  if (typeof setInterval === 'function' && typeof document !== 'undefined') {
    setInterval(function () { try { barre102(); } catch (e) {} }, 600);
  }
  if (typeof window !== 'undefined' && window.addEventListener) {
    window.addEventListener('resize', function () { firma102 = ''; barre102(); });
    window.addEventListener('beforeunload', oculta102);
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'hidden') oculta102(); else barre102();
    });
  }

  var B102 = {
    debeVerse102: debeVerse102, firmaDe102: firmaDe102, payload102: payload102,
    permiso102: permiso102,
    repinta102: function () { firma102 = ''; visible102 = false; barre102(); },
    barre102: barre102, oculta102: oculta102, fallo102: fallo102,
    stats102: function () { return STATS102; }, css102: CSS102
  };
  if (typeof window !== 'undefined') window.B102 = B102;
  if (typeof module !== 'undefined' && module.exports) module.exports = B102;
})();
