/* ===================== 82 · Bloque de los reportes 0249 a 0309 del Claude de la PC (24 dic) =====================
   1 · El precio ya no se manda a los choferes mientras el dueño lo escribe (0304 URGENTE #1, 0308 a#1)
       Pasaba: cada tecla cambiaba el precio y se mandaba a los celulares (2, 27, 270): un chofer vendió una caja a $2, y al
       redibujarse la pantalla del dueño se perdía el último número. Ahora lo que escribe se queda en borrador y solo se guarda
       al salir del cuadro (o con "Listo" del teclado). Si se redibuja la pantalla, lo escrito se conserva. */
var PR82 = { D: {}, campos: ['precio.R', 'precio.M', 'mayMin.R', 'mayMin.M'] };
function pr82Es(t) { return t && t.dataset && PR82.campos.indexOf(t.dataset.bind) > -1 && !(t.closest && t.closest('#setov')) && S.role === 'admin'; }
window.addEventListener('input', function (e) {
  var t = e.target; if (!pr82Es(t) || t.dataset.ok82) return;
  e.stopImmediatePropagation(); PR82.D[t.dataset.bind] = t.value;
}, true);
function pr82Guarda(t) {
  var k = t.dataset.bind; if (!(k in PR82.D)) return;
  var parts = k.split('.'), o = S; for (var i = 0; i < parts.length - 1; i++) o = o[parts[i]];
  var antes = num(o[parts[parts.length - 1]]), nuevo = num(t.value);
  delete PR82.D[k];
  if (nuevo <= 0) { t.value = String(antes); toast('El precio tiene que ser mayor a $0'); return; }
  t.dataset.ok82 = '1'; try { t.dispatchEvent(new Event('input', { bubbles: true })); } finally { delete t.dataset.ok82; }
  if (antes > 0 && Math.abs(nuevo - antes) / antes > 0.3) toast('Ojo: el precio cambió de ' + money(antes) + ' a ' + money(nuevo) + '. Revisa que esté bien.');
}
window.addEventListener('change', function (e) { var t = e.target; if (pr82Es(t) && !PR82.r) pr82Guarda(t); }, true);
window.addEventListener('keydown', function (e) { var t = e.target; if (pr82Es(t) && (e.key === 'Enter')) { pr82Guarda(t); try { t.blur(); } catch (er) {} } }, true);
var _rdP82 = render;
render = function () {
  var a = document.activeElement, fk = a && pr82Es(a) ? a.dataset.bind : null;
  PR82.r = 1; var r; try { r = _rdP82.apply(this, arguments); } finally { PR82.r = 0; }
  try {
    Object.keys(PR82.D).forEach(function (k) {
      var el = document.querySelector('[data-bind="' + k + '"]'); if (!el) return;
      el.value = PR82.D[k];
      if (k === fk) { el.focus(); try { var n = el.value.length; el.setSelectionRange(n, n); } catch (er) {} }
    });
  } catch (e) {}
  return r;
};

/* ---------- 2 · Pago con tarjeta: igual que la transferencia, cuenta en el banco hasta que el dueño confirma (0304 #2, 0308 a#2) ----------
   Pasaba: el chofer cobraba en efectivo, lo anotaba "Mixto" con más tarjeta que la venta, y el banco subía solo, sin preguntar.
   Ahora: (a) en "Mixto" no deja poner más de lo que se cobra; (b) la venta con tarjeta queda "por confirmar" como las transferencias,
   en Inicio sale en "¿Te llegaron…?", y si "No llegó" se le anota el faltante al chofer. */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="guardar"]'); if (!b || !S.d || (S.role !== 'rep' && !S.arOn)) return;
  try {
    if ((S.d.forma || 'efe') !== 'mixto') return;
    var k = entregaCalc(); if (!k || !k.c) return;
    var cob = r2(num(k.pago) + num(k.abono)), m = num(S.d.mixM);
    if (m > cob + 0.005) { e.stopImmediatePropagation(); e.preventDefault(); toast((S.d.mixT === 'trans' ? 'Por transferencia' : 'Con tarjeta') + ' no puede ser más que lo que cobras (' + money(cob) + '). Corrige la cantidad.'); return; }
  } catch (er) {}
}, true);
var _trM82 = tr79Marca;
tr79Marca = function () {
  _trM82.apply(this, arguments);
  var t = iso(TODAY);
  (S.bancoMov || []).forEach(function (x) { if (x && x.t === 'Venta con tarjeta' && !('pend79' in x) && x.f === t) x.pend79 = 1; });
};
tr79Pend = function () { return (S.bancoMov || []).filter(function (x) { return x && (x.t === 'Transferencia' || x.t === 'Venta con tarjeta') && x.pend79 === 1; }); };
var _bS82 = bancoSaldo;
bancoSaldo = function () {
  var r = _bS82.apply(this, arguments);
  try { r = r2(r - sum((S.bancoMov || []).filter(function (x) { return x && x.t === 'Venta con tarjeta' && (x.pend79 === 1 || x.pend79 === 'no'); }), function (x) { return num(x.m); })); } catch (e) {}
  return r;
};
var _trH82 = tr79HTML;
tr79HTML = function () {
  var h = _trH82.apply(this, arguments);
  if (h && tr79Pend().some(function (x) { return x.t === 'Venta con tarjeta'; })) h = h.replace('¿Te llegaron estas transferencias?', '¿Te llegaron estos pagos (transferencia o tarjeta)?');
  return h;
};

