/* ===================== TEMA · Buzón 97: comisión sin hora + PAGEERROR de mapa en la raíz (29 dic) =====================
   1) GRAVE comisión: buzon96 instalada en el Redmi dueño (1.0.96pecas) NO corrigió. Diagnóstico en vivo:
      comP $253.56, «comisión que faltó» m $10 con una sola venta (folio B-0269, cliente 300002, total $450,
      R 1, con id), comPag86 {ini:'2027-08-22', hasta:'2027-08-28', ids:73, f88:'2027-08-28', h88:'07:32'},
      pero posteriorB96() devolvía null porque exigía o.l.h || o.l.hora y la venta real NO trae hora en
      ninguna copia (rutasHist/chSt/S.log: pnR,trans,pnM,Vr,total,tarj,V,cn,id,may,forma,M,tR,abono,pm,R,c,
      folio107,pr,pago). En el arnés de la 96 la venta posterior sí traía hora; en el teléfono no.
      Arreglo seguro SIN hora (posteriorB97): se acepta la venta posterior solo si TODA la «comisión que
      faltó» de esa semana es del día fin, cada venta trae id (no es recuperada), su folio no se repite en
      la semana, ninguna de sus llaves está en comPag86.ids (o sea: esa nómina no la reconoció), y la suma
      cuadra EXACTA al centavo con el faltante de la comprobación y con falta.m. Si la venta sí trae hora,
      se sigue exigiendo hora > h88 del día fin, como buzon96. Esa comisión se excluye solo de la
      comprobación: NO se marca pagada, sigue faltando para la semana siguiente. Si algo no cuadra, no se
      toca dinero. Resultado en el estado real: arrastre $335.44 → $355.44, faltante $365.44, ganado
      $1,443.56, idempotente (marcas corr92 + corr96 + corr97). posteriorB96 queda apuntando a la
      comprobación de la 97, para que una llamada vieja a corrArrastreB96() use la misma guarda estricta.
   2) PAGEERROR «Map not found for provided id.» una vez al entrar a Rutas, con la 96 puesta. Por qué el
      tapado de buzon96 no lo atrapó (revisado en el código del plugin @capacitor/google-maps, dist/esm/map.js):
      a) updateMapBounds() del plugin es SÍNCRONO y suelta la promesa de CapacitorGoogleMaps.onScroll()
         sin atraparla ni devolverla: el envoltorio de la 96 veía «sin promesa» y el rechazo quedaba suelto.
      b) El ResizeObserver interno del plugin llama CapacitorGoogleMaps.onResize()/onDisplay() también
         suelto, y se instala ANTES de crear el mapa nativo (create espera 200 ms): al entrar a Rutas el
         elemento cambia de tamaño, onResize pide un id que aún no existe (o ya se destruyó) y rechaza.
         Además GMAPA_PL es OTRO registerPlugin('CapacitorGoogleMaps') distinto del objeto interno del
         plugin: envolver GMAPA_PL (buzon96) no envuelve las llamadas internas. Y onResize/onDisplay ni
         estaban en la lista de la 96.
      c) buzon91 (enableTrafficLayer) y buzon90/91 (destroy tardío) corren en el .then interno, ANTES de
         que buzon96 envuelva la instancia en su .then externo, con try/catch solo síncrono.
      d) El listener unhandledrejection de la 96 va después del de l70 y preventDefault no evita el
         PAGEERROR: hay que evitar el rechazo suelto en la raíz, no taparlo al final.
      Arreglo angosto, solo ese mensaje exacto, sin anotar falla, con respaldo Leaflet si no monta:
      - Se envuelven los métodos del PROTOTIPO de GoogleMap (GMAPA.prototype), no solo la instancia: así
        también quedan atrapadas las llamadas internas tempranas de buzon90/91 y del mapa grande (l52).
      - updateMapBounds se reimplementa llamando GMAPA_PL.onScroll({id,mapBounds}) con catch (la misma
        llamada nativa, pero ya no suelta).
      - El ResizeObserver del plugin se neutraliza solo para elementos de mapa (capacitor-google-map,
        #gmel o el element de un create marcado por esta capa): su callback ya no puede soltar
        onResize/onDisplay. Tras crear, esta capa pone su propio ResizeObserver que llama
        GMAPA_PL.onResize/onDisplay con catch del mensaje exacto, y lo desconecta al destruir.
      - GMAPA_PL se envuelve también en onResize/onDisplay (además de destroy/onScroll/toques de la 96).
      - apErr/console.error/unhandledrejection de ese mensaje exacto se siguen tapando (como la 96).
      Otros errores no se tapan: los de datos (pines/líneas/cámara) se relanzan a su camino de antes y los
      de casa se anotan como «mapas», no como error interno. Si Google no monta, el rechazo de create sigue
      su camino (l57 marca _gmFail y entra Leaflet; buzon91 cuenta fallas y pausa el inline).
   Va después de buzon96, antes de tema-quieto-fin.js. Nombres B97 / corr97.
   No borra registros. El único dinero que mueve es la corrección comprobada del punto 1.
   ============================================================================================ */

