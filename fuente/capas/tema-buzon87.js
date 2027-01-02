/* ===================== TEMA · Buzón 87: los dos pendientes del chofer (1.0.135, 26 dic 06:50) + 3 extras del dueño (parte 108) =====================
   1) Google Maps ya NO se abre solo tras cobrar (chofer #4). La tarjeta "Terminaste tu ruta" se queda, con su botón
      "Cómo llegar a la bodega" para cuando el chofer quiera tocarlo. Sin aviso falso de "Te abrí el camino…".
      (Antes, tema-fin21 abría Maps una vez al tocar "Seguir con la ruta" tras la última nota y tapaba Ruta Fácil.)
   2) En la vuelta 2 ya se ven las entregas de la vuelta anterior, solo para verlas, con la explicación de por qué no
      sale "Corregir" y botón "Pedir corrección" que le manda el aviso al administrador SIN cambiar ninguna cuenta
      (chofer #5). La corrección directa de una vuelta cerrada sigue cerrada a propósito (arreglo 206 de buzon86:
      corregirla cambiaba la venta de otro cliente). Las entregas salen de rutasHist (parcial120), que ya guarda cada
      cierre completo antes de empezar la siguiente vuelta.
   Extras del dueño, separados y de bajo riesgo:
   3) "Pagar del banco" dice de qué mes es el pago (en el botón y en la pregunta), cuando hay pagos atrasados.
   4) El botón verde "+" ya no tapa la columna "Ganas" de Precio de hoy: mientras esa tabla está en pantalla el "+"
      se esconde, "Ganas" no se parte, y la pantalla deja espacio abajo para que la última tarjeta se pueda ver completa.
   5) Al terminar de ser encargado (por fecha, porque el dueño regresó o porque se quitó el encargo) al chofer le
      llega el aviso. Y cobrarle a un chofer ("Cobrarle" o extra con signo menos) ya pide el motivo obligatorio y
      se lo manda al chofer con el monto; sin motivo no se registra nada.
   Ningún punto mueve dinero por su cuenta: el 2 y el 5 solo mandan avisos, el 3 solo pone el mes en el texto,
   el 4 es pantalla y el cobro del 5 es el mismo de antes (faltante + historial), solo que con motivo.
   ============================================================================================ */

/* ---------- 1) Maps nunca se abre solo ---------- */
try { if (typeof fin21Abre === 'function') fin21Abre = function () {}; } catch (eB87) {}
var _toastB87 = toast;
toast = function (m) {
  if (m === 'Te abrí el camino de regreso a la bodega') return; /* ya no se abre nada: ese aviso sería falso */
  return _toastB87.apply(this, arguments);
};
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="notaseguir"]');
  if (!b || S.role !== 'rep') return;
  /* el temporizador de tema-fin21 revisa esta llave antes de abrir: si ya está puesta, no abre ni avisa */
  try { if (typeof fin21Llave === 'function') S.fin21 = fin21Llave(); } catch (er) {}
}, true);