/* ---------- 3 · "Entrar como encargado" ya funciona en el celular (0304 #4, 0308 b#1) ----------
   Pasaba: al tocarlo, la app pasaba a administrador, pero en el siguiente dibujo la cuenta de chofer lo regresaba a chofer, sin mensaje.
   Ahora, mientras el encargo está vigente para ese chofer y él entró como encargado, la cuenta no lo regresa. */
var _nfR82 = nbForzarRol;
nbForzarRol = function () {
  try {
    var p = NB.perfil;
    if (p && p.rol === 'chofer' && S.encOn && typeof encVig === 'function' && encVig() && S.enc && +S.enc.ch === +p.chId) return;
  } catch (e) {}
  return _nfR82.apply(this, arguments);
};

/* ---------- 4 · Pedido muy grande: el dueño lo confirma antes de que cuente para madurar (0304 #3, 0308 b#3) ----------
   Pasaba: el chofer anotó un pedido de 500 cajas a un cliente que compra 1 o 2, y Bodega aconsejó meter a madurar toda la fruta verde.
   Ahora un pedido mucho más grande de lo que compra ese cliente (más de 10 cajas y más de 4 veces lo normal) queda "por confirmar":
   no cuenta en la sugerencia de maduración, al dueño le llega URGENTE y en Inicio le sale con "Sí es cierto" / "No es cierto". */
function ped82Normal(c) {
  var n = 0, t = 0;
  try { (S.rutasHist || []).forEach(function (r) { (r.log || []).forEach(function (l) { if (l && +l.c === +c.id && num(l.R) > 0) { n++; t += num(l.R); } }); }); (S.log || []).forEach(function (l) { if (l && +l.c === +c.id && num(l.R) > 0) { n++; t += num(l.R); } }); } catch (e) {}
  return n ? t / n : 3;
}
function ped82Grande(c) { return c && c.ped && !c.ped.ok82 && !c.ped.no82 && num(c.ped.R) > Math.max(10, 4 * ped82Normal(c)); }
function ped82Revisa() {
  (S.cli || []).forEach(function (c) {
    if (!ped82Grande(c) || c.ped.av82) return;
    c.ped.av82 = 1;
    try { S.avPrecio = S.avPrecio || []; S.avPrecio.push('URGENTE: Pedido muy grande para ' + c.n + ': ' + num(c.ped.R) + ' cajas (normalmente compra ' + Math.round(ped82Normal(c)) + '). Confírmalo en Inicio antes de meter fruta a madurar.'); } catch (e) {}
    try { S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: 'Pedido de ' + num(c.ped.R) + ' cajas para ' + c.n + ' (por confirmar: mucho más de lo normal)' }); } catch (e) {}
  });
}
var _mS82 = madSugHTML;
madSugHTML = function () {
  var G = (S.cli || []).filter(function (c) { return c && c.ped && (ped82Grande(c) || c.ped.no82); }), sv = G.map(function (c) { return c.ped; });
  G.forEach(function (c) { c.ped = null; });
  try { return _mS82.apply(this, arguments); } finally { G.forEach(function (c, i) { c.ped = sv[i]; }); }
};
var _rdG82 = render;
render = function () {
  try { ped82Revisa(); } catch (e) {}
  var r = _rdG82.apply(this, arguments);
  try {
    if (S.role === 'admin' && !S.arOn && S.tab && S.tab.admin === 'inicio') {
      var m = document.querySelector('main'), G = (S.cli || []).filter(ped82Grande);
      if (m && G.length && !m.querySelector('[data-x="ped82"]')) m.insertAdjacentHTML('afterbegin', '<div class="card alert" data-x="ped82" style="margin-bottom:10px"><b>📦 Pedido muy grande, ¿es cierto?</b>'
        + G.map(function (c) { return '<div style="margin-top:8px;border-top:1px solid #0001;padding-top:8px"><b>' + esc(c.n) + ': ' + num(c.ped.R) + ' cajas</b><div class="lbl">Normalmente compra ' + Math.round(ped82Normal(c)) + '. No cuenta para madurar hasta que lo confirmes.</div><div style="display:flex;gap:8px;margin-top:6px"><button class="btn" style="flex:1;min-height:48px" data-act="ped82" data-v="si" data-id="' + c.id + '">Sí es cierto</button><button class="btn sec" style="flex:1;min-height:48px" data-act="ped82" data-v="no" data-id="' + c.id + '">No es cierto</button></div></div>'; }).join('') + '</div>');
    }
  } catch (e) {}
  return r;
};
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="ped82"]'); if (!b) return;
  e.preventDefault(); e.stopImmediatePropagation();
  var c = cl(+b.dataset.id); if (!c || !c.ped) { render(); return; }
  var si = b.dataset.v === 'si';
  if (si) c.ped.ok82 = { q: quien(), f: iso(TODAY) }; else c.ped.no82 = { q: quien(), f: iso(TODAY) };
  try { S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: (si ? 'Confirmó' : 'Dijo que NO es cierto') + ' el pedido de ' + num(c.ped.R) + ' cajas para ' + c.n }); } catch (er) {}
  toast(si ? 'Listo: el pedido ya cuenta para madurar' : 'Anotado: ese pedido no cuenta. Habla con el chofer.');
  render();
}, true);