/* ---------- 1) comisión: venta posterior comprobada también sin hora ---------- */
function histB97(x) {
  if (typeof histB92 === 'function') { histB92(x); return; }
  S.hist = S.hist || [];
  S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: 'La app', x: x });
}
/* Comisión posterior comprobada: TODA la «comisión que faltó» de esa semana debe ser de ventas del
   día fin, con id, folio único en la semana, llaves fuera de comPag86.ids, sumando exactamente el
   faltante y falta.m. Con hora se exige además > h88. Sin hora se acepta solo con todo lo demás.
   Si algo no cuadra, null y no se mueve dinero. */
function posteriorB97(c, p, ventasP, faltante) {
  var P = c && c.comPag86;
  if (!P || P.ini !== p.ini || P.hasta !== p.fin || typeof comFalta86 !== 'function') return null;
  if (typeof llavesB92 !== 'function') return null;
  var falta = null;
  try { falta = comFalta86(c); } catch (e) { return null; }
  if (!falta || !falta.L || !falta.L.length) return null;
  /* la que faltó, tal cual: ventas de verdad (con id, no recuperadas) */
  for (var j = 0; j < falta.L.length; j++) {
    if (!falta.L[j] || !falta.L[j].id) return null;
    if (typeof recuperadaB92 === 'function' && recuperadaB92(falta.L[j])) return null;
  }
  var llavesFalta = {};
  falta.L.forEach(function (l) { llavesB92(l).forEach(function (k) { llavesFalta[k] = 1; }); });
  var cand = ventasP.filter(function (o) {
    return llavesB92(o.l).some(function (k) { return llavesFalta[k]; });
  });
  if (cand.length !== falta.L.length) return null; /* la que faltó trae algo fuera de las ventas de la semana (o folio repetido) */
  var idsYa = {};
  (P.ids || []).forEach(function (i) { idsYa[String(i)] = 1; });
  var suma = 0, sinHora = false;
  for (var i = 0; i < cand.length; i++) {
    var o = cand[i], hora = o.l.h || o.l.hora || '';
    if (o.f !== p.fin) return null; /* toda la que faltó debe ser del día fin */
    if (!o.l.id) return null; /* venta de verdad, no recuperada */
    if (typeof recuperadaB92 === 'function' && recuperadaB92(o.l)) return null;
    if (!o.l.folio107) return null; /* sin folio no hay forma de comprobar que no se repite */
    var conEseFolio = ventasP.filter(function (x) { return x.l && x.l.folio107 === o.l.folio107; }).length;
    if (conEseFolio !== 1) return null; /* folio repetido en la semana: no se acepta sin hora ni con hora */
    if (llavesB92(o.l).some(function (k) { return idsYa[String(k)]; })) return null; /* esa nómina sí la reconoció: no es posterior */
    if (hora) {
      if (P.f88 === p.fin && P.h88 && hora <= P.h88) return null; /* era de antes de registrar la nómina */
    } else sinHora = true;
    var com = num(comDeLog(c, o.l));
    if (!(com > 0)) return null;
    suma = r2(suma + com);
  }
  if (Math.abs(suma - r2(faltante)) > 0.001) return null; /* no explica el faltante exacto al centavo */
  if (Math.abs(r2(falta.m) - suma) > 0.001) return null;
  return { L: cand, m: suma, sinHora: sinHora };
}
function corrArrastreB97() {
  if (S.role !== 'admin' || S.encOn) return 0;
  if (typeof llavesB92 !== 'function' || typeof dedupeB92 !== 'function' ||
      typeof logsFechaB92 !== 'function' || typeof recuperadaB92 !== 'function' ||
      typeof folioRepB92 !== 'function') return 0; /* sin buzon92 no se mueve dinero */
  var hechos = 0;
  (S.choferes || []).forEach(function (c) {
    try {
      if (!c || !c.sz || c.sz.tipo !== 'base') return;
      var pagos = (S.pagosSueldo || []).filter(function (p) { return p && +p.ch === +c.id && p.ini && p.fin && p.det86; })
        .sort(function (a, b) { return String(a.ini).localeCompare(String(b.ini)); });
      pagos.forEach(function (p, i) {
        try {
          if (p.corr92 || p.corr96 || p.corr97) return; /* ya corregido (92, 96 o 97): no duplica */
          var pv = pagos[i - 1];
          if (!pv || !(pv.fin < p.ini)) return;
          var todasPv = dedupeB92(logsFechaB92(c, pv.ini, pv.fin));
          var rec = todasPv.filter(function (o) { return recuperadaB92(o.l) && folioRepB92(o, todasPv, {}); });
          if (!rec.length) return;
          var mRep = r2(sum(rec, function (o) { return num(comDeLog(c, o.l)); }));
          if (!(mRep > 0)) return;
          var queda = num(p.det86.queda);
          if (!(queda > 0)) return; /* solo arrastre pendiente; si ya se pagó en dinero no se toca aquí */
          var f = (S.faltantes || []).filter(function (x) {
            return x && +x.ch === +c.id && x.arrastre && x.pend && x.fecha === p.f && Math.abs(num(x.m) - queda) <= 0.01;
          })[0];
          if (!f || f.corr92 || f.corr96 || f.corr97) return;
          if (typeof dias118 !== 'function' || typeof diaSz118 !== 'function') return;
          var D = dias118(c, p.ini, p.fin);
          var ventasP = dedupeB92(logsFechaB92(c, p.ini, p.fin));
          var comP = r2(sum(ventasP, function (o) { return num(comDeLog(c, o.l)); }));
          var vjM = typeof vjPago109 === 'function' ? vjPago109(c, p.ini, p.fin).m : r2((S.vjHist || []).filter(function (x) { return x && x.quien === c.n && x.f >= p.ini && x.f <= p.fin; }).length * num(c.sz.comViaje));
          var prima = (typeof sdLey118 === 'function') ? r2(D.vac.length * sdLey118(c) * 0.25) : 0;
          var base = r2(diaSz118(c) * D.tr + vjM + prima + num(p.det86.bo));
          var dif = r2(num(p.det86.gano) - r2(base + comP));
          var post = null;
          if (Math.abs(dif - mRep) > 0.01) {
            /* ¿la diferencia es menor porque una venta del día fin entró después de registrar la
               nómina y su comisión hoy infla comP? Solo se acepta la explicación exacta (con o sin hora). */
            var faltante = r2(mRep - dif);
            if (!(faltante > 0)) return;
            post = posteriorB97(c, p, ventasP, faltante);
            if (!post) return; /* no cuadra con esa explicación: no se mueve dinero */
            dif = r2(num(p.det86.gano) - r2(base + r2(comP - post.m)));
            if (Math.abs(dif - mRep) > 0.01) return;
          }
          var marca = 'se le corrigió lo que quedó debiendo';
          if ((S.hist || []).some(function (h) { return h && typeof h.x === 'string' && h.x.indexOf(marca) > -1 && h.x.indexOf(c.n) > -1 && h.x.indexOf(p.ini) > -1; })) return;
          var antes = num(f.m);
          f.m = r2(antes + mRep); f.corr92 = mRep; f.corr96 = mRep; f.corr97 = mRep;
          var ventasPost = post ? post.L.map(function (o) {
            return { id: o.l.id, folio: o.l.folio107 || '', h: o.l.h || o.l.hora || '', com: r2(num(comDeLog(c, o.l))) };
          }) : [];
          p.corr92 = { m: mRep, f: iso(TODAY), ganoAntes: num(p.det86.gano), quedaAntes: queda, folios: rec.map(function (o) { return o.l.folio107; }) };
          p.corr96 = { m: mRep, f: iso(TODAY), comP: comP, posterior: post ? post.m : 0, ventasPosterior: ventasPost };
          p.corr97 = { m: mRep, f: iso(TODAY), comP: comP, posterior: post ? post.m : 0, sinHora: !!(post && post.sinHora), ventasPosterior: ventasPost };
          p.det86.gano = r2(num(p.det86.gano) - mRep);
          p.det86.queda = r2(queda + mRep);
          if (c.comPag86 && c.comPag86.ids) {
            /* solo las recuperadas ya pagadas; la venta posterior NO se marca pagada: sigue faltando */
            rec.forEach(function (o) { llavesB92(o.l).forEach(function (k) { if (c.comPag86.ids.indexOf(k) < 0) c.comPag86.ids.push(k); }); });
          }
          histB97('A ' + c.n + ' ' + marca + ' de la semana del ' + p.ini + ' al ' + p.fin + ': eran ' + money(antes) + ' y son ' + money(f.m) + '. La comisión de ' + money(mRep) + ' de ventas recuperadas del ' + rec[0].f + ' (folio ' + rec[0].l.folio107 + ' repetido, sin id ni hora) ya se había pagado la semana anterior y se sumó otra vez como «comisión que faltó».' +
            (post ? ' La comprobación excluyó ' + money(post.m) + ' de comisión de venta(s) del ' + p.fin + ' que entraron después de registrar la nómina' +
              (post.sinHora ? ' (sin hora guardada; comprobado porque toda la comisión que faltó es de ese día, con id, folio no repetido en la semana, ninguna llave en el registro de esa nómina y suma exacta al centavo)' : '') +
              ' y quedan como comisión que faltó para la semana siguiente (no se marcaron pagadas).' : '') +
            ' No se borró ningún registro.');
          (S.avPrecio = S.avPrecio || []).push('Se corrigió el arrastre de ' + c.n + ': quedó debiendo ' + money(f.m) + ' (antes ' + money(antes) + ') por una comisión de ' + money(mRep) + ' que se había sumado dos veces.');
          hechos++;
        } catch (er) {}
      });
    } catch (er) {}
  });
  return hechos;
}

