/* ===================== TEMA · Buzón 99: textos absurdos, pestañas con avisos encima y confirmación de taras (29 dic) =====================
   Ricardo: «Corrige los hallazgos menores que quedan» (corrida limpia, fuera de buzon98).
   1) TEXTOS ABSURDOS. Salía «promedio −1253 min/cliente» y un consumo que mezclaba 9 km de
      odómetro con 3,401 km de GPS (el celular en Tijuana, la bodega en Veracruz). Causas:
      minTxt/rgMin133/rgKm133 imprimían negativos tal cual; viaje160 tomaba los km de Google
      sin cotejarlos contra la ruta estimada de la app; el rendimiento km/L no tenía cordura.
      Arreglo de familia, solo presentación/estimación (no cambia cuentas de dinero): tiempo o
      km negativo/absurdo se dice «todavía no hay datos suficientes»; si los km de Google son
      desproporcionados frente a la ruta de la app (GPS lejano), el aviso de vuelta usa los km
      de la app y lo dice; rendimiento fuera de 1–40 km/L no se usa como si fuera real.
      Barrido de texto tras dibujar para la misma familia (min negativos, km/L absurdos) en
      cualquier pantalla, sin tocar montos negativos legítimos.
   2) PESTAÑAS CON AVISOS ENCIMA. La ventana de urgentes es position:fixed inset:0 z-70: tapa
      la barra de pestañas y el dueño no puede navegar sin cerrarla. Ahora la ventana se recorta
      arriba de la barra (medida en vivo), las pestañas quedan visibles y tocables, y la ventana
      dice que puede cambiar de sección y los avisos quedan en Pendientes. Avisos agrupados de
      buzon93 intactos, una ventana a la vez, diseño de la app en claro y oscuro.
   3) CONFIRMACIÓN DE TARAS. El botón tar86 registraba el saldo inicial y solo salía un toast
      corto que se pierde. Ahora queda una tarjeta visible de confirmación: antes → después,
      cuántas se registraron y el motivo, con botón «Entendido»; se queda hasta que la cierra.
      No registra dos veces (si ya cuadra, no vuelve a anotar) ni borra registros; el historial
      del ajuste se queda como estaba.
   No mueve dinero ni borra registros. Va después de buzon98, antes de tema-quieto-fin.js.
   Si la 1.0.136 ya trae buzon99/B99, renombrar. */
