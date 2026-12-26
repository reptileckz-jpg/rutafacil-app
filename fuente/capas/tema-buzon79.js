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
    var vieja = !c.sent || (R.k79 && c.id79 && R.k79 !== c.id79) || (R.ch79 != null && S.chofHoy != null && +R.ch79 !== +S.chofHoy);
    if (vieja) { S.recep = null; S._recC = null; return true; }
    if (!R.k79 && c.id79 && S.cierreReg) R.k79 = c.id79;
  } catch (e) {}
  return false;
}
var _rdR79 = render;
render = function () { rec79Revisa(); return _rdR79.apply(this, arguments); };
var _rcR79 = rcRegistra;
rcRegistra = function () { rec79Revisa(); var r = _rcR79.apply(this, arguments); try { if (S.recep && S.cierre && S.cierre.id79) S.recep.k79 = S.cierre.id79; if (S.recep && S.chofHoy != null) S.recep.ch79 = S.chofHoy; } catch (e) {} return r; };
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

/* ---------- 6 · Huecos del chofer: al dueño le llega URGENTE en el momento (1525 chofer #2 a #5, 1559) ----------
   - "Mayoreo a mano" (precio que pone el chofer): URGENTE con cuánto dejó de cobrar.
   - Gasto sospechoso (tipo "Otro", nota de menos de 8 letras, más de $500, o que con él los gastos pasen lo cobrado en efectivo): URGENTE.
   - Gasolina que no cabe en el tanque, km imposibles y odómetro con salto: los avisos que ya existían ahora son URGENTES.
   - Odómetro de salida más de 60 km arriba del último registrado: URGENTE (sin detener al chofer).
   - Cierre con más gastos que lo cobrado: URGENTE. */
