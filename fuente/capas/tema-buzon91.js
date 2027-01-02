/* ===================== TEMA · Buzón 91: Google Maps es el mapa principal también en chico (29 dic) =====================
   Ricardo: «ya quedo lo de la facturacion hace tiempo… ahora con tu ayuda tu puedes perfeccionar lo de
   los mapas de google, ese mapa gratuito no me gusta mucho pero es el respaldo».
   El código del mapa de Google dentro de las pantallas ya existe (l57: vista nativa DEBAJO del WebView,
   hueco transparente con clip-path; l58: ocultar lo de abajo, toques, barrido de huérfanos) pero quedó
   apagado en noviembre con window.__gmInline porque la llave era rechazada (en blanco) y la pantalla se
   trababa. La facturación ya quedó; esta capa lo vuelve a prender y tapa las causas de traba/desfase:
   1) Prende el inline (respetando el apagado de Ajustes gmapsNo y PN_GMAPS: en RF Pruebas, sin llave,
      sigue el respaldo Leaflet solo).
   2) Sin internet no se intenta Google (saldría en blanco): respaldo Leaflet con puntos; al volver la
      señal se reintenta solo. Si Google falla 2 veces seguidas, se apaga el inline 10 minutos y queda
      Leaflet, con la falla anotada en «Problemas reportados» (no reintenta en cada pantalla).
   3) Posición al día en cada cuadro mientras hay mapa (animaciones, teclado, rotación, imágenes que
      cargan): el rectángulo nativo sigue al hueco sin desfasarse; mapa cuyo elemento ya no está en
      pantalla se destruye en el momento (antes podía quedar agarrando toques hasta 6 s: eso trababa
      el scroll).
   4) Toques: mientras la pantalla se desliza, o el mapa está tapado por una ventana, o el toque empezó
      fuera del mapa, el mapa nativo no recibe toques; se reactivan al parar si el mapa se ve.
   5) Modo oscuro: el mapa nace con el estilo oscuro de Google si la app está en oscuro, y si el tema
      cambia con el mapa abierto, se recrea con el estilo que toca. Capa de tráfico prendida en ruta.
   Pines de bodega/clientes/choferes y la línea ya los pone gmDatos (l57). No toca dinero ni registros.
   Va después de buzon90, antes de tema-quieto-fin.js. Si la 1.0.136 ya trae buzon91/B91, renombrar. */