/* ---------- 5 · Estadísticas → "Hoy por canal" suma la venta en ruta de todos los choferes de hoy (0221 B#3, 0309 b#6) ----------
   Pasaba: solo contaba al chofer que estaba en pantalla ($702 de $1,742) y decía "El historial de ejemplo es solo de ruta". */
function log82Hoy() {
  var f = iso(TODAY), L = [], vis = {};
  try {
    rutaIds120().forEach(function (id) { var r = rutaViva120(id); if (!r || (r.rutaDia80 && r.rutaDia80 !== f)) return; vis[id] = 1; L = L.concat(r.log || []); });
    (S.rutasHist || []).forEach(function (e) { if (e && e.f === f && !vis[e.ch] && !e.parcial120) L = L.concat(e.log || []); });
  } catch (e) { L = S.log || []; }
  return L;
}
var _cC82 = canalCard;
canalCard = function () {
  var sv = S.log; S.log = log82Hoy();
  try { return _cC82.apply(this, arguments).replace('<div class="lbl">El historial de ejemplo es solo de ruta; desde hoy la venta local se guarda aparte.</div>', '<div class="lbl">Ruta: lo que vendieron hoy todos los choferes.</div>'); }
  finally { S.log = sv; }
};

/* ---------- 6 · Mayoreo con pocas cajas pide permiso (0307 #1, 0309 a#2) ----------
   Pasaba: el chofer cobraba $280, ponía mayoreo a $240 con 2 cajas y se quedaba la diferencia, sin permiso.
   Ahora el mayoreo sin permiso es de 5 cajas de roatán (o 50 kg de macho) en adelante; con menos pide permiso al administrador,
   con el mismo aviso de siempre ("Necesitas permiso del administrador para el mayoreo"). */
var MAY82 = { R: 5, M: 50 };
var _mnp82 = mayNecesitaPerm;
mayNecesitaPerm = function (c, d) {
  if (_mnp82.apply(this, arguments)) return true;
  try {
    if (S.role === 'admin' || !d || !d.may) return false;
    var R = num(d.R), M = num(d.M);
    if ((R > 0 || M > 0) && !(R >= MAY82.R || M >= MAY82.M)) return true;
  } catch (e) {}
  return false;
};

/* ---------- 7 · Muchos avisos urgentes al abrir: primero una sola lista (0221 E#13, 0252 D#15, 0309 c#14) ----------
   Pasaba: al abrir el día salían 24 a 38 ventanas "Urgente" seguidas, algunas repetidas. Ahora se quitan las repetidas y, si son más
   de 4, sale primero una ventana con la lista: "Verlos uno por uno", "Ir a Pendientes" o "Después". */
var _pI82b = popItems;
popItems = function () {
  var L = _pI82b.apply(this, arguments), vis = {};
  try { L = L.filter(function (x) { var k = String(x.t) + '|' + String(x.m); if (vis[k]) return false; vis[k] = 1; return true; }); } catch (e) {}
  return L;
};
var _pH82 = popHTML;
popHTML = function () {
  var h = _pH82.apply(this, arguments);
  try {
    if (!h || (S.popI || 0) !== 0 || S.pop82 === iso(TODAY)) return h;
    var L = popItems(); if (L.length <= 4) return h;
    var T = L.slice(0, 8).map(function (x) { return '<li style="margin:4px 0">' + esc(String(x.t).replace(/<[^>]+>/g, '')) + '<span class="lbl"> · ' + esc(String(x.m || '').replace(/<[^>]+>/g, '').slice(0, 60)) + '</span></li>'; }).join('') + (L.length > 8 ? '<li style="margin:4px 0">y ' + (L.length - 8) + ' más…</li>' : '');
    return '<div style="position:fixed;inset:0;z-index:70;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:16px" class="fadein"><div class="popin" role="dialog" aria-label="Avisos urgentes" style="background:var(--surface);border-radius:20px;padding:18px 16px;max-width:400px;width:100%;max-height:90vh;overflow:auto;border-top:6px solid var(--danger)">'
      + '<b class="neg">Urgente</b><div style="font-size:22px;font-weight:900;margin-top:6px">Tienes ' + L.length + ' avisos urgentes</div><ul style="font-size:16px;padding-left:20px;margin:8px 0">' + T + '</ul>'
      + '<div style="display:flex;flex-direction:column;gap:8px;margin-top:10px"><button class="btn" style="min-height:56px" data-act="pop82" data-v="uno">Verlos uno por uno</button><button class="btn sec" style="min-height:56px" data-act="pop82" data-v="lista">Ir a Pendientes</button><button class="btn sec" style="min-height:48px" data-act="popdesp">Después</button></div></div></div>';
  } catch (e) { return h; }
};
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="pop82"]'); if (!b) return;
  e.preventDefault(); e.stopImmediatePropagation();
  S.pop82 = iso(TODAY);
  if (b.dataset.v === 'lista') { S.popVisto = S.popVisto || {}; S.popVisto[S.role] = iso(TODAY); S.popI = 0; S.tab.admin = 'inicio'; S.c30 = { sec: null, i: 0 }; }
  render();
}, true);