function u79Push(t) { S.avPrecio = S.avPrecio || []; S.avPrecio.push('URGENTE: ' + t); }
function u79Revisa() {
  if (S.role !== 'rep' || S.chofHoy == null) return;
  var n = chofN(S.chofHoy);
  var U = S.u79 = S.u79 || { L: {}, G: {} }; U.L = U.L || {}; U.G = U.G || {};
  (S.log || []).forEach(function (l, i) {
    var kl = l && (l.id || l.folio107 || ('i' + i)); if (!l || U.L[kl]) return;
    var L = [];
    ['R', 'M'].forEach(function (p) { var t = l['t' + p]; if (t && t.t === 'mayChofer' && num(t.n) > num(t.pr) + 0.005) L.push({ p: p, q: num(l[p]), pr: num(t.pr), n: num(t.n) }); });
    if (!l.tR && !l.tM && !l.may) return;   /* todavía no se marca el tipo de precio */
    U.L[kl] = 1;
    if (!L.length) return;
    /* 86 · 164 (dueño 91 #7) si el dueño autorizó ese mayoreo hoy, no es 'a mano': no se manda URGENTE */
    try { var pq = mayPideL().filter(function (x) { return x.c === l.c && x.ch === +S.chofHoy && x.f === iso(TODAY) && x.est === 'ok'; }).pop(); if (pq && L.every(function (x) { return x.pr >= num(x.p === 'R' ? pq.pR : pq.pM) - 0.005; })) return; } catch (e) {}
    var dif = r2(sum(L, function (x) { return x.q * (x.n - x.pr); })), c = cl(l.c);
    u79Push(n + ' dio precio de mayoreo a mano a ' + (c ? c.n : 'un cliente') + ': ' + L.map(function (x) { return x.q + (x.p === 'R' ? ' cajas a ' : ' kg a ') + money(x.pr) + ' (normal ' + money(x.n) + ')'; }).join(' y ') + ' · dejó de cobrar ' + money(dif));
  });
  var cob = 0; try { cob = efe81(); } catch (e) {}
  var gT = 0; try { gT = num(recTot()); } catch (e) {}
  (S.gch || []).forEach(function (g, i) {
    if (!g) return; gT += num(g.m); var kg = iso(TODAY) + '|' + i + '|' + g.h + '|' + g.m; /* 86 · 191: con la fecha, el mismo gasto de otro día ya no se salta */ if (g.u79 || U.G[kg]) return; U.G[kg] = 1;
    var por = [];
    if (/^otro/i.test(String(g.tipo || ''))) por.push('es "Otro"');
    if (String(g.nota || '').replace(/[^a-záéíóúñ]/gi, '').length < 8) por.push('casi no explica qué fue');
    if (num(g.m) > 500) por.push('es de más de $500');
    if (gT > cob + 0.5 && (S.log || []).some(function (l) { return l && !l.anul; })) /* 86 · 191 (dueño 100 #8) no al ir saliendo, sin entregas */ por.push('con este gasto sus gastos (' + money(gT) + ') ya pasan lo que cobró en efectivo (' + money(cob) + ')');
    if (por.length) u79Push('Revisa el gasto de ' + n + ': ' + g.tipo + ' ' + money(g.m) + (g.nota ? ' "' + String(g.nota).slice(0, 60) + '"' : '') + ' · ' + por.join(', ') + '. Pídele el ticket.');
  });
  try {
    var v = vehHoy(), o = num(S.cierre && S.cierre.odoIni), ult = num(v && v.odo);
    if (S.salida && S.salida.ok && ult > 0 && o > ult + 60 && S.cierre.odo79 !== o) { S.cierre.odo79 = o; u79Push(n + ' salió con el odómetro en ' + o.toLocaleString('es-MX') + ' km y el último registrado de ' + (v.n || 'su vehículo') + ' era ' + ult.toLocaleString('es-MX') + ' (' + (o - ult).toLocaleString('es-MX') + ' km que nadie anotó). ¿Lo usó fuera del trabajo?'); }
  } catch (e) {}
}
function u79Sube() {
  var A = S.avPrecio; if (!A || !A.length) return;
  for (var i = Math.max(0, A.length - 8); i < A.length; i++) if (typeof A[i] === 'string' && /^(Revisa la gasolina de|Revisa el odómetro de|Revisa los km de)/.test(A[i])) A[i] = 'URGENTE: ' + A[i];
}
/* 81 · lo cobrado en efectivo (sin transferencias ni tarjeta) */
function efe81() { var t = 0; try { t = sum(S.log || [], function (l) { return num(l.tarj) + num(l.trans); }); } catch (e) {} return r2(num(logCash()) - t); }
var _rdU79 = render;
render = function () { try { u79Sube(); u79Revisa(); u79Cierre(); } catch (e) { console.error('79 urg', e); } return _rdU79.apply(this, arguments); };
function u79Cierre() {
  if (S.role !== 'rep' || !S.cierre || !S.cierre.sent || S.cierre.g79) return; S.cierre.g79 = 1;
  var g = num(gchTot()) + num(recTot()), c = efe81();
  try { var lt = sum(S.recs || [], function (r) { return num(r.litros || r.lt || r.l); }), km = num(S.cierre.odo) - num(S.cierre.odoIni);
    /* 86 · 208 (dueño 104 #2, chofer 0503 #3) si el tanque subió, los litros que cupieron no son sospechosos: se compara con lo que subió */
    var cap86 = 0, sube86 = 0; try { var vh86 = vehHoy(); cap86 = num(vh86 && vh86.capL) || 0; sube86 = cap86 * Math.max(0, (TANK[S.cierre.tank] || 0) - (TANK[S.cierre.tankIni] || 0)); } catch (er) {}
    var cabe86 = cap86 > 0 ? sube86 + km / 4 + 5 : 0;
    if (lt > 5 && km >= 0 && km / lt < 2 && !(cap86 > 0 && lt <= cabe86)) u79Push(chofN(S.chofHoy) + ' cargó ' + lt + ' litros y solo recorrió ' + km + ' km hoy (' + (Math.round(km / lt * 10) / 10) + ' km por litro; lo normal es 6 a 12). Revisa ese ticket de gasolina.');
  } catch (e) {}
  if (g > c + 0.5) u79Push(chofN(S.chofHoy) + ' cierra con más gastos (' + money(g) + ') que lo que cobró en efectivo (' + money(c) + '): pide que le regreses ' + money(g - c) + '. Revisa sus tickets antes de dárselo.');
}

/* ---------- 7 · Transferencias que dice el chofer: quedan "por confirmar" (1612 #1) ----------
   Pasaba: el chofer cobraba en efectivo, lo anotaba como "Transferencia" y el banco subía solo; nadie lo revisaba.
   Ahora: la transferencia de un cliente no cuenta en el banco hasta que el dueño confirma que sí le llegó. En Inicio sale arriba
   "¿Te llegaron estas transferencias?" con Sí llegó / No llegó. Si no llegó, se le avisa al chofer y queda URGENTE en el historial. */
