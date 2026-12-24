/* ===================== 80 · Bloque de los reportes 1626 a 1648 del Claude de la PC (23 dic) =====================
   ---------- 1 · La ventana del viaje ya no se abre sola en el otro celular (1633 #1, 1638 #3) ----------
   Pasaba: "ventana abierta" (S.vw.open) y el formulario del lado (S.vw.side) viajaban por la nube: cuando el chofer abría su viaje o
   un gasto, en el celular del dueño se abría la misma ventana encima de todo, cada ~20 segundos.
   Ahora: abrir/cerrar la ventana y el formulario del lado es de cada celular; lo que llega de la nube no los cambia. */
function vw80K(v, i) { return v && v.t0 ? 't' + v.t0 : 'i' + i; }
var _nbA80v = nbAplica;
nbAplica = function () {
  var antes = {};
  try { (S.vws || []).forEach(function (v, i) { if (v) antes[vw80K(v, i)] = { open: !!v.open, side: v.side == null ? null : v.side }; }); } catch (e) {}
  var r = _nbA80v.apply(this, arguments);
  try {
    (S.vws || []).forEach(function (v, i) {
      if (!v) return; var a = antes[vw80K(v, i)];
      if (a) { v.open = a.open; v.side = a.side; } else { v.open = false; v.side = null; }
    });
  } catch (e) {}
  return r;
};

/* ---------- 2 · Un viaje solo de macho ya no inventa cajas vacías (1641 #1) ----------
   Pasaba: el viaje traía de fábrica "320 vacías" (lo que le cabe al camión). Al salir se llevaba las 12 que había y al terminar
   regresaba 320: la bodega pasó de 12 a 320 vacías sin que nadie las subiera.
   Ahora, mientras el viaje no sale: sin roatán (ni otra fruta en cajas) lleva 0 vacías, y nunca más de las que hay en la bodega.
   Así lo que regresa cuadra con lo que salió. */
function vw80Vac() {
  (S.vws || []).forEach(function (v) {
    if (!v || v.started || v.k === 'done') return;
    var L = []; try { L = vwCajPars(v); } catch (e) {}
    var q = num(v.vacias), max = Math.max(0, num(S.inv && S.inv.vacias));
    if (!L.length) { if (q !== 0) v.vacias = 0; }
    else if (q > max) v.vacias = max;
  });
}
var _rdV80 = render;
render = function () { try { vw80Vac(); } catch (e) {} return _rdV80.apply(this, arguments); };
