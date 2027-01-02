/* ===================== TEMA · Buzón 109: el sueldo por viaje de carga es un extra, y se puede cambiar (unión Pecas + nube, 1 ene) =====================
   Decisión de Ricardo: el sueldo por viaje es EXTRA por defecto, configurable.
   Lo que pasaba: al costo de la fruta se le sumaba el sueldo del día de quien fue por ella MÁS la comisión por viaje; pero el sueldo del
   día ya lo resta el Cuadre, así que se restaba dos veces. Y si se escribía otra cantidad para ese viaje, el pago de la semana seguía
   usando la comisión fija.
   Ahora:
     - «Se paga aparte» (por defecto): al costo entra solo lo que se paga por ese viaje (la comisión por viaje, o lo que escribas), y esa
       misma cantidad es la que sale en su pago de la semana. Si contestas que no se le asignó, es $0 en los dos lados.
     - «Va dentro de su sueldo»: no se paga extra y no se suma al costo (su sueldo del día ya lo resta el Cuadre).
   Se cambia en Personal → Sueldos (solo el administrador) y queda en el historial. Los viajes ya guardados no cambian: cada carga guarda
   con qué regla se hizo (sd109). Nombres 109. Va después de buzon108, antes de tema-quieto-fin.js.
   ============================================================================================ */
function modo109() { return S.cfg && S.cfg.sdViaje === 'mismo' ? 'mismo' : 'extra'; }

/* ---------- lo que se sugiere y lo que entra al costo ---------- */
var _suD109 = suelDia68, EN109 = 0;
suelDia68 = function (ch) { var z = _suD109.apply(this, arguments); return EN109 ? z : { s: 0, c: modo109() === 'extra' ? num(z.c) : 0 }; };
/* el costo de repartir sí usa el sueldo del día: se queda igual */
var _ceE109 = cierreExtra68;
cierreExtra68 = function () { EN109++; try { return _ceE109.apply(this, arguments); } finally { EN109--; } };
var _cvD109 = cvDef;
cvDef = function (c) {
  var D = _cvD109.apply(this, arguments);
  try { if (c && c.suelOn == null && !(c.cv && c.cv.ok)) { D.sueldo = 0; if (modo109() === 'mismo') D.com = 0; } } catch (e) {}
  return D;
};
/* en «va dentro de su sueldo» no hay nada que preguntar */
var TIT109 = '¿Se le asignó un sueldo por este viaje?';
function sinPregunta109(h) {
  h = String(h); var i = h.indexOf(TIT109); if (i < 0) return h;
  var a = h.lastIndexOf('<div class="card c68"', i); if (a < 0) return h;
  var q = h.indexOf('data-v="si"', i), fin = h.indexOf('No se suma sueldo.</div></div>', i); if (q < 0 || fin < 0) return h;
  return h.slice(0, a) + '<div class="card note" data-x="viaje109" style="padding:12px 14px;margin-top:10px"><b>El viaje va dentro de su sueldo</b><div class="lbl">No se paga aparte ni se suma al costo de la fruta. Se cambia en Personal → Sueldos.</div></div>' + h.slice(fin + 'No se suma sueldo.</div></div>'.length);
}
var _cmX109 = cmX68;
cmX68 = function () { var x = _cmX109.apply(this, arguments); if (modo109() === 'mismo') { x.sOn = 'no'; x.sm = ''; } return x; };
var _cmC109 = cmCostCards68;
cmCostCards68 = function () { var h = _cmC109.apply(this, arguments); return modo109() === 'mismo' ? sinPregunta109(h) : h; };
var _cvP109 = cvPasoHTML;
cvPasoHTML = function (c, P) {
  if (P === 'costo' && modo109() === 'mismo' && c && c.suelOn == null) { c.suelOn = false; c.suelM = ''; }
  var h = _cvP109.apply(this, arguments);
  return P === 'costo' && modo109() === 'mismo' && c && c.suelOn === false ? sinPregunta109(h) : h;
};

/* ---------- cada carga guarda con qué regla se hizo ---------- */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="cmguardar"],[data-act="cmpvok"],[data-act="cvconfirm2"]'); if (!b) return;
  var n0 = (S.cargas || []).length, id = b.dataset.act === 'cvconfirm2' ? +b.dataset.id : null, m = modo109();
  setTimeout(function () {
    try {
      var c = id != null ? S.cargas.filter(function (x) { return x.id === id; })[0] : (S.cargas.length > n0 ? S.cargas[S.cargas.length - 1] : null);
      if (!c || c.sd109 || (id != null && !(c.cv && c.cv.ok))) return;
      c.sd109 = m;
      (S.vjHist || []).forEach(function (v) { if (v && v.cid === c.id) v.sd109 = m; });
    } catch (er) {}
  }, 0);
}, true);