/* ---------- 2) «Map not found for provided id»: evitar el rechazo suelto en la raíz ---------- */
function esMapNotFoundB97(e) {
  var m = e && (e.message || e);
  return /Map not found for provided id/i.test(String(m || ''));
}
var _respaldoB97 = 0;
function respaldoB97() {
  var ahora = Date.now();
  if (ahora - _respaldoB97 < 1000) return;
  _respaldoB97 = ahora;
  try { if (typeof mapaMonta === 'function') mapaMonta(); } catch (e) {}
}
function notaMapaB97(er) {
  try { if (typeof apErr === 'function') apErr('mapas', 'Google Maps: ' + String((er && er.message) || er).slice(0, 160), 'mapas'); } catch (e) {}
}
/* métodos de casa (destruir/mover/tocar/prender capas): un error ahí no debe salir como falla interna.
   Los de datos (pines, líneas, cámara) relanzan lo que no sea el mensaje exacto, como antes. */
var METODOS_CASA_B97 = {
  destroy: 1, updateMapBounds: 1, enableTouch: 1, disableTouch: 1,
  enableCurrentLocation: 1, enableTrafficLayer: 1, enableClustering: 1, disableClustering: 1,
  enableIndoorMaps: 1, enableAccessibilityElements: 1, setPadding: 1, setMapType: 1
};
var METODOS_MAPA_B97 = ['destroy', 'enableTouch', 'disableTouch', 'enableClustering', 'disableClustering',
  'addTileOverlay', 'removeTileOverlay', 'addMarker', 'addMarkers', 'removeMarker', 'removeMarkers',
  'addPolygons', 'addPolylines', 'removePolygons', 'addCircles', 'removeCircles', 'removePolylines',
  'setCamera', 'getMapType', 'setMapType', 'enableIndoorMaps', 'enableTrafficLayer',
  'enableAccessibilityElements', 'enableCurrentLocation', 'setPadding', 'getMapBounds', 'fitBounds'];
