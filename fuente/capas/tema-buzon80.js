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
