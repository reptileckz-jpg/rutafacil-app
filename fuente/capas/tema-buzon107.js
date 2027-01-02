/* ===================== TEMA · Buzón 107 (30 dic 2026) =====================
   Lo que faltaba de la auditoría administrador buzon106:
   1) Siguiente bajo la barra: los asistentes del chofer son en línea en
      main (.wz-nav sticky bottom:10px z5) y la nav flotante fija (16→84px,
      z25) los tapa. Se sube .wz-nav a 92px y la nav se oculta en overlays.
   2) Vehículo Tornado/NP300: ping-pong vehAuto90 (pone Tornado) vs
      vehRepHTML (fuerza NP300 asignada). Se crea S.vehOtro124 cuando el
      asignado está ocupado y hay libre real: una sola fuente de verdad.
   3) Pendientes gigantes: Hoy ordenado hoy-primero y sin doble conteo;
      pnd86 por tramos de 5 (+20) con urgentes en el encabezado; tarjetas
      de cierres viejos en Rutas colapsadas a la primera + «ver los otros».
   4) Cinco «cierres» con nombre claro y taras = «cajas vacías» (solo texto
      visible en lista blanca; nunca strings de aviso ni historial).
   5) Duplicados: ☰ sin Bienes/Ajustes para el dueño, dos cerrar sesión
      renombrados, Lo que pasó hoy solo en Inicio, Reglas de cobranza,
      Pedidos (sin WhatsApp en el nombre), datos que faltan mínimo en Cargas.
   6) Ventanita chofer: un solo punto normaliza mapaEmbebidoMostrar
      (buzon102 y 106 ya no se pisan ni cortan el título).
   7) Cobro con motivo: extra negativo re-volteado a bonoB87 en cada render
      y en pointerdown (un render lo regresaba a «bono» sin motivo).
   8) Foto de regreso: red de seguridad del primer disparo y Enviar sin foto
      regresa al paso Cajas, no a Fotos.
   Cifra de ganancia: ver buzon108 (una sola cuenta).
   Va después de buzon106 y antes de tema-quieto-fin.js. Si la 1.0.136 ya trae B107, renombrar. */