function valorVacioB97(nom) { return /^add(Markers|Polygons|Polylines|Circles)$/.test(nom) ? [] : undefined; }
function atrapaMapaB97(nom, er) {
  if (esMapNotFoundB97(er)) { respaldoB97(); return valorVacioB97(nom); }
  if (METODOS_CASA_B97[nom]) { notaMapaB97(er); return undefined; }
  throw er; /* datos del mapa: que lo vea el camino de antes (gmDatos y compañía) */
}
/* updateMapBounds del plugin suelta onScroll sin devolver la promesa: se hace la misma llamada
   nativa por GMAPA_PL, ya con catch. Solo el mensaje exacto se tapa; otro error se anota «mapas». */
function updateMapBoundsB97() {
  var m = this;
  try {
    if (!m || !m.element || typeof m.element.getBoundingClientRect !== 'function') return Promise.resolve(undefined);
    var r = m.element.getBoundingClientRect();
    var pl = window.GMAPA_PL;
    if (!pl || typeof pl.onScroll !== 'function') { respaldoB97(); return Promise.resolve(undefined); }
    var p = pl.onScroll({ id: m.id, mapBounds: { x: r.x, y: r.y, width: r.width, height: r.height } });
    if (!p || typeof p.catch !== 'function') return Promise.resolve(undefined);
    return p.catch(function (er) {
      if (esMapNotFoundB97(er)) { respaldoB97(); return undefined; }
      notaMapaB97(er); return undefined;
    });
  } catch (er) {
    if (esMapNotFoundB97(er)) { respaldoB97(); return Promise.resolve(undefined); }
    notaMapaB97(er); return Promise.resolve(undefined);
  }
}
function envuelveProtoB97() {
  var proto = window.GMAPA && window.GMAPA.prototype;
  if (!proto || proto._pn97) return;
  try { proto._pn97 = 1; } catch (e) { return; }
  METODOS_MAPA_B97.forEach(function (nom) {
    if (typeof proto[nom] !== 'function') return;
    var orig = proto[nom];
    proto[nom] = function () {
      var m = this;
      if (nom === 'destroy') {
        try { if (m && m._ro97) { m._ro97.disconnect(); m._ro97 = null; } } catch (e) {}
        try { if (m && m.element) delete m.element._pn97map; } catch (e) {}
      }
      var p;
      try { p = orig.apply(m, arguments); } catch (er) { return Promise.resolve(atrapaMapaB97(nom, er)); }
      if (!p || typeof p.catch !== 'function') return p;
      return p.catch(function (er) { return atrapaMapaB97(nom, er); });
    };
  });
  proto.updateMapBounds = updateMapBoundsB97;
}
/* GMAPA_PL: además de lo de buzon96, onResize/onDisplay (las del ResizeObserver interno) */
function envuelvePLB97() {
  var pl = window.GMAPA_PL;
  if (!pl || pl._pn97) return;
  try { pl._pn97 = 1; } catch (e) { return; }
  ['destroy', 'onScroll', 'onResize', 'onDisplay', 'enableTouch', 'disableTouch'].forEach(function (nom) {
    if (typeof pl[nom] !== 'function') return;
    var orig = pl[nom];
    pl[nom] = function () {
      var p;
      try { p = orig.apply(pl, arguments); } catch (er) {
        if (esMapNotFoundB97(er)) { respaldoB97(); return Promise.resolve(undefined); }
        notaMapaB97(er); return Promise.resolve(undefined);
      }
      if (!p || typeof p.catch !== 'function') return p;
      return p.catch(function (er) {
        if (esMapNotFoundB97(er)) { respaldoB97(); return undefined; }
        notaMapaB97(er); return undefined;
      });
    };
  });
}
/* ResizeObserver: el interno del plugin observa el elemento del mapa y suelta onResize/onDisplay
   antes de que el mapa exista (o después de destruido). Solo para elementos de mapa se neutraliza;
   cualquier otro elemento pasa al ResizeObserver de verdad, igual que antes. */