/* ---------- 8 · Lo que el dueño debe poder revisar (0252 B#3 y B#4, 0253 a#1 y a#2, 0309 a#1) ----------
   - "Ya le pedí, no tenía" en una deuda: al dueño le llega un aviso con "Llamar" al cliente, para confirmar que de verdad no pagó.
   - Visita "No estaba" / "Tenía producto" / "Cerrado": queda en "Lo que pasó hoy" de su ruta, con la hora.
   - Venta por debajo del costo de la caja (por ejemplo $2): URGENTE y en "Lo que pasó hoy". */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="deb109pedi"]'); if (!b || S.role !== 'rep') return;
  var st = S.stops && S.stops[S.cur], c = st && cl(st.c), ch = S.chofHoy;
  setTimeout(function () {
    try {
      if (!c) return;
      var dd = 0; try { dd = num(c.cred); } catch (er) {}
      var tel = telDiez(c.tel || '');
      S.avPrecio = S.avPrecio || [];
      /* 86 (2024 #6): sin deuda de dinero (solo taras) o si el que reparte es el dueño, el texto no le pide llamarle */
      var tx86 = dd > 0 ? 'no le pagó lo que debía (' + money(dd) + ')' : 'no le regresó las cajas que debía';
      if (!(typeof admRep85 === 'function' && admRep85() && +ch === +ADM85)) S.avPrecio.push(chofN(ch) + ' dice que ' + c.n + ' ' + tx86 + '. Llámale al cliente para confirmarlo.' + (tel.length === 10 ? ' [tel:' + tel + ']' : ''));
      actAdd(ch, 'Le pidió a ' + c.n + ' lo que debía: dijo que no tenía');
    } catch (er) {}
  }, 120);
}, true);
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="nov"]'); if (!b || S.role !== 'rep') return;
  var mot = b.dataset.m || '', i = curStop(), st = S.stops && S.stops[i], c = st && cl(st.c), ch = S.chofHoy;
  if (!c || !/No estaba|Tenía producto|Cerrado|Sin dinero/i.test(mot)) return;
  setTimeout(function () { try { if (st.done && st.nov) actAdd(ch, 'Visita sin venta: ' + c.n + ' · ' + mot); } catch (er) {} }, 60);
}, true);
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="guardar"]'); if (!b || S.role !== 'rep') return;
  var n0 = (S.log || []).length, ch = S.chofHoy;
  setTimeout(function () {
    try {
      var l = (S.log || [])[S.log.length - 1]; if (!l || S.log.length <= n0) return;
      var cc = num(costoCajaAct()); if (!(cc > 0) || !(num(l.R) > 0) || !(num(l.pr) > 0) || num(l.pr) >= cc) return;
      var c = cl(l.c), t = chofN(ch) + ' vendió ' + num(l.R) + ' caja' + (num(l.R) > 1 ? 's' : '') + ' a ' + (c ? c.n : 'un cliente') + ' a ' + money(num(l.pr)) + ' (la caja te cuesta ' + money(cc) + ')';
      u79Push(t + '. Revisa esa venta.');
      actAdd(ch, 'Venta por debajo del costo: ' + (c ? c.n : '') + ' a ' + money(num(l.pr)) + ' la caja');
    } catch (er) {}
  }, 0);
}, true);

/* ---------- 9 · Vacaciones: el precio y el aviso empiezan el día que empiezan las vacaciones (0325 #1 y #2, 0326 #1) ----------
   Pasaba: "Me voy de vacaciones" del 31 al 1, hecho el día 30, bajaba el precio en ese momento ($280 → $250, a media ruta) y
   ya decía "Estás de vacaciones. Tus avisos urgentes le llegan a ." (sin nombre).
   Ahora, si empiezan otro día: el precio de hoy no cambia y "Estás de vacaciones" no sale; el día que empiezan se pone el precio de
   las vacaciones (se guarda el de antes) y al regresar se pone otra vez el de antes, si nadie lo cambió. El aviso dice a quién. */
var _vE82 = vacEmpieza;
vacEmpieza = function (d) {
  var hoy = iso(TODAY), fut = d && d.desde && d.desde > hoy, pr = S.precio ? { R: S.precio.R, M: S.precio.M, conf: S.precio.conf } : null;
  var r = _vE82.apply(this, arguments);
  try {
    var P = S.vacPlan; if (!P) return r;
    P.antes82 = pr ? { R: pr.R, M: pr.M } : null;
    if (fut) {
      if (pr && S.precio) { S.precio.R = pr.R; S.precio.M = pr.M; S.precio.conf = pr.conf; }
      S.vac[S.adminYo] = false; P.pend82 = 1;
    }
  } catch (e) {}
  return r;
};
function vac82Arranca() {
  var P = S.vacPlan; if (!P || !P.pend82 || iso(TODAY) < P.desde) return false;
  P.pend82 = 0; S.vac = S.vac || {}; S.vac[P.adm] = true;
  if (P.pR && !(P.p && P.p.precio) && S.precio) { P.antes82 = { R: S.precio.R, M: S.precio.M }; S.precio.R = P.pR; if (P.pM) S.precio.M = P.pM; S.precio.conf = iso(TODAY); }
  try { S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: 'La app', x: 'Empezaron las vacaciones' + (P.pR ? ': precio de roatán ' + money(P.pR) : '') }); } catch (e) {}
  return true;
}
var _vT82 = vacTermina;
vacTermina = function () {
  var P = S.vacPlan, a = P && P.antes82, puesto = P && P.pR && S.precio && num(S.precio.R) === num(P.pR);
  var r = _vT82.apply(this, arguments);
  try { if (a && puesto && S.precio) { S.precio.R = a.R; if (a.M != null) S.precio.M = a.M; toast('Regresó el precio de antes de las vacaciones: ' + money(num(a.R)) + ' la caja. Revísalo.'); } } catch (e) {}
  return r;
};
var _vB82 = vacBanner;
vacBanner = function () {
  var h = _vB82.apply(this, arguments);
  if (!h) return h;
  return h.replace('le llegan a  y a ', 'le llegan a ').replace('Tus avisos urgentes le llegan a . Descansa.', 'Tus avisos urgentes se quedan en la app para cuando regreses. Descansa.');
};
var _rdV82 = render;
render = function () { try { vac82Arranca(); } catch (e) {} return _rdV82.apply(this, arguments); };