(function () {
  var activo107 = true;
  var STATS107 = { wz: 0, veh: 0, tramos: 0, atr: 0, renombres: 0, duplicados: 0,
    mapa: 0, cobroFlip: 0, foto: 0 };
  var vis107 = {};       /* tab -> cuántos pendientes visibles */
  var tabAnt107 = null;
  var atrAbierto107 = false;
  var tiro107 = 0;

  /* ---------- helpers puros (arnés) ---------- */
  function chunk107(total, visibles) {
    total = Math.max(0, total | 0);
    var v = Math.min(total, Math.max(0, visibles | 0));
    return { visibles: v, quedan: total - v,
      siguiente: Math.min(total, v + 20) };
  }
  function esUrgente107(txt) { return /^URGENTE/i.test(String(txt || '')); }
  function rango107(a) {
    /* urgente de hoy primero; usa rangoAviso93 si existe */
    try {
      if (typeof rangoAviso93 === 'function') {
        var hoyT = ''; try { hoyT = fCorta91(iso(TODAY)); } catch (e) {}
        var tx = String((a && (a.t || a.txt || a.x)) || (typeof a === 'string' ? a : '') || '');
        return rangoAviso93((a && a.u && !/URGENTE/i.test(tx) ? 'URGENTE ' : '') + tx, hoyT);
      }
    } catch (e) {}
    var t = String((a && (a.t || a.txt || a.x)) || a || '');
    var u = !!(a && a.u) || esUrgente107(t);
    var hoy = false;
    try { hoy = /hoy/i.test(t); } catch (e) {}
    return u ? (hoy ? 0 : 1) : 2;
  }
  function ordenaHoy107(lista) {
    return (lista || []).map(function (a, i) { return { a: a, i: i, r: rango107(a) }; })
      .sort(function (x, y) { return x.r - y.r || x.i - y.i; })
      .map(function (x) { return x.a; });
  }
  var RENOMBRES107 = [
    [/^Cierre de caja$/, 'Contar la caja'],
    [/^Corte de venta local$/, 'Corte de venta'],
    [/^Cobranza$/, 'Reglas de cobranza'],
    [/^Cobranza y cajas vacías$/, 'Reglas de cobranza'],
    [/^Pedidos por WhatsApp$/, 'Pedidos'],
    [/^Bienes de la empresa$/, 'Bienes']
  ];
  function renombra107(s) {
    var t = String(s == null ? '' : s);
    for (var i = 0; i < RENOMBRES107.length; i++) {
      if (RENOMBRES107[i][0].test(t.trim())) return RENOMBRES107[i][1];
    }
    t = t.replace(/Recibir el cierre de /g, 'Recibir al chofer: ')
         .replace(/Recibir su cierre/g, 'Recibir al chofer')
         .replace(/falta recibir el cierre de /g, 'falta recibir al chofer: ');
    return t;
  }
  function cajasVacias107(s) {
    return String(s == null ? '' : s)
      .replace(/taras vacías/gi, 'cajas vacías')
      .replace(/Buró de taras/gi, 'Cajas vacías que pueden deber')
      .replace(/Taras \(cajas vacías\)/gi, 'Cajas vacías')
      .replace(/Cajas vacías y taras/gi, 'Cajas vacías')
      .replace(/Taras que te debe/gi, 'Cajas vacías que te debe')
      .replace(/ya te debe (\d+) taras/gi, 'ya te debe $1 cajas vacías')
      .replace(/10 por resolver: taras,/gi, '10 por resolver: cajas vacías,');
  }

  /* ---------- 1) Siguiente sobre la barra flotante ---------- */
  try {
    var st = document.createElement('style');
    st.id = 'b107css';
    st.textContent = [
      'html.fnav165 .wz-nav{bottom:calc(92px + env(safe-area-inset-bottom,0px))!important;z-index:6}',
      '.wz-nav{bottom:calc(92px + env(safe-area-inset-bottom,0px))!important;z-index:6}',
      'body:has(#wzov,#rcov,#cmov,#cxov,#faov,#blov,#eqov) nav.floating-nav{display:none!important}',
      '[data-x="mapa106t"]{padding:2px 2px 8px}',
      '.pn107mas{width:100%;min-height:52px;margin-top:8px;font-size:16px}'
    ].join('\n');
    (document.head || document.documentElement).appendChild(st);
    STATS107.wz = 1;
  } catch (e) {}

  /* ---------- 6) ventanita: un solo punto normaliza el plugin ---------- */
  try {
    var n107 = window.Capacitor && window.Capacitor.Plugins &&
      window.Capacitor.Plugins.RutaNativa;
    if (n107 && n107.mapaEmbebidoMostrar && !n107.mapaEmbebidoMostrar._pn107) {
      var origMostrar107 = n107.mapaEmbebidoMostrar.bind(n107);
      var ultima107 = '';
      n107.mapaEmbebidoMostrar = function (o) {
        try {
          var el = document.querySelector('[data-vivo="' + o.id + '"]');
          if (el && typeof S !== 'undefined' && S.role === 'rep' && S.tab &&
              S.tab.rep === 'ruta' && S.salida && S.salida.ok) {
            var card = el.closest('.card');
            if (card && !card.querySelector('[data-x="mapa106t"]')) {
              return Promise.resolve(); /* llamada de 102 antes del título */
            }
            var r = el.getBoundingClientRect();
            var head = document.querySelector('header.top') ||
              document.querySelector('header');
            var gan = document.getElementById('gan117');
            var nav = document.querySelector('nav.floating-nav') ||
              document.querySelector('nav');
            var clipA = Math.max(0, head ? head.getBoundingClientRect().bottom : 0,
              (gan && gan.offsetWidth && gan.getBoundingClientRect().top < r.bottom)
                ? gan.getBoundingClientRect().bottom : 0);
            o = Object.assign({}, o, { x: r.left, y: r.top, w: r.width, h: r.height,
              scrollY: window.scrollY || 0, clipArriba: clipA,
              clipAbajo: nav ? nav.getBoundingClientRect().top : innerHeight });
            var f = [o.id, Math.round(o.x), Math.round(o.y + o.scrollY),
              Math.round(o.w), Math.round(o.h), Math.round(o.clipArriba),
              Math.round(o.clipAbajo), o.json].join('|');
            if (f === ultima107) return Promise.resolve();
            ultima107 = f; STATS107.mapa++;
          }
        } catch (e) {}
        return origMostrar107(o);
      };
      n107.mapaEmbebidoMostrar._pn107 = true;
      if (n107.mapaEmbebidoOcultar && !n107.mapaEmbebidoOcultar._pn107) {
        var origOcultar107 = n107.mapaEmbebidoOcultar.bind(n107);
        n107.mapaEmbebidoOcultar = function () {
          ultima107 = '';
          return origOcultar107.apply(null, arguments);
        };
        n107.mapaEmbebidoOcultar._pn107 = true;
      }
    }
  } catch (e) {}

  /* ---------- 3a) Hoy: hoy primero (c30Items ordenado en copia) ---------- */
  try {
    if (typeof c30Items === 'function' && !c30Items._pn107) {
      var _c30 = c30Items;
      c30Items = function () {
        var r = _c30.apply(this, arguments);
        try { return Array.isArray(r) ? ordenaHoy107(r) : r; }
        catch (e) { return r; }
      };
      c30Items._pn107 = true;
    }
  } catch (e) {}

  /* ---------- 7) cobro: extra negativo siempre con motivo ---------- */
  function flip107(b) {
    if (!b || !b.dataset || !b.dataset.id) return;
    var inp = document.getElementById('bn_' + b.dataset.id);
    if (!inp) return;
    var neg = /^\s*-/.test(String(inp.value || '')) || parseFloat(inp.value) < 0;
    if (b.dataset.act === 'bono' && neg) { b.dataset.act = 'bonoB87'; STATS107.cobroFlip++; }
    else if (b.dataset.act === 'bonoB87' && !neg) b.dataset.act = 'bono';
  }
  try {
    window.addEventListener('pointerdown', function (e) {
      var b = e.target && e.target.closest &&
        e.target.closest('[data-act="bono"],[data-act="bonoB87"]');
      if (b) flip107(b);
    }, true);
  } catch (e) {}

  /* ---------- 8) foto de regreso: primer disparo que sí queda ---------- */
  function regVisto107() {
    try {
      var R = window.B98 && B98.REG98 && B98.REG98();
      if (R && R.regVisto === undefined) R.regVisto = null;
    } catch (e) {}
  }
  function entrega107(f) {
    if (!f || f._pn107 || typeof S === 'undefined' || !S.cierre || S.cierre.sent) return;
    f._pn107 = 1;
    var fr = new FileReader();
    fr.onerror = function () {
      try { toast('No se pudo leer la foto. Tómala otra vez.'); } catch (e) {}
    };
    fr.onload = function () {
      var im = new Image();
      im.onerror = function () {
        try { toast('Esa foto no se pudo guardar. Tómala otra vez.'); } catch (e) {}
      };
      im.onload = function () {
        try {
          var m = (typeof FOTO_PX119 !== 'undefined' ? FOTO_PX119 : 480);
          var r = Math.min(1, m / Math.max(im.width, im.height));
          var cv = document.createElement('canvas');
          cv.width = Math.round(im.width * r);
          cv.height = Math.round(im.height * r);
          cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
          S.cierre.fotoReg = cv.toDataURL('image/jpeg',
            typeof FOTO_Q119 !== 'undefined' ? FOTO_Q119 : 0.7);
          S.cierre.fotoRegNo92 = null;
          regVisto107(); STATS107.foto++;
          try { toast('Foto guardada'); } catch (e) {}
          try { render(); } catch (e) {}
        } catch (e) { im.onerror(); }
      };
      im.src = fr.result;
    };
    fr.readAsDataURL(f);
  }
  try {
    window.addEventListener('change', function (e) {
      var t = e.target;
      if (!t || !t.dataset || !t.dataset.regf || !t.files || !t.files[0]) return;
      tiro107 = Date.now();
      var f = t.files[0];
      setTimeout(function () {
        try {
          if (S.cierre && !S.cierre.sent && !S.cierre.fotoReg &&
              !S.cierre.fotoRegNo92) entrega107(f);
        } catch (er) {}
      }, 2500);
    }, true);
    if (typeof cam73Tira === 'function' && !cam73Tira._pn107) {
      var _tira107 = cam73Tira;
      cam73Tira = function () {
        var inp = null;
        try { inp = (typeof CAM73 !== 'undefined' && CAM73.inp) || null; } catch (e) {}
        var r = _tira107.apply(this, arguments);
        if (inp && inp.dataset && inp.dataset.regf) {
          tiro107 = Date.now();
          var intentos = 0;
          var iv = setInterval(function () {
            intentos++;
            try {
              if (!S.cierre || S.cierre.fotoReg || S.cierre.fotoRegNo92) {
                clearInterval(iv); return;
              }
              if (inp.files && inp.files[0] && !inp.isConnected) {
                clearInterval(iv); entrega107(inp.files[0]);
              } else if (intentos > 100) clearInterval(iv);
            } catch (er) { clearInterval(iv); }
          }, 150);
        }
        return r;
      };
      cam73Tira._pn107 = true;
    }
    /* Enviar sin foto: regresar al paso Cajas (3), donde vive la foto */
    window.addEventListener('click', function (e) {
      var b = e.target && e.target.closest && e.target.closest('[data-act="enviar"]');
      if (!b || typeof S === 'undefined' || S.role !== 'rep' || !S.cierre ||
          S.cierre.sent || S.cierre.fotoReg || S.cierre.fotoRegNo92) return;
      try {
        if (typeof regAlgo !== 'function' || !regAlgo(cierreRes())) return;
      } catch (er) { return; }
      e.preventDefault(); e.stopImmediatePropagation();
      S.modal = null; S.cierreP = 3; window._faltaSel = '#regFb';
      try { toast('Falta la foto de lo que regresas en el camión'); } catch (er) {}
      try { render(); } catch (er) {}
    }, true);
  } catch (e) {}

  /* ---------- clicks propios: tramos de pendientes ---------- */
  try {
    document.addEventListener('click', function (e) {
      var b = e.target && e.target.closest &&
        e.target.closest('[data-act="pn107mas"],[data-act="atr107mas"]');
      if (!b) return;
      e.preventDefault(); e.stopImmediatePropagation();
      if (b.dataset.act === 'pn107mas') {
        var t = (typeof S !== 'undefined' && S.tab && S.tab.admin) || 'inicio';
        vis107[t] = (vis107[t] || 5) + 20;
      } else {
        atrAbierto107 = true;
      }
      try { render(); } catch (er) {}
    }, true);
  } catch (e) {}

  /* ---------- post-render: pendientes, renombres, duplicados ---------- */
  function txt107(el, nuevo) {
    if (el && el.textContent !== nuevo) { el.textContent = nuevo; STATS107.renombres++; }
  }
  function pendientes107() {
    var main = document.querySelector('main');
    if (!main || typeof S === 'undefined' || S.role !== 'admin') return;
    var tab = (S.tab && S.tab.admin) || '';
    if (tab !== tabAnt107) { vis107[tab] = 5; atrAbierto107 = false; tabAnt107 = tab; }

    /* Hoy sin doble conteo: el total vive en el botón Atender */
    main.querySelectorAll('[data-x="hoy92"] .row .lbl, .card .row .lbl').forEach(function (l) {
      if (/^\d+ urgentes · \d+ pendientes$/.test((l.textContent || '').trim())) {
        txt107(l, 'empieza por estos');
      }
    });
    /* pnd86 por tramos */
    var c = main.querySelector('[data-x="pnd86"]');
    if (c) {
      var items = [].slice.call(c.querySelectorAll('.it88, button.it'));
      if (items.length) {
        var urg = 0;
        items.forEach(function (it) {
          var k = '';
          var bb = it.querySelector('[data-k]');
          if (bb) { try { k = decodeURIComponent(bb.dataset.k || ''); } catch (e) {} }
          if (esUrgente107(k) || /URGENTE/.test(it.textContent || '')) urg++;
        });
        var hd = c.querySelector('.hd92');
        if (hd && !hd.dataset.v107) {
          var abierto = !c.classList.contains('cerr92');
          hd.innerHTML = '🔔 ' + (urg ? urg + (urg === 1 ? ' urgente · ' : ' urgentes · ') : '') + items.length +
            (items.length === 1 ? ' pendiente' : ' pendientes') + ' en total<span class="go">' +
            (abierto ? 'cerrar ▲' : 'ver ›') + '</span>';
          hd.dataset.v107 = '1';
        }
        var visibles = vis107[tab] || 5;
        /* si llegó desde el numerito a un oculto, expandir hasta incluirlo */
        items.forEach(function (it, i) {
          if (it.querySelector('.avfoco') || it.classList.contains('avfoco')) {
            if (i + 1 > visibles) visibles = i + 1;
          }
        });
        vis107[tab] = visibles;
        var ch = chunk107(items.length, visibles);
        items.forEach(function (it, i) {
          it.style.display = i < ch.visibles ? '' : 'none';
        });
        var viejo = c.querySelector('[data-act="pn73mas"]');
        if (viejo) viejo.remove();
        var mio = c.querySelector('[data-act="pn107mas"]');
        if (ch.quedan > 0) {
          if (!mio) {
            mio = document.createElement('button');
            mio.className = 'btn sm sec pn107mas';
            mio.dataset.act = 'pn107mas';
            c.appendChild(mio);
          }
          mio.textContent = 'Ver 20 más · quedan ' + ch.quedan;
          mio.style.display = c.classList.contains('cerr92') ? 'none' : '';
          STATS107.tramos++;
        } else if (mio) mio.remove();
      }
    }

    /* Rutas: cierres viejos colapsados a la primera */
    var atrs = [].slice.call(main.querySelectorAll('[data-x="atr93c"]'));
    if (atrs.length > 1) {
      atrs.forEach(function (a, i) {
        a.style.display = (i === 0 || atrAbierto107) ? '' : 'none';
      });
      var btn = main.querySelector('[data-act="atr107mas"]');
      if (!atrAbierto107) {
        if (!btn) {
          btn = document.createElement('button');
          btn.className = 'btn sm sec pn107mas';
          btn.dataset.act = 'atr107mas';
          atrs[0].after(btn);
        }
        btn.textContent = 'Ver los otros ' + (atrs.length - 1) + ' por recibir';
        STATS107.atr++;
      } else if (btn) btn.remove();
    }
  }

  function renombres107() {
    var main = document.querySelector('main');
    if (!main) return;
    /* títulos y botones en lista blanca */
    main.querySelectorAll('h1,h2,b,summary,button').forEach(function (el) {
      if (el.closest('[data-x="pnd86"]')) return; /* avisos: llave, no tocar */
      var t = (el.textContent || '').trim();
      if (!t || t.length > 90) return;
      var n = renombra107(t);
      if (n !== t && el.children.length === 0) txt107(el, n);
      else if (n !== t) {
        for (var j = 0; j < el.childNodes.length; j++) {
          var nd = el.childNodes[j];
          if (nd.nodeType === 3 && nd.nodeValue.trim()) {
            nd.nodeValue = ' ' + n; STATS107.renombres++; break;
          }
        }
      }
    });
    main.querySelectorAll('[data-act="rcabre"],[data-act="atr93"],' +
      '[data-act="verruta"][data-ir="cierreadm"]').forEach(function (b) {
      var t = (b.textContent || '').trim();
      var n = renombra107(t);
      if (n !== t) txt107(b, n);
    });
    var corte = main.querySelector('[data-act="vlcorterec"]');
    if (corte) txt107(corte, 'Registrar corte de venta');
    /* taras -> cajas vacías solo en tarjetas/resúmenes, no en avisos */
    main.querySelectorAll('.card b,.card summary,.card label,.card .lbl,.card .chip').forEach(function (el) {
      if (el.closest('[data-x="pnd86"]')) return;
      var t = el.textContent || '';
      if (!/taras/i.test(t) || t.length > 160) return;
      var n = cajasVacias107(t);
      if (n !== t && el.children.length === 0) txt107(el, n);
    });
    document.querySelectorAll('details[data-k="cobcfg"] summary,' +
      'details[data-k="ajcob"] summary,details[data-k="aj72tar"] summary')
      .forEach(function (s) {
        var t = (s.textContent || '').trim();
        var n = renombra107(cajasVacias107(t));
        if (n !== t) txt107(s, n);
      });
    var pw = main.querySelector('.pw40 .tt');
    if (pw) txt107(pw, 'Pedidos');
    var pwb = main.querySelector('[data-act="pwabre"]');
    if (pwb && /WhatsApp|pedido/i.test(pwb.textContent || '')) {
      txt107(pwb, '＋ Registrar pedido');
    }
  }

  function duplicados107() {
    if (typeof S === 'undefined') return;
    var main = document.querySelector('main');
    var tab = (S.tab && S.tab.admin) || '';
    /* Lo que pasó hoy: solo en Inicio */
    if (main && S.role === 'admin' && tab === 'mas') {
      main.querySelectorAll('.card,button').forEach(function (el) {
        if (/Lo que pasó hoy/.test(el.textContent || '') &&
            (el.textContent || '').length < 120) {
          el.style.display = 'none'; STATS107.duplicados++;
        }
      });
    }
    /* Pedidos sin pendientes: fuera de Inicio */
    if (main && S.role === 'admin' && tab === 'inicio') {
      var pwc = main.querySelector('.pw40.p57');
      if (pwc && /Sin pedidos pendientes/.test(pwc.textContent || '')) {
        pwc.style.display = 'none'; STATS107.duplicados++;
      }
    }
    /* Datos que faltan: mínimo en Cargas */
    if (S.role === 'admin' && tab === 'cargas') {
      document.querySelectorAll('.dfbub').forEach(function (d) {
        var m = (d.textContent || '').match(/(\d+)/);
        if (m && (d.textContent || '').length > 12) {
          d.textContent = 'Faltan ' + m[1] + ' datos ›';
          STATS107.duplicados++;
        }
      });
    }
    /* Menú ☰ del dueño: sin duplicar Bienes/Ajustes; sesiones claras */
    var drawer = document.querySelector('.drawer');
    if (drawer && S.role === 'admin' && !S.encOn) {
      drawer.querySelectorAll('[data-act="bienesopen"],[data-act="ajopen"]')
        .forEach(function (b) { b.style.display = 'none'; STATS107.duplicados++; });
      drawer.querySelectorAll('button').forEach(function (b) {
        var t = (b.textContent || '').trim();
        if (t === 'Cerrar sesión') txt107(b, 'Cerrar sesión (PIN)');
        if (t === 'Cerrar sesión en este celular') {
          txt107(b, 'Salir de la cuenta en este celular');
        }
      });
    }
  }

  function vehiculo107() {
    /* antes de dibujar: si el asignado está ocupado y hay libre real,
       marcar «otro vehículo de hoy» para que no haya ping-pong */
    try {
      if (typeof S === 'undefined' || S.role !== 'rep' || S.chofHoy == null ||
          !S.salida || S.arOn) return;
      if (S.salida.ok) { if (S.vh90) S.vh90 = ''; return; }
      if (typeof vehUso90 !== 'function' || typeof vehLibres !== 'function') return;
      var ch = +S.chofHoy;
      var asig = (S.vehAsig || {})[ch];
      var otro = S.vehOtro124;
      var yaOtro = otro && +otro.ch === ch &&
        typeof iso === 'function' && otro.d === iso(TODAY);
      /* aviso viejo de otra vuelta: si el vehículo puesto está libre y no
         hay cambio de hoy, el texto «te tocó otro» ya no es verdad */
      if (S.vh90 && !yaOtro && S.vehHoy != null &&
          vehUso90(+S.vehHoy, ch) == null &&
          (asig == null || asig === '' || +S.vehHoy === +asig)) {
        S.vh90 = '';
      }
      if (asig != null && asig !== '' && !yaOtro && vehUso90(+asig, ch) != null) {
        var libre = vehLibres(ch).filter(function (v) {
          return vehUso90(v.id, ch) == null;
        })[0];
        if (libre) {
          S.vehOtro124 = { ch: ch, d: iso(TODAY), de: asig };
          STATS107.veh++;
        }
      }
    } catch (e) {}
  }

  if (typeof render === 'function') {
    var _rd107 = render;
    render = function () {
      if (activo107) {
        try { vehiculo107(); } catch (e) {}
        try {
          if (tiro107 && Date.now() - tiro107 < 60000 &&
              S.cierre && S.cierre.fotoReg) regVisto107();
        } catch (e) {}
      }
      var r = _rd107.apply(this, arguments);
      if (activo107) {
        try {
          pendientes107(); renombres107(); duplicados107();
          document.querySelectorAll('[data-act="bono"],[data-act="bonoB87"]')
            .forEach(flip107);
        } catch (e) {}
        if (typeof requestAnimationFrame === 'function') {
          requestAnimationFrame(function () {
            try { pendientes107(); } catch (e) {}
          });
        }
      }
      return r;
    };
  }

  var B107 = { chunk107: chunk107, ordenaHoy107: ordenaHoy107,
    renombra107: renombra107, cajasVacias107: cajasVacias107,
    esUrgente107: esUrgente107, flip107: flip107,
    stats107: function () { return STATS107; },
    setActivo: function (v) { activo107 = !!v; } };
  if (typeof window !== 'undefined') window.B107 = B107;
  if (typeof module !== 'undefined' && module.exports) module.exports = B107;
})();
