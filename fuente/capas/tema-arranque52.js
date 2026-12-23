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
function arr52Ruta() {
  try {
    if (S.chofHoy == null || typeof plan81 !== 'function') return false;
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
var _rdArr52 = render;
render = function () {
  try { var c = arr52Veh(); if (arr52Ruta() || c) { try { if (typeof nbEmpuja === 'function') nbEmpuja(); } catch (er) {} } } catch (e) {}
  return _rdArr52.apply(this, arguments);
};

/* ---------- 5) asignarle un pedido al chofer que ya lleva a ese cliente hoy ----------
   Antes le llegaba "Ya no llevas el pedido de …: se lo pasaron a (él mismo)" y se quitaba y volvía a poner la parada.
   (Salió al armar bien la ruta del primer día.) Ahora solo se marca como pedido y le llega "Pedido para hoy". */
var _p57Arr52 = p57Asigna;
p57Asigna = function (c, id) {
  try {
    var e = est57(c);
    if (e.ch && +e.ch.id === +id) {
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
