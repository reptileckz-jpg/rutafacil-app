/* ===================== TEMA · Buzón 98: fotos de vehículo que sí se registran y mapa de Rutas encuadrado (29 dic) =====================
   Ricardo: «Corrige las fotos de vehículo y el mapa desfasado» (hallazgos de la corrida limpia).
   1) FOTOS. Causas encontradas en código, todas silenciosas:
      a) fotoTomada (base) no tenía onerror: si la imagen no decodificaba, no guardaba ni avisaba;
         el chofer disparaba y la casilla seguía «Sin foto».
      b) fotosViejas139 borra del regreso toda foto cuyo valor ya esté en la salida: el «No pude
         tomarla» guarda el MISMO SVG por motivo en salida y regreso, así que al abrir el cierre
         se borraba solo; y una foto real idéntica a la de salida también se borraba sin decir
         por qué en la casilla.
      c) Como pasó con fotoReg (buzon96), una copia vieja (chSt/nube/render) puede pisar la foto
         recién tomada y dejar la casilla vacía o con la anterior.
      Arreglo: fotoTomada con onerror y respaldo (guarda el archivo tal cual si no decodifica,
      avisa si ni así), red de seguridad tras el change, fotosViejas139 ya no borra «No pude» ni
      fotos tomadas en esta sesión, y registro de la foto más nueva por casilla/día que se
      restaura si otra copia la pisa. Al mandar el cierre se suelta el registro del regreso:
      otra vuelta/reabrir sigue pidiendo fotos nuevas (137 intacto). «No pude» sigue igual.
   2) fotoReg VIEJA. La foto de regreso no traía identidad: la del sábado seguía el lunes y una
      nueva no reemplazaba a la vieja si otra copia ganaba. Ahora se sella con día de ruta y
      número de vuelta; si el cierre abierto no es ese (otro día u otra vuelta), fotoReg y su
      motivo fotoRegNo92 se limpian en S.cierre y en chSt, sin tocar el historial ya guardado
      (rutasHist/fotos121). La foto más nueva vista manda en ambas copias. Buzon92/96 intactos.
   3) MAPA RUTAS. Zoom continente: el encuadre incluía pines GPS viejos/lejos (Beto en Tijuana,
      bodega y clientes en Veracruz) y gmVista encuadraba todo el continente. Ahora el encuadre
      inicial usa bodega + pines cercanos (≤~80 km de la bodega); el pin lejano se sigue
      dibujando, solo no manda en el encuadre. Igual en el respaldo Leaflet. Desfase: el hueco
      transparente se recorta debajo del encabezado fijo y la posición nativa se reafirma cada
      segundo aunque el rectángulo no cambie (si el plugin se movió solo, vuelve a su hueco);
      un mapa recién dibujado por un render se monta sin esperar el barrido de 1.5 s.
      Sin reintroducir el PAGEERROR de buzon97 ni trabar toques; respaldo Leaflet intacto.
   No mueve dinero ni borra registros. Va después de buzon97, antes de tema-quieto-fin.js.
   Si la 1.0.136 ya trae buzon98/B98, renombrar. */
