/* ===================== 52 · Negocio nuevo: que pueda salir a repartir desde el primer día (23 dic · pruebas en celulares) =====================
   Lo encontró el Claude de la PC probando un negocio desde cero (APK de pruebas 1.0.84):
   1) Los vehículos de "Camión" de la configuración inicial salían con la marca "no sale a ruta" del tráiler de ejemplo (y su motor,
      peso vacío y viajes al mes): al chofer le decía "No hay vehículos disponibles" y el dueño no lo podía quitar. Ahora un vehículo
      nuevo no trae esos datos del ejemplo. Y si en un negocio NINGÚN vehículo puede salir a ruta por esa marca, se la quita (con historial).
   2) El primer chofer amanecía con la ruta vacía el día de la configuración (su lista de hoy quedaba "ya armada" pero sin nadie).
      Ahora, al terminar la configuración (y si pasa con un negocio ya hecho, antes de que salga), se le arma con sus clientes de hoy.
   3) Con precio $260 / $18 (iguales a los del ejemplo) no se podía terminar la configuración: la limpieza de los precios de ejemplo
      los regresaba a $0 cada vez que llegaban datos de la nube. Ahora esa limpieza se hace una sola vez, al principio.
   4) El chofer podía entrar a la configuración inicial del dueño (y cambiarle el inventario). Ahora el chofer ve "El administrador está
      terminando de configurar la app" y no puede escribir nada ahí.
   No cambia ninguna cuenta ni borra nada.
   ============================================================================================ */
/* ---------- 1) vehículos nuevos sin los datos del tráiler de ejemplo ---------- */
var _nvArr52 = nuevoVeh;
nuevoVeh = function (o) {
  var t = _nvArr52.apply(this, arguments);
  try {
    if (!(o && o.noRuta)) { delete t.noRuta; }
    if (MODO === 'vacio') { if (!(o && o.motor)) t.motor = ''; if (!(o && o.tara0)) t.tara0 = ''; delete t.viajesMes; }
  } catch (e) {}
  return t;
};
function arr52Veh() {
  try {
    if (MODO !== 'vacio' || !S.veh || (S.setup && !S.setup.fin)) return false;
    var A = vehAct(); if (!A.length || !A.every(function (v) { return v.noRuta; })) return false;
    A.forEach(function (v) { delete v.noRuta; });
    S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: 'La app', x: 'Ningún vehículo podía salir a ruta (marca del ejemplo): ya pueden salir ' + A.map(function (v) { return v.n; }).join(', ') });
    return true;
  } catch (e) { return false; }
}
/* ---------- 2) la ruta de hoy del primer chofer ---------- */
function arr52Ruta(desdeRender) {
  try {
    if (desdeRender && (S.role !== 'rep' || S.arOn)) return false;
    if (S.arOn || S.chofHoy == null || typeof plan81 !== 'function') return false;
    if (S.setup && !S.setup.fin) return false;
    if (Array.isArray(S.stops) && S.stops.length) return false;
    if (S.salida && S.salida.ok) return false;
    if ((S.log || []).length) return false;
    if (S.rutaDia80 && S.rutaDia80 !== hoy81()) return false;
    if (S.cierre && S.cierre.sent) return false;
    var L = plan81(S.chofHoy, hoy81(), []); if (!L.length) return false;
    S.stops = L; S.cur = 0; S.rutaDia80 = hoy81();
    return true;
  } catch (e) { return false; }
}
var _suAp52 = suAplicar;
suAplicar = function () { var r = _suAp52.apply(this, arguments); try { arr52Ruta(); } catch (e) {} return r; };
/* ---------- 3) los precios de ejemplo se limpian una sola vez ---------- */
var _limp52 = limpia80;
limpia80 = function (s) {
  var g = null;
  try {
    if (s && s.setup && !s.setup.fin && s.setup.pr52 && s.precio) {
      g = { R: s.precio.R, M: s.precio.M, may: s.mayP ? JSON.parse(JSON.stringify(s.mayP)) : null, vl: (s.vlProd || []).map(function (p) { return p.p; }) };
    }
  } catch (e) {}
  var r = _limp52.apply(this, arguments);
  try {
    if (g) {
      s.precio.R = g.R; s.precio.M = g.M; if (g.may) s.mayP = g.may; (s.vlProd || []).forEach(function (p, i) { if (g.vl[i] !== undefined) p.p = g.vl[i]; });
    } else if (s && s.setup && !s.setup.fin) s.setup.pr52 = 1;
  } catch (e) {}
  return r;
};
/* ---------- 4) la configuración inicial es solo del administrador ---------- */
function arr52NoAdm() {
  try {
    if (S.role === 'rep') return true;
    if (typeof NB !== 'undefined' && NB.on && NB.perfil && NB.perfil.rol && NB.perfil.rol !== 'admin') return true;
  } catch (e) {}
  return false;
}
var _suH52 = setupHTML;
setupHTML = function () {
  var h = _suH52.apply(this, arguments);
  if (!h || !S.setup || S.setup.fin || !/Asistente de inicio/.test(h) || !arr52NoAdm()) return h;
  return '<div id="setov" role="dialog" aria-label="Configuración en curso"><div class="sw" style="text-align:center;padding-top:60px">'
    + '<div style="font-size:48px">🛠️</div><h2>El administrador está terminando de configurar la app</h2>'
    + '<div class="lbl" style="font-size:16px;margin-top:8px">Cuando termine, aquí te sale tu ruta. No tienes que hacer nada.</div></div></div>';
};
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act^="su"]'); if (!b || !S.setup || S.setup.fin || !arr52NoAdm()) return;
  e.preventDefault(); e.stopImmediatePropagation();
}, true);
['input', 'change'].forEach(function (t) {
  window.addEventListener(t, function (e) { if (S.setup && !S.setup.fin && arr52NoAdm() && e.target && e.target.closest && e.target.closest('#setov')) { e.stopImmediatePropagation(); } }, true);
});
/* "Ya no vayas con…" (av90) es de la ruta del chofer en la que se generó: si en este celular se cambia a otra ruta
   (el administrador entra a "Mi ruta"), no se le enseña el aviso de la ruta del chofer. */
