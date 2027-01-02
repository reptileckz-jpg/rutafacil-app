/* ===================== TEMA · Buzón 104: siguiente palanca de velocidad, Inicio (30 dic) =====================
   Ricardo ordenó: «Sigue con la siguiente palanca de velocidad», tras buzon103.
   Perfilado en Redmi (1.0.103pecas, Inicio dueño, 312 avisos): render 971-1,033 ms.
   Causa raíz medida, no supuesta:
   1) avisosHTML() genera 301 KB de HTML («Por atender» entero + «Informativos»)
      que entra al morph DOM gemelo y acto seguido inicio92() (tema-pantallas.js)
      lo BORRA de la pantalla en cada render. Lo visible es la tarjeta «Hoy» del
      Centro, que ya topa a 5 urgentes + botón «Atender los N pendientes».
      Sin generar la tarjeta muerta: render 297-320 ms. Mismo patrón, menor:
      hoyHTML/hoyTocaHTML/lunesHTML/cobrarHoyCard también se pintan y se borran
      en Inicio dueño (~5.6 KB entre todas).
   2) tabCuenta() corre avDestino() sobre los 312 avisos en CADA render
      (56-70 ms) solo para los numeritos de la barra.
   3) c30Items() recalcula los 320 pendientes en cada render (~30-100 ms).
   Esta capa, sin cambiar fórmulas, totales ni un píxel visible:
   1) En Inicio dueño, las tarjetas que inicio92 ya borra no se generan.
      Fuera de Inicio dueño (chofer, otras secciones, lunesHTML(true) de
      Estadísticas) todo pasa tal cual. avisos() NO se toca: conteos de «Hoy»,
      numeritos, Centro y urgentes de dinero quedan iguales; no se topa nada
      visible, se deja de dibujar lo invisible.
   2) tabCuenta con caché por huella: textos de avisos + pospuestos + nombres
      (clientes/vehículos/choferes/bienes) + pestaña + chofer de hoy. Si algo
      de eso cambia, se recalcula; si no, se devuelve clon de los conteos.
   3) c30Items se calcula una vez por dibujo y se reusa solo dentro de ese
      dibujo. (unión) Antes se guardaba hasta 5 s: un pendiente ya atendido
      (p. ej. el recordatorio de cobro) podía seguir saliendo.
      Se devuelve copia del arreglo; los ítems no se mutan al pintarse.
   Interruptor: B104.setActivo(false) apaga todo; quitar la capa revierte.
   Va DESPUÉS de tema-buzon103.js y antes de tema-quieto-fin.js. Si la 1.0.136 ya trae buzon104/B104, renombrar. */