(function () {
  var ESPERA91 = 8000, PAUSA91 = 10 * 60 * 1000;
  var fallos91 = 0, pausadoHasta91 = 0;

  /* --- 1) prender el mapa de Google en chico --- */
  try { if (localStorage.getItem('gmapsNo') !== '1') window.__gmInline = 1; } catch (e) { window.__gmInline = 1; }

  function oscuro91() {
    var t = document.documentElement.getAttribute('data-theme');
    if (t) return t === 'dark';
    try { return !!(window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches); } catch (e) { return false; }
  }
  window.oscuro91 = oscuro91;
  /* estilo oscuro estándar de Google Maps */
  var ESTILO_OSCURO91 = [
    { elementType: 'geometry', stylers: [{ color: '#242f3e' }] },
    { elementType: 'labels.text.stroke', stylers: [{ color: '#242f3e' }] },
    { elementType: 'labels.text.fill', stylers: [{ color: '#746855' }] },
    { featureType: 'administrative.locality', elementType: 'labels.text.fill', stylers: [{ color: '#d59563' }] },
    { featureType: 'poi', elementType: 'labels.text.fill', stylers: [{ color: '#d59563' }] },
    { featureType: 'poi.park', elementType: 'geometry', stylers: [{ color: '#263c3f' }] },
    { featureType: 'poi.park', elementType: 'labels.text.fill', stylers: [{ color: '#6b9a76' }] },
    { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#38414e' }] },
    { featureType: 'road', elementType: 'geometry.stroke', stylers: [{ color: '#212a37' }] },
    { featureType: 'road', elementType: 'labels.text.fill', stylers: [{ color: '#9ca5b3' }] },
    { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#746855' }] },
    { featureType: 'road.highway', elementType: 'geometry.stroke', stylers: [{ color: '#1f2835' }] },
    { featureType: 'road.highway', elementType: 'labels.text.fill', stylers: [{ color: '#f3d19c' }] },
    { featureType: 'transit', elementType: 'geometry', stylers: [{ color: '#2f3948' }] },
    { featureType: 'transit.station', elementType: 'labels.text.fill', stylers: [{ color: '#d59563' }] },
    { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#17263c' }] },
    { featureType: 'water', elementType: 'labels.text.fill', stylers: [{ color: '#515c6d' }] },
    { featureType: 'water', elementType: 'labels.text.stroke', stylers: [{ color: '#17263c' }] }
  ];
  window.ESTILO_OSCURO91 = ESTILO_OSCURO91;

  /* --- 2) sin internet o con fallas seguidas: respaldo, no blanco --- */
  function inlineOk91() { return navigator.onLine !== false && Date.now() >= pausadoHasta91; }
  window.inlineOk91 = inlineOk91;
  if (typeof gmInHay === 'function' && !gmInHay._pn91) {
    var _gmIn91 = gmInHay;
    gmInHay = function () { return inlineOk91() && _gmIn91.apply(this, arguments); };
    gmInHay._pn91 = true;
  }
  function aRespaldo91(motivo) {
    try {
      if (typeof GMI !== 'undefined' && typeof gmQuita === 'function') GMI.slice().forEach(gmQuita);
      Array.prototype.forEach.call(document.querySelectorAll('[data-vivo]'), function (el) { el._gmFail = false; });
      if (typeof mapaMonta === 'function') mapaMonta();
    } catch (e) {}
    if (motivo) try { if (typeof apErr === 'function') apErr('mapas', motivo, 'mapas'); } catch (e) {}
  }
  window.addEventListener('offline', function () { aRespaldo91(''); });
  window.addEventListener('online', function () {
    fallos91 = 0;
    Array.prototype.forEach.call(document.querySelectorAll('[data-vivo]'), function (el) { el._gmFail = false; });
    try { if (typeof gmRevisa === 'function') gmRevisa(); } catch (e) {}
  });

  /* --- crear: estilo según tema, tiempo límite, tráfico, cuenta de fallas --- */
  function envuelve91() {
    if (!window.GMAPA || window.GMAPA._pn91 || typeof window.GMAPA.create !== 'function') return;
    var crear = window.GMAPA.create;
    window.GMAPA.create = function (o) {
      o = o || {}; o.config = o.config || {};
      if (oscuro91() && !o.config.styles) o.config.styles = ESTILO_OSCURO91;
      var esInline = o.id !== 'pn-gm';
      var p = crear.apply(this, arguments);
      if (!p || typeof p.then !== 'function') return p;
      var tarde = false;
      var limite = new Promise(function (_, no) {
        setTimeout(function () { tarde = true; no(new Error('Google Maps no contestó en 8 s')); }, ESPERA91);
      });
      p.then(function (m) {
        if (tarde) { if (m && m.destroy) try { m.destroy(); } catch (e) {} return; }
        if (esInline) { fallos91 = 0; try { if (m && m.enableTrafficLayer) m.enableTrafficLayer(true); } catch (e) {} }
      }, function () {});
      return Promise.race([p, limite]).catch(function (er) {
        if (esInline && ++fallos91 >= 2) {
          pausadoHasta91 = Date.now() + PAUSA91;
          aRespaldo91('Google Maps en chico falló 2 veces (' + ((er && er.message) || er) + '); se usa el mapa de respaldo 10 minutos.');
        }
        throw er;
      });
    };
    window.GMAPA._pn91 = true;
  }
  envuelve91();
  var intentos91 = 0;
  var iv91 = setInterval(function () {
    envuelve91();
    if ((window.GMAPA && window.GMAPA._pn91) || ++intentos91 > 20) clearInterval(iv91);
  }, 500);

  /* --- 3 y 4) posición al día, huérfanos fuera, toques solo cuando toca --- */
  var deslizando91 = 0, toqueFuera91 = false;
  document.addEventListener('scroll', function () { deslizando91 = Date.now(); }, true);
  document.addEventListener('touchstart', function (e) {
    var t = e.target;
    toqueFuera91 = !(t && t.closest && t.closest('.mapviv.gnat'));
  }, true);
  document.addEventListener('touchend', function () { setTimeout(function () { toqueFuera91 = false; }, 150); }, true);
  document.addEventListener('touchcancel', function () { toqueFuera91 = false; }, true);

  function toques91(x, on) {
    if (x.toq === on || !window.GMAPA_PL) return;
    x.toq = on;
    try {
      var p = on ? window.GMAPA_PL.enableTouch({ id: x.id }) : window.GMAPA_PL.disableTouch({ id: x.id });
      if (p && p.catch) p.catch(function () {});
    } catch (e) {}
  }
  var ultimoToque91 = 0;
  function cuadro91() {
    if (typeof GMI === 'undefined' || !GMI.length) return;
    var ahora = Date.now(), revisarToques = ahora - ultimoToque91 > 150;
    if (revisarToques) ultimoToque91 = ahora;
    GMI.slice().forEach(function (x) {
      if (!document.body.contains(x.el)) { try { gmQuita(x); } catch (e) {} return; }
      if (!x.m) return;
      if (revisarToques) {
        var r = x.el.getBoundingClientRect(), on = false;
        if (r.width > 4 && r.height > 4 && r.bottom > 0 && r.top < innerHeight && ahora - deslizando91 > 200 && !toqueFuera91 && document.visibilityState === 'visible') {
          var el = document.elementFromPoint(Math.min(innerWidth - 2, Math.max(1, r.left + r.width / 2)), Math.min(innerHeight - 2, Math.max(1, r.top + r.height / 2)));
          on = !!(el && (el === x.el || x.el.contains(el)));
        }
        toques91(x, on);
      }
    });
    try { if (typeof gmMueve === 'function') gmMueve(); } catch (e) {}
  }
  (function bucle91() {
    requestAnimationFrame(bucle91);
    if (typeof GMI !== 'undefined' && GMI.length && document.visibilityState === 'visible') cuadro91();
  })();
  window.addEventListener('resize', cuadro91);
  if (window.visualViewport) visualViewport.addEventListener('resize', cuadro91);

  /* --- 5) si el tema cambia con el mapa abierto, recrear con su estilo --- */
  var temaEra91 = oscuro91(), temaTimer91 = 0;
  function temaCambio91() {
    clearTimeout(temaTimer91);
    temaTimer91 = setTimeout(function () {
      var ahora = oscuro91();
      if (ahora === temaEra91) return;
      temaEra91 = ahora;
      if (typeof GMI === 'undefined' || !GMI.length) return;
      GMI.slice().forEach(function (x) { try { gmQuita(x); } catch (e) {} });
      Array.prototype.forEach.call(document.querySelectorAll('[data-vivo]'), function (el) { el._gmFail = false; });
      setTimeout(function () { try { if (typeof gmRevisa === 'function') gmRevisa(); } catch (e) {} }, 60);
    }, 120);
  }
  try { new MutationObserver(temaCambio91).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] }); } catch (e) {}
  try { if (window.matchMedia) matchMedia('(prefers-color-scheme: dark)').addEventListener('change', temaCambio91); } catch (e) {}
})();