/* ---------- lo que se le paga en la semana: lo mismo que entró al costo ---------- */
function pagoViaje109(c, v) {
  var fija = num(c.sz && c.sz.comViaje), g = (S.cargas || []).filter(function (x) { return x.id === v.cid; })[0], m = (g && g.sd109) || v.sd109;
  if (!m) return fija; /* viajes de antes: como siempre */
  if (m === 'mismo') return 0;
  if (!g || g.suelOn == null) return fija;
  return g.suelOn ? num(g.suelM) : 0;
}
function vjPago109(c, ini, hasta) {
  var L = (S.vjHist || []).filter(function (x) { return x && x.quien === c.n && x.f >= ini && x.f <= hasta; }).map(function (v) { return { f: v.f, par: v.par || '', m: r2(pagoViaje109(c, v)) }; });
  return { n: L.length, L: L, m: r2(sum(L, function (x) { return x.m; })) };
}
var _szC109 = szCalc;
szCalc = function (c) {
  var k = _szC109.apply(this, arguments);
  try {
    if (k && k.vjN && k.ini && k.hasta) {
      var p = vjPago109(c, k.ini, k.hasta), d = r2(p.m - num(k.vjM));
      k.vj109 = p;
      if (Math.abs(d) > 0.004) { k.vjM = p.m; k.br = r2(num(k.br) + d); k.pagar = Math.max(0, r2(k.br - num(k.ad) - num(k.fa))); k.resto = Math.max(0, r2(num(k.ad) + num(k.fa) - k.br)); }
    }
  } catch (e) {}
  return k;
};
var _szD109 = szDesg;
szDesg = function (c) {
  var h = String(_szD109.apply(this, arguments));
  try {
    var k = szCalc(c), fija = num(c.sz && c.sz.comViaje);
    if (k && k.vj109 && k.vj109.L.some(function (x) { return Math.abs(x.m - fija) > 0.004; }))
      h = h.replace('Viajes de carga (' + k.vjN + ' × ' + money(fija) + ')', 'Viajes de carga: ' + k.vj109.L.map(function (x) { return fmtF(x.f) + ' ' + money(x.m); }).join(' · '));
  } catch (e) {}
  return h;
};

/* ---------- el ajuste ---------- */
function ajuste109() {
  var m = modo109(), bt = function (v, t) { return '<button data-act="sdviaje109" data-v="' + v + '" aria-pressed="' + (m === v) + '" style="min-height:56px">' + (m === v ? '✓ ' : '') + t + '</button>'; };
  return '<div class="card" data-x="aj109" style="padding:12px 14px"><b>Cuando alguien va por la fruta</b><div class="chips" style="margin:8px 0;flex-wrap:wrap" role="group" aria-label="Cómo se paga el viaje de carga">' + bt('extra', 'Se paga aparte') + bt('mismo', 'Va dentro de su sueldo') + '</div>'
    + '<div class="lbl">' + (m === 'extra' ? 'Se suma a su pago de la semana y al costo de esa fruta. La cantidad normal se pone en cada persona («Comisión por viaje de carga») y se puede cambiar en cada viaje.' : 'No se paga extra ni se suma al costo de la fruta.') + ' Los viajes ya guardados no cambian.</div></div>';
}
var _sue109 = sueldos;
sueldos = function () { var h = _sue109.apply(this, arguments); return S.role === 'admin' && !S.encOn && typeof h === 'string' ? ajuste109() + h : h; };
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="sdviaje109"]'); if (!b) return;
  e.preventDefault(); e.stopImmediatePropagation();
  var v = b.dataset.v === 'mismo' ? 'mismo' : 'extra'; if (S.role !== 'admin' || S.encOn || v === modo109()) return;
  S.cfg = S.cfg || {}; S.cfg.sdViaje = v;
  S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: 'Sueldo por viaje de carga: ' + (v === 'extra' ? 'se paga aparte' : 'va dentro de su sueldo') });
  toast(v === 'extra' ? 'El viaje se paga aparte' : 'El viaje va dentro de su sueldo'); render();
}, true);
