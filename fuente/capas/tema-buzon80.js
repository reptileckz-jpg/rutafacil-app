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

/* ---------- 4 · La carga que trae un chofer se pesa en la bodega (1638 #1) ----------
   Pasaba: al terminar el viaje, la carga quedaba "Recibida" con los kilos que dijo el chofer y al dueño no se le pedía pesarla.
   Ahora: al dueño le llega URGENTE "Llegó la carga… pésala" y en sus pendientes sale "Pesar la carga que trajo …" hasta que la
   cuenta en Bodega (Contar bodega) o toca "Ya la pesé". */
var _vwA80b = vwAvanzar;
vwAvanzar = function () {
  var v = S.vw, k0 = v && v.k, r = _vwA80b.apply(this, arguments);
  try {
    if (k0 === 'reg' && v && !vwEsAdm() && !vwYo()) {
      var c = cargaById(v.cid);
      if (c && !c.pesar80) {
        c.pesar80 = { ch: v.quien, f: iso(TODAY), h: hhmm(), kgM: num(c.kgM), cajas: num(c.cajas), kgR: num(c.kgR) };
        S.avPrecio = S.avPrecio || [];
        S.avPrecio.push('URGENTE: Llegó la carga que trajo ' + chofN(v.quien) + ' de ' + (c.prov || 'el proveedor') + ': según él ' + (num(c.cajas) ? num(c.cajas) + ' cajas de roatán' : '') + (num(c.cajas) && num(c.kgM) ? ' y ' : '') + (num(c.kgM) ? num(c.kgM).toLocaleString('es-MX') + ' kg de macho' : '') + '. Pésala tú en la bodega (Bodega → Contar bodega) antes de venderla.');
      }
    }
  } catch (e) { console.error('80 pesar', e); }
  return r;
};
var _hT80 = hoyTareas;
hoyTareas = function () {
  var L = _hT80.apply(this, arguments);
  try {
    if (S.role === 'admin' && !S.encOn) (S.cargas || []).forEach(function (c) {
      if (!c || !c.pesar80 || c.pesar80.ok) return;
      L.unshift({ k: 'pz80' + c.id, t: '⚖️ Pesar la carga que trajo ' + chofN(c.pesar80.ch) + ' (' + (c.pesar80.cajas ? c.pesar80.cajas + ' cajas' : '') + (c.pesar80.cajas && c.pesar80.kgM ? ' y ' : '') + (c.pesar80.kgM ? c.pesar80.kgM.toLocaleString('es-MX') + ' kg' : '') + ', según él)', go: 'bodega', ok: false });
    });
  } catch (e) {}
  return L;
};
/* se da por pesada al contar la bodega o al palomear la tarea */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="hoyok"]'); if (!b) return;
  var k = String(b.dataset.k || ''); var m = /^pz80(\d+)$/.exec(k); if (!m) return;
  var c = cargaById(+m[1]); if (c && c.pesar80) { c.pesar80.ok = { q: quien(), f: iso(TODAY), h: hhmm() }; }
}, true);

/* ---------- 5 · Clientes que se van y regresan a su chofer ya no se pierden (1646 #1) ----------
   Pasaba: el dueño pasó 3 clientes del chofer 1 al chofer 2 y luego los regresó, con el celular del chofer 1 cerrado. Al abrir, ese
   celular aplicaba los dos cambios ("quitar" y "agregar") en desorden y el "quitar" viejo ganaba: nadie visitaba a esos clientes.
   Ahora, de los cambios pendientes de un mismo cliente para este chofer solo cuenta el más nuevo; los viejos se dan por hechos. */
function rq80Ultimo() {
  if (S.chofHoy == null) return;
  var f = hoy81(), Q = (S.rq81 || {})[f]; if (!Q) return;
  var id = +S.chofHoy, ult = {};
  Object.keys(Q).forEach(function (k) { var x = Q[k]; if (!x || +x.ch !== id) return; var c = +x.c; if (!ult[c] || num(x.t) > num(Q[ult[c]].t)) ult[c] = k; });
  Object.keys(Q).forEach(function (k) { var x = Q[k]; if (!x || +x.ch !== id || x.hecho) return; if (ult[+x.c] !== k) x.hecho = 1; });
}
var _tm80 = toma81;
/* y el celular del dueño (en su vista de administrador) no "toma" los cambios que son para el celular del chofer: los marcaba como
   hechos y le salían a él los avisos "Se agregó a tu ruta" / "Ya no visitas hoy" (1641 #5, 1646 #2) */
