/* ===================== 63 · Contar bodega sin merma falsa · cobrar solo la deuda · corte de mostrador del día (pruebas en celulares, 23 dic) =====================
   Reportes 0951, 0955 y 1011 del Claude de la PC:
   - Contar bodega: la app decía 140 verdes y 1 madura; se contaron 135 y 6 (5 maduraron). Registraba "Merma $900". Ahora, si se cuentan
     las dos (verdes y maduras) del mismo producto, lo que falta de un lado y sobra del otro se compensa: solo es merma lo que falta en total.
   - Cliente que debe y hoy no compra: el paso 1 de la entrega pedía cajas o kilos y no dejaba llegar al abono (paso 2). Ahora deja pasar.
   - El corte de mostrador de otro día ya no se queda en pantalla: al cambiar de día se guarda en la lista de cortes y empieza vacío.
     El faltante del corte se le carga a quien mandó ese corte (antes: al primer vendedor de mostrador).
   ============================================================================================ */
var _cntC63 = cntCalc;
cntCalc = function () {
  var r = _cntC63.apply(this, arguments);
  try {
    var by = {}; r.d.forEach(function (x) { by[x.k] = x; });
    var mR = r.mR, mM = r.mM, comp = [];
    if (by.rv && by.ra) { var n = by.rv.dif + by.ra.dif; mR = Math.max(0, n); if (Math.min(by.rv.dif, by.ra.dif) < 0 && Math.max(by.rv.dif, by.ra.dif) > 0) comp.push('roatán'); }
    if (by.mv && by.ma) { var m = r2(by.mv.dif + by.ma.dif); mM = Math.max(0, m); if (Math.min(by.mv.dif, by.ma.dif) < 0 && Math.max(by.mv.dif, by.ma.dif) > 0) comp.push('macho'); }
    if (mR !== r.mR || mM !== r.mM) { r.mR = mR; r.mM = mM; r.valor = mR * costoCajaAct() + mM * costoKgMAct(); }
    r.comp63 = comp;
  } catch (e) {}
  return r;
};
var _cntRes63 = cntRes;
cntRes = function () {
  var h = _cntRes63.apply(this, arguments);
  try { var r = cntCalc(); if (r.comp63 && r.comp63.length) h += '<div class="lbl" style="margin-top:6px">Lo que falta de verdes y sobra de maduras (' + r.comp63.join(' y ') + ') se compensa: es fruta que maduró, no merma.</div>'; } catch (e) {}
  return h;
};
/* cobrar solo la deuda: del paso 1 se puede pasar al cobro */
var _ef63 = entFalta125;
entFalta125 = function () {
  var f = _ef63.apply(this, arguments);
  try {
    if (f && f.er && /^Agrega cajas, kilos o un abono/.test(f.er[1]) && entPaso125() === 0) {
      var k = entregaCalc(), c = k && k.c;
      if (c && num(c.cred) > 0.005) return null;
    }
  } catch (e) {}
  return f;
};
/* corte de mostrador: se recuerda quién lo mandó y no pasa al día siguiente */
window.addEventListener('click', function (e) {
  try {
    var b = e.target && e.target.closest && e.target.closest('[data-act="vlcorte"]'); if (!b) return;
    var who = null; try { who = S.role === 'local' && NB && NB.perfil && NB.perfil.chId != null ? +NB.perfil.chId : (S.vlYo != null ? +S.vlYo : null); } catch (er) {}
    setTimeout(function () { try { if (S.vlCorte && S.vlCorte.rec == null) { S.vlCorte.f63 = iso(TODAY); if (who != null) S.vlCorte.ch63 = who; } } catch (er) {} }, 0);
  } catch (er) {}
}, true);
var _vlV63 = vl61Vendedor;
vl61Vendedor = function () {
  try { var c = S.vlCorte, id = c && c.ch63; if (id != null) { var v = (S.choferes || []).filter(function (x) { return +x.id === +id; })[0]; if (v) return v; } } catch (e) {}
  return _vlV63.apply(this, arguments);
};
var _cdd63 = cambioDeDia;
cambioDeDia = function (viejo) {
  var r = _cdd63.apply(this, arguments);
  try {
    var c = S.vlCorte;
    if (viejo && viejo !== iso(TODAY) && c && c.rec != null && (c.f63 || viejo) < iso(TODAY)) { S.vlCortes63 = S.vlCortes63 || []; S.vlCortes63.push(Object.assign({ f: c.f63 || viejo }, c)); S.vlCorte = null; S.vlCorteRec = ''; }
  } catch (e) {}
  return r;
};
try { if (NB_SH.indexOf('vlCortes63') < 0) NB_SH.push('vlCortes63'); } catch (e) {}
