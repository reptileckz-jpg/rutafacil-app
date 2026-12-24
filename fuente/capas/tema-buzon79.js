/* ===================== 79 · Bloque de los reportes 1515 a 1559 del Claude de la PC (23 dic) =====================
   Cada parte dice qué pasaba y qué hace ahora. No cambia cuentas guardadas ni borra registros.
   ============================================================================================ */

/* ---------- 1 · El dueño sale a repartir mientras ve la ruta de un chofer (1515/1516) ----------
   Pasaba: al entrar a su ruta, el celular del dueño guardaba aparte la ruta del chofer que tenía abierta y, mientras repartía, a la nube se subía
   una en blanco (al chofer se le reiniciaba la salida); al regresar, cargaba la copia vieja encima (se borraba la venta que el chofer hizo mientras).
   Ahora: al entrar, la ruta de ese chofer queda con las demás (sigue recibiendo lo que manda su celular) y al regresar se abre la que está al día. */
var AR79 = { id: null };
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="arentrar"]'); if (!b || S.arOn) return;
  try {
    AR79.id = null;
    if (S.chofHoy != null && +S.chofHoy !== ADM85 && !S.atr93) { S.chSt = S.chSt || {}; S.chSt[S.chofHoy] = arPack(); AR79.id = +S.chofHoy; }
  } catch (er) {}
}, true);
var _arS79 = arSalir;
arSalir = function () {
  try {
    var id = AR79.id != null ? AR79.id : (S.arSaved && S.arSaved.chofHoy != null ? +S.arSaved.chofHoy : null);
    var o = id != null && +id !== ADM85 ? (S.chSt || {})[id] : null;
    if (o) { S.arSaved = JSON.parse(JSON.stringify(o)); S.arSaved.chofHoy = id; }
  } catch (e) {}
  var r = _arS79.apply(this, arguments);
  try { if (AR79.id != null && +S.chofHoy === AR79.id && S.chSt) delete S.chSt[AR79.id]; } catch (e) {}
  AR79.id = null;
  return r;
};

/* ---------- 2 · La recepción de un cierre ya no se queda pegada al siguiente (1542, 1554, 1559) ----------
   Pasaba: lo que el dueño contó al recibir un cierre (cajas, kilos, vacías) se quedaba guardado y, en el siguiente cierre (segunda vuelta o el
   día siguiente), la app creía que ya estaba contado: no se anotaba el faltante, ni lo que regresó.
   Ahora cada cierre enviado lleva su número y la recepción el del cierre que contó; si no coinciden (o el cierre ya no está enviado), esa
   recepción ya no cuenta para el cierre nuevo. */
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="enviar"]'); if (!b) return;
  try { var c = S.cierre; if (c && !c.sent && !c.id79) c.id79 = Date.now().toString(36) + '-' + (S.chofHoy == null ? 'x' : S.chofHoy); } catch (er) {}
}, true);
function rec79Revisa() {
  try {
    var R = S.recep, c = S.cierre; if (!R || !c || S.rcv) return false;
    var vieja = !c.sent || (R.k79 && c.id79 && R.k79 !== c.id79);
    if (vieja) { S.recep = null; S._recC = null; return true; }
    if (!R.k79 && c.id79 && S.cierreReg) R.k79 = c.id79;
  } catch (e) {}
  return false;
}
var _rdR79 = render;
render = function () { rec79Revisa(); return _rdR79.apply(this, arguments); };
var _rcR79 = rcRegistra;
rcRegistra = function () { rec79Revisa(); var r = _rcR79.apply(this, arguments); try { if (S.recep && S.cierre && S.cierre.id79) S.recep.k79 = S.cierre.id79; } catch (e) {} return r; };
var _arL79 = arLoad;
arLoad = function (o) { var r = _arL79.apply(this, arguments); try { if (o && !('recep' in o)) S.recep = null; } catch (e) {} return r; };

