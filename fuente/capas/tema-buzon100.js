/* ===================== TEMA · Buzón 100: uso real del dueño repartiendo (29 dic, 20:07) =====================
   Ricardo salió manualmente a repartir con el celular del dueño y reportó: «mucho que pulir…
   hay muchos textos que no se ven bien, no funciona en modo oscuro, el mapa de google no se
   ve, todo mal». Después precisó en vivo: «8 CAJ / AS» partido a media palabra en Ruta del
   administrador, el mapa invisible en esa misma pantalla, y «Salir a repartir» en claro pese
   a oscuro con textos casi invisibles («toda esa interfaz sale asi»). También: «la siento muy
   lenta, sospecho que lo provoca el mapa de google que falla».
   Causas raíz encontradas (familia completa, no parche por pantalla):
   1) FLUJOS POR PASOS EN CLARO FIJO. l66 pinta #wzov (Salir a repartir / asistente genérico),
      :is(#rcov,#cmov,#cxov,#faov,#blov,#eqov), #pinov y .veh43 con fondos claros fijos
      (#F1F5F9/#fff/#E2E8F0) sin variante oscura; el texto hereda --fg del tema (claro en
      oscuro) y sale verde pálido sobre blanco. Arreglo: variables propias claro/oscuro para
      toda la familia (fondo, tarjeta, borde, texto, texto suave, opciones, pie, X, progreso).
   2) PALABRAS PARTIDAS. buzon86 puso `.card{overflow-wrap:anywhere}` (heredado) y
      `.row>span:first-child{overflow-wrap:anywhere}`: cualquier palabra se parte donde caiga
      («CAJ/AS»). Además .rep1 .n era 38px + small 20px en tarjeta de media pantalla con
      icono de 52px: no cabía. Arreglo: overflow-wrap:break-word + hyphens:manual en la
      familia, número+unidad nowrap con tamaño que se ajusta (clamp) e icono menor.
   3) MAPA INVISIBLE. El mapa nativo va DEBAJO del WebView y se ve por un hueco transparente
      (gmhole con clip-path + ancestros transparentes). En Ruta/Entrega, tema-ruta168 pinta
      `main.ruta168>.card{background:var(--card-bg)!important}`: ese !important le gana al
      transparent inline de gmTr y la tarjeta opaca tapa el mapa (confirmado en teléfono:
      ancestro .card bg rgb(19,28,49) con el mapa montado y xm:true). Y si el nativo queda
      en blanco, nadie lo detecta: _gmFail sigue falso, Leaflet está bloqueado por diseño
      (tema-ubica salta [data-vivo] sin _gmFail) y respaldoB97/aRespaldo91 llaman mapaMonta
      sin marcar _gmFail: respaldo que no entra, hueco vacío sin letrero. Arreglo: ancestros
      del mapa transparentes con prioridad (clase marcada por JS + CSS), watchdog de
      visibilidad y respaldo que sí entra con letrero «Google Maps no cargó; se ve el mapa
      de respaldo». Se conserva buzon97 (sin PAGEERROR) y buzon98 (encuadre sin pines lejanos).
   4) ETIQUETA PRUEBAS Y GUÍA TAPANDO. #pr51 centrada arriba tapaba el nombre del negocio y
      los títulos; #guiab invertida (crema en oscuro) fija arriba tapaba contenido al
      deslizar; la barra flotante cortaba el texto/botones del final. Arreglo: etiqueta corta
      abajo a la izquierda sobre la barra, guía abajo con superficie del tema y altura
      máxima con scroll, main con aire inferior suficiente, #morehint sin tapar botones.
   5) LENTITUD. Medido en Moto Z (1.0.99pecas): render() ~480-500 ms con Google y con
      Leaflet (la lentitud de dibujo es de la app, no solo del mapa); cambiar a Ruta tardó
      ~1 s más con Google que con respaldo (montaje nativo); scroll con peor cuadro ~1.47 s
      en ambos. El mapa sí suma trabajo por cuadro: buzon91 llama gmMueve en cada
      requestAnimationFrame y gmHuecos reescribe el clip-path y mide rectángulos aunque nada
      se haya movido. Arreglo seguro: gmMueve se salta si la firma de rectángulos no cambió
      (con reafirmado cada ~900 ms), watchdog solo con mapa visible, sin reintentos sin fin
      (tras declarar fallo entra Leaflet y no se reintenta Google en esa pantalla).
   6) MAPA EN GRANDE REVUELTO (Redmi, 20:50). En Rutas dueño salían DOS botones («Ver en
      grande» de tema-web28 y «Ver más grande» de gmabre): web28 solo se salta el mapa si
      el._gm, pero el Google en línea de buzon91 marca .gnat/GMI, no _gm. El de web28 pone
      .mapa28g fijo a pantalla completa sobre el elemento y las tarjetas/leyenda quedan
      flotando sobre el mapa nativo. Arreglo: un solo botón «⤢ Ver en grande» (gmabre, que
      abre #gmov limpio con Cerrar grande), se quita el duplicado de web28 cuando el mapa
      es Google, leyenda con fondo propio, y se tapa en captura el rechazo exacto «Map not
      found for provided id.» que en el Redmi salió en ráfaga al cambiar de pestaña.
   No mueve dinero ni borra registros. Va después de buzon99, antes de tema-quieto-fin.js.
   Si la 1.0.136 ya trae buzon100/B100, renombrar. */