/* ---------- 2) Entregas de la(s) vuelta(s) anterior(es): verlas y pedir corrección ---------- */
function vueltasPrevB87() {
  try {
    var hoy = S.rutaDia80 || iso(TODAY);
    return (S.rutasHist || []).filter(function (x) {
      return x && x.parcial120 && x.f === hoy && +x.ch === +S.chofHoy && (x.log || []).some(function (l) { return l && !l.anul; });
    });
  } catch (e) { return []; }
}
function prevB87HTML() {
  if (S.role !== 'rep' || (S.cierre && S.cierre.sent)) return '';
  var P = vueltasPrevB87(); if (!P.length) return '';
  return P.map(function (x, pi) {
    var n = x.n120 || (pi + 1), L = (x.log || []).filter(function (l) { return l && !l.anul; }), k = 'prevB87_' + n;
    return '<details class="card" data-k="' + k + '"' + (S.dOpen && S.dOpen[k] ? ' open' : '') + '>'
      + '<summary><b>Entregas de la vuelta ' + n + ' (ya cerrada)</b><span class="lbl">' + L.length + ' · solo para verlas</span></summary>'
      + '<div class="lbl" style="margin:6px 0">Esa vuelta ya se cerró, por eso aquí no sale «Corregir». Si algo quedó mal, pídele al administrador que lo corrija al revisar ese cierre: toca «Pedir corrección» y le llega el aviso. No se cambia ninguna cuenta.</div>'
      + L.map(function (l, li) {
          var c = cl(l.c), nom = (c && c.n) || l.cn || 'Cliente';
          return '<div class="row"><span>' + esc(nom) + '<br><span class="lbl">' + num(l.R) + ' cajas · ' + num(l.M) + ' kg · ' + money(num(l.total)) + (l.corr ? ' · corregida' : '') + '</span></span>'
            + '<button class="btn sm sec" style="width:auto" data-act="pedcorrB87" data-p="' + pi + '" data-i="' + li + '">Pedir corrección</button></div>';
        }).join('')
      + '</details>';
  }).join('');
}
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="pedcorrB87"]');
  if (!b || S.role !== 'rep') return;
  e.preventDefault(); e.stopImmediatePropagation();
  try {
    var x = vueltasPrevB87()[+b.dataset.p]; if (!x) return;
    var L = (x.log || []).filter(function (l) { return l && !l.anul; }), l = L[+b.dataset.i]; if (!l) return;
    var c = cl(l.c), nom = (c && c.n) || l.cn || 'ese cliente', n = x.n120 || (+b.dataset.p + 1);
    var ya = (S.avPrecio || []).some(function (t) {
      return typeof t === 'string' && t.indexOf('pide corregir una entrega de su vuelta ' + n + ' ya cerrada') > -1 && t.indexOf(nom) > -1;
    });
    if (ya) { toast('Ya le pediste al administrador que corrija la entrega de ' + nom); return; }
    var que = window.__pnTest ? window.__pedB87 : prompt('¿Qué quedó mal en la entrega de ' + nom + ' de la vuelta ' + n + '?\n\nSe lo mando al administrador para que lo corrija en ese cierre. Si lo dejas vacío, igual le llega el aviso.', '');
    if (que == null) return;
    que = String(que).trim();
    var txt = chofN(S.chofHoy) + ' pide corregir una entrega de su vuelta ' + n + ' ya cerrada (' + fCorta91(iso(TODAY)) + ' ' + hhmm() + '): '
      + nom + ', ' + num(l.R) + ' cajas, ' + num(l.M) + ' kg, ' + money(num(l.total)) + (que ? '. Dice: «' + que + '»' : '')
      + '. Revísala en ese cierre; él ya no la puede corregir desde su celular.';
    S.avPrecio = S.avPrecio || []; S.avPrecio.push(txt);
    S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: chofN(S.chofHoy), x: 'Pidió corregir la entrega de ' + nom + ' de su vuelta ' + n + ' ya cerrada' + (que ? ': ' + que : '') });
    toast('Listo: le llegó el aviso al administrador');
    render();
    try { if (typeof nbEmpuja === 'function') nbEmpuja(); } catch (er) {}
  } catch (er) { console.error('pedcorrB87', er); }
}, true);

/* ---------- 3) "Pagar del banco" dice de qué mes ---------- */
var PEND_B87 = null;
function pendBancoB87(e) {
  var b = e.target && e.target.closest && e.target.closest('[data-act="fijopag84b"]');
  if (b) PEND_B87 = { i: +b.dataset.i, t: Date.now() };
}
window.addEventListener('pointerdown', pendBancoB87, true);
window.addEventListener('focusin', pendBancoB87, true);
var _confirmB87 = window.confirm;
window.confirm = function (m) {
  try {
    if (PEND_B87 && Date.now() - PEND_B87.t < 10000 && /por transferencia \(del banco\)/.test(String(m))) {
      var fx = (S.fijos || [])[PEND_B87.i];
      var L = fx && typeof fijoAtras86 === 'function' ? (fijoAtras86(fx) || []) : [];
      if (fx && L.length >= 1 && typeof mesC86 === 'function') {
        m = String(m).replace(' de ' + fx.n + ' por transferencia', ' de ' + fx.n + ' de ' + mesC86(L[0]) + ' por transferencia');
        if (L.length >= 2) m += '\n\nEs el pago más viejo de los ' + L.length + ' que debes (' + L.map(mesC86).join(', ') + ').';
      }
    }
  } catch (e) {}
  PEND_B87 = null;
  return _confirmB87.call(window, m);
};

