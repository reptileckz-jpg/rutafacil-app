/* ===================== 85 · Reportes 1306, 1322 y 1327 del dueño (24 dic, con la 1.0.110) =====================
   1) Abrir un cierre de otro día y salir sin recibirlo ya no quita fruta de la bodega (1306 #1). Al abrirlo, la app aparta lo que
      regresó para contarlo; si se sale sin recibir, ahora se regresa a como estaba. */
var _aA85 = atrasAbre93;
atrasAbre93 = function (k) {
  var inv0 = null; try { if (!S.atr93) inv0 = { maduras: num(S.inv.maduras), kgMaduro: num(S.inv.kgMaduro), vacias: num(S.inv.vacias), verdes: num(S.inv.verdes), kgVerde: num(S.inv.kgVerde) }; } catch (e) {}
  var r = _aA85.apply(this, arguments);
  try { if (S.atr93 && inv0 && !S.atr93.inv85) S.atr93.inv85 = inv0; } catch (e) {}
  return r;
};
var _aS85 = atrasSale93;
atrasSale93 = function (recibido) {
  var x = S.atr93, inv0 = x && x.inv85;
  var r = _aS85.apply(this, arguments);
  try { if (!recibido && inv0) Object.keys(inv0).forEach(function (k) { S.inv[k] = inv0[k]; }); } catch (e) {}
  return r;
};

/* 3) El abono de un cliente pregunta cómo pagó (1306 #4): en efectivo entra a la caja; por transferencia entra al banco. */
try {
  if (WZ.abc && !WZ.abc.f85) {
    WZ.abc.f85 = 1;
    WZ.abc.pasos.splice(WZ.abc.pasos.length - 1, 0, { q: '¿Cómo te pagó?', c: [{ k: 'forma85', t: 'opc', falta: 'Escoge cómo te pagó', o: [['efe', '💵 En efectivo'], ['trans', '🏦 Por transferencia']] }], auto: true });
    var _rv85 = WZ.abc.pasos[WZ.abc.pasos.length - 1].html;
    WZ.abc.pasos[WZ.abc.pasos.length - 1].html = function (d) { var h = _rv85.apply(this, arguments); return h.replace(/<\/div>$/, rw('Cómo pagó', d.forma85 === 'trans' ? 'Transferencia (entra al banco)' : 'Efectivo (entra a la caja)') + '</div>'); };
  }
} catch (e) {}
var _cA85 = cobAdm;
cobAdm = function () { return _cA85.apply(this, arguments) - sum((S.cobros || []).filter(function (x) { return x && x.ban85; }), function (x) { return num(x.m); }); };
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="wz55si"]'); if (!b || !S.wz || S.wz.k !== 'abc') return;
  var d = S.wz.d; if (d.forma85 !== 'trans') return; var n0 = (S.cobros || []).length, cid = +d.id;
  setTimeout(function () {
    try { (S.cobros || []).slice(n0).forEach(function (x) { if (x && +x.c === cid && num(x.m) > 0 && !x.ban85) { x.ban85 = 1; x.forma = 'Transferencia'; bm84Push(num(x.m), 'Abono de cliente (transferencia)', (cl(cid) || {}).n + ' · ' + quien()); } }); render(); } catch (er) {}
  }, 40);
}, true);

/* 4) Descuadres: un faltante que ya se le descontó o se le cobró al chofer sale como resuelto (1327 #4). */
var _cs85 = casos6;
casos6 = function () {
  var L = _cs85.apply(this, arguments);
  try { L.forEach(function (c) { if (c.tipo === 'F' && c.x && c.x.pend === false && c.est !== 'res' && !(c.s && c.s.est)) { c.est = 'res'; c.auto85 = 1; c.s = { est: 'res', res: { como: c.x.desc ? 'Se le descontó del sueldo' : 'Ya se cobró' } }; } }); } catch (e) {}
  return L;
};