/* ---------- 3 · Cierre con efectivo negativo (1529, 1530) ----------
   Pasaba: si el chofer gastó más de lo que cobró, la pantalla decía "Todo cuadra ✓" pero por dentro la app rechazaba el efectivo negativo:
   el cierre se quedaba sin recibir y lo que el chofer puso de su bolsa no se le regresaba.
   Ahora se recibe: el dueño le da de la caja lo que puso de su bolsa (la caja baja esa cantidad) y queda en el historial y en su celular. */
var _rcR79b = rcRegistra;
rcRegistra = function (x) {
  try {
    var D = rcDebe(), E = num(x && x.E);
    if (D && D.efe < -0.5 && E < 0 && !S.cierreReg) {
      var rec = Math.max(r2(D.efe), r2(E)); S.cierreRec = String(rec);
      S.cierreReg = { rec: rec, f: null, h: hhmm(), neg79: 1 };
      S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: 'Le regresó a ' + chofN(S.chofHoy) + ' ' + money(-rec) + ' de la caja (gastó más de lo que cobró)' });
      S.rutaAv = S.rutaAv || {}; S.rutaAv[S.chofHoy] = (S.rutaAv[S.chofHoy] || []).concat(['El administrador recibió tu cierre y te regresó ' + money(-rec) + ' que pusiste de tu bolsa.']);
    }
  } catch (e) { console.error('79 neg', e); }
  return _rcR79b.apply(this, arguments);
};

/* ---------- 4 · Registrar carga nueva (1515 #2 y #3, 1542 #2) ----------
   Pasaba: (a) se podía pagar en efectivo más de lo que hay en la caja sin aviso (quedaba en −$3,940); (b) lo pagado por transferencia salía de
   la caja y no del banco; (c) no revisaba si la carga cabe en el vehículo.
   Ahora: antes de guardar avisa si no alcanza la caja o el banco y si no cabe (se puede seguir si de verdad fue así); lo pagado por transferencia
   sale del banco. */
