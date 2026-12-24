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

/* ---------- 3 · "Efectivo que lleva el chofer" ya suma la fruta (1633 #2, 1638 #2) ----------
   Pasaba: si a un proveedor se le paga con "Efectivo que lleva el chofer", la app decía "Súmale la fruta" pero no la sumaba: al chofer
   le salía "Te dieron $400" y en el viaje "Debe regresar −$10,350"; al terminar, esa cuenta desaparecía.
   Ahora, al asignar el viaje, el efectivo que le das = gastos + fruta que paga él (cajas × 20 kg o kilos × precio acordado), se le dice
   al chofer el desglose, y si no alcanza la caja avisa antes (con un segundo toque se asigna igual). */
function vw80Fruta(v) {
  return r2(sum((v && v.par) || [], function (p) { if ((p.fpago || 'trans') !== 'efe') return 0; var kg = p.t === 'R' || p.u === 'cajas' ? num(p.plan) * KGC_IDEAL : num(p.plan); return kg * num(p.pk); }));
}
var VW80 = { t: 0 };
var _vwA80 = vwAvanzar;
vwAvanzar = function () {
  var v = S.vw, fr = 0, gas = 0;
  try {
    if (v && v.k === 'listo' && S.role === 'admin' && !v.fru80) {
      fr = vw80Fruta(v);
      if (fr > 0) {
        gas = v.efe === '' ? num(vwGastoEst()) : num(v.efe);
        var tot = r2(gas + fr), cj = r2(cajaEsp());
        if (tot > cj + 0.5 && Date.now() - VW80.t > 60000) { VW80.t = Date.now(); toast('Le vas a dar ' + money(tot) + ' (' + money(fr) + ' de fruta y ' + money(gas) + ' de gastos) y en la caja hay ' + money(cj) + '. Si de verdad se lo das, toca otra vez.'); return false; }
        v.efe = String(tot); v.fru80 = fr;
      }
    }
  } catch (e) { console.error('80 fruta', e); }
  var k0 = v && v.k, r = _vwA80.apply(this, arguments);
  try {
    if (fr === 0 && k0 === 'listo' && v && v.k === 'seguir' && S.role === 'admin' && +v.quien !== 2) { S.rutaAv = S.rutaAv || {}; S.rutaAv[v.quien] = (S.rutaAv[v.quien] || []).concat(['Te asignaron un viaje de carga' + (num(v.efe) ? ': te dan ' + money(num(v.efe)) + ' para gastos' : '') + '. Lo ves en Viaje.']); }
    if (fr > 0 && v && v.k === 'seguir') {
      S.rutaAv = S.rutaAv || {}; S.rutaAv[v.quien] = (S.rutaAv[v.quien] || []).concat(['Te asignaron un viaje de carga. Te dan ' + money(num(v.efe)) + ': ' + money(fr) + ' para pagar la fruta y ' + money(num(v.efe) - fr) + ' para gastos. Pide recibo de todo.']);
      S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: 'Le dio ' + money(num(v.efe)) + ' a ' + chofN(v.quien) + ' para el viaje (' + money(fr) + ' de fruta y ' + money(num(v.efe) - fr) + ' de gastos)' });
    }
  } catch (e) {}
  return r;
};