function tr79Marca() {
  var t = iso(TODAY);
  (S.bancoMov || []).forEach(function (x) { if (x && x.t === 'Transferencia' && !('pend79' in x) && x.f === t) x.pend79 = 1; });
}
function tr79Pend() { return (S.bancoMov || []).filter(function (x) { return x && x.t === 'Transferencia' && x.pend79 === 1; }); }
var _bS79 = bancoSaldo;
bancoSaldo = function () {
  var r = _bS79.apply(this, arguments);
  try { r = r2(r - sum((S.bancoMov || []).filter(function (x) { return x && x.t === 'Transferencia' && (x.pend79 === 1 || x.pend79 === 'no'); }), function (x) { return num(x.m); })); } catch (e) {}
  return r;
};
function tr79HTML() {
  var P = tr79Pend(); if (!P.length) return '';
  return '<div class="card alert" data-x="tr79" style="margin-bottom:10px"><b>🏦 ¿Te llegaron estas transferencias?</b><div class="lbl" style="margin-top:4px">Revisa tu banco. No cuentan en el banco hasta que digas que sí llegaron.</div>'
    + P.map(function (x) { var i = S.bancoMov.indexOf(x); return '<div style="margin-top:10px;border-top:1px solid #0001;padding-top:8px"><b>' + money(x.m) + '</b> · ' + esc(x.n || '') + ' · ' + esc(x.h || '') + '<div style="display:flex;gap:8px;margin-top:6px"><button class="btn" style="flex:1;min-height:48px" data-act="tr79si" data-i="' + i + '">Sí llegó</button><button class="btn sec" style="flex:1;min-height:48px" data-act="tr79no" data-i="' + i + '">No llegó</button></div></div>'; }).join('') + '</div>';
}
var _rdT79 = render;
render = function () {
  try { tr79Marca(); } catch (e) {}
  var r = _rdT79.apply(this, arguments);
  try {
    if (S.role === 'admin' && !S.encOn && !S.arOn && S.tab && S.tab.admin === 'inicio') {
      var m = document.querySelector('main'), h = tr79HTML(), o = m && m.querySelector('[data-x="tr79"]');
      if (o) o.remove();
      if (m && h) m.insertAdjacentHTML('afterbegin', h);
    }
  } catch (e) {}
  return r;
};
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="tr79si"],[data-act="tr79no"]'); if (!b || S.role !== 'admin') return;
  e.preventDefault(); e.stopImmediatePropagation();
  var x = (S.bancoMov || [])[+b.dataset.i]; if (!x || x.pend79 !== 1) { render(); return; }
  var si = b.dataset.act === 'tr79si', q = String(x.n || '').split(' · '), ch = q[q.length - 1];
  x.pend79 = si ? 0 : 'no'; x.conf79 = { q: quien(), f: iso(TODAY), h: hhmm() };
  try { S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: (si ? 'Confirmó que llegó la transferencia de ' : 'URGENTE: NO llegó la transferencia de ') + money(x.m) + ' · ' + (x.n || '') }); } catch (er) {}
  if (!si) {
    try { var c = (S.choferes || []).filter(function (z) { return z && z.n === ch; })[0]; if (c) S.rutaAv[c.id] = (S.rutaAv[c.id] || []).concat(['El administrador dice que NO le llegó la transferencia de ' + money(x.m) + ' (' + q[0] + '). Habla con él.']); } catch (er) {}
    toast('Anotado: no llegó. Habla con ' + (ch || 'el chofer') + ': esos ' + money(x.m) + ' no están en el banco.');
  } else toast('Listo: ' + money(x.m) + ' ya cuentan en el banco');
  render();
}, true);

/* ---------- 8 · Pista del PIN (1559 chofer #6, 1604) ----------
   La pista no puede llevar 4 números seguidos (así nunca puede ser el PIN), y si algún texto del historial trae una pista con números,
   se tapan con #### para que no la vean los demás. */