function cm79Revisa() {
  var m = S.cm; if (!m) return null; var nc; try { nc = cmObj(); } catch (e) { return null; }
  var efe = 0, tr = 0; (nc.pagos || []).forEach(function (p) { if (p.forma === 'Transferencia') tr += num(p.m); else efe += num(p.m); });
  try { efe += trTot(nc); } catch (e) {}
  var av = [];
  try { var cj = r2(cajaEsp()); if (efe > cj + 0.5) av.push('En la caja solo hay ' + money(Math.max(0, cj)) + ' y vas a pagar ' + money(efe) + ' en efectivo (fruta y gastos). La caja quedaría en ' + money(cj - efe) + '.'); } catch (e) {}
  try { var bs = r2(bancoSaldo()); if (tr > bs + 0.5) av.push('En el banco solo hay ' + money(Math.max(0, bs)) + ' y vas a pagar ' + money(tr) + ' por transferencia.'); } catch (e) {}
  try {
    var chf = cmChof(), vh = chf ? vehById(+m.veh) : null, cp = vh ? capDe(vh) : null;
    if (cp && cp.c > 0 && cp.k > 0) { var fr = num(nc.cajas) / cp.c + num(nc.kgM) / cp.k; if (fr > 1.05) av.push('No cabe en ' + vh.n + ': lleva ' + cp.c + ' cajas o ' + cp.k.toLocaleString('es-MX') + ' kg y esta carga ocupa ~' + Math.round(fr * 100) + '%.'); }
  } catch (e) {}
  return av;
}
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="cmguardar"]'); if (!b || !S.cm || S.role !== 'admin') return;
  if (S.cm.ok79) return;
  var av = cm79Revisa(); if (!av || !av.length) return;
  e.preventDefault(); e.stopImmediatePropagation();
  abrirModal('Antes de guardar', av.map(function (x) { return '• ' + esc(x); }).join('<br>') + '<div class="lbl" style="margin-top:8px">Si de verdad fue así, guárdala; si no, regresa y corrige.</div>', [['Sí, guardar así', 'cm79si', '']]);
}, true);
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="cm79si"]'); if (!b) return;
  e.preventDefault(); e.stopImmediatePropagation(); S.modal = null; if (!S.cm) { render(); return; }
  S.cm.ok79 = 1; var t = document.createElement('button'); t.dataset.act = 'cmguardar'; t.style.display = 'none'; document.body.appendChild(t);
  try { t.click(); } finally { t.remove(); if (S.cm) S.cm.ok79 = 0; }
}, true);
var _cmG79 = cmGuardar;
cmGuardar = function () {
  var n0 = (S.cargas || []).length, r = _cmG79.apply(this, arguments);
  try {
    (S.cargas || []).slice(n0).forEach(function (c) {
      (c.pagos || []).forEach(function (p) {
        if (!p || p.forma !== 'Transferencia' || !(num(p.m) > 0) || p.ban79 || p.ban34) return; p.ban79 = 1; p.ban34 = 1;
        c.pagBase = r2(num(c.pagBase) + num(p.m));
        S.bancoMov = S.bancoMov || []; S.bancoMov.push({ f: iso(TODAY), h: hhmm(), m: -r2(num(p.m)), t: 'Pago a proveedor (transferencia)', n: (p.prov || c.prov || '') + ' · ' + quien() });
      });
    });
  } catch (e) { console.error('79 cm', e); }
  return r;
};
/* lo que le cabe al vehículo: si no tiene la capacidad de viaje, se usa la que se dio de alta ("¿Cuánto le cabe?") */
var _cap79 = capDe;
capDe = function (vh, ruta) {
  try {
    if (vh && !ruta && !num(vh.capV) && num(vh.capC)) { var o = _cap79.apply(this, arguments); return { c: num(vh.capC), k: num(vh.capVK) || num(vh.capK) || (o && o.k) }; }
    if (vh && !ruta && !num(vh.capVK) && num(vh.capK)) { var o2 = _cap79.apply(this, arguments); return { c: o2.c, k: num(vh.capK) }; }
  } catch (e) {}
  return _cap79.apply(this, arguments);
};

/* ---------- 5 · "Corregir" una entrega ya no la puede borrar (1525 chofer #1) ----------
   Pasaba: al tocar "Corregir", la venta salía del registro mientras se corregía; si se cerraba la app o se corregía otra entrega a la mitad,
   la venta (ya cobrada) desaparecía para siempre sin aviso.
   Ahora: si se empieza a corregir otra entrega, o la app se abre otra vez sin estar en esa corrección, la entrega se deja como estaba. */
var _eCo79 = entCorregir;
entCorregir = function () {
  try { if (S.corrigiendo && typeof entCorrDeshacer === 'function') { entCorrDeshacer(); toast('La otra corrección se dejó como estaba'); } } catch (e) {}
  return _eCo79.apply(this, arguments);
};
var COR79 = { arr: false, t: 0 };
window.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-act="guardar"],[data-act="entconf"],[data-act="tknowa"]'); if (b && S.corrigiendo) COR79.t = Date.now(); }, true);
function cor79Revisa() {
  try {
    var k = S.corrigiendo; if (!k) { COR79.arr = true; return; }
    if (COR79.arr && Date.now() - COR79.t < 3000) return;   /* se está guardando la corrección */
    var enEsa = S.role === 'rep' && S.tab && S.tab.rep === 'entrega' && +S.cur === +k.si;
    if (!COR79.arr || !enEsa) { COR79.arr = true; entCorrDeshacer(); S.toast = 'La entrega que estabas corrigiendo se dejó como estaba'; }
  } catch (e) { COR79.arr = true; }
}
var _rdC79 = render;
render = function () { cor79Revisa(); return _rdC79.apply(this, arguments); };