(function () {
  var STATS104 = { muertasSaltadas: 0, tabHit: 0, tabMiss: 0, c30Hit: 0, c30Miss: 0 };
  var activo104 = true;

  /* huella barata de textos: FNV sobre cada cadena, sin unir strings grandes */
  function huellaTxt104(lista) {
    var h = 2166136261 >>> 0;
    lista = lista || [];
    for (var i = 0; i < lista.length; i++) {
      var s = String(lista[i] == null ? '' : lista[i]);
      for (var j = 0; j < s.length; j++) { h ^= s.charCodeAt(j); h = Math.imul(h, 16777619) >>> 0; }
      h ^= 124; h = Math.imul(h, 16777619) >>> 0;
    }
    return h.toString(36) + '/' + lista.length;
  }
  function claves104(obj) { return obj ? Object.keys(obj).sort() : []; }
  /* decisión pura (arnés): ¿estamos en Inicio dueño, donde inicio92 borra? */
  function esInicioDueno104(S, admFn) {
    if (!S || !S.tab) return false;
    var adm = false;
    try { adm = (typeof admFn === 'function') ? !!admFn() : S.role === 'admin'; }
    catch (e) { adm = S.role === 'admin'; }
    return adm && S.tab.admin === 'inicio';
  }

  var api104 = { stats: STATS104, huellaTxt104: huellaTxt104,
    esInicioDueno104: esInicioDueno104,
    setActivo: function (v) { activo104 = !!v; } };
  if (typeof window !== 'undefined') window.B104 = api104;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api104;
    if (typeof document === 'undefined') return;
  }
  if (typeof document === 'undefined') return;

  function enInicio104() {
    return activo104 && esInicioDueno104(typeof S !== 'undefined' ? S : null,
      typeof adm92 === 'function' ? adm92 : null);
  }
  function huellaAvisos104() {
    try { return huellaTxt104(typeof avisos === 'function' ? avisos() : []); }
    catch (e) { return 'err'; }
  }
  function huellaNombres104() {
    try {
      var partes = [];
      [['cli'], ['veh'], ['choferes'], ['bienes']].forEach(function (k) {
        (S[k[0]] || []).forEach(function (x) { partes.push(k[0] + ':' + x.id + ':' + (x.n || '')); });
      });
      return huellaTxt104(partes);
    } catch (e) { return 'err'; }
  }

  /* ---------- 1) tarjetas muertas de Inicio dueño: no generarlas ---------- */
  ['avisosHTML', 'hoyHTML', 'hoyTocaHTML', 'lunesHTML', 'cobrarHoyCard'].forEach(function (n) {
    try {
      if (typeof window[n] !== 'function') return;
      var orig = window[n];
      window[n] = function () {
        /* lunesHTML(true) es Estadísticas: solo se salta la llamada sin argumentos de Inicio */
        if (enInicio104() && (n === 'avisosHTML' || arguments.length === 0)) {
          STATS104.muertasSaltadas++;
          return '';
        }
        return orig.apply(this, arguments);
      };
    } catch (e) {}
  });

  /* ---------- 2) tabCuenta con caché por huella ---------- */
  if (typeof tabCuenta === 'function') {
    var tabCuentaOrig104 = tabCuenta, sigTab104 = null, valTab104 = null;
    tabCuenta = function () {
      /* en chofer tabCuenta ya regresa vacío: no calcular huella de avisos */
      if (!activo104 || (typeof S !== 'undefined' && S.role !== 'admin')) return tabCuentaOrig104.apply(this, arguments);
      try {
        var k = huellaAvisos104() + '|' + huellaTxt104(claves104(S.avPos)) + '|' +
          huellaNombres104() + '|' + S.role + '|' + (S.tab && S.tab[S.role]) + '|' +
          S.chofHoy + '|' + (S.encOn ? 1 : 0);
        if (k === sigTab104 && valTab104) {
          STATS104.tabHit++;
          return { C: Object.assign({}, valTab104.C), U: Object.assign({}, valTab104.U) };
        }
        STATS104.tabMiss++;
        var v = tabCuentaOrig104.apply(this, arguments);
        sigTab104 = k;
        valTab104 = { C: Object.assign({}, v.C), U: Object.assign({}, v.U) };
        return v;
      } catch (e) { return tabCuentaOrig104.apply(this, arguments); }
    };
  }

  /* ---------- 3) c30Items: una vez por dibujo ---------- */
  if (typeof c30Items === 'function') {
    var c30Orig104 = c30Items, sigC30104 = null, valC30104 = null;
    c30Items = function () {
      /* el Centro de pendientes es del dueño: en chofer pasa tal cual */
      if (!activo104 || (typeof S !== 'undefined' && S.role !== 'admin')) return c30Orig104.apply(this, arguments);
      try {
        var k = typeof B103 !== 'undefined' && B103.turno ? B103.turno() : 0;
        if (k && k === sigC30104 && valC30104) {
          STATS104.c30Hit++;
          return valC30104.slice();
        }
        STATS104.c30Miss++;
        var v = c30Orig104.apply(this, arguments);
        sigC30104 = k; valC30104 = k ? v.slice() : null;
        return v.slice();
      } catch (e) { return c30Orig104.apply(this, arguments); }
    };
  }
})();