(function () {
  /* ---------- utilidades de foto ---------- */
  function esSinFoto98(v) { return typeof v === 'string' && v.indexOf('data:image/svg+xml') === 0 && v.indexOf('Sin%20foto') > -1; }
  function fotoUtil98(v) { return typeof v === 'string' && /^data:image\//.test(v) && v.length > 24; }
  function dia98() { try { return S.rutaDia80 || iso(TODAY); } catch (e) { return ''; } }

  /* registro en memoria de lo más nuevo tomado hoy: {dia, veh:{grp.k:{v,h}}, reg:{v,h,id}} */
  var REG98 = { dia: '', veh: {}, reg: null, regVisto: undefined, sentEra: null };
  function regDia98() {
    var d = dia98();
    /* (unión) también por chofer: en un mismo celular las fotos de uno no se le ponen al otro */
    try { d += '|' + S.chofHoy; } catch (e) {}
    if (REG98.dia !== d) { REG98.dia = d; REG98.veh = {}; REG98.reg = null; REG98.regVisto = undefined; REG98.sentEra = null; }
    return d;
  }

  /* ---------- 1a) fotoTomada robusta: nunca falla en silencio ---------- */
  function guardaFoto98(inp, u) {
    var g = (inp.dataset && inp.dataset.grp) || 'fotos', k = inp.dataset && inp.dataset.foto;
    if (!k || !S.salida) return false;
    if (typeof fotoRepetida137 === 'function' && fotoRepetida137(g, u)) {
      toast('Esa es la misma foto de la salida. Toma una foto nueva del vehículo como está ahora.');
      try { inp.value = ''; } catch (e) {}
      return false;
    }
    if (!S.salida[g]) S.salida[g] = {};
    S.salida[g][k] = u; S.salida.err = '';
    regDia98(); REG98.veh[g + '.' + k] = { v: u, h: Date.now() };
    render();
    return true;
  }
  if (typeof fotoTomada === 'function') {
    fotoTomada = function (inp) {
      var f = inp.files && inp.files[0];
      if (!f) return;
      var fr = new FileReader();
      fr.onerror = function () { toast('No se pudo leer la foto. Tómala otra vez.'); };
      fr.onload = function () {
        var cruda = fr.result;
        var im = new Image();
        im.onerror = function () {
          /* no decodificó para achicarla: se guarda tal cual si es imagen razonable, y se avisa */
          if (typeof cruda === 'string' && /^data:image\//.test(cruda) && cruda.length < 2500000) {
            if (guardaFoto98(inp, cruda)) toast('Foto guardada (sin achicar).');
          } else toast('Esa foto no se pudo guardar. Tómala otra vez.');
        };
        im.onload = function () {
          try {
            var m = (typeof FOTO_PX119 !== 'undefined' ? FOTO_PX119 : 480);
            var r = Math.min(1, m / Math.max(im.width, im.height));
            var w = Math.round(im.width * r), h = Math.round(im.height * r);
            var cv = document.createElement('canvas'); cv.width = w; cv.height = h;
            var cx = cv.getContext('2d'); cx.drawImage(im, 0, 0, w, h);
            if (!/^foto-\d+\.jpg$/.test(f.name || '')) { try { cam73Sello(cx, w, h); } catch (e) {} }
            guardaFoto98(inp, cv.toDataURL('image/jpeg', typeof FOTO_Q119 !== 'undefined' ? FOTO_Q119 : 0.7));
          } catch (e) { im.onerror(); }
        };
        im.src = cruda;
      };
      fr.readAsDataURL(f);
    };
  }
  /* red de seguridad: si tras el change la casilla sigue vacía y el archivo sigue ahí, se guarda aquí.
     (Si la guarda anti-galería de l82 lo rechazó, el archivo ya no está y no se toca nada.) */
  window.addEventListener('change', function (e) {
    var t = e.target;
    if (!t || t.type !== 'file' || !t.dataset || !t.dataset.foto) return;
    var g = t.dataset.grp || 'fotos', k = t.dataset.foto;
    setTimeout(function () {
      try {
        if (S.salida && S.salida[g] && fotoUtil98(S.salida[g][k])) return;
        if (t.files && t.files[0] && typeof fotoTomada === 'function') fotoTomada(t);
      } catch (er) {}
    }, 1200);
  }, true);

  /* ---------- 1a2) disparo con input desconectado: la foto se entrega por identidad ----------
     Causa raíz vista en teléfono: un render (sincronización/reloj/avisos) mientras la cámara está
     abierta reemplaza el DOM y el input destino queda desconectado; cam73Tira le pone el archivo
     y dispara change sobre un nodo fuera del documento: nadie lo recibe y la casilla sigue
     «Sin foto». Aquí, si el destino quedó desconectado, la foto se entrega directo a su casilla
     (data-foto) o a fotoReg (data-regf), solo si sigue vacía. */
  /* cam73Destino busca por cualquier data-* único: con el input de cierre desconectado por un
     render, data-foto="frente" coincidía con la casilla de SALIDA y la foto de regreso se
     guardaba ahí, dejando el cierre «Sin foto» (visto en teléfono). El destino solo vale si es
     la misma casilla: mismo id, o mismo data-grp+data-foto, o mismo data-regf. */
  if (typeof cam73Destino === 'function' && !cam73Destino._pn98) {
    var _destino98 = cam73Destino;
    cam73Destino = function (inp) {
      var r = _destino98.apply(this, arguments);
      try {
        if (!inp || !r || r === inp) return r;
        if (inp.id && r.id === inp.id) return r;
        var a = inp.dataset || {}, b = r.dataset || {};
        if (a.foto && b.foto === a.foto && (b.grp || 'fotos') === (a.grp || 'fotos')) return r;
        if (a.regf && b.regf === a.regf) return r;
        if (!a.foto && !a.regf) return r; /* otras casillas (viaje, inspección): como antes */
        return inp;
      } catch (e) { return r; }
    };
    cam73Destino._pn98 = true;
  }
  function entrega98(inp) {
    try {
      if (!inp || !inp.files || !inp.files[0] || !inp.dataset) return;
      if (inp.dataset.foto) {
        fotoTomada({ files: inp.files, dataset: inp.dataset, value: '' });
      } else if (inp.dataset.regf) {
        /* disparar otra foto de regreso siempre reemplaza a la anterior */
        var fr = new FileReader();
        fr.onload = function () {
          var im = new Image();
          im.onerror = function () { toast('Esa foto no se pudo guardar. Tómala otra vez.'); };
          im.onload = function () {
            try {
              var m = (typeof FOTO_PX119 !== 'undefined' ? FOTO_PX119 : 480);
              var r = Math.min(1, m / Math.max(im.width, im.height));
              var cv = document.createElement('canvas');
              cv.width = Math.round(im.width * r); cv.height = Math.round(im.height * r);
              cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
              S.cierre.fotoReg = cv.toDataURL('image/jpeg', typeof FOTO_Q119 !== 'undefined' ? FOTO_Q119 : 0.7);
              S.cierre.fotoRegNo92 = null;
              render(); toast('Foto guardada');
            } catch (e) { im.onerror(); }
          };
          im.src = fr.result;
        };
        fr.readAsDataURL(inp.files[0]);
      }
    } catch (e) {}
  }
  if (typeof cam73Tira === 'function' && !cam73Tira._pn98) {
    var _tira98 = cam73Tira;
    cam73Tira = function () {
      var inp = null;
      try { inp = (typeof CAM73 !== 'undefined' && CAM73.inp) || null; } catch (e) {}
      var r = _tira98.apply(this, arguments);
      if (inp && inp.dataset && (inp.dataset.foto || inp.dataset.regf)) {
        var intentos = 0;
        var iv = setInterval(function () {
          intentos++;
          var destino = null;
          try { destino = typeof cam73Destino === 'function' ? cam73Destino(inp) : inp; } catch (e) {}
          if (inp.files && inp.files[0] && destino && !destino.isConnected) { clearInterval(iv); entrega98(inp); }
          else if (intentos > 20) clearInterval(iv);
        }, 150);
      }
      return r;
    };
    cam73Tira._pn98 = true;
  }

  /* ---------- 1b) fotosViejas139: «No pude» y fotos de esta sesión no se borran ---------- */
  if (typeof fotosViejas139 === 'function' && !fotosViejas139._pn98) {
    var _fv139 = fotosViejas139;
    fotosViejas139 = function () {
      var F = S.salida && S.salida.fotosFin, antes = {};
      if (F) Object.keys(F).forEach(function (k) { antes[k] = F[k]; });
      var n = _fv139.apply(this, arguments);
      if (F && n) {
        regDia98();
        Object.keys(antes).forEach(function (k) {
          if (antes[k] && !F[k]) {
            var reg = REG98.veh['fotosFin.' + k];
            if (esSinFoto98(antes[k]) || (reg && reg.v === antes[k])) { F[k] = antes[k]; n--; }
          }
        });
        if (n <= 0) { S.fv139 = 0; n = 0; }
      }
      return n;
    };
    fotosViejas139._pn98 = true;
  }

  /* ---------- 1c/2) guardia en cada render: lo nuevo manda, lo viejo de otra vuelta fuera ---------- */
  function idCierre98(c) {
    if (!c) return '';
    /* (unión) día + número de vuelta. Antes eran las cajas que salieron, y al cargar más en ruta (cambian las cajas, no el
       cierre) se borraba la foto */
    var d = dia98(), v = 1;
    try {
      v += (S.cierresPrev || []).filter(function (x) {
        return x && !x.atras94 && (x.ch == null || +x.ch === +S.chofHoy) && (x.f == null || x.f === d);
      }).length;
    } catch (e) {}
    return d + '|v' + v;
  }
  function guardia98() {
    try {
      if (typeof S === 'undefined' || !S || S.role !== 'rep') return false;
      var cambio = false, d = regDia98();
      var c = S.cierre, o = (S.chSt || {})[S.chofHoy], oc = o && o.cierre;
      /* al mandar el cierre se suelta el registro del regreso: otra vuelta pide fotos nuevas */
      if (c && REG98.sentEra !== !!c.sent) {
        if (c.sent) { REG98.veh = {}; REG98.reg = null; }
        REG98.sentEra = !!c.sent;
      }
      /* fotos de vehículo: anotar lo que se ve y restaurar lo que otra copia pisó */
      if (S.salida) ['fotos', 'fotosFin'].forEach(function (g) {
        var G = S.salida[g]; if (!G) return;
        Object.keys(G).forEach(function (k) {
          var clave = g + '.' + k, v = G[k];
          /* solo se restaura lo tomado en esta sesión (guardaFoto98 registra); ver una foto
             vieja no la registra, para no matar el control de fotosViejas139 */
          if (!fotoUtil98(v) && REG98.veh[clave] && !(g === 'fotosFin' && c && c.sent)) {
            G[k] = REG98.veh[clave].v; cambio = true;
          }
        });
      });
      /* fotoReg: identidad del cierre abierto */
      if (c && !c.sent) {
        var id = idCierre98(c);
        [c, oc].forEach(function (x) {
          if (!x) return;
          if ((fotoUtil98(x.fotoReg) || x.fotoRegNo92) && x.fotoReg98 && x.fotoReg98.id !== id) {
            x.fotoReg = null; x.fotoRegNo92 = null; x.fotoReg98 = null; cambio = true;
          }
        });
        if (fotoUtil98(c.fotoReg)) {
          var sellada = c.fotoReg98 && c.fotoReg98.id === id;
          /* (unión) una foto sin sello se conserva y se sella aquí: antes se borraba si no se había visto tomar en esta
             sesión (al actualizar la app a media ruta, por ejemplo) y el chofer perdía la foto. La de otro cierre trae otro
             sello y se quita arriba */
          if (!sellada) c.fotoReg98 = { id: id, h: Date.now() };
          if (!REG98.reg || REG98.reg.v !== c.fotoReg || REG98.reg.id !== id) REG98.reg = { v: c.fotoReg, h: Date.now(), id: id };
        } else if (REG98.reg && REG98.reg.id === id) {
          c.fotoReg = REG98.reg.v; c.fotoReg98 = { id: id, h: REG98.reg.h }; cambio = true;
        }
        if (fotoUtil98(c.fotoReg) && oc && oc.fotoReg !== c.fotoReg) { oc.fotoReg = c.fotoReg; oc.fotoReg98 = c.fotoReg98; }
        if (c.fotoRegNo92 && !c.fotoReg98) c.fotoReg98 = { id: id, h: Date.now() };
        REG98.regVisto = c.fotoReg;
      }
      return cambio;
    } catch (e) { return false; }
  }
  if (typeof render === 'function' && !render._pn98) {
    var _render98 = render, _otra98 = false;
    render = function () {
      guardia98();
      var r = _render98.apply(this, arguments);
      if (guardia98() && !_otra98) { _otra98 = true; setTimeout(function () { _otra98 = false; try { render(); } catch (e) {} }, 30); }
      return r;
    };
    render._pn98 = true;
  }

  /* ---------- 3) mapa: encuadre sin pines lejanos, hueco bajo el encabezado ---------- */
  function cerca98(p, ref) {
    return p && ref && Math.abs(p.lat - ref.lat) <= 0.75 && Math.abs(p.lng - ref.lng) <= 0.85;
  }
  function encuadre98(B) {
    var pts = (B || []).filter(function (p) { return p && p.lat != null && p.lng != null; });
    if (!pts.length) return pts;
    var ref = (typeof BOD !== 'undefined' && BOD && BOD.lat != null) ? BOD : pts[0];
    var cerca = pts.filter(function (p) { return cerca98(p, ref); });
    return cerca.length ? cerca : pts;
  }
  if (typeof gmVista === 'function' && !gmVista._pn98) {
    var _gmVista = gmVista;
    gmVista = function (B) { return _gmVista(encuadre98(B)); };
    gmVista._pn98 = true;
  }
  /* respaldo Leaflet: mismo encuadre */
  if (typeof mapaMonta === 'function' && !mapaMonta._pn98) {
    var _mapaMonta = mapaMonta;
    mapaMonta = function () {
      var r = _mapaMonta.apply(this, arguments);
      try {
        Array.prototype.forEach.call(document.querySelectorAll('[data-vivo]'), function (el) {
          if (!el._m || el.classList.contains('gnat')) return;
          var dd = document.querySelector('[data-mapdata="' + el.getAttribute('data-vivo') + '"]');
          if (!dd) return;
          var j = dd.getAttribute('data-j');
          if (el._fit98 === j) return;
          var d; try { d = JSON.parse(j); } catch (e) { return; }
          var B = [];
          if (d.bod !== false && typeof BOD !== 'undefined') B.push(BOD);
          (d.pts || []).concat(d.marks || []).forEach(function (o) { if (o.lat != null) B.push(o); });
          var enc = encuadre98(B);
          if (!enc.length) return;
          el._fit98 = j;
          if (enc.length === 1) el._m.setView([enc[0].lat, enc[0].lng], 14);
          else el._m.fitBounds(enc.map(function (p) { return [p.lat, p.lng]; }), { padding: [28, 28], maxZoom: 15 });
        });
      } catch (e) {}
      return r;
    };
    mapaMonta._pn98 = true;
  }
  /* hueco transparente recortado debajo del encabezado fijo: el mapa nativo nunca tapa el título */
  function huecos98() {
    try {
      if (typeof GMI === 'undefined' || !GMI.length) return;
      var hd = document.querySelector('header'), tope = 0;
      if (hd && getComputedStyle(hd).position === 'sticky') tope = Math.max(0, hd.getBoundingClientRect().bottom);
      var porHost = {};
      GMI.forEach(function (x) {
        if (!x.m || !document.body.contains(x.el)) return;
        var r = x.el.getBoundingClientRect();
        var y1 = Math.max(r.top, x.host === document.body ? tope : 0), y2 = Math.min(r.bottom, innerHeight);
        var x1 = Math.max(r.left, 0), x2 = Math.min(r.right, innerWidth);
        if (y2 <= y1 || x2 <= x1) return;
        (porHost[x.host === document.body ? 'body' : (x.host.id || 'host')] = porHost[x.host === document.body ? 'body' : (x.host.id || 'host')] || []).push(
          'M ' + x1 + ' ' + y1 + ' H ' + x2 + ' V ' + y2 + ' H ' + x1 + ' Z');
      });
      Array.prototype.forEach.call(document.querySelectorAll('.gmhole'), function (h) {
        var clave = h.parentElement === document.body ? 'body' : (h.parentElement.id || 'host');
        var rects = porHost[clave];
        if (!rects || !rects.length) return;
        h.style.clipPath = 'path(evenodd, "M 0 0 H ' + innerWidth + ' V ' + innerHeight + ' H 0 Z ' + rects.join(' ') + '")';
      });
    } catch (e) {}
  }
  if (typeof gmHuecos === 'function' && !gmHuecos._pn98) {
    var _gmHuecos = gmHuecos;
    gmHuecos = function () { var r = _gmHuecos.apply(this, arguments); huecos98(); return r; };
    gmHuecos._pn98 = true;
  }
  /* posición reafirmada cada segundo aunque el rectángulo no cambie */
  var _fuerza98 = 0;
  if (typeof gmMueve === 'function' && !gmMueve._pn98) {
    var _gmMueve = gmMueve;
    gmMueve = function () {
      var r = _gmMueve.apply(this, arguments);
      var ahora = Date.now();
      if (ahora - _fuerza98 > 1000 && typeof GMI !== 'undefined') {
        _fuerza98 = ahora;
        GMI.slice().forEach(function (x) {
          if (x.m && document.body.contains(x.el)) { try { x.bk = ''; } catch (e) {} }
        });
        try { _gmMueve(); } catch (e) {}
        huecos98();
      }
      return r;
    };
    gmMueve._pn98 = true;
  }
  /* mapa recién dibujado por un render: montarlo sin esperar el barrido de 1.5 s */
  setInterval(function () {
    try {
      if (typeof gmRevisa !== 'function') return;
      var falta = Array.prototype.some.call(document.querySelectorAll('[data-vivo]'), function (el) {
        return !el._gmFail && !el.classList.contains('gnat') && el.offsetWidth > 10 && el.offsetHeight > 10 &&
          !(typeof GMI !== 'undefined' && GMI.some(function (x) { return x.el === el; }));
      });
      if (falta) gmRevisa();
    } catch (e) {}
  }, 500);

  window.B98 = { esSinFoto98: esSinFoto98, fotoUtil98: fotoUtil98, encuadre98: encuadre98, cerca98: cerca98, guardia98: guardia98, REG98: function () { return REG98; } };
})();