(function () {
  /* ---------- variables de la familia: claro = diseño de siempre, oscuro = superficie del tema ---------- */
  var CSS100 = [
    ':root{--b100-wzbg:#F1F5F9;--b100-wzcard:#FFFFFF;--b100-wzline:#E2E8F0;--b100-wzfg:#0F172A;--b100-wzmut:#475569;--b100-wzsoft:#F8FAFC;--b100-opcon:#F0FDF4;--b100-pinbg:linear-gradient(180deg,#ECFDF5 0%,#F8FAFC 30%,#F1F5F9 100%)}',
    'html[data-theme="dark"]{--b100-wzbg:#12170F;--b100-wzcard:#1B2218;--b100-wzline:#3A4636;--b100-wzfg:#F1F5F9;--b100-wzmut:#C3CDBB;--b100-wzsoft:#232D20;--b100-opcon:#1E3A24;--b100-pinbg:linear-gradient(180deg,#16241A 0%,#12170F 45%,#12170F 100%)}',
    '@media (prefers-color-scheme:dark){html:not([data-theme="light"]){--b100-wzbg:#12170F;--b100-wzcard:#1B2218;--b100-wzline:#3A4636;--b100-wzfg:#F1F5F9;--b100-wzmut:#C3CDBB;--b100-wzsoft:#232D20;--b100-opcon:#1E3A24;--b100-pinbg:linear-gradient(180deg,#16241A 0%,#12170F 45%,#12170F 100%)}}',

    /* ---------- 1) flujos por pasos: misma interfaz, respeta claro y oscuro ---------- */
    '#wzov,:is(#rcov,#cmov,#cxov,#faov,#blov,#eqov){background:var(--b100-wzbg)!important;color:var(--b100-wzfg)!important}',
    '#wzov .w>div:first-child{background:var(--b100-wzcard)!important;border-bottom:1px solid var(--b100-wzline)!important;color:var(--b100-wzfg)!important}',
    '#wzov .w>div:first-child b{color:var(--b100-wzfg)!important}',
    '#wzov .w>div:first-child .helpb{background:var(--b100-wzsoft)!important;color:var(--b100-wzfg)!important;min-width:48px;min-height:48px;font-size:20px;font-weight:900}',
    '#wzov .wz-hd{background:var(--b100-wzcard)!important;border-bottom:1px solid var(--b100-wzline)!important}',
    '#wzov .wz-hd i{background:var(--b100-wzline)!important}#wzov .wz-hd i.on{background:#16A34A!important}',
    '#wzov .q,:is(#rcov,#cmov,#cxov,#faov,#blov,#eqov) .q{background:var(--b100-wzcard)!important;border:1px solid var(--b100-wzline)!important;color:var(--b100-wzfg)!important}',
    '#wzov .ayuda,:is(#rcov,#cmov,#cxov,#faov,#blov,#eqov) .ayuda{color:var(--b100-wzmut)!important;font-size:16px!important;line-height:1.4}',
    '#wzov .card,:is(#rcov,#cmov,#cxov,#faov,#blov,#eqov) .card{background:var(--b100-wzcard)!important;border:1px solid var(--b100-wzline)!important;color:var(--b100-wzfg)!important}',
    '#wzov .card .row,#wzov .row{color:var(--b100-wzfg)!important}',
    '#wzov .lbl,:is(#rcov,#cmov,#cxov,#faov,#blov,#eqov) .lbl{color:var(--b100-wzmut)!important}',
    '#wzov .opc button{background:var(--b100-wzcard)!important;border:2px solid var(--b100-wzline)!important;color:var(--b100-wzfg)!important;min-height:64px}',
    '#wzov .opc button::before{background:var(--b100-wzcard)!important;border:2px solid var(--b100-wzmut)!important}',
    '#wzov .opc button[aria-pressed="true"]{border-color:#16A34A!important;background:var(--b100-opcon)!important}',
    '#wzov .opc button[aria-pressed="true"]::before{background:#16A34A!important;border-color:#16A34A!important}',
    '#wzov select,#wzov input:not([type=file]),#wzov textarea,:is(#rcov,#cmov,#cxov,#faov,#blov,#eqov) select,:is(#rcov,#cmov,#cxov,#faov,#blov,#eqov) input:not([type=file]),:is(#rcov,#cmov,#cxov,#faov,#blov,#eqov) textarea{background:var(--b100-wzsoft)!important;border:1px solid var(--b100-wzline)!important;color:var(--b100-wzfg)!important}',
    '#wzov .pie{background:var(--b100-wzcard)!important;border-top:1px solid var(--b100-wzline)!important}',
    '#wzov .pie .btn.sec{background:var(--b100-wzcard)!important;border:2px solid var(--b100-wzline)!important;color:var(--b100-wzfg)!important}',
    '#wzov .pie .btn:not(.sec){background:#16A34A!important;color:#fff!important}',

    /* PIN y vehículos: misma familia de colores fijos */
    '#pinov{background:var(--b100-pinbg)!important;color:var(--b100-wzfg)!important}',
    '#pinov .kp button{background:var(--b100-wzcard)!important;border:1px solid var(--b100-wzline)!important;color:var(--b100-wzfg)!important}',
    '#pinov .kp button[data-act="pinb"]{background:var(--b100-wzsoft)!important}',
    '#pinov .huella{background:var(--b100-wzcard)!important;border:1px solid var(--b100-wzline)!important;color:var(--b100-wzfg)!important}',
    '#pinov .dots i{border:2px solid var(--b100-wzmut)!important;background:var(--b100-wzcard)!important}',
    '#pinov .dots i.on{background:#16A34A!important;border-color:#16A34A!important}',
    '.veh43{background:var(--b100-wzcard)!important;color:var(--b100-wzfg)!important}',
    '.veh43 .nm{color:var(--b100-wzfg)!important}.veh43 .an,.veh43 .cb{color:var(--b100-wzmut)!important}',
    '.veh43 .who,.veh43 .ac .t{color:var(--b100-wzmut)!important}',

    /* tarjeta «Te quedan en el camión» (rep1): en oscuro no puede quedar verde pálido con texto claro */
    'html[data-theme="dark"] .rep1{background:linear-gradient(135deg,#1E3A24,#17352E)!important}',
    '@media (prefers-color-scheme:dark){html:not([data-theme="light"]) .rep1{background:linear-gradient(135deg,#1E3A24,#17352E)!important}}',
    'html[data-theme="dark"] .rep1 .h{color:#D9F99D!important}html[data-theme="dark"] .rep1 .b{background:#232D20!important}',
    'html[data-theme="dark"] .rep1 .n{color:#86EFAC!important}html[data-theme="dark"] .rep1 .l{color:#C3CDBB!important}',
    '@media (prefers-color-scheme:dark){html:not([data-theme="light"]) .rep1 .h{color:#D9F99D!important}html:not([data-theme="light"]) .rep1 .b{background:#232D20!important}html:not([data-theme="light"]) .rep1 .n{color:#86EFAC!important}html:not([data-theme="light"]) .rep1 .l{color:#C3CDBB!important}}',

    /* ---------- 2) ninguna palabra partida a media palabra ---------- */
    '.card,.row>span:first-child,.row>.grow,main .tile .k,main .tile .big,main .tile .u{overflow-wrap:break-word!important;word-break:normal!important;-webkit-hyphens:manual!important;hyphens:manual!important}',
    'main button,main .btn,#wzov button,[role="dialog"] button{overflow-wrap:break-word!important;word-break:normal!important;-webkit-hyphens:manual!important;hyphens:manual!important;white-space:normal}',
    'main h1,main h2,main h3,header.top b{overflow-wrap:break-word!important;word-break:normal!important;-webkit-hyphens:manual!important;hyphens:manual!important}',
    /* número + unidad: enteros en su línea, tamaño que se ajusta a la tarjeta */
    '.rep1 .bx{grid-template-columns:1fr 1fr}.rep1 .b{min-width:0}',
    '.rep1 .b svg{width:clamp(34px,11vw,52px)!important;height:clamp(34px,11vw,52px)!important;flex:none}',
    '.rep1 .n{white-space:nowrap!important;font-size:clamp(25px,8vw,38px)!important;line-height:1.05}',
    '.rep1 .n small{white-space:nowrap!important;font-size:clamp(13px,4.2vw,20px)!important}',
    '.rep1 .l{overflow-wrap:break-word!important;word-break:normal!important}',
    /* banner «Estás repartiendo»: título entero, el botón baja si no cabe */
    '.ar90b{flex-wrap:wrap!important}.ar90b>span{flex:1 1 170px!important;min-width:0}',
    '.ar90b b{white-space:nowrap!important;font-size:17px!important}',
    '.ar90b button{flex:1 1 auto!important;min-height:50px!important;white-space:normal!important}',

    /* ---------- 3) mapa: ancestros transparentes de verdad + letrero de respaldo ---------- */
    '.b100-gmanc,main.ruta168>.card.b100-gmanc,main>.card.b100-gmanc,.card.b100-gmanc{background:transparent!important;box-shadow:none!important;border-color:transparent!important}',
    '.mapviv.gnat{background:transparent!important}',
    '[data-x="mapa100"]{margin-top:8px;padding:10px 12px;border-radius:14px;background:var(--b100-wzsoft);border:1px solid var(--b100-wzline);color:var(--b100-wzfg);font-size:15px;font-weight:700;line-height:1.35}',
    /* mapa en grande: una sola acción, salida evidente, nada encimado */
    '.gmbtn{min-height:48px!important;font-size:16px!important;font-weight:800!important;padding:10px 16px!important}',
    '#gmov .gmh{background:var(--b100-wzcard)!important;color:var(--b100-wzfg)!important;padding:calc(10px + var(--sbar,0px)) 12px 10px!important}',
    '#gmov .gmh b{font-size:20px!important;color:var(--b100-wzfg)!important}',
    '#gmov .gmh [data-act="gmx"]{min-height:52px!important;min-width:120px!important;font-size:17px!important;font-weight:900!important;border-radius:14px!important}',
    '.b100-leyenda{background:var(--b100-wzsoft)!important;color:var(--b100-wzfg)!important;border:1px solid var(--b100-wzline);border-radius:12px;margin-top:8px;font-size:15px!important;font-weight:700;line-height:1.35}',

    /* ---------- 4) etiqueta, guía, barra y aire inferior ---------- */
    '#pr51{top:auto!important;bottom:calc(92px + env(safe-area-inset-bottom,0px))!important;left:8px!important;transform:none!important;font-size:10px!important;padding:3px 8px!important;opacity:.88!important}',
    '#guiab{top:auto!important;bottom:calc(92px + env(safe-area-inset-bottom,0px))!important;background:var(--surface)!important;color:var(--fg)!important;border:2px solid var(--line)!important;max-height:44vh;overflow:auto}',
    '#guiab .no{color:var(--fg)!important;border:2px solid var(--line)!important}',
    '#morehint{bottom:calc(96px + env(safe-area-inset-bottom,0px))!important;pointer-events:none!important;opacity:.92}',
    'main{padding-bottom:calc(118px + env(safe-area-inset-bottom,0px))!important}',
    /* contraste de calle: texto suave un poco más fuerte en oscuro, sin tocar claro */
    'html[data-theme="dark"]{--muted:#B9C6AE}',
    '@media (prefers-color-scheme:dark){html:not([data-theme="light"]){--muted:#B9C6AE}}',
    'html[data-theme="dark"].rep168{--ink-secondary:#B6C2D4}',
    '@media (prefers-color-scheme:dark){html:not([data-theme="light"]).rep168{--ink-secondary:#B6C2D4}}',
    /* rendimiento visual: sin will-change permanente en tarjetas */
    'main.ruta168.ruta168in>.card,main.ruta168.ruta168in>.cn72{will-change:auto!important}'
  ].join('\n');
  if (typeof document !== 'undefined' && document.createElement) {
    var st100 = document.createElement('style');
    st100.id = 'b100css'; st100.textContent = CSS100;
    (document.head || document.documentElement).appendChild(st100);
  }

  /* ---------- contraste comprobable (arnés) ---------- */
  function lum100(c) {
    function f(v) { v = v / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
    return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]);
  }
  function hex100(h) { h = String(h).replace('#', ''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
  function contraste100(fg, bg) {
    var a = lum100(hex100(fg)), b = lum100(hex100(bg));
    return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  }

  /* ---------- 3) mapa visible o respaldo con letrero, nunca hueco vacío ---------- */
  var STATS100 = { gmMueveSaltados: 0, gmMueveCorridos: 0, respaldos: 0, ancestros: 0 };
  function ancestrosMapa100() {
    try {
      if (typeof document === 'undefined') return;
      Array.prototype.forEach.call(document.querySelectorAll('.mapviv.gnat'), function (el) {
        var p = el.parentElement;
        while (p && p !== document.body && p.tagName !== 'MAIN') {
          if (!p.classList.contains('b100-gmanc')) { p.classList.add('b100-gmanc'); STATS100.ancestros++; }
          p = p.parentElement;
        }
        if (p && p.tagName === 'MAIN' && !p.classList.contains('b100-gmanc')) p.classList.add('b100-gmanc');
      });
      /* si el mapa ya no es Google (respaldo), la tarjeta recupera su fondo */
      Array.prototype.forEach.call(document.querySelectorAll('.b100-gmanc'), function (p) {
        if (!p.querySelector || !p.querySelector('.mapviv.gnat')) p.classList.remove('b100-gmanc');
      });
    } catch (e) {}
  }
  function letreroRespaldo100(el) {
    try {
      var card = el.closest ? (el.closest('.card') || el.parentElement) : el.parentElement;
      if (!card || card.querySelector('[data-x="mapa100"]')) return;
      var d = document.createElement('div');
      d.dataset.x = 'mapa100';
      d.textContent = 'Google Maps no cargó; se ve el mapa de respaldo. Tus paradas siguen aquí abajo.';
      card.appendChild(d);
    } catch (e) {}
  }
  var RESPALDO100 = false; /* el letrero sobrevive a los renders que recrean la tarjeta */
  function aRespaldo100(el, motivo) {
    try {
      RESPALDO100 = true;
      if (typeof GMI !== 'undefined' && typeof gmQuita === 'function') {
        GMI.slice().forEach(function (x) { if (x.el === el) gmQuita(x); });
      }
      el._gmFail = true;               /* clave: sin esto Leaflet se salta el mapa (tema-ubica) */
      el.classList.remove('gnat');
      el.classList.remove('b100-gmanc');
      if (el._m) { try { el._m.remove(); } catch (e) {} el._m = null; }
      el.innerHTML = '';
      STATS100.respaldos++;
      if (typeof mapaMonta === 'function') mapaMonta();
      letreroRespaldo100(el);
      ancestrosMapa100();
      if (motivo && typeof apErr === 'function') try { apErr('mapas', motivo, 'mapas'); } catch (e) {}
    } catch (e) {}
  }
  /* watchdog: montado pero no confirmado = fallo silencioso; se declara y entra respaldo.
     Solo actúa con el mapa visible en pantalla; si está oculto (paso del asistente) no toca nada. */
  var VISTO100 = {}; /* id de mapa -> cuándo se vio montado sin confirmar */
  function watchdog100() {
    try {
      if (typeof document === 'undefined' || document.visibilityState === 'hidden') return;
      ancestrosMapa100();
      Array.prototype.forEach.call(document.querySelectorAll('[data-vivo]'), function (el) {
        var r = el.getBoundingClientRect();
        var visible = r.width > 10 && r.height > 10 && r.bottom > 0 && r.top < window.innerHeight;
        if (!visible) return;
        var x = el._gm;
        if (el.classList.contains('gnat') && x) {
          if (x.m) { delete VISTO100[x.id]; return; }
          if (!VISTO100[x.id]) { VISTO100[x.id] = Date.now(); return; }
          if (Date.now() - VISTO100[x.id] > 9000) {
            delete VISTO100[x.id];
            aRespaldo100(el, 'Google Maps en chico no confirmó en 9 s; se usa el mapa de respaldo en esta pantalla.');
          }
          return;
        }
        /* Google apagado/falló y tampoco hay respaldo dibujado: que entre Leaflet con letrero */
        if (!el.classList.contains('gnat') && !el.classList.contains('leaflet-container') && !el.querySelector('.leaflet-container') && !el.children.length) {
          if (typeof gmInHay === 'function' && gmInHay() && !el._gmFail) return; /* Google va a montar */
          el._gmFail = true;
          if (typeof mapaMonta === 'function') mapaMonta();
          letreroRespaldo100(el);
        }
      });
    } catch (e) {}
  }

  /* ---------- 5) lentitud: gmMueve solo cuando algo se movió (o reafirmado ~900 ms) ---------- */
  if (typeof gmMueve === 'function' && !gmMueve._pn100) {
    var _gmMueve100 = gmMueve, firma100 = '', ultimo100 = 0;
    gmMueve = function () {
      try {
        if (typeof GMI !== 'undefined' && GMI.length && typeof document !== 'undefined') {
          var f = GMI.map(function (x) {
            if (!x.m || !document.body.contains(x.el)) return x.id + ':x';
            var r = x.el.getBoundingClientRect();
            return x.id + ':' + [r.left, r.top, r.width, r.height].map(Math.round).join(',');
          }).join('|') + '@' + window.innerWidth + 'x' + window.innerHeight;
          var ahora = Date.now();
          if (f === firma100 && ahora - ultimo100 < 900) { STATS100.gmMueveSaltados++; return; }
          firma100 = f; ultimo100 = ahora;
        }
      } catch (e) {}
      STATS100.gmMueveCorridos++;
      return _gmMueve100.apply(this, arguments);
    };
    gmMueve._pn100 = true;
  }

  /* ---------- etiqueta de pruebas corta, sin tapar títulos ---------- */
  function etiqueta100() {
    try {
      var p = typeof document !== 'undefined' && document.getElementById('pr51');
      if (p && p.textContent !== '🧪 PRUEBAS') p.textContent = '🧪 PRUEBAS';
    } catch (e) {}
  }

  /* mapa en grande sin duplicados: web28 no debe agrandar el Google en línea (.gnat) */
  function grande100() {
    try {
      if (typeof document === 'undefined') return;
      Array.prototype.forEach.call(document.querySelectorAll('[data-vivo].gnat.mapa28g'), function (el) {
        el.classList.remove('mapa28g');
        try { if (typeof WEB28 !== 'undefined') WEB28.g = null; } catch (e) {}
        var x = document.getElementById('mapa28x'); if (x) x.remove();
        if (typeof gmMueve === 'function') gmMueve();
      });
      Array.prototype.forEach.call(document.querySelectorAll('.mapa28b'), function (d) {
        var card = d.closest('.card,.ch84,main') || document;
        if (card.querySelector && card.querySelector('.mapviv.gnat,[data-act="gmabre"]')) d.remove();
      });
      Array.prototype.forEach.call(document.querySelectorAll('[data-act="gmabre"]'), function (b) {
        if (b.textContent !== '⤢ Ver en grande') b.textContent = '⤢ Ver en grande';
      });
      Array.prototype.forEach.call(document.querySelectorAll('.lbl'), function (el) {
        if (/Cada color es un chofer/.test(el.textContent || '')) el.classList.add('b100-leyenda');
      });
    } catch (e) {}
  }
  /* «Ver en grande» abre la pantalla NATIVA (MapaNativoActivity, Maps SDK en layout propio,
     ventanita/grande, sin WebView encima). Si el plugin no trae el método (APK vieja), se
     deja pasar al #gmov de l52. Listener en window/captura para ir antes que el de l52. */
  if (typeof window !== 'undefined' && window.addEventListener) {
    window.addEventListener('click', function (e) {
      try {
        var b = e.target && e.target.closest && e.target.closest('[data-act="gmabre"]');
        if (!b) return;
        var C = window.Capacitor, n = C && C.Plugins && C.Plugins.RutaNativa;
        if (!n || !n.mapaNativo) return;
        if (typeof gmHay === 'function' && !gmHay()) return; /* (unión) sin llave de Google no se abre la pantalla nativa: saldría en blanco */
        var dd = document.querySelector('[data-mapdata="' + b.dataset.id + '"]');
        if (!dd) return;
        var d = JSON.parse(dd.getAttribute('data-j'));
        var oscuro = document.documentElement.getAttribute('data-theme') === 'dark' ||
          (!document.documentElement.getAttribute('data-theme') &&
            window.matchMedia && window.matchMedia('(prefers-color-scheme:dark)').matches);
        e.preventDefault(); e.stopImmediatePropagation();
        var payload = { pts: (d.pts || []).concat(d.marks || []), line: d.line || [],
          bod: d.bod === false ? null : (typeof BOD !== 'undefined' ? { lat: BOD.lat, lng: BOD.lng } : null) };
        n.mapaNativo({ json: JSON.stringify(payload), oscuro: !!oscuro, titulo: 'Mapa', modo: 'grande' })
          .catch(function () { if (typeof toast === 'function') toast('No abrió el mapa nativo; se queda el de siempre.'); });
      } catch (er) {}
    }, true);
  }
  /* scroll: el mapa nativo va bajo el WebView y su posición se manda al plugin; si se espera
     al siguiente cuadro, en scroll rápido se ve atrasado respecto a las tarjetas. Se reafirma
     en el propio evento scroll (síncrono) además del rAF de buzon91. No lo vuelve nativo tipo
     Uber (eso exige mapa en la misma capa: pantalla nativa o JS API en el WebView), pero
     recorta el desfase a lo que tarde el plugin en aplicar los límites. */
  if (typeof window !== 'undefined' && window.addEventListener) {
    var scroll100 = false;
    window.addEventListener('scroll', function () {
      if (scroll100) return; scroll100 = true;
      try { if (typeof gmMueve === 'function') gmMueve(); } catch (e) {}
      if (typeof requestAnimationFrame === 'function') requestAnimationFrame(function () { scroll100 = false; });
      else scroll100 = false;
    }, { passive: true, capture: true });
  }
  /* ráfaga «Map not found» al cambiar de pestaña en el Redmi: tapar solo ese rechazo exacto */
  if (typeof window !== 'undefined' && window.addEventListener) {
    window.addEventListener('unhandledrejection', function (e) {
      try {
        var m = e && e.reason && (e.reason.message || e.reason);
        if (/Map not found for provided id/i.test(String(m || ''))) { e.preventDefault(); e.stopImmediatePropagation(); }
      } catch (er) {}
    }, true);
  }

  function barre100() {
    try {
      etiqueta100(); ancestrosMapa100(); grande100();
      if (RESPALDO100 && typeof document !== 'undefined') {
        Array.prototype.forEach.call(document.querySelectorAll('[data-vivo]'), function (el) {
          if (el.classList.contains('leaflet-container') || el.querySelector('.leaflet-container')) letreroRespaldo100(el);
        });
      }
    } catch (e) {}
  }
  if (typeof render === 'function') {
    var _rd100 = render;
    render = function () {
      var r = _rd100.apply(this, arguments);
      try { barre100(); } catch (e) {}
      /* tras el acomodo posterior al render (arLimpia90/hola89), reafirmar el mapa una vez */
      try {
        if (typeof requestAnimationFrame === 'function') requestAnimationFrame(function () {
          try { ancestrosMapa100(); if (typeof gmMueve === 'function') gmMueve(); } catch (e) {}
        });
      } catch (e) {}
      return r;
    };
  }
  if (typeof setInterval === 'function' && typeof document !== 'undefined') {
    setInterval(function () { try { watchdog100(); barre100(); } catch (e) {} }, 1500);
  }

  var B100 = { contraste100: contraste100, aRespaldo100: aRespaldo100, watchdog100: watchdog100,
    ancestrosMapa100: ancestrosMapa100, stats100: function () { return STATS100; }, css100: CSS100 };
  if (typeof window !== 'undefined') window.B100 = B100;
  if (typeof module !== 'undefined' && module.exports) module.exports = B100;
})();
