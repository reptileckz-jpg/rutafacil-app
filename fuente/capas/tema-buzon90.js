/* ===================== TEMA · Buzón 90: mapas que no se quedan colgados ni abren links rotos (29 dic) =====================
   Ricardo: «quiero integrar los mapas de google que de hecho ya estan pero casi siempre fallan».
   Auditoría (LEEME de esta carpeta): el mapa chico dentro de las pantallas es Leaflet (Esri/OSM) por
   decisión de noviembre (el de Google «debajo» de la app se veía en blanco y trababa los toques);
   Google queda en «Ver en Google Maps» pantalla completa (Maps SDK nativo), «Buscar el lugar»
   (Places API New), «Ordenar con tráfico» (Routes API) y los links «Cómo llegar».
   Esta capa NO cambia esa decisión ni necesita llaves nuevas; solo tapa tres huecos de código:
   1) Si Google Maps pantalla completa no contesta (llave rechazada, sin señal, plugin colgado), hoy la
      promesa puede no resolverse nunca y la ventana queda abierta en blanco. Ahora a los 10 s se da
      por fallido: corre el respaldo que ya existe (toast + mapa de siempre) y si el mapa aparece
      tarde se destruye solo. La falla queda anotada con apErr para verse en «Problemas reportados».
   2) Links «Cómo llegar / Ver dónde» con coordenadas rotas (undefined, null, NaN, 0,0 o vacías):
      hoy abren Google Maps en un punto falso o en error. Ahora no abren nada y avisan que falta la
      ubicación. Los links buenos y los de dirección en texto pasan igual que antes.
   3) Cuando vuelve el internet, los mapas chicos que se quedaron sin calles lo reintentan solos
      (antes había que salir y volver a entrar a la pantalla).
   No toca dinero ni registros: los números siempre cuadran. Va después de buzon89, antes de
   tema-quieto-fin.js. Si la 1.0.136 ya trae buzon90/B90, renombrar. */
(function () {
  var B90_ESPERA = 10000;

  function coordOk90(la, ln) {
    la = +la; ln = +ln;
    return isFinite(la) && isFinite(ln) && Math.abs(la) <= 90 && Math.abs(ln) <= 180 && !(la === 0 && ln === 0);
  }
  window.coordOk90 = coordOk90;

  /* --- 2) links de Google Maps con coordenadas rotas no abren --- */
  function linkRoto90(href) {
    var m = /[?&](?:destination|q|query|ll|center)=([^&]*)/.exec(href || '');
    if (!m) return false;
    var v = decodeURIComponent(m[1].replace(/\+/g, ' ')).trim();
    if (!v) return true;
    if (/undefined|null|NaN/i.test(v)) return true;
    var c = /^(-?[\d.]+)\s*,\s*(-?[\d.]+)$/.exec(v);
    if (c) return !coordOk90(c[1], c[2]);
    return false; /* dirección en texto: Google la busca, pasa igual */
  }
  window.linkRoto90 = linkRoto90;
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest && e.target.closest('a[href*="google.com/maps"]');
    if (!a || !linkRoto90(a.getAttribute('href'))) return;
    e.preventDefault(); e.stopImmediatePropagation();
    try { toast('Ese lugar todavía no tiene ubicación guardada. Guárdala con el GPS o pegando el link de Google Maps.'); } catch (er) {}
  }, true);

  /* --- 1) Google Maps nativo con tiempo límite y falla anotada --- */
  function envuelve90() {
    if (!window.GMAPA || window.GMAPA._pn90 || typeof window.GMAPA.create !== 'function') return;
    var crear = window.GMAPA.create;
    window.GMAPA.create = function (o) {
      var p = crear.apply(this, arguments);
      if (!p || typeof p.then !== 'function') return p;
      var tarde = false;
      var limite = new Promise(function (_, no) {
        setTimeout(function () { tarde = true; no(new Error('Google Maps no contestó en 10 s')); }, B90_ESPERA);
      });
      p.then(function (m) { if (tarde && m && m.destroy) try { m.destroy(); } catch (er) {} }, function () {});
      return Promise.race([p, limite]).catch(function (er) {
        try { if (typeof apErr === 'function') apErr('mapas', 'Google Maps no abrió: ' + ((er && er.message) || er), 'mapas'); } catch (e2) {}
        throw er;
      });
    };
    window.GMAPA._pn90 = true;
  }
  envuelve90();
  /* mapas.js puede cargar después que esta capa: reintentar un rato */
  var intentos90 = 0;
  var iv90 = setInterval(function () {
    envuelve90();
    if ((window.GMAPA && window.GMAPA._pn90) || ++intentos90 > 20) clearInterval(iv90);
  }, 500);

  /* --- 3) al volver el internet, reintentar las calles del mapa chico --- */
  window.addEventListener('online', function () {
    try {
      Array.prototype.forEach.call(document.querySelectorAll('.mapafalla'), function (el) { el.remove(); });
      if (typeof mapaMonta === 'function') mapaMonta();
    } catch (er) {}
  });
})();