/* ---------- 5a) Aviso al terminar de ser encargado ---------- */
function encFinB87(ch, txt) {
  if (ch == null || !txt) return;
  try {
    S.rutaAv = S.rutaAv || {};
    var A = S.rutaAv[ch] || [];
    if (A.indexOf(txt) > -1) return;
    S.rutaAv[ch] = A.concat([txt]);
  } catch (e) {}
}
if (typeof vacTermina === 'function') {
  var _vTB87 = vacTermina;
  vacTermina = function () {
    var P = S.vacPlan, ch = P && P.ch, desde = P && P.desde, hasta = P && P.hasta;
    var r = _vTB87.apply(this, arguments);
    if (ch != null) encFinB87(ch, 'Ya no eres encargado: el dueño ya regresó' + (desde && hasta ? ' (tu encargo era del ' + fmtF(desde) + ' al ' + fmtF(hasta) + ')' : '') + '. Vuelves a entrar solo como chofer; si necesitas algo de administrador, pídeselo al dueño.');
    return r;
  };
}
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="encquitar"]');
  if (!b || !S.enc) return;
  var ch = S.enc.ch, desde = S.enc.desde, hasta = S.enc.hasta;
  setTimeout(function () {
    if (S.enc) return; /* no se quitó (confirmación cancelada): no se avisa nada */
    encFinB87(ch, 'Ya no eres encargado: se quitó tu encargo' + (desde && hasta ? ' (era del ' + fmtF(desde) + ' al ' + fmtF(hasta) + ')' : '') + '. Vuelves a entrar solo como chofer; si necesitas algo de administrador, pídeselo al dueño.');
  }, 0);
}, true);

/* ---------- 5b) Cobrarle a un chofer: motivo obligatorio, y le llega con el monto ---------- */
function cobroB87(id) {
  var c = (S.choferes || []).filter(function (x) { return +x.id === +id; })[0]; if (!c) return;
  var inp = document.getElementById('bn_' + id), cm = document.getElementById('bm_' + id);
  var m = r2(Math.abs(num(String(inp && inp.value || '').replace(/[^\d.]/g, ''))));
  if (!(m > 0)) { toast('Escribe el monto que le vas a cobrar'); return; }
  var con = cm && String(cm.value || '').trim();
  if (!con) {
    toast('Escribe el motivo del cobro: el chofer lo tiene que ver. Sin motivo no se registra.');
    if (cm) { cm.placeholder = 'Motivo (obligatorio para cobrarle)'; try { cm.focus(); } catch (e) {} }
    return;
  }
  if (!confirm('¿Cobrarle ' + money(m) + ' a ' + c.n + '?\n\nMotivo: ' + con + '\n\nSe le descuenta de su sueldo y le llega el aviso con el motivo.')) return;
  S.faltantes.push({ ch: c.id, m: m, fecha: iso(TODAY), desc: true, pend: true, txt: con, cobro86: 1 });
  S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: 'Le cobró ' + money(m) + ' a ' + c.n + ' (se descuenta de su sueldo): ' + con });
  S.rutaAv = S.rutaAv || {};
  S.rutaAv[c.id] = (S.rutaAv[c.id] || []).concat(['Se te descuentan ' + money(m) + ' de tu sueldo. Motivo: ' + con + '. Si tienes dudas, pregúntale al administrador.']);
  if (inp) inp.value = ''; if (cm) cm.value = '';
  toast('Se le descuentan ' + money(m) + ' a ' + c.n + ' de su sueldo');
  render();
}
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="cobroB87"],[data-act="bonoB87"]');
  if (!b) return;
  e.preventDefault(); e.stopImmediatePropagation();
  cobroB87(+b.dataset.id);
}, true);
/* el extra con signo menos es cobro: ese botón pasa a ser el de arriba (con motivo) solo mientras el monto sea negativo */
document.addEventListener('input', function (e) {
  var t = e.target; if (!t || !/^bn_/.test(t.id || '')) return;
  var id = t.id.slice(3), neg = /^\s*-/.test(String(t.value || '')) || parseFloat(t.value) < 0;
  Array.prototype.forEach.call(document.querySelectorAll('[data-act="bono"][data-id="' + id + '"],[data-act="bonoB87"][data-id="' + id + '"]'), function (b) {
    b.dataset.act = neg ? 'bonoB87' : 'bono';
  });
}, true);