/* ---------- 10 · Al chofer le llega aviso cuando le pagan (0325 #9, 0326, 0329 #3) ----------
   Pasaba: le pagaban (o le descontaban todo y le pagaban $0) y en su pantalla solo cambiaba "Acumulado semana", sin explicación. */
var _rdS82 = render;
render = function () {
  try {
    if (S.role === 'admin' || S.encOn) {
      (S.pagosSueldo || []).forEach(function (x) {
        if (!x || x.av82 || x.f !== iso(TODAY) || x.ch == null) return;
        x.av82 = 1;
        var t = num(x.m) > 0 ? 'Te pagaron ' + money(num(x.m)) + ' · ' + (x.n || 'sueldo') + '.' : 'Esta vez no recibes dinero (' + (x.n || 'sueldo') + '): lo que debías se descontó de tu pago.';
        if (/^Semana/.test(x.n || '')) t += ' Si tenías faltantes o adelantos, ya se descontaron. Si tienes dudas, pregúntale al administrador.';
        S.rutaAv = S.rutaAv || {}; S.rutaAv[x.ch] = (S.rutaAv[x.ch] || []).concat([t]);
      });
    }
  } catch (e) {}
  return _rdS82.apply(this, arguments);
};

/* ---------- 11 · Reabrir un cierre ya no borra gastos de otros días ni de otros choferes (0716 dueño #1) ----------
   Pasaba: al reabrir (data-act="seguir") se hacía S.gastos=S.gastos.filter(!g.tmp), y como al recibir un cierre nunca se quita
   esa marca, se borraban gastos ya recibidos de todos (en la prueba: $120, $300 y $900 de enero; el Cuadre mejoró $1,320 falso).
   Ahora solo se quitan los del cierre que se reabre (los que salen de sus cargas de combustible y gastos de ruta); los demás se
   regresan tal cual. */
function g82Propios() {
  var nm = chofN(S.chofHoy) + ' · ', out = [], usados = [];
  var tmps = (S.gastos || []).filter(function (g) { return g && g.tmp; });
  function toma(fn) { for (var i = tmps.length - 1; i >= 0; i--) { var g = tmps[i]; if (usados.indexOf(g) < 0 && fn(g)) { usados.push(g); return; } } }
  (S.recs || []).forEach(function (x) { toma(function (g) { return g.t === 'Combustible de reparto' && Math.abs(num(g.m) - num(x.total)) < 0.01 && String(g.n || '').indexOf(nm) === 0; }); });
  (S.gch || []).forEach(function (x) { toma(function (g) { return g.t === 'Gasto de ruta' && Math.abs(num(g.m) - num(x.m)) < 0.01 && String(g.n || '').indexOf(nm + x.tipo) === 0; }); });
  return usados;
}
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="seguir"]'); if (!b) return;
  try {
    var mios = g82Propios(), ajenos = (S.gastos || []).filter(function (g) { return g && g.tmp && mios.indexOf(g) < 0; });
    if (!ajenos.length) return;
    ajenos.forEach(function (g) { g.tmp = 0; g.tmp82 = 1; });
    setTimeout(function () {
      ajenos.forEach(function (g) { if (g.tmp82) { g.tmp = 1; delete g.tmp82; } if (S.gastos.indexOf(g) < 0) S.gastos.push(g); });
      try { if (typeof save === 'function') save(); } catch (er) {}
    }, 0);
  } catch (er) {}
}, true);

/* ---------- 12 · La última pregunta del cierre dice lo que el chofer declaró en ESTE cierre (0326 #1, 0716 chofer #1 y #2) ----------
   Pasaba: tomaba el corte guardado (que solo existe después de enviar, y en el segundo cierre era el del primero): "Entregas $840
   (debías −$360)". Ahora lee lo declarado en el paso 6 (efEntrega) y, si no entrega dinero, lo dice así. */
var _cM82 = confMsg;
confMsg = function (D) {
  var r = _cM82.apply(this, arguments);
  try {
    if (r && D && D.act === 'enviar' && S.cierre && !S.cierre.sent) {
      var c = S.cierre, deb = num(cierreRes().efectivo), puso = (c.entrega !== '' && c.entrega != null) || (c.bill && c.billOn);
      var ent = puso ? num(efEntrega(c)) : (c.corte && c.corte.ent != null && (c.corte.deb == null || Math.abs(num(c.corte.deb) - deb) < 0.5) ? num(c.corte.ent) : deb);
      if (!puso && deb < -0.005) ent = 0;
      if (deb < -0.005 && ent <= 0.005) r.m = '¿Ya revisaste todo? Hoy no entregas dinero: el administrador te regresa ' + money(-deb) + '. Después ya no se puede cambiar.';
      else r.m = '¿Ya revisaste todo? Entregas ' + money(ent) + ' en efectivo' + (Math.abs(ent - deb) >= 0.5 ? ' (debías ' + money(Math.max(0, deb)) + ')' : '') + '. Después ya no se puede cambiar.';
    }
  } catch (e) {}
  return r;
};