var PIS79 = /\d[\s.-]*\d[\s.-]*\d[\s.-]*\d/;
var _pxS79 = pxSigue;
pxSigue = function (k) {
  try { var v = (S.pinPista || {})[k]; if (S.px && S.px.t === 'pista' && v && PIS79.test(String(v))) { delete S.pinPista[k]; S.px.err = 'La pista no puede llevar 4 números seguidos: así nadie adivina tu PIN. Escribe una pista con palabras.'; render(); return; } } catch (e) {}
  return _pxS79.apply(this, arguments);
};
function pista79Tapa() {
  (S.hist || []).forEach(function (h) { if (h && typeof h.x === 'string' && /pista/i.test(h.x) && /\d{3,}/.test(h.x)) h.x = h.x.replace(/\d{3,}/g, '####'); });
  try { Object.keys(S.pinPista || {}).forEach(function (k) { var v = String(S.pinPista[k] || ''); if (PIS79.test(v)) delete S.pinPista[k]; }); } catch (e) {}
}
var _rdP79 = render;
render = function () { try { pista79Tapa(); } catch (e) {} return _rdP79.apply(this, arguments); };

/* ---------- 9 · Apoyar a otro chofer ya no reabre un cierre enviado (1625 #3) ----------
   Si el chofer que va a recibir los clientes ya mandó su cierre, no se le pasan: su cierre se quedaría abierto y su tarjeta
   desaparecía de Inicio sin avisar. */
function ap79Cerrado(id) { try { var c = nbRGet(+id, 'cierre'); return !!(c && c.sent); } catch (e) { return false; } }
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="apoyosi"],[data-act="pasasi"],[data-act="apoyoofrece"]'); if (!b) return;
  var a = b.dataset.act, dest = null;
  if (a === 'apoyosi') { var x = (S.apoyos || []).filter(function (k) { return k.id === +b.dataset.id; })[0]; dest = x && x.de; }
  else if (a === 'pasasi') dest = S.pasaR && S.pasaR.a;
  else dest = S.chofHoy;
  if (dest == null || !ap79Cerrado(dest)) return;
  e.preventDefault(); e.stopImmediatePropagation();
  toast(a === 'apoyoofrece' ? 'Ya mandaste tu cierre de hoy: ya no puedes recibir clientes de otro chofer.' : chofN(+dest) + ' ya mandó su cierre de hoy: ya no se le pueden pasar clientes. Escoge a otro o hazlo tú.');
}, true);

/* ---------- 10 · Rendimiento imposible no echa a perder los cálculos (1542 #4) ----------
   Un día con gasolina falsa (ej. 40 L para 20 km = 0.5 km/L) hacía que el viaje calculara ~1,564 L. Ahora, para el rendimiento del
   vehículo, no cuentan los días con menos de 2 o más de 30 km por litro (se quedan guardados; solo no se usan para estimar). */
var _rI79 = rendInfo;
rendInfo = function (v) {
  try {
    if (v && v.hist && v.hist.length) {
      var ok = v.hist.filter(function (x) { var l = num(x && x.l), k = num(x && x.km); return !(l > 0) || (k / l >= 2 && k / l <= 30); });
      if (ok.length !== v.hist.length) { var w = Object.create(v); w.hist = ok; return _rI79.call(this, w); }
    }
  } catch (e) {}
  return _rI79.apply(this, arguments);
};

/* ---------- 11 · Armar viaje: avisa si el vehículo lo trae un chofer en ruta (1542 #3) ---------- */
var VW79 = { id: null, t: 0 };
function vw79Quien(id) {
  var r = null;
  try { (S.choferes || []).forEach(function (c) { if (r || !c || c.baja) return; var v = vehAsig(c.id); if (v == null || +v !== +id) return; var sa = nbRGet(c.id, 'salida'), ci = nbRGet(c.id, 'cierre'); if (sa && sa.ok && !(ci && ci.sent)) r = c; }); } catch (e) {}
  return r;
}
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="vwveh"]'); if (!b || !S.vw) return;
  var id = +b.dataset.id, c = vw79Quien(id); if (!c || (VW79.id === id && Date.now() - VW79.t < 60000) || (S.vw.quien != null && String(S.vw.quien) === String(c.id))) return;
  e.preventDefault(); e.stopImmediatePropagation(); VW79 = { id: id, t: Date.now() };
  var v = vehById(id); toast((v ? v.n : 'Ese vehículo') + ' lo trae ' + c.n + ' en su ruta ahora mismo. Escoge otro; si de verdad te lo llevas, tócalo otra vez.');
}, true);