toma81 = function () { if (S.role === 'admin') return false; try { rq80Ultimo(); } catch (e) {} return _tm80.apply(this, arguments); };

/* ---------- 6 · "Hoy no vino": dice qué pasa con sus clientes (1641 #4) ----------
   Al marcar que un chofer faltó hoy, si tenía clientes por visitar, pregunta quién los visita y lleva a Rutas. */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="asis118"]'); if (!b || b.dataset.v !== 'falta' || S.role !== 'admin') return;
  var id = b.dataset.id != null ? +b.dataset.id : null;
  setTimeout(function () {
    try {
      var c = id != null ? (S.choferes || []).filter(function (z) { return z && +z.id === id; })[0] : null;
      if (!c) c = (S.choferes || []).filter(function (z) { return z && z.asis118 === iso(TODAY); }).slice(-1)[0];
      if (!c) return;
      var L = lista81(c.id, hoy81()).L.filter(function (x) { return !x.done; }); if (!L.length) return;
      abrirModal(c.n + ' tenía ' + L.length + ' cliente' + (L.length > 1 ? 's' : '') + ' hoy', 'Nadie los va a visitar si no se los pasas a alguien. ¿Quién los visita? En Rutas toca "Pasar todos" y escoge a otro chofer, o hazlos tú.', [['Ir a Rutas', 'nav80', '']]);
      render();
    } catch (er) { console.error('80 falta', er); }
  }, 80);
}, true);
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="nav80"]'); if (!b) return;
  e.preventDefault(); e.stopImmediatePropagation(); S.modal = null; S.tab.admin = 'rutas'; render(); window.scrollTo(0, 0);
}, true);

/* ---------- 7 · Un pago a proveedor a medias ya no se queda abierto días (1646 #4) ----------
   Pasaba: un pago empezado el viernes seguía el lunes en "paso 3 de 3 · Pagarle $4,040 · Confirmar pago": un toque sin querer lo liquidaba.
   Ahora el pago empezado otro día se vuelve a empezar desde el principio. */
var _ppS80 = ppSt;
ppSt = function (prov) {
  var t = iso(TODAY), x = _ppS80.apply(this, arguments);
  try {
    if (!x.d80) x.d80 = t;
    else if (x.d80 !== t) { var k = encodeURIComponent(prov); delete S.ppS[k]; x = _ppS80.apply(this, arguments); x.d80 = t; }
  } catch (e) {}
  return x;
};

/* ---------- 8 · Inicio cuenta la fruta en reparto de TODOS los choferes (1612 #2) ----------
   Pasaba: con dos choferes en ruta, "Reparto" y "cajas llenas" de Inicio solo contaban la fruta del chofer que estaba en pantalla
   (8 cajas reales, Inicio decía 6). Ahora, en el celular del dueño, suma lo que traen todas las rutas. Solo cambia lo que se dibuja. */
function inv80Otras() { var R = 0, M = 0; try { rutasOtras().forEach(function (o) { R += num(o.invR); M += num(o.invM); }); } catch (e) {} return { R: R, M: M }; }
var _inv80 = inv65;
inv65 = function () {
  if (S.role !== 'admin' || S.arOn || !S.inv) return _inv80.apply(this, arguments);
  var o = inv80Otras(); if (!o.R && !o.M) return _inv80.apply(this, arguments);
  var r0 = S.inv.reparto, k0 = S.inv.repartoKg;
  S.inv.reparto = r2(num(r0) + o.R); S.inv.repartoKg = r2(num(k0) + o.M);
  try { return _inv80.apply(this, arguments); } finally { S.inv.reparto = r0; S.inv.repartoKg = k0; }
};

/* ---------- 9 · Al contar la bodega con una carga que trajo un chofer, pregunta de quién es lo que falta (1641 #3) ----------
   Pasaba: pesó 1,660 kg, la app esperaba 1,710 y guardó "Merma registrada: $548.65" sin preguntar.
   Ahora, si hay una carga que trajo un chofer y no se ha pesado, pregunta: "Cárgaselo a Danu" o "Es merma". Contar la bodega
   también da por pesada esa carga. */