/* ---------- 13 · Vender un vehículo que todavía se debe (0716 dueño #2) ----------
   Pasaba: "Ya se vendió" metía el dinero a la caja, daba de baja el vehículo y la deuda del crédito ($38,031 en la prueba) ya no
   aparecía en ningún lado. Ahora la confirmación dice cuánto se debe todavía, y en Inicio queda la tarjeta "¿Ya liquidaste el
   crédito?" hasta que se conteste (el pago sale de la caja como abono a capital, igual que un abono normal). */
function liq82Saldo(vh) { try { return vh && vh.cred ? Math.max(0, num(credInfo(vh.cred).saldo)) : 0; } catch (e) { return 0; } }
var _cM82v = confMsg;
confMsg = function (D) {
  var r = _cM82v.apply(this, arguments);
  try {
    if (r && D && D.act === 'ventaok') {
      var vp = S.ventasPend[+D.i], vh = vp && vehById(vp.vid), sd = liq82Saldo(vh);
      if (sd > 0.5) r.m += ' Ojo: todavía debes ' + money(sd) + ' del crédito con ' + (vh.cred.con || 'la financiera') + '. Después te pregunto si ya lo liquidaste.';
    }
  } catch (e) {}
  return r;
};
function liq82Revisa() {
  (S.veh || []).forEach(function (vh) {
    if (!vh.baja || vh.liq82) return;
    if (!(S.aportes || []).some(function (x) { return x.t === 'Venta de vehículo' && x.de === vh.n; })) return;
    var sd = liq82Saldo(vh); if (sd <= 0.5) return;
    vh.liq82 = { saldo: r2(sd), f: iso(TODAY) };
    S.avPrecio.push('URGENTE: vendiste ' + vh.n + ' y todavía debías ' + money(sd) + ' del crédito. Dime si ya lo liquidaste (en Inicio).');
  });
}
var _rdL82 = render;
render = function () {
  try { if (S.role === 'admin') liq82Revisa(); } catch (e) {}
  var r = _rdL82.apply(this, arguments);
  try {
    if (S.role === 'admin' && !S.arOn && S.tab && S.tab.admin === 'inicio') {
      var m = document.querySelector('main'), L = (S.veh || []).filter(function (v) { return v.liq82 && !v.liq82.ok; });
      if (m && L.length && !m.querySelector('[data-x="liq82"]')) m.insertAdjacentHTML('afterbegin', L.map(function (v) {
        return '<div class="card alert" data-x="liq82" style="margin-bottom:10px"><b>🚚 Vendiste ' + esc(v.n) + ' y debías ' + money(v.liq82.saldo) + ' del crédito</b><div class="lbl">¿Ya lo liquidaste?</div>'
          + '<button class="btn big" style="margin-top:8px" data-act="liq82" data-v="caja" data-id="' + v.id + '">Sí, lo pagué de la caja</button>'
          + '<button class="btn big" style="margin-top:8px" data-act="liq82" data-v="banco" data-id="' + v.id + '">Sí, lo pagué del banco</button>'
          + '<button class="btn sec big" style="margin-top:8px" data-act="liq82" data-v="no" data-id="' + v.id + '">Todavía no</button></div>';
      }).join(''));
    }
  } catch (e) {}
  return r;
};
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="liq82"]'); if (!b) return;
  e.preventDefault(); e.stopImmediatePropagation();
  var v = vehById(+b.dataset.id); if (!v || !v.liq82) return;
  if (b.dataset.v === 'caja' || b.dataset.v === 'banco') {
    if (S.encOn) { toast('Esto solo lo contesta el administrador.'); return; }
    var bco = b.dataset.v === 'banco', sug = v.liq82.saldo, hay = bco ? bancoSaldo() : r2(cajaEsp());
    var tx = prompt('¿Cuánto pagaste para liquidar el crédito de ' + v.n + '? (la app calcula ' + money(sug) + ')', String(sug)); if (tx == null) return;
    var m = r2(num(String(tx).replace(/[$,\s]/g, ''))); if (!(m > 0)) { toast('Escribe cuánto pagaste'); return; }
    if (m > hay + 0.5 && !confirm('En ' + (bco ? 'el banco' : 'la caja') + ' solo hay ' + money(Math.max(0, hay)) + '. Si pagas ' + money(m) + ' quedaría en ' + money(hay - m) + '. ¿Seguro que salió de ahí?')) return;
    if (!confirm('¿Registrar que pagaste ' + money(m) + ' ' + (bco ? 'del banco' : 'de la caja') + ' para liquidar el crédito de ' + v.n + '?')) return;
    v.cred.extras = (v.cred.extras || []).concat([{ m: m, f: iso(TODAY), liq82: 1 }]);
    var g = { t: 'Abono a capital de vehículo', m: m, n: v.n + ' (liquidación al venderlo)' }; if (bco) { g.pago = 'Banco'; g.caja = false; S.bancoMov = S.bancoMov || []; S.bancoMov.push({ f: iso(TODAY), h: hhmm(), m: -m, t: 'Liquidación de crédito', n: v.n }); }
    S.gastos.push(g); v.liq82.ok = iso(TODAY); v.liq82.pag = m;
    try { S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: 'Liquidó el crédito de ' + v.n + ': ' + money(m) }); } catch (er) {}
    toast('Listo: salieron ' + money(m) + (bco ? ' del banco' : ' de la caja') + ' para liquidar el crédito');
  } else toast('Te lo vuelvo a preguntar en Inicio');
  render();
}, true);