var RealROB97 = (typeof window !== 'undefined' && window.ResizeObserver) || null;
function esElementoMapaB97(el) {
  return !!(el && (el._pn97map || el.tagName === 'CAPACITOR-GOOGLE-MAP' || el.id === 'gmel'));
}
function instalaROB97() {
  if (!RealROB97 || window.ResizeObserver && window.ResizeObserver._pn97) return;
  function ROB97(cb) { this._cb = cb; this._real = null; this._mapa = []; }
  ROB97.prototype.observe = function (el) {
    if (esElementoMapaB97(el)) { if (this._mapa.indexOf(el) < 0) this._mapa.push(el); return; }
    if (!this._real) this._real = new RealROB97(this._cb);
    this._real.observe(el);
  };
  ROB97.prototype.unobserve = function (el) {
    var i = this._mapa.indexOf(el);
    if (i > -1) { this._mapa.splice(i, 1); return; }
    if (this._real) this._real.unobserve(el);
  };
  ROB97.prototype.disconnect = function () {
    this._mapa = [];
    if (this._real) this._real.disconnect();
  };
  ROB97._pn97 = 1;
  try { window.ResizeObserver = ROB97; } catch (e) {}
  if (window.ResizeObserver !== ROB97) {
    try { Object.defineProperty(window, 'ResizeObserver', { value: ROB97, writable: true, configurable: true }); } catch (e) {}
  }
}
instalaROB97();
/* observador propio tras crear: misma lógica del plugin (onResize al cambiar tamaño, onDisplay al
   reaparecer), pero por GMAPA_PL envuelto, con catch del mensaje exacto y sin anotar falla. */
