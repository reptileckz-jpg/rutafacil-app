/* ===================== TEMA · Buzón 103: optimización mayor del render (30 dic) =====================
   Ricardo ordenó: «Haz la optimización mayor del render».
   Medido en Redmi (1.0.102pecas, Inicio dueño, 340 avisos): render 1,040-1,212 ms;
   en un solo render cuentasRevisar se llamaba 8 veces (~316 ms) y avisos 6 veces
   (~303 ms), recalculando lo mismo con el mismo estado. Cada render además agenda
   serializar todo el estado (~2 MB) a IDB y recodificar todas las unidades de nube,
   y cada clic serializa casi todo el negocio en dataSnap() solo para detectar cambio.
   Esta capa, sin cambiar ninguna fórmula ni total:
   1) Caché POR RENDER de cuentasRevisar/avisos/hist82/pendTodos92: dentro de un mismo
      render síncrono el estado no cambia entre llamadas; se calcula una vez y se
      devuelve clon (array nuevo + ítems clonados) para que quien muta el resultado
      (buzon86 suma abonos sobre filas de hist82, avisos empuja textos) no contamine
      la siguiente llamada. Fuera de render no hay caché: cero riesgo de dato viejo.
   2) Ráfaga: el render que pide toast() se junta con el del botón que lo llamó; si el botón ya dibuja, no se
      dibuja otra vez. Los demás render corren al momento, como siempre.
   3) Compuerta de guardado/nube: guardarLuego/nbLuego no serializan en cada dibujo si no hubo toques y el último
      guardado fue hace <20 s, pero (unión) NUNCA se descarta: queda programado para cuando se cumplan los 20 s.
      Antes un cambio del GPS, de un temporizador o de una corrección automática se podía quedar sin guardar.
      Llamadas directas a guardarYa/nbEmpuja corren como hoy.
   4) (unión) dataSnap() se queda como estaba: la huella no veía banco, ajustes de caja, anulados, etc. y el
      historial dejaba de anotar esos cambios. huella103 solo se usa para la caché corta de buzon104.
   5) Listas: actDiaHTML topado a 60 con nota. Avisos urgentes/de dinero nunca se topan.
   Interruptor: B103.activo=false en runtime apaga todo; quitar la capa revierte.
   Va ANTES de tema-quieto-fin.js, que siempre es la última. */