var CNT80 = null;
function cnt80Carga() { return (S.cargas || []).filter(function (c) { return c && c.pesar80 && !c.pesar80.ok; }).slice(-1)[0] || null; }
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act]'); if (!b) return; var a = b.dataset.act;
  if (a === 'registrarcnt' && !b.dataset.ok80) {
    var c = cnt80Carga(); if (!c) return;
    var rc = cntCalc(); if (!rc.d.length) return;
    var marca = function () { c.pesar80.ok = { q: quien(), f: iso(TODAY), h: hhmm(), cnt: 1 }; };
    if (!(rc.valor > 0)) { setTimeout(marca, 0); return; }
    e.preventDefault(); e.stopImmediatePropagation();
    CNT80 = { cnt: JSON.parse(JSON.stringify(S.cnt || {})), c82: S.cnt82 ? JSON.parse(JSON.stringify(S.cnt82)) : null };
    var falta = (rc.mR ? rc.mR + ' cajas' : '') + (rc.mR && rc.mM ? ' y ' : '') + (rc.mM ? r2(rc.mM).toLocaleString('es-MX') + ' kg' : '');
    abrirModal('Faltan ' + falta + ' (' + money(rc.valor) + ')', 'Hoy ' + esc(chofN(c.pesar80.ch)) + ' trajo una carga que no se había pesado. ¿Qué fue?',
      [['Cárgaselo a ' + esc(chofN(c.pesar80.ch)) + ' (' + money(rc.valor) + ')', 'cnt80', ' data-m="ch"'], ['Es merma (se maltrató o se tiró)', 'cnt80', ' data-m="me"', ' sec']]);
    render(); return;
  }
  if (a === 'cnt80') {
    e.preventDefault(); e.stopImmediatePropagation();
    var c2 = cnt80Carga(); S.modal = null;
    if (CNT80) { S.cnt = CNT80.cnt; if (CNT80.c82) S.cnt82 = CNT80.c82; CNT80 = null; }
    render();
    var n0 = (S.mermas || []).length, bt = document.querySelector('[data-act="registrarcnt"]');
    if (!bt) { toast('Vuelve a tocar "Registrar conteo"'); return; }
    bt.dataset.ok80 = '1'; try { bt.click(); } finally { if (bt.isConnected) delete bt.dataset.ok80; }
    try {
      if (c2) c2.pesar80.ok = { q: quien(), f: iso(TODAY), h: hhmm(), cnt: 1 };
      var mm = S.mermas[S.mermas.length - 1];
      if (b.dataset.m === 'ch' && c2 && S.mermas.length > n0 && mm) {
        var v = num(mm.valor);
        S.faltantes.push({ ch: +c2.pesar80.ch, m: v, fecha: iso(TODAY), desc: true, pend: true, txt: 'Faltó en la carga que trajo: ' + mm.txt });
        mm.valor = 0; mm.ch80 = { ch: +c2.pesar80.ch, m: v }; mm.txt = (mm.txt || '') + ' · se le cargó a ' + chofN(c2.pesar80.ch);
        S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: 'Conteo de bodega: faltante de ' + money(v) + ' cargado a ' + chofN(c2.pesar80.ch) + ' (carga que trajo)' });
        setTimeout(function () { toast('Faltante de ' + money(v) + ' anotado a ' + chofN(c2.pesar80.ch)); }, 60);
      }
    } catch (er) { console.error('80 cnt', er); }
    render(); return;
  }
}, true);

/* ---------- 10 · Contar las taras ya no suma lo mismo a los dos lados (1633 #6, 1641 #2) ----------
   Pasaba: la app decía "faltan 17 taras"; contó 12 vacías donde la app decía 4, "ajustadas +8", y seguían faltando 17 (o salía
   "deberían ser −90"): el ajuste subía lo que hay Y lo que debería haber. Contar no compra ni pierde cajas: solo corrige dónde están.
   Ahora los ajustes por conteo nuevos (marcados aj80) ya no cambian el total que debería haber. Los de antes se quedan como estaban. */
var _cmt80 = cajasMovTot;
cajasMovTot = function () {
  var x = _cmt80.apply(this, arguments);
  try { (S.cajasMov || []).forEach(function (m) { if (m && m.aj80 && !/Regresaron sin llenar/.test(m.t)) x -= num(m.n); }); } catch (e) {}
  return x;
};
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="cjconteo"]'); if (!b) return;
  var n0 = (S.cajasMov || []).length;
  setTimeout(function () { try { var m = S.cajasMov[S.cajasMov.length - 1]; if (S.cajasMov.length > n0 && m && m.t === 'Ajuste por conteo') m.aj80 = 1; render(); } catch (er) {} }, 0);
}, true);