function observadorPropioB97(m) {
  try {
    if (!m || !m.element || !RealROB97 || m._ro97) return;
    var el = m.element, r0 = el.getBoundingClientRect ? el.getBoundingClientRect() : { width: 0, height: 0 };
    var ultimo = { width: r0.width, height: r0.height, oculto: r0.width === 0 && r0.height === 0 };
    var ro = new RealROB97(function () {
      try {
        if (!m.element || !el.getBoundingClientRect) return;
        var r = el.getBoundingClientRect();
        var oculto = r.width === 0 && r.height === 0;
        var pl = window.GMAPA_PL;
        if (!oculto && pl) {
          var bounds = { x: r.x, y: r.y, width: r.width, height: r.height };
          if (ultimo.oculto && typeof pl.onDisplay === 'function') pl.onDisplay({ id: m.id, mapBounds: bounds });
          else if ((ultimo.width !== r.width || ultimo.height !== r.height) && typeof pl.onResize === 'function') pl.onResize({ id: m.id, mapBounds: bounds });
        }
        ultimo = { width: r.width, height: r.height, oculto: oculto };
      } catch (er) {
        if (esMapNotFoundB97(er)) respaldoB97(); else notaMapaB97(er);
      }
    });
    ro.observe(el);
    m._ro97 = ro;
  } catch (e) {}
}
function envuelveCreateB97() {
  if (!window.GMAPA || window.GMAPA._pn97 || typeof window.GMAPA.create !== 'function') return;
  var crear = window.GMAPA.create;
  window.GMAPA.create = function (o) {
    /* marcar el elemento antes de que el plugin instale su ResizeObserver interno */
    try { if (o && o.element) o.element._pn97map = 1; } catch (e) {}
    var p = crear.apply(this, arguments);
    if (!p || typeof p.then !== 'function') return p;
    /* si no monta, el rechazo sigue su camino (l57 marca _gmFail y entra Leaflet; buzon91 pausa);
       solo se llama al respaldo y se limpia la marca, sin anotar el mensaje exacto como falla */
    return p.then(function (m) { observadorPropioB97(m); return m; }, function (er) {
      try { if (o && o.element) delete o.element._pn97map; } catch (e) {}
      if (esMapNotFoundB97(er)) respaldoB97();
      throw er;
    });
  };
  window.GMAPA._pn97 = 1;
}
function instalaMapaB97() {
  instalaROB97();
  envuelveProtoB97();
  envuelvePLB97();
  envuelveCreateB97();
}
instalaMapaB97();
var intentosB97 = 0;
var ivB97 = setInterval(function () {
  instalaMapaB97();
  if (((window.GMAPA && window.GMAPA._pn97) && (window.GMAPA_PL && window.GMAPA_PL._pn97)) || ++intentosB97 > 20) clearInterval(ivB97);
}, 500);
/* red de seguridad angosta: solo ese mensaje exacto, sin anotarlo como falla (como buzon96) */
if (typeof apErr === 'function') {
  var _apErrB97 = apErr;
  apErr = function (tipo, txt, donde) {
    if (esMapNotFoundB97(txt)) { respaldoB97(); return; }
    return _apErrB97.apply(this, arguments);
  };
}
(function () {
  var ce = console.error;
  console.error = function () {
    for (var i = 0; i < arguments.length; i++) {
      if (esMapNotFoundB97(arguments[i])) { respaldoB97(); return; }
    }
    return ce.apply(console, arguments);
  };
})();
window.addEventListener('unhandledrejection', function (e) {
  if (e && esMapNotFoundB97(e.reason)) {
    try { e.preventDefault(); } catch (er) {}
    respaldoB97();
  }
});

/* ---------- dibujo: corrección del arrastre (con freno, como buzon92/96) ---------- */
var _ultCorrB97 = 0;
var _rdB97 = render;
render = function () {
  try {
    if (S.role === 'admin' && !S.encOn && Date.now() - _ultCorrB97 > 5000) {
      _ultCorrB97 = Date.now();
      corrArrastreB97();
    }
  } catch (e) {}
  return _rdB97.apply(this, arguments);
};
