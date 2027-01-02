/* ===================== TEMA · Buzón 106 (30 dic 2026) =====================
   1) Salida huérfana al cambiar el día: la ruta del dueño (y cualquier pack
      viejo abierto) quedaba fuera de las protecciones de cambio de día; al
      cargar otra ruta el pack se pisaba sin mover cajas/taras (211 vs 219,
      faltan 8 en la corrida buzon105). Ahora: se detecta, se guarda como
      cierre atrasado (atras93, mecanismo existente) antes de pisarlo y sale
      tarjeta clara para cerrarlo/recibirlo con el asistente de siempre.
      (unión) Se quitó la tarjeta «Reparar las taras»: salía con cualquier
      diferencia diciendo que era de una salida sin cerrar, sin comprobarlo, y
      repetía el ajuste con motivo de Descuadres (desc6) y el de buzon86/99.
   2) Ventanita nativa en Ruta del chofer: buzon102 reservaba el hueco y
      escondía el botón antes de saber si se veía; en chofer el mapa va muy
      abajo y quedaba tarjeta en blanco sin botón. Ahora la tarjeta se sube
      tras la primera tarjeta, el recorte contempla el banner de ganado y
      nunca queda reserva en blanco sin botón.
   3) Menores seguros de la auditoría del administrador: título «Mapa en
      vivo» repetido, «debe desde hace -N días», botón Siguiente tapado por
      la barra inferior en asistentes. (unión) El botón + ya lo arregla buzon87;
      «Falta la foto» → «Foto lista» se quitó: lo decía con cualquier foto de la
      tarjeta aunque faltara otra; el Neto ahora dice Ganancia (buzon108).
   Va después de buzon104 y antes de tema-quieto-fin.js. Si la 1.0.136 ya trae B106, renombrar. */