(function () {
  var STATS103 = { renders: 0, coalescidos: 0, flushes: 0, cacheHit: 0, cacheMiss: 0,
    guardadosSaltados: 0, nubeSaltada: 0 };
  var activo103 = true;

  function clon103(v) {
    if (Array.isArray(v)) return v.map(function (x) {
      return (x && typeof x === 'object') ? Object.assign({}, x) : x;
    });
    if (v && typeof v === 'object') return Object.assign({}, v);
    return v;
  }
  /* huella numérica barata: largos + sumas a centavo, sin strings grandes */
  function huella103(S) {
    if (!S) return '0';
    var h = 2166136261 >>> 0;
    function mix(n) { h ^= (n | 0); h = Math.imul(h, 16777619) >>> 0; }
    function num(x) { return Math.round((+x || 0) * 100); }
    function arr(a, f) {
      a = a || []; mix(a.length);
      for (var i = 0; i < a.length; i++) { var v = f ? f(a[i]) : 0; mix(v); }
    }
    arr(S.cli, function (c) { return num(c.cred) + num(c.vac) * 7 + (c.arch ? 1 : 0); });
    arr(S.log, function (l) { return num(l.total) + num(l.pago) * 3 + num(l.abono) * 5 + num(l.R) * 11 + num(l.M) * 13; });
    arr(S.cargas, function (c) { return num(c.pag) + num(c.kgR) + num(c.kgM) * 3; });
    arr(S.gastos, function (g) { return num(g.m); });
    arr(S.cobros, function (c) { return num(c.m); });
    arr(S.faltantes, function (f) { return num(f.m) + (f.pend ? 1 : 0); });
    arr(S.pagosSueldo, function (p) { return num(p.m); });
    arr(S.adelantos, function (a) { return num(a.m); });
    arr(S.mermas, function (m) { return num(m.valor) + num(m.R) + num(m.M); });
    arr(S.cajasMov, function (c) { return num(c.n || c.m); });
    arr(S.corrs, function () { return 1; });
    arr(S.bonos, function (b) { return num(b.m); });
    arr(S.recs, function (r) { return num(r.total); });
    arr(S.provPag, function (p) { return num(p.m); });
    arr(S.cambios, function (c) { return num(c.R) + num(c.M); });
    arr(S.bancoMov, function (b) { return num(b.m) + num(b.pend79); });
    arr(S.cajaAj86, function (b) { return num(b.m); });
    arr(S.cajaCierres, function (b) { return num(b.dif); });
    arr(S.anulados); arr(S.prov, function (p) { return num(p.tot) + num(p.ab) * 3; });
    if (S.inv) { mix(num(S.inv.verdes)); mix(num(S.inv.maduras)); mix(num(S.inv.vacias)); mix(num(S.inv.reparto)); }
    if (S.precio) { mix(num(S.precio.R)); mix(num(S.precio.M)); }
    mix(S.cierre && S.cierre.sent ? 1 : 0);
    mix(S.salida && S.salida.ok ? 1 : 0);
    mix((S.hist || []).length);
    return 'h' + h.toString(36);
  }
  /* decisión pura (arnés): ¿se puede saltar el guardado agendado? */
  function saltaGuarda103(sucio, ultimoMs, ahoraMs) {
    if (sucio) return false;
    if (!ultimoMs) return false;
    return (ahoraMs - ultimoMs) < 20000;
  }

  var api103 = { stats: STATS103, clon103: clon103, huella103: huella103,
    saltaGuarda103: saltaGuarda103,
    setActivo: function (v) { activo103 = !!v; } };
  if (typeof window !== 'undefined') window.B103 = api103;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api103;
    if (typeof document === 'undefined') return;
  }
  if (typeof document === 'undefined') return;

  /* ---------- CSS listas largas (nunca el mapa/ventanita) ---------- */
  /* ---------- 1+2) caché por render + coalescencia de ráfaga ---------- */
  var vuelta103 = 0, enRender103 = 0, pendiente103 = false, flushProg103 = false, enFlush103 = false;
  var cache103 = null;
  function memo103(nombre, fn) {
    if (typeof fn !== 'function') return fn;
    return function () {
      if (!activo103 || !cache103) return fn.apply(this, arguments);
      var k = nombre + '|' + Array.prototype.join.call(arguments, ',');
      if (Object.prototype.hasOwnProperty.call(cache103, k)) {
        STATS103.cacheHit++;
        return clon103(cache103[k]);
      }
      STATS103.cacheMiss++;
      var v = fn.apply(this, arguments);
      cache103[k] = clon103(v);
      return v;
    };
  }
  ['cuentasRevisar', 'avisos', 'hist82', 'pendTodos92'].forEach(function (n) {
    try { if (typeof window[n] === 'function') window[n] = memo103(n, window[n]); } catch (e) {}
  });

  function flush103() {
    flushProg103 = false;
    if (!pendiente103) return;
    pendiente103 = false;
    STATS103.flushes++;
    enFlush103 = true;
    try { render(); } finally { enFlush103 = false; } /* la cadena completa: también lo que dibujan las capas de después */
  }
  var renderOrig103 = (typeof render === 'function') ? render : null;
  function render103Real() {
    if (!enRender103) vuelta103++;
    enRender103++;
    var cachePrev = cache103;
    if (!cache103) cache103 = {};
    try { return renderOrig103.apply(this, arguments); }
    finally {
      enRender103--;
      if (enRender103 === 0) cache103 = cachePrev;
    }
  }
  /* número del dibujo en curso (0 = no se está dibujando): buzon104 solo reusa cuentas dentro del mismo dibujo */
  api103.turno = function () { return enRender103 > 0 ? vuelta103 : 0; };
  function apagado103() { return !activo103 || (window.__pnTest && !window.__b103si); }
  if (renderOrig103) {
    render = function () {
      if (apagado103()) return renderOrig103.apply(this, arguments);
      STATS103.renders++;
      pendiente103 = false; /* este dibujo ya trae lo que pidió el aviso */
      return render103Real.apply(this, arguments);
    };
    /* toast: su render se junta con el del botón que lo llamó */
    if (typeof toast === 'function') {
      var toastOrig103 = toast;
      toast = function () {
        var rootVacio = false;
        try { var r = document.getElementById('root'); rootVacio = !r || !r.innerHTML; } catch (e) {}
        if (apagado103() || rootVacio || enFlush103 || enRender103 > 0) return toastOrig103.apply(this, arguments);
        var real = render;
        render = function () {
          pendiente103 = true; STATS103.coalescidos++;
          if (flushProg103) return;
          flushProg103 = true;
          if (typeof queueMicrotask === 'function') queueMicrotask(flush103);
          else setTimeout(flush103, 0);
        };
        try { return toastOrig103.apply(this, arguments); }
        finally { render = real; }
      };
    }
  }

  /* ---------- 3) compuerta de guardado / nube ---------- */
  var sucio103 = true, ultimoGuarda103 = 0, ultimoNube103 = 0, espG103 = 0, espN103 = 0;
  function marcaSucio103() { sucio103 = true; }
  try {
    document.addEventListener('click', function (e) {
      if (e.target && e.target.closest && e.target.closest('[data-act]')) marcaSucio103();
    }, true);
    document.addEventListener('change', marcaSucio103, true);
    document.addEventListener('input', marcaSucio103, true);
  } catch (e) {}
  if (typeof nbAplica === 'function') {
    var nbAplicaOrig103 = nbAplica;
    nbAplica = function () {
      var r = nbAplicaOrig103.apply(this, arguments);
      if (r) marcaSucio103();
      return r;
    };
  }
  if (typeof guardarYa === 'function') {
    var guardarYaOrig103 = guardarYa;
    guardarYa = function () {
      var r = guardarYaOrig103.apply(this, arguments);
      ultimoGuarda103 = Date.now(); sucio103 = false;
      return r;
    };
  }
  if (typeof guardarLuego === 'function') {
    var guardarLuegoOrig103 = guardarLuego;
    guardarLuego = function () {
      if (activo103 && saltaGuarda103(sucio103, ultimoGuarda103, Date.now())) {
        STATS103.guardadosSaltados++;
        if (!espG103) espG103 = setTimeout(function () { espG103 = 0; guardarLuegoOrig103(); }, 20000 - (Date.now() - ultimoGuarda103));
        return;
      }
      return guardarLuegoOrig103.apply(this, arguments);
    };
  }
  if (typeof nbEmpuja === 'function') {
    var nbEmpujaOrig103 = nbEmpuja;
    nbEmpuja = function () {
      var r = nbEmpujaOrig103.apply(this, arguments);
      ultimoNube103 = Date.now();
      return r;
    };
  }
  if (typeof nbLuego === 'function') {
    var nbLuegoOrig103 = nbLuego;
    nbLuego = function () {
      if (activo103 && saltaGuarda103(sucio103, ultimoNube103, Date.now())) {
        STATS103.nubeSaltada++;
        if (!espN103) espN103 = setTimeout(function () { espN103 = 0; nbLuegoOrig103(); }, 20000 - (Date.now() - ultimoNube103));
        return;
      }
      return nbLuegoOrig103.apply(this, arguments);
    };
  }

  /* ---------- 5) actividad del día topada (avisos urgentes nunca se topan) ---------- */
  if (typeof actDiaHTML === 'function') {
    var actDiaOrig103 = actDiaHTML;
    actDiaHTML = function (f, ch, tit) {
      var h = actDiaOrig103.apply(this, arguments);
      if (!activo103 || !h) return h;
      try {
        var partes = h.split('<div class="actl">');
        if (partes.length <= 61) return h;
        var quedan = partes.length - 61;
        return partes.slice(0, 61).join('<div class="actl">') +
          '<div class="lbl" style="margin-top:6px">…y ' + quedan +
          ' más de ese día (siguen en el historial).</div></div>';
      } catch (e) { return h; }
    };
  }
})();
