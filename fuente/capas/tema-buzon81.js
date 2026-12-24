/* ===================== 81 · Bloque de los reportes 0120 (chofer y dueño, 24 dic) ===================== */

/* ---------- 1 · Los clientes que Rutas le dio a un chofer hoy y no están en su ruta se recuperan solos (0120 #1) ----------
   Pasaba: con la 1.0.103 se perdieron 3 clientes: en Rutas son de ese chofer hoy (rutaOv81 · ch), pero no estaban en su lista de
   paradas, así que nadie los visitaba y el dueño no los podía mover. Ahora el celular del chofer, al abrir o al recibir cambios,
   agrega a su ruta de hoy los clientes que Rutas le asignó hoy y que no tiene, y le avisa. */
function rec81() {
  if (S.role !== 'rep' || S.chofHoy == null || S.arOn) return [];
  var f = hoy81(); if (S.rutaDia80 && S.rutaDia80 !== f) return [];
  var o = (S.rutaOv81 || {})[f]; if (!o) return [];
  S.stops = S.stops || []; var add = [];
  Object.keys(o).forEach(function (k) {
    var cid = +k, c = cl(cid); if (!c || c.oculto) return;
    if (ovDe81(f, cid) !== +S.chofHoy) return;
    if (S.stops.some(function (s) { return +s.c === cid; })) return;
    S.stops.push({ c: cid, mv81: 1, rec81: 1 }); add.push(c.n);
  });
  if (add.length) {
    S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: 'Se recuperaron en la ruta de ' + chofN(S.chofHoy) + ': ' + add.join(', ') });
    setTimeout(function () { try { toast('Se agregó a tu ruta: ' + add.join(', ')); } catch (e) {} }, 80);
  }
  return add;
}
var _tm81 = toma81;
toma81 = function () { var r = _tm81.apply(this, arguments); try { if (rec81().length) r = true; } catch (e) { console.error('81 rec', e); } return r; };

/* ---------- 2 · "Ya no vayas con … · lo lleva" decía el nombre del mismo chofer (0120 #2) ----------
   El aviso se arma antes de que llegue el cambio de Rutas a este celular. Ahora busca a quién se le agregó hoy ese cliente;
   si no lo sabe, dice "lo lleva otro chofer" en vez de su propio nombre. */
var _q90b81 = quien90;
quien90 = function (cid) {
  try {
    var Q = (S.rq81 || {})[hoy81()] || {}, best = null;
    Object.keys(Q).forEach(function (k) { var x = Q[k]; if (x && x.op === 'add' && +x.c === +cid && +x.ch !== +S.chofHoy && (!best || num(x.t) > num(best.t))) best = x; });
    if (best) return +best.ch === ADM85 ? 'lo lleva el administrador' : 'lo lleva ' + chofN(best.ch);
  } catch (e) {}
  var r = _q90b81.apply(this, arguments);
  try { if (S.chofHoy != null && r === 'lo lleva ' + chofN(S.chofHoy)) r = 'lo lleva otro chofer'; } catch (e) {}
  return r;
};

/* ---------- 3 · El simulador "Vehículos → Simular venta o compra" ya se cierra (auditoría 1 #1) ----------
   Pasaba: la × la atendía el simulador de viaje (l42) y solo cerraba el suyo; este se quedaba encima de todo, aun al reabrir la app.
   Ahora la × cierra el que esté abierto, y al abrir la app no se queda ningún simulador de vehículo abierto. */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="simx"]'); if (!b) return;
  if (S.sim2) return;
  if (S.sim) { e.preventDefault(); e.stopImmediatePropagation(); S.sim = null; render(); }
}, true);
try { if (S && S.sim) S.sim = null; } catch (e) {}
