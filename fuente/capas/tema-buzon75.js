/* ===================== 75 · Correcciones de entregas (reporte 0512, huecos a1, a2 y a4, 23 dic) =====================
   a1 · En el celular del dueño, "Rechazar" una corrección no hacía nada: el botón lo agarraba primero lo del chofer
        ("La entrega quedó como estaba") y la corrección seguía por aprobar. Ahora sí se rechaza y queda en el historial.
   a2/a4 · El chofer sigue pudiendo corregir una entrega ya guardada sin pedir permiso (así se decidió), PERO si con la corrección
        baja lo que cobró o lo que se vendió, tiene que escribir por qué, y al dueño le llega como URGENTE con el antes y el ahora.
   No cambia ningún número: solo avisa y anota.
   ============================================================================================ */
window.addEventListener('click', function (e) {
  var b = e.target && e.target.closest && e.target.closest('[data-act="corrno"][data-i]'); if (!b || S.role !== 'admin') return;
  var x = (S.corrs || [])[+b.dataset.i]; if (!x) return;
  e.stopImmediatePropagation(); e.preventDefault();
  if (x.est === 'pend') {
    x.est = 'no'; x.noF75 = iso(TODAY);
    try { S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: 'Rechazó la corrección de ' + (cl(x.c) || {}).n + ' que pidió ' + (x.ch || 'el chofer') + ': se queda ' + x.old.R + ' cajas, ' + x.old.M + ' kg, pagó ' + money(x.old.pago) }); } catch (er) {}
  }
  toast('Corrección rechazada: la entrega se queda como estaba'); render();
}, true);
var EC75 = { n: null };
function ec75Revisa() {
  try {
    var L = S.entCorr || [];
    if (EC75.n == null || EC75.n > L.length) { EC75.n = L.length; return; }
    if (S.role !== 'rep') { EC75.n = L.length; return; }
    for (var i = EC75.n; i < L.length; i++) {
      var x = L[i]; if (!x || x.baja75 != null) continue;
      var an = x.antes || {}, ah = x.ahora || {};
      var cob0 = num(an.pago) + num(an.abono), cob1 = num(ah.pago) + num(ah.abono);
      var baja = cob1 < cob0 - 0.5 || num(ah.total) < num(an.total) - 0.5;
      x.baja75 = baja ? 1 : 0;
      if (baja) {
        var c = cl(x.c) || { n: 'un cliente' }, A = S.avPrecio || [];
        for (var j = A.length - 1; j >= 0 && j >= A.length - 6; j--) if (typeof A[j] === 'string' && A[j].indexOf('corrigió la entrega de ' + c.n) > -1 && !/^URGENTE/.test(A[j])) { A[j] = 'URGENTE: ' + A[j] + ' · bajó lo cobrado de ' + money(cob0) + ' a ' + money(cob1); break; }
        S.mot75 = { i: i, c: c.n, cob0: cob0, cob1: cob1, t0: num(an.total), t1: num(ah.total), txt: '' };
      }
    }
    EC75.n = L.length;
  } catch (e) {}
}
function mot75HTML() {
  var m = S.mot75;
  return '<div id="mot75ov" role="dialog" aria-label="Por qué corregiste" style="position:fixed;inset:0;z-index:9000;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;padding:16px;overflow-y:auto">'
    + '<div class="card" style="max-width:420px;width:100%;padding:16px"><b style="font-size:19px">¿Por qué cambió la entrega de ' + esc(m.c) + '?</b>'
    + '<div class="lbl" style="margin-top:6px">Antes: vendido ' + money(m.t0) + ', cobrado ' + money(m.cob0) + '. Ahora: vendido ' + money(m.t1) + ', cobrado ' + money(m.cob1) + '. Al administrador le llega el aviso con lo que escribas.</div>'
    + '<div class="field" style="margin-top:8px"><label for="mot75t">Qué pasó</label><textarea id="mot75t" data-bind="mot75.txt" rows="3" style="width:100%" placeholder="Ej. me equivoqué al escribir, el cliente solo llevó 1 caja">' + esc(m.txt || '') + '</textarea></div>'
    + '<button class="btn" style="width:100%;min-height:52px;margin-top:8px" data-act="mot75ok">Mandar</button></div></div>';
}
var _rdM75 = render;
render = function () {
  ec75Revisa();
  var r = _rdM75.apply(this, arguments);
  try {
    var o = document.getElementById('mot75ov');
    if (S.mot75 && S.role === 'rep') { if (!o) { document.body.insertAdjacentHTML('beforeend', mot75HTML()); } }
    else if (o) o.remove();
  } catch (e) {}
  return r;
};
window.addEventListener('click', function (e) {
  var b = e.target && e.target.closest && e.target.closest('[data-act="mot75ok"]'); if (!b || !S.mot75) return;
  e.stopImmediatePropagation();
  var t = document.getElementById('mot75t'), txt = String((t && t.value) || S.mot75.txt || '').trim();
  if (txt.length < 4) { toast('Escribe qué pasó (por lo menos unas palabras)'); if (t) t.focus(); return; }
  var m = S.mot75, x = (S.entCorr || [])[m.i]; if (x) x.mot75 = txt;
  try {
    S.avPrecio.push('URGENTE: ' + chofN(S.chofHoy) + ' explicó por qué corrigió la entrega de ' + m.c + ' (cobrado ' + money(m.cob0) + ' → ' + money(m.cob1) + '): "' + txt.slice(0, 160) + '"');
    S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: chofN(S.chofHoy), x: 'Motivo de la corrección de ' + m.c + ': ' + txt.slice(0, 200) });
  } catch (er) {}
  S.mot75 = null; var o = document.getElementById('mot75ov'); if (o) o.remove(); toast('Listo, se le avisó al administrador'); render();
}, true);