(function () {
  var activo106 = true;
  var STATS106 = { huerfanos: 0, guardados: 0, ventanita: 0, reservasQuitadas: 0 };

  function num106(v) { var n = Number(v); return isFinite(n) ? n : 0; }
  function hoy106() { try { return iso(TODAY); } catch (e) { return ''; } }

  /* ---- decisión pura (arnés): ¿este pack es una salida vieja sin cerrar? ---- */
  function esHuerf106(o, hoy) {
    if (!o || !hoy) return false;
    var f = o.rutaDia80 || (o.salida && o.salida.f7) || '';
    if (!f || f >= hoy) return false;
    /* pasada la medianoche el chofer todavía puede venir en su ruta (misma regla de tema-rutadia, hasta las 5 h) */
    try { if (typeof noche93 === 'function' && noche93(f)) return false; } catch (e) {}
    if (!(o.salida && o.salida.ok)) return false;
    if (o.cierre && o.cierre.sent) return false;
    if (o.recep || o.cierreReg != null) return false;
    var trae = (o.log || []).length > 0 || num106(o.invR) > 0 || num106(o.invM) > 0 ||
      num106(o.cierre && o.cierre.salioR) > 0 || num106(o.cierre && o.cierre.salioM) > 0;
    return trae;
  }
  function listaHuerf106() {
    var hoy = hoy106(), out = [], vistos = {};
    if (typeof S === 'undefined' || !hoy) return out;
    function mete(id, o) {
      if (!esHuerf106(o, hoy)) return;
      var k = (+id) + '|' + (o.rutaDia80 || o.salida.f7);
      if (vistos[k]) return; vistos[k] = 1;
      var at = (S.atras93 || {})[k];
      out.push({ id: +id, f: o.rutaDia80 || o.salida.f7, k: k, pack: o,
        guardado: !!(at && !at.hecho),
        cajas: num106(o.invR), kg: num106(o.invM), entregas: (o.log || []).length });
    }
    try {
      Object.keys(S.atras93 || {}).forEach(function (k) {
        var e = S.atras93[k];
        if (e && !e.hecho && e.why === 'sinCierre106' && e.pack) mete(e.id, e.pack);
      });
      Object.keys(S.chSt || {}).forEach(function (id) { mete(id, S.chSt[id]); });
      if (S.arSt) mete(typeof ADM85 !== 'undefined' ? ADM85 : 2, S.arSt);
      if (S.chofHoy != null && typeof arPack === 'function') mete(S.chofHoy, arPack());
    } catch (e) {}
    return out;
  }
  /* guardar como cierre atrasado antes de que lo pisen; nunca doble */
  function guardaHuerf106(h) {
    try {
      if (typeof atrasGuarda93 !== 'function') return false;
      var ok = atrasGuarda93(h.pack, h.id, h.f, 'sinCierre106');
      if (ok) { STATS106.guardados++; }
      return ok;
    } catch (e) { return false; }
  }
  function protege106() {
    if (!activo106) return;
    /* (unión) solo la ruta del dueño se guarda sola (era la que se perdía). La de un chofer no: todavía puede mandar su
       cierre desde su celular y quedaría dos veces; esa se guarda cuando el dueño toca «Cerrar y recibir» */
    if (typeof S === 'undefined' || S.role !== 'admin') return;
    var due = typeof ADM85 !== 'undefined' ? +ADM85 : 2;
    listaHuerf106().forEach(function (h) { if (h.id !== due) return; STATS106.huerfanos++; guardaHuerf106(h); });
  }
  /* envolver los puntos donde un pack viejo se pisaba sin contrapartida */
  ['chCambiar', 'arSalir'].forEach(function (fn) {
    try {
      if (typeof window !== 'undefined' && typeof window[fn] === 'function' && !window[fn]._pn106) {
        var orig = window[fn];
        window[fn] = function () { try { protege106(); } catch (e) {} return orig.apply(this, arguments); };
        window[fn]._pn106 = true;
      }
    } catch (e) {}
  });
  try {
    document.addEventListener('click', function (e) {
      var b = e.target && e.target.closest && e.target.closest('[data-act="arentrar"]');
      if (b) { try { protege106(); } catch (err) {} }
    }, true);
  } catch (e) {}

  /* ---- tarjetas claras para el dueño (50 años, sin tecnicismos) ---- */
  function tarjeta106() {
    try {
      if (!activo106 || typeof S === 'undefined' || S.role !== 'admin') return;
      if (['inicio', 'rutas', 'bodega'].indexOf(S.tab && S.tab.admin) < 0) return;
      var m = document.querySelector('main');
      if (!m || m.querySelector('[data-x="huerf106"]')) return;
      var lista = listaHuerf106();
      var h = '';
      lista.forEach(function (x) {
        var quienTxt = '';
        try { quienTxt = (typeof chofN === 'function') ? chofN(x.id) : ('chofer ' + x.id); } catch (e) {}
        h += '<div class="card alert" style="padding:14px"><b style="font-size:18px">Salida sin cerrar de ' +
          esc(quienTxt) + '</b><div class="lbl" style="font-size:15px">Salió el ' + (typeof fmtF === 'function' ? fmtF(x.f) : x.f) + ' con ' +
          x.cajas + ' cajas en el camión' + (x.entregas ? ' y ' + x.entregas + ' entregas' : '') +
          ' y nunca se cerró. Ciérrala aquí para que las cajas y las taras cuadren.</div>' +
          '<button class="btn" style="margin-top:10px;min-height:54px;width:100%" data-act="huerf106" data-k="' +
          x.k + '">Cerrar y recibir lo que traía</button></div>';
      });
      if (!h) return;
      var d = document.createElement('div');
      d.dataset.x = 'huerf106'; d.innerHTML = h;
      m.prepend(d);
    } catch (e) {}
  }
  try {
    document.addEventListener('click', function (e) {
      var b = e.target && e.target.closest && e.target.closest('[data-act="huerf106"]');
      if (!b) return;
      e.preventDefault(); e.stopImmediatePropagation();
      var h = listaHuerf106().filter(function (x) { return x.k === b.dataset.k; })[0];
      if (h) guardaHuerf106(h);
      try { if (typeof atrasAbre93 === 'function') atrasAbre93(b.dataset.k); } catch (err) {}
      try { if (typeof render === 'function') render(); } catch (err) {}
    }, true);
  } catch (e) {}

  /* ---- ventanita nativa en Ruta del chofer: nunca reserva en blanco ---- */
  var firma106 = '', visible106 = false;
  function plugin106() {
    try {
      var n = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.RutaNativa;
      return (n && typeof n.mapaEmbebidoMostrar === 'function') ? n : null;
    } catch (e) { return null; }
  }
  function debeVerse106(g) {
    if (!g || g.tapado || g.oculto) return false;
    if (!(g.w > 40 && g.h > 40)) return false;
    return g.abajo > g.clipArriba && g.arriba < g.clipAbajo;
  }
  /* (unión) al salir de la pantalla o taparse, la ventanita se quita de verdad: antes buzon102 la mandaba quitar, aquí se
     detenía ese aviso y el mapa se quedaba encima de la otra pantalla */
  function suelta106() {
    if (!visible106) return;
    visible106 = false; firma106 = '';
    var n = plugin106();
    try { var p = n && n.mapaEmbebidoOcultar && n.mapaEmbebidoOcultar(); if (p && p.catch) p.catch(function () {}); } catch (e) {}
    try { if (window.B102 && B102.repinta102) B102.repinta102(); } catch (e) {}
  }
  function barreVentanita106() {
    try {
      if (!activo106 || typeof S === 'undefined' || S.role !== 'rep') { suelta106(); return; }
      if (!S.tab || S.tab.rep !== 'ruta' || !(S.salida && S.salida.ok)) { suelta106(); return; }
      var n = plugin106(); if (!n) return;
      if (window.B102 && B102.permiso102 && !B102.permiso102()) { suelta106(); return; }
      var el = document.querySelector('main [data-vivo]');
      if (!el) { suelta106(); return; }
      var id = el.getAttribute('data-vivo');
      var dd = document.querySelector('[data-mapdata="' + id + '"]');
      if (!dd) return;
      /* subir la tarjeta del mapa tras la primera tarjeta: que se vea sin
         buscarla dos pantallas abajo */
      var card = el.closest('.card');
      var main = document.querySelector('main');
      if (card && main && !card.dataset.x106subida) {
        var primera = main.querySelector('.card');
        if (primera && primera !== card && primera.parentNode === card.parentNode) {
          primera.after(card);
        }
        card.dataset.x106subida = '1';
        if (!card.querySelector('[data-x="mapa106t"]')) {
          var t = document.createElement('div');
          t.dataset.x = 'mapa106t';
          t.innerHTML = '<b style="font-size:17px">Mapa de tu ruta</b>' +
            '<div class="lbl">Muévelo con el dedo. Toca un pin para ver quién es.</div>';
          card.prepend(t);
        }
      }
      var r = el.getBoundingClientRect();
      var head = document.querySelector('header.top') || document.querySelector('header');
      var gan = document.getElementById('gan117');
      var nav = document.querySelector('nav.floating-nav') || document.querySelector('nav');
      var clipArriba = head ? Math.max(0, head.getBoundingClientRect().bottom) : 0;
      if (gan && gan.offsetWidth) {
        var gr = gan.getBoundingClientRect();
        if (gr.bottom > clipArriba && gr.top < r.bottom) clipArriba = Math.max(clipArriba, gr.bottom);
      }
      var clipAbajo = nav ? nav.getBoundingClientRect().top : innerHeight;
      var tapado = !!(S.modal || document.querySelector('#wzov,#rcov,#cmov,#cxov,#faov,#blov,#eqov,#gmov') ||
        Array.prototype.some.call(document.querySelectorAll('[role="dialog"]'), function (d) { return d.offsetWidth > 40 && getComputedStyle(d).visibility !== 'hidden'; }));
      var g = { w: r.width, h: r.height, arriba: r.top, abajo: r.bottom,
        clipArriba: clipArriba, clipAbajo: clipAbajo, tapado: tapado,
        oculto: document.visibilityState === 'hidden' };
      if (!debeVerse106(g)) {
        /* fuera de vista o tapado: quitar la reserva en blanco de buzon102 y
           dejar el botón web visible; nunca hueco sin botón */
        if (el.classList.contains('b102-reserva')) {
          el.classList.remove('b102-reserva');
          if (card) card.classList.remove('b102-card');
          STATS106.reservasQuitadas++;
        }
        suelta106();
        return;
      }
      var d;
      try { d = JSON.parse(dd.getAttribute('data-j')); } catch (e) { return; }
      var oscuro = false;
      try { oscuro = document.documentElement.getAttribute('data-theme') === 'dark'; } catch (e) {}
      var payload = { pts: (d.pts || []).concat(d.marks || []), line: d.line || [],
        bod: d.bod === false ? null :
          (typeof BOD !== 'undefined' && BOD ? { lat: BOD.lat, lng: BOD.lng } : null) };
      var json = JSON.stringify(payload);
      var f = [id, oscuro ? 1 : 0, Math.round(r.left), Math.round(r.top + (window.scrollY || 0)),
        Math.round(r.width), Math.round(r.height), Math.round(clipArriba), Math.round(clipAbajo), json].join('|');
      if (f === firma106 && visible106) return;
      firma106 = f; visible106 = true; STATS106.ventanita++;
      el.classList.add('b102-reserva');
      if (card) card.classList.add('b102-card');
      n.mapaEmbebidoMostrar({ id: id, json: json, oscuro: oscuro,
        x: r.left, y: r.top, w: r.width, h: r.height,
        scrollY: window.scrollY || 0, clipArriba: clipArriba, clipAbajo: clipAbajo,
        dpr: window.devicePixelRatio || 1 }).catch(function () {
          visible106 = false; firma106 = '';
          el.classList.remove('b102-reserva');
          if (card) card.classList.remove('b102-card');
          el._gmFail = true;
          try {
            if (window.B100 && window.B100.aRespaldo100) {
              window.B100.aRespaldo100(el, 'Google Maps no cargó; se ve el mapa de respaldo.');
            } else if (typeof mapaMonta === 'function') mapaMonta();
          } catch (e) {}
        });
    } catch (e) {}
  }
  /* buzon102 no debe ocultar la ventanita del chofer que 106 acaba de mostrar */
  try {
    var n0 = plugin106();
    if (n0 && n0.mapaEmbebidoOcultar && !n0.mapaEmbebidoOcultar._pn106) {
      var _ocultar106 = n0.mapaEmbebidoOcultar.bind(n0);
      n0.mapaEmbebidoOcultar = function () {
        if (visible106 && typeof S !== 'undefined' && S.role === 'rep') {
          return Promise.resolve();
        }
        return _ocultar106.apply(null, arguments);
      };
      n0.mapaEmbebidoOcultar._pn106 = true;
    }
  } catch (e) {}

  /* ---- menores seguros de la auditoría ---- */
  function textoDias106(s) {
    return String(s).replace(/desde hace -\d+ días/g, 'desde hoy')
      .replace(/hace -\d+ días/g, 'hoy');
  }
  function menores106() {
    try {
      /* título Mapa en vivo repetido en Rutas dueño */
      /* (unión) en pantalla ancha ese título parte las columnas: ahí se deja, si no queda un hueco grande */
      var mn = document.querySelector('main'), cols = mn ? parseInt(getComputedStyle(mn).columnCount, 10) || 1 : 1;
      if (cols < 2) document.querySelectorAll('main h2').forEach(function (h2) {
        if ((h2.textContent || '').trim() !== 'Mapa en vivo') return;
        var sig = h2.nextElementSibling;
        if (sig && sig.querySelector && sig.querySelector('b') &&
            /Mapa en vivo/.test(sig.textContent || '')) h2.remove();
      });
      /* textos absurdos */
      var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      var nodo;
      while ((nodo = walker.nextNode())) {
        if (/-\d+ días/.test(nodo.nodeValue)) nodo.nodeValue = textoDias106(nodo.nodeValue);
      }
    } catch (e) {}
  }
  try {
    var st = document.createElement('style');
    st.id = 'b106css';
    st.textContent = [
      /* asistentes: aire abajo para que Siguiente no quede bajo la barra */
      '#wzov,#rcov,#cmov,#cxov,#faov,#blov,#eqov{padding-bottom:120px!important;box-sizing:border-box}',
      '#wzov .btn,#rcov .btn,#cmov .btn,#cxov .btn{scroll-margin-bottom:130px}'
    ].join('\n');
    (document.head || document.documentElement).appendChild(st);
  } catch (e) {}

  if (typeof render === 'function') {
    var _rd106 = render;
    render = function () {
      try { protege106(); } catch (e) {} /* antes de que el render pise el pack viejo */
      var r = _rd106.apply(this, arguments);
      try { tarjeta106(); menores106(); barreVentanita106(); } catch (e) {}
      if (typeof requestAnimationFrame === 'function') {
        requestAnimationFrame(function () {
          try { tarjeta106(); barreVentanita106(); } catch (e) {}
        });
      }
      return r;
    };
  }
  if (typeof setInterval === 'function' && typeof document !== 'undefined') {
    setInterval(function () { try { barreVentanita106(); } catch (e) {} }, 400);
  }
  try { protege106(); } catch (e) {}

  var B106 = { esHuerf106: esHuerf106, listaHuerf106: listaHuerf106,
    debeVerse106: debeVerse106, textoDias106: textoDias106,
    barreVentanita106: barreVentanita106,
    stats106: function () { return STATS106; },
    setActivo: function (v) { activo106 = !!v; } };
  if (typeof window !== 'undefined') window.B106 = B106;
  if (typeof module !== 'undefined' && module.exports) module.exports = B106;
})();