/* ---------- dibujo: lista de la vuelta anterior, mes en el botón del banco, "+" sin tapar "Ganas", fin de encargo por fecha ---------- */
var _rdB87 = render;
render = function () {
  var r = _rdB87.apply(this, arguments);
  try {
    var m = document.querySelector('main');
    /* 2) entregas de la vuelta anterior en la Ruta del chofer */
    if (m && S.role === 'rep' && S.tab.rep === 'ruta' && !m.querySelector('[data-k^="prevB87_"]')) {
      var h = prevB87HTML();
      if (h) {
        var w = document.createElement('div'); w.innerHTML = h;
        var ft = m.querySelector('.foot');
        while (w.firstElementChild) { if (ft) ft.before(w.firstElementChild); else m.appendChild(w.firstElementChild); }
      }
    }
    /* 3) el botón dice el mes del pago más viejo */
    if (S.role === 'admin' && !S.encOn && typeof fijoAtras86 === 'function' && typeof mesC86 === 'function') {
      Array.prototype.forEach.call(document.querySelectorAll('[data-act="fijopag84b"]'), function (b) {
        var fx = (S.fijos || [])[+b.dataset.i], L = fx ? (fijoAtras86(fx) || []) : [];
        var txt = '🏦 Pagar del banco' + (L.length >= 2 ? ' (' + mesC86(L[0]) + ')' : '');
        if (b.textContent !== txt) b.textContent = txt;
      });
    }
    /* 4) "+" sin tapar "Ganas" y espacio abajo para ver la última tarjeta completa */
    if (m) {
      var fab = document.querySelector('.fab');
      if (fab) m.style.paddingBottom = '170px';
      var th = Array.prototype.filter.call(m.querySelectorAll('th'), function (x) { return x.textContent.trim() === 'Ganas'; })[0];
      if (th) {
        th.style.whiteSpace = 'nowrap';
        if (fab) fab.style.display = 'none';
      }
    }
    /* 5a) encargo vencido por fecha: se avisa una sola vez (el texto exacto no se repite) */
    if (S.enc && S.enc.hasta && S.enc.hasta < iso(TODAY)) {
      encFinB87(S.enc.ch, 'Ya no eres encargado: tu encargo era del ' + fmtF(S.enc.desde) + ' al ' + fmtF(S.enc.hasta) + ' y ya terminó. Vuelves a entrar solo como chofer; si necesitas algo de administrador, pídeselo al dueño.');
    }
    /* 5b) el campo de concepto dice que el motivo es obligatorio para cobrar */
    Array.prototype.forEach.call(document.querySelectorAll('input[id^="bm_"]'), function (i) {
      if (i.placeholder === 'Concepto') i.placeholder = 'Concepto (motivo si le cobras)';
    });
    /* 5b) el botón "Cobrarle" de buzon86 pasa a ser el de aquí (mismo cobro, con motivo obligatorio).
       Ojo: buzon86 agrega el suyo si el de al lado no dice "cobro86", así que se deja uno solo por chofer. */
    var vistoB87 = {};
    Array.prototype.forEach.call(document.querySelectorAll('[data-act="cobro86"],[data-act="cobroB87"]'), function (b) {
      if (vistoB87[b.dataset.id]) { b.remove(); return; }
      vistoB87[b.dataset.id] = 1; b.dataset.act = 'cobroB87';
    });
  } catch (e) { console.error('buzon87', e); }
  return r;
};