var _rdArr52 = render;
render = function () {
  try { var c = arr52Veh(); if (arr52Ruta(true) || c) { try { if (typeof nbEmpuja === 'function') nbEmpuja(); } catch (er) {} } } catch (e) {}
  try { if (S.av90 && S.av90.ch52 != null && +S.av90.ch52 !== +S.chofHoy) S.av90 = null; } catch (e) {}
  var r = _rdArr52.apply(this, arguments);
  try { if (S.av90 && S.av90.ch52 == null) S.av90.ch52 = +S.chofHoy; } catch (e) {}
  return r;
};

/* ---------- 5) asignarle un pedido al chofer que ya lleva a ese cliente hoy ----------
   Antes le llegaba "Ya no llevas el pedido de …: se lo pasaron a (él mismo)" y se quitaba y volvía a poner la parada.
   (Salió al armar bien la ruta del primer día.) Ahora solo se marca como pedido y le llega "Pedido para hoy". */
var _p57Arr52 = p57Asigna;
p57Asigna = function (c, id) {
  try {
    var e = est57(c);
    if (e.ch && +e.ch.id === +id && !(typeof cerro82 === 'function' && cerro82(id))) {
      var st = p57Stops(id);
      if (st) for (var i = 0; i < (st.length || 0); i++) { var s0 = st[i]; if (s0 && +s0.c === +c.id && !s0.done) s0.ped = true; }
      var tx = c.n + ' (' + (num(c.ped.R) ? num(c.ped.R) + ' cajas' : '') + (num(c.ped.R) && num(c.ped.M) ? ', ' : '') + (num(c.ped.M) ? num(c.ped.M) + ' kg' : '') + ')';
      var sl = null; try { sl = nbRGet(id, 'salida'); } catch (er) {}
      rutaAviso(id, (sl && sl.ok ? 'Tienes una parada nueva: ' : 'Pedido para hoy: ') + tx);
      S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: 'Asignó el pedido de ' + tx + ' a ' + chofN(id) });
      return 'Listo: ' + chofN(id) + ' lleva el pedido de ' + c.n;
    }
  } catch (er) {}
  return _p57Arr52.apply(this, arguments);
};