/* ---------- 14 · El finiquito descuenta lo que ya se le dio del aguinaldo (0716 dueño #3) ----------
   Pasaba: solo miraba si el aguinaldo estaba pagado COMPLETO; con $600 dados a cuenta, lo volvía a sumar entero. */
var _fq82 = finiq118;
finiq118 = function (c) {
  var F = _fq82.apply(this, arguments);
  try {
    if (F && F.ag > 0) {
      var an = TODAY.getFullYear(), ya = r2(sum((c.aguiP36 || {})[an] || [], function (x) { return num(x.m); }));
      if (ya > 0.005) { var ag = r2(Math.max(0, F.ag - ya)); F.agYa82 = ya; F.tot = r2(F.tot - F.ag + ag); F.ag = ag; }
    }
  } catch (e) {}
  return F;
};

/* ---------- 15 · Crédito de vehículo: día 31 sin brincarse meses, y el plazo no sale "de 49" (0716 dueño #4 y #5) ----------
   Pasaba: con día de pago 31, después de marzo decía "siguiente pago 1 may" (new Date(…, abril, 31) se va a mayo). Y por redondear
   la mensualidad, un plazo de 48 salía "0 de 49". Ahora el día se ajusta al último del mes y, si lo que sobra al final es menos de
   una vigésima de mensualidad, se cuenta dentro del plazo. */
function dia82(y, m, d) { var u = new Date(y, m + 1, 0, 12).getDate(); return new Date(y, m, Math.min(d, u), 12); }
var _cI82 = credInfo;
credInfo = function (c) {
  var I = _cI82.apply(this, arguments);
  try {
    var k = num(c.pagados), d0 = new Date(c.primer + 'T12:00:00'), dia = num(c.dia) || d0.getDate(), pl = num(c.plazo), M = num(c.mens);
    if (pl > 0 && I.rest > 0 && k + I.rest === pl + 1) {
      var r = num(c.tasa) / 1200, B = I.saldo, rest = pl - k, fv = r > 0 ? B * Math.pow(1 + r, rest) - M * (Math.pow(1 + r, rest) - 1) / r : B - M * rest;
      if (fv < M * 0.05) { I.rest = rest; I.total = pl; }
    }
    I.prox = dia82(d0.getFullYear(), d0.getMonth() + k, dia);
    I.fin = I.rest ? dia82(I.prox.getFullYear(), I.prox.getMonth() + I.rest - 1, dia) : null;
    I.dias = Math.round((I.prox - TODAY) / 864e5);
  } catch (e) {}
  return I;
};

/* ---------- 16 · "Cerrar el mes" cuenta todos los gastos del mes (0716 dueño #6) ----------
   Pasaba: solo contaba los gastos con fecha g.f (4 de 16); los de choferes y sueldos traen la fecha en g.f82, y además se podían
   editar o borrar aunque el mes ya estuviera cerrado. */
function gF82(g) { return g ? (g.f || g.f82 || '') : ''; }
mesCardHTML = function () {
  if ((S.role !== 'admin' && S.role !== 'cont') || S.encOn) return '';
  var prev = new Date(TODAY.getFullYear(), TODAY.getMonth() - 1, 15), mp = mesDe(iso(prev)), nom = prev.toLocaleDateString('es-MX', { month: 'long', year: 'numeric' }), ce = mesCerrado(iso(prev));
  var fac = (S.gastos || []).filter(function (g) { return mesDe(gF82(g)) === mp; }), cf = fac.filter(function (g) { return g.fac; }).length;
  return '<div class="card" data-key="mescerr"><b>Cerrar el mes</b><div class="lbl">' + esc(nom) + ': ' + fac.length + ' gastos (' + cf + ' con factura).</div>' + (ce ? '<div style="color:var(--accent);font-weight:700;margin-top:6px">✓ Cerrado. Ya no se puede cambiar; las correcciones van con fecha nueva.</div>' : '<button class="btn sm sec" style="margin-top:8px" data-act="mescierra" data-m="' + mp + '">Cerrar ' + esc(nom) + '</button>') + '</div>';
};
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="gedit"],[data-act="gxdel"],[data-act="gxdel2"]'); if (!b) return;
  var i = b.dataset.i != null ? +b.dataset.i : (S.gsheet && S.gsheet.i), g = i != null ? S.gastos[i] : null;
  if (g && !g.f && g.f82 && mesCerrado(g.f82)) { e.stopImmediatePropagation(); S.gsheet = null; S.modal = null; toast('Ese mes ya está cerrado. Si hay que corregir, regístralo con fecha de hoy.'); render(); }
}, true);

