/* ===================== TEMA · Buzón 101: reanudación en casa (29 dic, 22:24) =====================
   Ricardo volvió y ordenó revisar ADB y seguir con lo dicho de la app. Al mirar por fin la
   pantalla nativa en el Redmi salió desarmada (encabezado estirado aplastando el mapa a una
   franja, barra de acción encima): eso se corrige en MapaNativoActivity.java (alturas
   explícitas, botones propios legibles, sin barra de acción), no en esta capa.
   Esta capa cierra los pendientes cazados por la auditoría de buzon100:
   1) --card NUNCA SE DEFINÍA. tema-ruta (.j6card/.j6folio/.j6calm/.j6x, Cierre) y
      tema-cuadre (.k5card2/.k5grp/.k5sub, Cuadre) usan background:var(--card,#fff): en
      oscuro caían a blanco con texto claro ilegible. Arreglo: alias --card:var(--surface),
      que ya sigue claro/oscuro (medido en Redmi oscuro: --surface #1A201C, --card vacío).
   2) «1 pendientes» (aria-label de los numeritos de la barra, l60) → «1 pendiente».
   3) (unión) Se quitó content-visibility en los renglones: el navegador dejaba de «leer» lo que no está a la
      vista (textos vacíos) y la pantalla brincaba al bajar. La velocidad sale de buzon103 y 104.
   No mueve dinero ni borra registros. Va después de buzon100, antes de tema-quieto-fin.js.
   Si la 1.0.136 ya trae buzon101/B101, renombrar. */
(function () {
  var CSS101 = [
    /* 1) alias de tarjeta: sigue al tema, Cierre/Cuadre ya no salen blancos en oscuro */
    ':root{--card:var(--surface)}'
  ];
  function css101() {
    if (typeof document === 'undefined' || document.getElementById('b101css')) return;
    var st = document.createElement('style');
    st.id = 'b101css';
    st.textContent = CSS101.join('\n');
    (document.head || document.documentElement).appendChild(st);
  }
  /* 2) «1 pendientes» → «1 pendiente» en los numeritos de la barra */
  function pendiente101() {
    if (typeof document === 'undefined') return 0;
    var n = 0;
    Array.prototype.forEach.call(document.querySelectorAll('nav .tbadge[aria-label="1 pendientes"]'), function (el) {
      el.setAttribute('aria-label', '1 pendiente'); n++;
    });
    return n;
  }
  function barre101() { try { css101(); pendiente101(); } catch (e) {} }
  barre101();
  if (typeof render === 'function') {
    var _rd101 = render;
    render = function () {
      var r = _rd101.apply(this, arguments);
      barre101();
      return r;
    };
  }
  var B101 = { css101: CSS101, pendiente101: pendiente101, barre101: barre101 };
  if (typeof window !== 'undefined') window.B101 = B101;
  if (typeof module !== 'undefined' && module.exports) module.exports = B101;
})();
