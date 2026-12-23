/* ===================== 71 · Pagos a proveedores: no pagar de más · transferencia sale del banco y revisa que alcance (reportes 0512 y 0529, 23 dic) =====================
   - 0512: pagarle $5,000 a un proveedor al que se le debían $3,500 registraba $3,500 sin decir nada, y como la caja no alcanzaba ya le había pedido
     al dueño poner $4,020: quedaban $1,500 en la caja que no existían. Ahora no deja pagar más de lo que se le debe y lo explica.
   - 0529: pagar por transferencia la deuda vieja (anotada a mano) bajaba la deuda pero no salía del banco ($8,500 que no salieron de ningún lado).
     Ahora sí sale del banco. Y antes de pagar por transferencia revisa que el banco alcance.
   ============================================================================================ */
function prov71Debe(n) {
  try { return r2(Math.max(0, num(provSaldo(n)))); } catch (e) { return 0; }   /* provSaldo ya incluye las cargas y la deuda anotada a mano */
}
window.addEventListener('click', function (e) {
  var b = e.target && e.target.closest && e.target.closest('[data-act="pagook"]'); if (!b || S.role !== 'admin') return;
  try {
    var D = b.dataset, n = decodeURIComponent(D.n || ''), m = num(D.m), f = (typeof ppSt === 'function' ? ppSt(n) : {}) || {}, forma = D.forma || f.forma || 'Efectivo';
    if (!n || !(m > 0)) return;
    var debe = prov71Debe(n);
    if (debe > 0.005 && m > debe + 0.5) {
      e.stopImmediatePropagation(); e.preventDefault();
      abrirModal('Le estás pagando de más', 'A ' + esc(n) + ' le debes <b>' + money(debe) + '</b> y quieres pagarle <b>' + money(m) + '</b> (' + money(r2(m - debe)) + ' de más).<br><br>Si de verdad le das más (un adelanto para la próxima carga), regístralo como pago de esa carga cuando llegue. Por ahora paga solo lo que le debes.', []);
      return;
    }
    if (forma === 'Transferencia' && typeof bancoSaldo === 'function' && m > bancoSaldo() + 0.5 && !window.__ban71ok) {
      e.stopImmediatePropagation(); e.preventDefault();
      S.ban71 = { ds: Object.assign({}, D) };
      abrirModal('No alcanza el banco', 'Para transferir ' + money(m) + ' a ' + esc(n) + ' tendrías que tener eso en el banco, y según la app hay <b>' + money(bancoSaldo()) + '</b>.<br><br>Si depositaste desde la caja, anótalo primero en <b>Caja y banco</b>. Si pagas en efectivo, escoge Efectivo.', [['Transferir de todos modos (el banco queda en ' + money(r2(bancoSaldo() - m)) + ')', 'ban71si', '', 'sec']]);
      return;
    }
  } catch (er) {}
}, true);
/* la deuda vieja pagada por transferencia también sale del banco */
var _pP71 = provPagar;
provPagar = function (prov, m, forma) {
  var n0 = (S.provPagT || []).length;
  var r = _pP71.apply(this, arguments);
  try {
    (S.provPagT || []).slice(n0).forEach(function (x) {
      if (!x || x.ban71 || String(x.forma || forma) !== 'Transferencia' || !(num(x.m) > 0)) return; x.ban71 = 1;
      S.bancoMov = S.bancoMov || []; S.bancoMov.push({ f: iso(TODAY), h: hhmm(), m: -r2(num(x.m)), t: 'Pago a proveedor (transferencia)', n: (x.n || prov) + ' · deuda anotada · ' + quien() });
    });
  } catch (e) {}
  return r;
};
document.addEventListener('click', function (e) {
  var b = e.target && e.target.closest && e.target.closest('[data-act="ban71si"]'); if (!b) return;
  e.stopImmediatePropagation(); var x = S.ban71; S.ban71 = null; S.modal = null; if (!x) { render(); return; }
  var t = document.createElement('button'); t.style.display = 'none'; Object.keys(x.ds).forEach(function (k) { t.dataset[k] = x.ds[k]; }); document.body.appendChild(t);
  window.__ban71ok = 1; try { t.click(); } finally { window.__ban71ok = 0; t.remove(); }
  try { S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: 'Transfirió sin saldo suficiente en el banco: quedó en ' + money(bancoSaldo()) }); } catch (er) {}
}, true);
/* ---------- gastos fijos (0529 #2): no se pagan con dinero que no hay; la pregunta dice cuánto y qué ---------- */
function fijo71(b) { try { var i = +b.dataset.i, fx = (S.fijos || [])[i]; return fx || null; } catch (e) { return null; } }
['pointerdown', 'touchstart', 'mousedown'].forEach(function (ev) {
  window.addEventListener(ev, function (e) {
    var b = e.target && e.target.closest && e.target.closest('[data-act="fijopag"]'); if (!b) return;
    var fx = fijo71(b); if (fx && typeof CONF53 !== 'undefined') CONF53.fijopag = 'Se pagan ' + money(num(fx.m)) + ' de ' + (fx.n || 'este gasto') + ' y salen de la caja (hay ' + money(Math.max(0, cajaEsp())) + ').';
  }, true);
});
window.addEventListener('click', function (e) {
  var b = e.target && e.target.closest && e.target.closest('[data-act="fijopag"]'); if (!b || S.role !== 'admin') return;
  try {
    var fx = fijo71(b); if (!fx) return;
    if (typeof faltaCheck === 'function' && faltaCheck(num(fx.m), Object.assign({}, b.dataset))) { e.stopImmediatePropagation(); e.preventDefault(); }
  } catch (er) {}
}, true);
/* ---------- viaje de carga (0728 #3, #5, #10; 0802 #2, #7) ---------- */
var _vwA71 = vwAvanzar;
vwAvanzar = function () {
  var v = S.vw;
  try {
    if (v) {
      var k = v.k;
      if (k === 'prov') {
        for (var i = 0; i < (v.par || []).length; i++) {
          var pq = v.par[i]; if (!pq) continue;
          var nom = pq.prov === '__nuevo' ? String(pq.np || '').trim() : String(pq.prov || '').trim();
          if (!nom) { toast('Escoge el proveedor ' + (pq.t === 'M' ? 'del macho' : (pq.t === 'R' ? 'del roatán' : 'de esa fruta')) + ' (o agrega uno nuevo)'); return false; }
        }
      }
      if (k === 'comb' && v.comb && v.comb.q !== 'no' && v.comb.q !== 'si') { toast('Contesta: ¿cargas combustible antes de salir? (Sí o No)'); return false; }
      if (k === 'vacias') {
        var hay = Math.max(0, Math.round(num(S.inv.vacias))), lleva = Math.round(num(v.vacias));
        if (lleva > hay) { toast('En la bodega solo hay ' + hay + ' cajas vacías. No puedes llevar ' + lleva + '.'); return false; }
        var ca = ''; try { ca = typeof capAviso === 'function' ? capAviso(v) : ''; } catch (e) {}
        if (/No cabe/.test(ca) && !v.cap71) { v.cap71 = 1; toast('No cabe todo en el vehículo. Si de verdad sales así, toca Siguiente otra vez.'); return false; }
      }
    }
  } catch (e) {}
  return _vwA71.apply(this, arguments);
};
/* textos */
var _rdT71 = render;
render = function () {
  var r = _rdT71.apply(this, arguments);
  try { document.querySelectorAll('.q').forEach(function (q) { if (q.firstChild && q.firstChild.nodeType === 3 && /Pago a al proveedor/.test(q.firstChild.nodeValue)) q.firstChild.nodeValue = q.firstChild.nodeValue.replace('Pago a al proveedor', 'Pago al proveedor'); }); } catch (e) {}
  return r;
};
/* el proveedor sin nombre que ya quedó guardado no sale como botón vacío */
var _rdP71 = render;
render = function () {
  try { if (S.provDir && Object.prototype.hasOwnProperty.call(S.provDir, '')) delete S.provDir['']; if (S.provDir && S.provDir['   ']) delete S.provDir['   ']; } catch (e) {}
  return _rdP71.apply(this, arguments);
};