/* ---------- 17 · "No llegó" pide confirmar antes de cobrarle al chofer (0716 dueño #7) ----------
   Pasaba: un solo toque (y pegado a "Sí llegó") le anotaba el faltante al chofer, sin "¿Seguro?". */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="tr79no"]'); if (!b || S.role !== 'admin') return;
  var x = (S.bancoMov || [])[+b.dataset.i]; if (!x || x.pend79 !== 1) return;
  var q = String(x.n || '').split(' · '), chn = q[q.length - 1];
  /* 86 (1347 #4): con transferencia, la siguiente pregunta es si no pagó el cliente o se le cobra al chofer; aquí no se adelanta */
  var msg = x.t === 'Transferencia' ? '¿Seguro que NO llegó la transferencia de ' + money(num(x.m)) + '? Después te pregunto si no pagó el cliente o se le cobra a ' + chn + '.' : '¿Seguro que NO llegó el pago de ' + money(num(x.m)) + '? Se le anota como faltante a ' + chn + ' y se descuenta de su pago.';
  if (!confirm(msg)) { e.preventDefault(); e.stopImmediatePropagation(); }
}, true);

/* ---------- 18 · El cierre que recibe el dueño enseña solo los gastos de ESE chofer (0716 dueño #8) ----------
   Pasaba: el cuadro "Gastos" (y la "Ganancia del día") sumaba todos los gastos del negocio: $21,242.71 en los dos cierres.
   Ahora suma lo que pagó ese chofer en su ruta (gastos de ruta y combustible). */
var _cA82 = cierreAdm;
cierreAdm = function () {
  var G = S.gastos;
  try { S.gastos = [{ t: 'Gasto de ruta', m: gchTot(), n: '' }]; return _cA82.apply(this, arguments); }
  finally { S.gastos = G; }
};

/* ---------- 19 · Comprar un vehículo el 29, 30 o 31: el primer pago no se salta un mes (0332 dueño #3) ----------
   Pasaba: el 31 de enero el primer pago quedaba el 3 de marzo (31 de febrero se pasa a marzo). Ahora queda el último día de febrero. */
var _rdC82 = render;
render = function () {
  try {
    (S.veh || []).forEach(function (v) {
      var c = v.cred; if (!c || c.prim82 || !c.primer) return;
      var d = new Date(c.primer + 'T12:00:00'), dia = num(c.dia);
      if (dia > 28 && d.getDate() < dia && d.getDate() <= 3 && num(c.pagados) === 0) { c.primer = iso(dia82(d.getFullYear(), d.getMonth() - 1, dia)); }
      c.prim82 = 1;
    });
  } catch (e) {}
  return _rdC82.apply(this, arguments);
};

/* ---------- 20 · Las multas, choques y trámites sí se restan de la ganancia (0728 dueño #2) ----------
   Pasaba: todo lo que empezaba con "Vehículo:" se trataba como mantenimiento ("se paga del fondo del desgaste") y no se restaba:
   una multa de $500 pagada por el negocio no movía el Cuadre. El desgaste por km solo cubre servicios y reparaciones normales. */
MANT121 = /^(?!.*(multa|choque|tr[aá]mite|tenencia|seguro|verificaci))(?:.*(ponchadura|reparaci|aceite|llanta|taller|mantenimiento)|veh[ií]culo:)/i;

/* ---------- 21 · "Pago por día" de un chofer cuenta los días que sí salió a ruta (0728 dueño #3) ----------
   Pasaba: contaba el calendario menos las faltas; un chofer sin una sola ruta salía con "Días trabajados 10" y $3,000.
   Ahora, para choferes con pago por día, cuentan los días con ruta (cierres guardados del periodo y hoy si salió).
   Ayudantes y bodega siguen como antes (no tienen ruta que contar). */
function diasRuta82(c, ini, hasta) {
  var hoy = iso(TODAY), D = {};
  (S.rutasHist || []).forEach(function (x) { if (x && +x.ch === +c.id && x.f >= ini && x.f <= hasta && (x.log || []).length + num(x.salioR) + num(x.salioM) > 0) D[x.f] = 1; });
  if (hoy >= ini && hoy <= hasta && !D[hoy]) { var o = null; try { o = typeof rutaViva120 === 'function' ? rutaViva120(c.id) : null; } catch (e) {}
    var sal = o && ((o.salida && o.salida.ok) || (o.log || []).length > 0 || (o.cierre && o.cierre.sent)) && (!o.rutaDia80 || o.rutaDia80 === hoy);
    if (sal) D[hoy] = 1; }
  return Object.keys(D).length;
}
var _szC82 = szCalc;
szCalc = function (c) {
  var k = _szC82.apply(this, arguments);
  try {
    var z = c.sz || {};
    if (k && !k.vacio && z.tipo === 'dia' && c.puesto === 'chofer') {
      var d = diasRuta82(c, k.ini, k.hasta), nb = r2(k.rate * d);
      k.br = r2(k.br - (k.base - k.desc) + nb); k.base = nb; k.desc = 0; k.dias = d; k.prog = d; k.fal = []; k.ruta82 = 1;
      k.pagar = Math.max(0, r2(k.br - k.ad - k.fa - num(k.pr39))); k.resto = Math.max(0, r2(k.ad + k.fa - k.br));
    }
  } catch (e) {}
  return k;
};