/* ---------- 6) carga de gasolina: no más litros de los que caben en el tanque ----------
   El chofer podía anotar 300 litros en una camioneta de 80 (y se descontaban del efectivo sin aviso).
   Ahora: más de lo que cabe en el tanque no se acepta; si es más de lo que le faltaba según la aguja, se acepta pero le llega un aviso al dueño. */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="recargar"]'); if (!b || !S.rc) return;
  try {
    var v = vehHoy(), cap = num(v && v.capL), lt = num(S.rc.litros); if (!(cap > 0) || !(lt > 0)) return;
    if (lt > cap * 1.05) { e.preventDefault(); e.stopImmediatePropagation(); toast('No caben ' + lt + ' litros: el tanque de ' + (v.n || 'este vehículo') + ' es de ' + cap + ' litros. Revisa el ticket.'); return; }
    var niv = (S.cierre && (S.cierre.tank || S.cierre.tankIni)) || '', fr = (typeof TANK !== 'undefined' && TANK[niv] != null) ? TANK[niv] : null;
    if (fr != null && lt > cap * (1 - fr) * 1.15 + 5) {
      S.avPrecio = S.avPrecio || [];
      S.avPrecio.push('Revisa la gasolina de ' + chofN(S.chofHoy) + ': anotó ' + lt + ' litros, pero con el tanque en ' + niv + ' solo le cabían unos ' + Math.round(cap * (1 - fr)) + ' (' + (v.n || '') + ')');
    }
  } catch (er) {}
}, true);

/* ---------- 7) odómetro de salida: no se cambia en el cierre, y un salto enorme se confirma ----------
   El chofer salía con 88,412 y en el cierre cambiaba "Odómetro con el que SALIÓ" a 88,460: el dueño veía 10 km en vez de 58.
   Ahora el de salida queda fijo (el que se anotó al iniciar el día): el chofer no lo puede cambiar en el cierre (el administrador sí lo puede corregir).
   Al salir, si el odómetro es más de 1,500 km arriba del último registrado (ej. 99,999), pide escribirlo otra vez y le avisa al dueño. */
var ARR52 = { odoMax: 1500 };
var _sf52 = salFalta124;
salFalta124 = function (p) {
  var r = _sf52.apply(this, arguments); if (r) return r;
  try {
    if (p === 3 && S.role === 'rep') {
      var v = vehHoy(), o = num(S.cierre && S.cierre.odoIni), ult = num(v && v.odo);
      if (ult > 0 && o > ult + ARR52.odoMax && S.salida.odoConf52 !== o) {
        S.salida.odoConf52 = o;
        S.avPrecio = S.avPrecio || [];
        S.avPrecio.push('Revisa el odómetro de ' + chofN(S.chofHoy) + ': salió con ' + o.toLocaleString('es-MX') + ' km y el último registrado de ' + (v.n || 'su vehículo') + ' era ' + ult.toLocaleString('es-MX') + ' km');
        return 'Ese odómetro es ' + (o - ult).toLocaleString('es-MX') + ' km más que el último (' + ult.toLocaleString('es-MX') + '). Revísalo; si está bien, toca Siguiente otra vez';
      }
    }
  } catch (e) {}
  return r;
};
function arr52Fijo() { return S.role === 'rep' && S.salida && S.salida.ok && S.cierre && !S.cierre.sent && num(S.cierre.odoIni) > 0; }
var _rdOdo52 = render;
render = function () { try { if (arr52Fijo()) S.cierre.odoFalta181 = false; } catch (e) {} return _rdOdo52.apply(this, arguments); };
document.addEventListener('input', function (e) {
  var t = e.target; if (!t || !t.dataset || t.dataset.bind !== 'cierre.odoIni' || !arr52Fijo()) return;
  e.stopImmediatePropagation(); t.value = num(S.cierre.odoIni);
}, true);
/* km imposibles con el de salida ya fijo: el chofer revisa el FINAL; si insiste, manda su cierre (no se queda atorado) y al dueño le llega el aviso */
var _kmC52 = km16Cierre;
km16Cierre = function () { if (arr52Fijo()) return null; return _kmC52.apply(this, arguments); };
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="enviar"]'); if (!b || !arr52Fijo()) return;
  var x = null; try { x = _kmC52(); } catch (er) {} if (!x) return;
  var k = num(S.cierre.odo);
  if (S.cierre.km52 === k) { if (S.cierre.km52av !== k) { S.cierre.km52av = k; S.avPrecio = S.avPrecio || []; S.avPrecio.push('Revisa los km de ' + chofN(S.chofHoy) + ': salió con ' + num(S.cierre.odoIni).toLocaleString('es-MX') + ' km y cerró con ' + k.toLocaleString('es-MX') + ' km (' + Math.round(x.km).toLocaleString('es-MX') + ' km)'); } return; }
  e.preventDefault(); e.stopImmediatePropagation(); S.cierre.km52 = k;
  toast('Revisa el odómetro FINAL: así saldrían ' + Math.round(x.km).toLocaleString('es-MX') + ' km (saliste con ' + num(S.cierre.odoIni).toLocaleString('es-MX') + '). Si está bien, toca Enviar otra vez y el administrador lo revisa.');
}, true);