(function () {
  var SIN99 = 'todavía no hay datos suficientes';
  function n99(x) { var v = Number(x); return isFinite(v) ? v : NaN; }
  function minOk99(m) { m = n99(m); return m >= 0 && m <= 2880; }        /* hasta 2 días */
  function kmOk99(k) { k = n99(k); return k >= 0 && k <= 2000; }
  function rendOk99(r) { r = n99(r); return r >= 1 && r <= 40; }

  /* ---------- 1a) tiempos y km: nunca negativos ni absurdos en pantalla ---------- */
  if (typeof minTxt === 'function') {
    var _minTxt99 = minTxt;
    minTxt = function (ms) {
      var m = n99(ms) / 60000;
      if (!minOk99(m)) return SIN99;
      return _minTxt99.apply(this, arguments);
    };
  }
  if (typeof rgMin133 === 'function') {
    var _rgMin99 = rgMin133;
    rgMin133 = function (m) { return minOk99(m) ? _rgMin99.apply(this, arguments) : SIN99; };
  }
  if (typeof rgKm133 === 'function') {
    var _rgKm99 = rgKm133;
    rgKm133 = function (k) { return kmOk99(k) ? _rgKm99.apply(this, arguments) : SIN99; };
  }

  /* ---------- 1b) aviso de vuelta: km de Google desproporcionados = GPS lejano, manda la app ---------- */
  function viajeSano99(x, est) {
    if (!x) return x;
    var km = n99(x.km);
    if (kmOk99(km) && km <= 600) return x;
    est = n99(est);
    if (!(est > 0) || !kmOk99(est)) return null; /* sin referencia confiable: no se inventa el aviso */
    if (km <= Math.max(300, est * 4 + 100)) return x;
    var ckm = n99(x.gkm) + n99(x.dkm);
    x.km = Math.round(est); x.src = 'la app (el GPS marcaba muy lejos)';
    x.vuelta = Math.round(x.km * ckm * 100) / 100;
    x.gana = Math.round((x.cajas * x.deja - x.vuelta - x.fijo) * 100) / 100;
    if (x.deja > 0) {
      x.min = Math.ceil((x.vuelta + x.fijo) / x.deja);
      x.minG = Math.ceil((x.vuelta + x.fijo + 100) / x.deja);
      x.malo = x.cajas < x.minG;
    }
    return x;
  }
  if (typeof viaje160 === 'function') {
    var _v160_99 = viaje160;
    viaje160 = function (id) {
      var x = _v160_99.apply(this, arguments);
      if (!x || kmOk99(x.km) && x.km <= 600) return x;
      var est = null;
      try {
        var R = typeof rutaDe160 === 'function' ? rutaDe160(id) : null;
        var pend = R ? (R.stops || []).filter(function (s) { return s && !s.done; }) : [];
        if (pend.length && typeof rutaKmEstDe === 'function') est = rutaKmEstDe(pend);
      } catch (e) {}
      return viajeSano99(x, est);
    };
  }

  /* ---------- 1c) rendimiento: fuera de cordura no se presenta como real ---------- */
  if (typeof rendInfo === 'function') {
    var _rI99 = rendInfo;
    rendInfo = function (v) {
      var r = _rI99.apply(this, arguments);
      try {
        if (r && r.rend != null && !rendOk99(r.rend)) return { n: 0, rend: 0, txt: SIN99 + ' para el rendimiento', malo99: r.rend };
      } catch (e) {}
      return r;
    };
  }
  if (typeof svRend === 'function') {
    var _svR99 = svRend;
    svRend = function (v) {
      var r = _svR99.apply(this, arguments);
      try { if (r && !rendOk99(r.r)) return { r: 4, est: true }; } catch (e) {}
      return r;
    };
  }

  /* ---------- 1d) barrido de la misma familia en cualquier pantalla (solo texto) ---------- */
  function limpiaTxt99(t) {
    if (typeof t !== 'string') return t;
    var o = t;
    /* solo el signo de menos de verdad: «10-15 min» es un rango y se queda igual */
    o = o.replace(/(^|[\s(:~])[-−]\s?\d[\d,]*\s*h\s+\d+\s*min\b/g, '$1' + SIN99);
    o = o.replace(/(^|[\s(:~])[-−]\s?\d[\d,]*\s*min\b/g, '$1' + SIN99);
    o = o.replace(/(\d+(?:\.\d+)?)\s*km\/L/g, function (m, v) { return rendOk99(v) ? m : SIN99; });
    /* los porcentajes negativos («−15 % contra la semana pasada», margen en pérdida) son de verdad: no se tocan */
    return o;
  }
  function barre99() {
    try {
      if (typeof document === 'undefined' || !document.querySelectorAll) return;
      var nodos = document.querySelectorAll('main .row b, main .lbl, main .card b, main summary span');
      Array.prototype.forEach.call(nodos, function (el) {
        if (el.children && el.children.length) return;
        var t = el.textContent;
        if (!t || !/[-−]\s?\d|km\/L/.test(t)) return;
        var n = limpiaTxt99(t);
        if (n !== t) el.textContent = n;
      });
    } catch (e) {}
  }

  /* ---------- 2) ventana de urgentes sin tapar las pestañas ---------- */
  function navAlto99() {
    try {
      var navs = document.querySelectorAll('nav.floating-nav, nav.tabs'), alto = 0;
      Array.prototype.forEach.call(navs, function (nav) {
        var r = nav.getBoundingClientRect();
        if (r && r.height > 0 && r.bottom > window.innerHeight - 120) alto = Math.max(alto, Math.ceil(window.innerHeight - r.top));
      });
      return alto;
    } catch (e) { return 0; }
  }
  function avisosSinTapar99() {
    try {
      if (typeof document === 'undefined' || !document.querySelectorAll) return;
      var alto = navAlto99();
      var ovs = document.querySelectorAll('[role="dialog"][aria-label*="urgente" i], [role="dialog"][aria-label*="aviso" i]');
      Array.prototype.forEach.call(ovs, function (dlg) {
        var ov = dlg.parentElement;
        if (!ov || !ov.style) return;
        var cs = window.getComputedStyle ? getComputedStyle(ov) : null;
        if (!cs || cs.position !== 'fixed') return;
        ov.dataset.b99 = '1';
        ov.style.bottom = alto ? alto + 'px' : '0px';
        ov.style.paddingBottom = '12px';
        if (dlg.style) dlg.style.maxHeight = 'calc(100% - 8px)';
        if (!dlg.querySelector('[data-x="b99nav"]')) {
          var p = document.createElement('div');
          p.dataset.x = 'b99nav'; p.className = 'lbl';
          p.style.cssText = 'margin-top:10px;font-size:15px;text-align:center';
          p.textContent = 'Puedes cambiar de sección con la barra de abajo; los avisos quedan en Pendientes.';
          var btns = dlg.querySelector('button');
          if (btns && btns.parentElement && btns.parentElement !== dlg) dlg.insertBefore(p, btns.parentElement);
          else if (btns) dlg.insertBefore(p, btns);
          else dlg.appendChild(p);
        }
      });
    } catch (e) {}
  }

  /* ---------- 3) confirmación visible del ajuste de taras ---------- */
  var TAR99 = null; /* {antes, esp, dif, despues, cuando} hasta que el dueño toca Entendido */
  function tarasAhora99() {
    try {
      var w = cajasDonde(), esp = Math.round(cajasEsperadas());
      return { tot: Math.round(w.tot), esp: esp, dif: Math.round(w.tot) - esp };
    } catch (e) { return null; }
  }
  function tarConfPinta99() {
    try {
      if (!TAR99 || TAR99.pendiente || TAR99.despues == null || typeof document === 'undefined') return;
      var m = document.querySelector('main');
      if (!m || m.querySelector('[data-x="tar99"]')) return;
      var d = document.createElement('div');
      d.dataset.x = 'tar99'; d.className = 'card good';
      d.style.cssText = 'padding:14px;border-width:2px';
      d.innerHTML = '<b style="font-size:19px">✓ Taras ajustadas: ya cuadran</b>'
        + '<div style="font-size:16px;margin-top:6px">Antes la app contaba <b>' + TAR99.antes + '</b> y deberían ser <b>' + (TAR99.espAntes != null ? TAR99.espAntes : TAR99.esp) + '</b> ('
        + (TAR99.dif > 0 ? 'sobraban ' : 'faltaban ') + Math.abs(TAR99.dif) + ').</div>'
        + '<div style="font-size:16px;margin-top:4px">Se registraron <b>' + (TAR99.dif > 0 ? '+' : '') + TAR99.dif + ' taras</b> como saldo inicial. '
        + 'Ahora cuentan <b>' + TAR99.despues + '</b> y deberían ser <b>' + TAR99.esp + '</b>: diferencia <b>0</b>.</div>'
        + '<div class="lbl" style="margin-top:6px">Quedó anotado en el historial, sin borrar ningún registro.</div>'
        + '<button class="btn" style="margin-top:10px;min-height:54px;width:100%" data-act="tar99ok">Entendido</button>';
      m.prepend(d);
      try { d.scrollIntoView({ block: 'center' }); } catch (e2) {}
    } catch (e) {}
  }
  if (typeof window !== 'undefined' && window.addEventListener) {
    /* con la ventana de urgentes encima, la barra de abajo sí navega (el click normal
       quedaba bloqueado por el guard de avisos): se cambia de sección y los avisos
       siguen en Pendientes, sin marcarlos vistos ni mover dinero */
    window.addEventListener('click', function (e) {
      try {
        var nb = e.target.closest && e.target.closest('nav.floating-nav [data-tab], nav.tabs button[data-t]');
        if (!nb) return;
        var dlg = document.querySelector('[role="dialog"][aria-label*="urgente" i], [role="dialog"][aria-label*="aviso" i]');
        if (!dlg) return;
        var t = nb.dataset.tab || nb.dataset.t;
        if (!t || typeof S === 'undefined' || !S.tab) return;
        e.preventDefault(); e.stopImmediatePropagation();
        S.tab[S.role || 'admin'] = t;
        if (typeof render === 'function') render();
        if (window.scrollTo) window.scrollTo(0, 0);
      } catch (er) {}
    }, true);
    /* se anota el antes al tocar (pointerdown va antes del click que registra l86) */
    ['pointerdown', 'touchstart', 'mousedown'].forEach(function (ev) {
      window.addEventListener(ev, function (e) {
        try {
          var b = e.target.closest && e.target.closest('[data-act="tar86"]');
          if (!b) return;
          var a = tarasAhora99();
          if (a && a.dif !== 0) {
            TAR99 = { antes: a.tot, esp: a.esp, espAntes: a.esp, dif: a.dif, despues: null, cuando: Date.now(), pendiente: true };
            /* l86 detiene el click (stopImmediatePropagation): se vigila el después por reloj */
            var intentos = 0, vig = setInterval(function () {
              try {
                intentos++;
                var b2 = tarasAhora99();
                if (b2 && TAR99 && TAR99.pendiente && b2.dif === 0) {
                  TAR99.despues = b2.tot; TAR99.esp = b2.esp; TAR99.pendiente = false;
                  clearInterval(vig);
                  if (typeof toast === 'function') toast('✓ Taras ajustadas: ya cuadran');
                  var vieja = document.querySelector('[data-x="tar99"]'); if (vieja) vieja.remove();
                  tarConfPinta99();
                } else if (intentos > 40 || !TAR99 || !TAR99.pendiente) clearInterval(vig);
              } catch (er) { clearInterval(vig); }
            }, 150);
          }
        } catch (er) {}
      }, true);
    });
    window.addEventListener('click', function (e) {
      try {
        var ok = e.target.closest && e.target.closest('[data-act="tar99ok"]');
        if (ok) { e.preventDefault(); e.stopImmediatePropagation(); TAR99 = null; if (typeof render === 'function') render(); return; }
        var b = e.target.closest && e.target.closest('[data-act="tar86"]');
        if (!b || !TAR99 || !TAR99.pendiente) return;
        /* el registro de l86 ya corrió (su handler va antes): se lee el después y se confirma */
        setTimeout(function () {
          try {
            var a = tarasAhora99();
            if (a && TAR99) { TAR99.despues = a.tot; TAR99.esp = a.esp; TAR99.pendiente = false; }
            if (typeof toast === 'function') toast('✓ Taras ajustadas: ya cuadran');
            var vieja = document.querySelector('[data-x="tar99"]'); if (vieja) vieja.remove();
            tarConfPinta99();
          } catch (er) {}
        }, 60);
      } catch (er) {}
    }, true);
  }

  /* ---------- dibujo: barrido + avisos sin tapar + confirmación de taras ---------- */
  if (typeof render === 'function') {
    var _rd99 = render;
    render = function () {
      var r = _rd99.apply(this, arguments);
      try { barre99(); avisosSinTapar99(); tarConfPinta99(); } catch (e) {}
      return r;
    };
  }
  if (typeof setInterval === 'function' && typeof document !== 'undefined') {
    setInterval(function () { try { avisosSinTapar99(); } catch (e) {} }, 1500);
  }

  var B99 = { SIN99: SIN99, minOk99: minOk99, kmOk99: kmOk99, rendOk99: rendOk99, limpiaTxt99: limpiaTxt99, viajeSano99: viajeSano99,
    tarConf99: function () { return TAR99; }, ponTar99: function (v) { TAR99 = v; } };
  if (typeof window !== 'undefined') window.B99 = B99;
  if (typeof module !== 'undefined' && module.exports) module.exports = B99;
})();
