/* ===================== TEMA · Buzón 89: las ventanas emergentes con el diseño de la app (29 dic) =====================
   Ricardo: «haz que las ventanas emergentes conserven el mismo diseño que la app, porque algunas que he visto
   que salen tienen la apariencia de android nativo».

   Qué pasaba: la app ya tiene sus ventanas propias (abrirModal / S.modal / S.confirm, tarjeta var(--surface),
   radio 20, botones .btn grandes), pero quedaban ~61 sitios en las capas que llaman alert/confirm/prompt del
   navegador. En el APK eso sale como ventana de Android, con otros botones y otra letra.

   Cómo se arregla aquí, sin tocar cuentas (los números siempre cuadran, nunca se borra un registro):
   - Esta capa envuelve window.alert/confirm/prompt DESPUÉS de buzon87/88. Ninguna pregunta llega al diálogo
     nativo: sale una ventana propia con el mismo diseño que modalHTML (fondo oscurecido, tarjeta redondeada,
     título grande, botones .btn de 56px; si el texto trae «Aceptar = … / Cancelar = …», los botones dicen eso).
   - confirm/prompt nativos son síncronos y la ventana propia no puede serlo. El truco es el mismo que ya usa
     la app con S.confirm/confok: la primera vez la pregunta se contesta «no»/vacío SOLO para que el flujo se
     detenga sin mover dinero (casi todos los sitios son guardas: «si no confirmas, no se hace»), sale la ventana
     propia y, al contestar, se repite el mismo toque con la respuesta ya guardada en una cola. Cada confirm/
     prompt de la repetición toma su respuesta de la cola, en orden. Cancelar la ventana (botón, tocar fuera,
     Escape o botón atrás) repite el toque con «no», igual que el Cancelar nativo: no se hace nada que no se
     hacía antes.
   - Donde «Cancelar» también hace algo (elección caja/banco, faltas o completos, quién no pagó, fruta mala…),
     no se finge un «no»: se corta el flujo con una excepción centinela B89 (que no se reporta como error) y se
     repite el toque ya con la respuesta. Así ninguna rama se ejecuta antes de tiempo ni dos veces.
   - Casos especiales auditados uno por uno, porque repetir el toque duplicaría o el try/catch se traga el corte:
     * bfsave / vbsave / enviar con fruta mala / tr79no transferencia: se pregunta ANTES del toque (pointerdown),
       guardando el estado un momento para que ni el interceptor ni la acción principal corran antes de contestar.
     * Anular gasto de ruta / de encargado (buzon86 24 y 39) y pérdida al guardar carga (buzon86 58): la acción
       ya se hizo cuando sale la pregunta; no se repite el toque, se ejecuta solo la rama que sigue, igual que antes.
     * Prompts opcionales que dejan seguir el flujo (motivo del ajuste de caja, cliente de la venta no guardada,
       a quién llevas las cajas): el flujo sigue como con Cancelar y la respuesta solo completa el texto/aviso.
       Ninguno mueve dinero por esta ventana.
   - El texto que buzon87 ya mejoraba («Pagar del banco» dice el mes) se conserva: se aplica la misma
     transformación antes de mostrar la ventana, porque la cadena de confirm de 87 termina en el nativo.
     («queda en…» con la deuda de hoy ya lo hace la 1.0.136, arreglo 216 de buzon86.)
   - En las pruebas automáticas (__pnTest) se usan las ventanas del navegador, como siempre; con __b89si se
     prueban estas.
   - Queda nativo a propósito: la pantalla de rescate de tema-sueltas (iframe aparte, solo sale si la app truena
     al abrir) y lo que es del sistema (permisos de ubicación/cámara, escoger foto, huella, fecha/hora del
     celular). Esos no son ventanas de la app y no se pueden vestir desde aquí.
   ============================================================================================ */

/* ---------- ventana propia, mismo diseño que modalHTML / S.confirm ---------- */
var pendB89 = null;      /* pregunta en pantalla: {kind,msg,rec,resp:[],def,especial} */
var colaB89 = null;      /* respuestas ya dadas para la repetición del toque */
var idxB89 = 0;          /* cuántas respuestas de la cola ya se consumieron */
var recB89 = null;       /* último toque/cambio, para repetirlo al contestar */
var repB89 = false;      /* estamos repitiendo un toque: no grabarlo otra vez */
function escB89(s) { try { return esc(s); } catch (e) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); } }
function titB89(kind, msg) {
  if (kind === 'alert') return 'Aviso';
  if (kind === 'prompt') return 'Escribe';
  return '¿Seguro?';
}
function botonesB89(kind, msg) {
  if (kind === 'alert') return ['Entendido', null];
  var a = /Aceptar\s*=\s*([^\n]+)/.exec(msg), c = /Cancelar\s*=\s*([^\n]+)/.exec(msg);
  var cap = function (s) { s = String(s || '').trim().replace(/\.$/, ''); return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; };
  if (a && c) return [cap(a[1]), cap(c[1])];
  return [kind === 'prompt' ? 'Guardar' : 'Sí', 'Cancelar'];
}
function cierraB89() { var o = document.getElementById('b89ov'); if (o) o.remove(); }
function muestraB89() {
  cierraB89();
  var p = pendB89; if (!p) return;
  var bt = botonesB89(p.kind, p.msg);
  var num89 = p.kind === 'prompt' && /\$|cuánto|folio|números/i.test(p.msg);
  var o = document.createElement('div');
  o.id = 'b89ov'; o.className = 'fadein';
  o.setAttribute('style', 'position:fixed;inset:0;z-index:200;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;padding:16px');
  o.innerHTML = '<div role="dialog" aria-modal="true" aria-label="' + escB89(titB89(p.kind, p.msg)) + '" class="popin" style="background:var(--surface);color:var(--fg);border-radius:20px;padding:18px 16px;max-width:400px;width:100%;max-height:88vh;overflow:auto">'
    + '<div style="font-size:21px;font-weight:900">' + escB89(titB89(p.kind, p.msg)) + '</div>'
    + '<div style="font-size:15px;margin-top:6px;white-space:pre-line">' + escB89(p.msg) + '</div>'
    + (p.kind === 'prompt' ? '<div class="field" style="display:block;margin-top:12px"><input id="b89in" type="text"' + (num89 ? ' inputmode="decimal"' : '') + ' value="' + escB89(p.def == null ? '' : p.def) + '" style="width:100%;box-sizing:border-box;font-size:17px;padding:12px;border:1px solid var(--line);border-radius:12px;background:var(--surface);color:var(--fg)"></div>' : '')
    + '<div style="display:flex;gap:8px;margin-top:14px">'
    + (bt[1] ? '<button class="btn sec" style="flex:1;min-height:56px" data-b89="no">' + escB89(bt[1]) + '</button>' : '')
    + '<button class="btn" style="flex:1;min-height:56px" data-b89="si">' + escB89(bt[0]) + '</button>'
    + '</div></div>';
  document.body.appendChild(o);
  var inp = document.getElementById('b89in');
  if (inp) { try { inp.focus(); inp.select(); } catch (e) {} }
  o.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-b89]');
    if (b) { contestaB89(b.dataset.b89 === 'si'); return; }
    if (e.target === o) contestaB89(false); /* tocar fuera = Cancelar, como el nativo */
  });
  o.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') contestaB89(false);
    if (e.key === 'Enter' && p.kind === 'prompt') contestaB89(true);
  });
}
/* la excepción centinela no es un error de la app: no se reporta ni sale la pantalla de rescate */
window.addEventListener('error', function (e) {
  if (e && e.error && e.error.__b89) { e.preventDefault(); e.stopImmediatePropagation(); }
}, true);
function cortaB89() { var er = new Error('ventana propia B89'); er.__b89 = 1; throw er; }
if (typeof navAtras === 'function') {
  var _navB89 = navAtras;
  navAtras = function () { if (pendB89) { contestaB89(false); return true; } return _navB89.apply(this, arguments); };
}

function apagaB89() { return !!(window.__pnTest && !window.__b89si); }
/* ---------- grabar el toque para repetirlo con la respuesta ---------- */
function grabaB89(e) {
  if (repB89 || pendB89 || apagaB89()) return;
  var t = e.target; if (!t || !t.closest || t.closest('#b89ov')) return;
  var b = t.closest('[data-act],[id]');
  var vals = {};
  try { Array.prototype.forEach.call(document.querySelectorAll('main input[id],main textarea[id],main select[id]'), function (x) { vals[x.id] = x.value; }); } catch (er) {}
  recB89 = {
    tipo: e.type, act: b && b.dataset ? b.dataset.act : null, id: b && b.id ? b.id : null,
    ds: b && b.dataset ? JSON.parse(JSON.stringify(b.dataset)) : {},
    valor: t.value, checked: t.checked, bind: t.dataset ? t.dataset.bind : null, vals: vals, t: Date.now()
  };
}
window.addEventListener('pointerdown', grabaB89, true);
window.addEventListener('click', grabaB89, true);
window.addEventListener('change', grabaB89, true);
function repiteB89(rec) {
  if (!rec) return;
  repB89 = true;
  try {
    Object.keys(rec.vals || {}).forEach(function (id) { var el = document.getElementById(id); if (el) el.value = rec.vals[id]; });
    var el = null;
    if (rec.act) {
      var cand = document.querySelectorAll('[data-act="' + rec.act + '"]');
      for (var i = 0; i < cand.length; i++) {
        var ok = true;
        Object.keys(rec.ds).forEach(function (k) { if (String(cand[i].dataset[k]) !== String(rec.ds[k])) ok = false; });
        if (ok) { el = cand[i]; break; }
      }
    }
    if (!el && rec.id) el = document.getElementById(rec.id);
    if (rec.tipo === 'change' && el) {
      if (rec.valor != null) el.value = rec.valor;
      if (rec.checked != null) el.checked = rec.checked;
      el.dispatchEvent(new Event('change', { bubbles: true }));
      return;
    }
    if (!el) { /* como confok: botón escondido con los mismos datos, los interceptores lo reconocen */
      el = document.createElement('button');
      Object.keys(rec.ds).forEach(function (k) { el.dataset[k] = rec.ds[k]; });
      if (rec.act) el.dataset.act = rec.act;
      el.style.display = 'none'; document.body.appendChild(el);
      try { el.click(); } finally { el.remove(); }
      return;
    }
    el.click();
  } finally { repB89 = false; }
}

/* ---------- contestar: ejecutar solo la rama que sigue, o repetir el toque con la cola ---------- */
function contestaB89(si) {
  var p = pendB89; if (!p) return;
  var inp89 = document.getElementById('b89in');
  pendB89 = null; cierraB89();
  var ans = p.kind === 'prompt' ? (si ? String(inp89 && inp89.value != null ? inp89.value : (p.def || '')) : null)
    : p.kind === 'alert' ? undefined : !!si;
  if (p.kind === 'alert') { var ef = document.getElementById('efmot'); if (ef && /no cuadra el efectivo/.test(p.msg)) { try { ef.scrollIntoView({ block: 'center' }); ef.focus(); } catch (e) {} } return; }
  if (p.especial) { try { p.especial(ans); } catch (e) { console.error('B89 especial', e); } return; }
  colaB89 = (p.resp || []).concat([ans]); idxB89 = 0;
  var rec = p.rec;
  setTimeout(function () { repiteB89(rec); if (!pendB89) colaB89 = null; }, 0);
}
function preguntaB89(kind, msg, def, especial) {
  pendB89 = { kind: kind, msg: String(msg == null ? '' : msg), def: def, rec: recB89, resp: colaB89 ? colaB89.slice(0, idxB89) : [], especial: especial || null };
  muestraB89();
}
/* texto que buzon87 ya mejoraba: se conserva la mejora sin llegar al diálogo nativo */
function textoB89(m) {
  var t = String(m == null ? '' : m);
  try { /* buzon87: «Pagar del banco» dice el mes */
    if (typeof PEND_B87 !== 'undefined' && PEND_B87 && Date.now() - PEND_B87.t < 10000 && /por transferencia \(del banco\)/.test(t)) {
      var fx = (S.fijos || [])[PEND_B87.i];
      var L = fx && typeof fijoAtras86 === 'function' ? (fijoAtras86(fx) || []) : [];
      if (fx && L.length >= 1 && typeof mesC86 === 'function') {
        t = t.replace(' de ' + fx.n + ' por transferencia', ' de ' + fx.n + ' de ' + mesC86(L[0]) + ' por transferencia');
        if (L.length >= 2) t += '\n\nEs el pago más viejo de los ' + L.length + ' que debes (' + L.map(mesC86).join(', ') + ').';
      }
    }
  } catch (e) {}
  try { if (typeof PEND_B87 !== 'undefined') PEND_B87 = null; } catch (e) {}
  return t;
}

/* ---------- casos especiales: la acción ya se hizo, solo sigue la rama (sin repetir el toque) ---------- */
function especialB89(kind, msg) {
  var t = String(msg || '');
  if (kind === 'confirm' && /^Este gasto \(.*lo pagó con lo que cobró/.test(t)) {
    var reg = (S.anulados || []).slice(-1)[0], it = reg && reg.item;
    return function (si) {
      if (!si || !it) return;
      var nom = String(it.n || '').split(' · ')[0], c = (S.choferes || []).filter(function (x) { return x && x.n === nom; })[0]; if (!c) return;
      S.faltantes = S.faltantes || []; S.faltantes.push({ ch: +c.id, m: r2(num(it.m)), fecha: iso(TODAY), desc: true, pend: true, txt: 'Gasto anulado: ' + (it.n || it.t), gAn86: 1 });
      S.avPrecio = S.avPrecio || []; S.avPrecio.push('URGENTE: Se le anotó a ' + c.n + ' un faltante de ' + money(num(it.m)) + ' por un gasto que no se hizo.');
      S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: 'Le anotó a ' + c.n + ' un faltante de ' + money(num(it.m)) + ' (gasto anulado: ' + (it.n || it.t) + ')' });
      toast('Se le anotó a ' + c.n + ' el faltante de ' + money(num(it.m))); render();
    };
  }
  if (kind === 'confirm' && /^Este gasto \(.*lo registró .* como encargado/.test(t)) {
    var reg2 = (S.anulados || []).slice(-1)[0], it2 = reg2 && reg2.item;
    return function (si) {
      if (si || !it2 || !S.enc || S.enc.ch == null) return;
      var ch = +S.enc.ch, nom = chofN(ch);
      S.faltantes = S.faltantes || []; S.faltantes.push({ ch: ch, m: r2(num(it2.m)), fecha: iso(TODAY), desc: true, pend: true, txt: 'Gasto anulado (encargado): ' + (it2.n || it2.t), gAn86: 1 });
      S.gastos.push({ t: 'Faltante de caja', m: r2(num(it2.m)), n: 'Lo trae ' + nom + ' (gasto anulado: ' + (it2.n || it2.t) + ')', f: iso(TODAY), h: hhmm(), q: quien(), fal86: 1 });
      S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: quien(), x: 'Le anotó a ' + nom + ' ' + money(num(it2.m)) + ': gasto anulado que hizo como encargado' });
      toast('Se le anotaron ' + money(num(it2.m)) + ' a ' + nom); render();
    };
  }
  if (kind === 'confirm' && /\(con lo que cargaste\)/.test(t)) {
    var x = (S.extras || []).slice(-1)[0];
    return function (si) {
      if (!x) return;
      if (!si) {
        x.perd86c = 1; try { x.perdC86 = carT86(); } catch (e) {}
        S.avPrecio = S.avPrecio || []; S.avPrecio.push(chofN(S.chofHoy) + ': su carga de otra vuelta salía con pérdida y dijo que va a cargar más (' + hhmm() + ').');
        x.perdN86 = (S.log || []).length; x.perdE86 = (S.extras || []).length;
        S.cx = { R: '', M: '', foto: null, k: 'carga' }; toast('Escribe cuántas cajas más cargas'); render(); return;
      }
      try {
        var v = perdV2_86();
        if (v) avUno86('URGENTE: ' + chofN(S.chofHoy) + ' cargó más y salió (' + fCorta91(iso(TODAY)) + ' ' + hhmm() + ') con ' + v.cajas + ' caja' + (v.cajas === 1 ? '' : 's') + (v.kg ? ' y ' + n65(v.kg) + ' kg' : '') + ': ' + (v.gana < 0 ? 'sale con pérdida (' + money(v.gana) + ').' : 'casi no deja ganancia (~' + money(v.gana) + ').'));
      } catch (e) {}
      render();
    };
  }
  if (kind === 'prompt' && /^¿Por qué crees que/.test(t)) { /* ajuste de caja: el motivo solo completa el texto */
    return function (ans) {
      var mot = String(ans || '').trim(); if (!mot) return;
      var aj = (S.cajaAj86 || []).slice(-1)[0]; if (aj && !aj.mot) aj.mot = mot;
      var h = (S.hist || []).slice(-1)[0]; if (h && /Ajuste de caja/.test(h.x || '') && h.x.indexOf(mot) < 0) h.x += ' (' + mot + ')';
      render();
    };
  }
  if (kind === 'prompt' && /^¿A qué cliente se le vendieron/.test(t)) { /* venta no guardada: solo completa el cliente */
    return function (ans) {
      var nm = String(ans || '').trim(); if (!nm) return;
      var vn = (S.ventaNoReg86 || []).slice(-1)[0]; if (!vn || vn.cn) return;
      var nz = function (q) { return String(q || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim(); }, k = nz(nm);
      var cc = (S.cli || []).filter(function (z) { return nz(z.n).indexOf(k) >= 0; })[0];
      if (cc) { vn.c = cc.id; vn.cn = cc.n; } else vn.cn = nm;
      var h = (S.hist || []).slice(-1)[0];
      if (h && /se vendieron y la app no las guardó/.test(h.x || '') && h.x.indexOf(vn.cn) < 0) h.x = h.x.replace(' se vendieron', ' se vendieron a ' + vn.cn);
      render();
    };
  }
  if (kind === 'prompt' && /^Ya entregaste a todos tus clientes/.test(t)) { /* aviso sin cliente: la respuesta lo completa */
    var mc = /llevas (\d+) caja/.exec(t), nc = mc ? +mc[1] : 0;
    return function (ans) {
      var p = String(ans || '').trim();
      try {
        avUno86('URGENTE: ' + chofN(S.chofHoy) + ' salió a otra vuelta (' + fCorta91(iso(TODAY)) + ' ' + hhmm() + ') con ' + nc + ' caja' + (nc === 1 ? '' : 's') + ' y ya no tiene clientes pendientes' + (p ? ': dice que es para "' + p.slice(0, 60) + '"' : '') + '. Pregúntale a quién se la' + (nc === 1 ? '' : 's') + ' lleva.');
      } catch (e) {}
      render();
    };
  }
  return null;
}

/* ---------- el reemplazo de alert / confirm / prompt ---------- */
var _alertB89 = window.alert, _confirmB89 = window.confirm, _promptB89 = window.prompt;
window.alert = function (m) { if (apagaB89()) return _alertB89.call(window, m); preguntaB89('alert', textoB89(m)); };
window.confirm = function (m) {
  if (apagaB89()) return _confirmB89.call(window, m);
  var t = textoB89(m);
  if (colaB89 && idxB89 < colaB89.length) return !!colaB89[idxB89++];
  var esp = especialB89('confirm', t);
  preguntaB89('confirm', t, null, esp);
  if (esp) cortaB89(); /* la rama sigue al contestar; el flujo de ahorita se corta sin mover nada */
  if (/Aceptar\s*=/.test(t) && !/Cancelar\s*=\s*(regresar|no, voy a corregir)/.test(t)) cortaB89(); /* elección: no fingir un «no» */
  return false; /* guarda: «no» detiene el flujo sin mover dinero; al contestar se repite el toque */
};
window.prompt = function (m, def) {
  if (apagaB89()) return _promptB89.call(window, m, def);
  var t = textoB89(m);
  if (colaB89 && idxB89 < colaB89.length) return colaB89[idxB89++];
  var esp = especialB89('prompt', t);
  preguntaB89('prompt', t, def, esp);
  if (esp) return null; /* el flujo sigue como con Cancelar y la respuesta completa el texto/aviso */
  return null; /* los demás prompts detienen el flujo si se cancela; al contestar se repite el toque */
};

/* ---------- preguntar ANTES del toque donde repetir duplicaría la acción principal ---------- */
function preB89(preguntas, restaura, rec) {
  var resp = [];
  var sigue = function () {
    while (resp.length < preguntas.length && typeof preguntas[resp.length] === 'function' && !preguntas[resp.length](resp)) resp.push(false);
    if (resp.length >= preguntas.length) {
      restaura();
      colaB89 = resp; idxB89 = 0;
      setTimeout(function () { repiteB89(rec); if (!pendB89) colaB89 = null; }, 0);
      return;
    }
    var q89 = preguntas[resp.length];
    pendB89 = { kind: 'confirm', msg: typeof q89 === 'function' ? q89(resp) : q89, rec: rec, resp: resp.slice(), especial: function (ans) { resp.push(!!ans); sigue(); } };
    muestraB89();
  };
  sigue();
}
window.addEventListener('pointerdown', function (e) {
  if (repB89 || pendB89 || apagaB89()) return;
  var b = e.target.closest && e.target.closest('[data-act]'); if (!b) return;
  var a = b.dataset.act, rec = null;
  var graba = function () { grabaB89(e); rec = recB89; };
  try {
    if (a === 'bfsave' && S.role === 'admin' && S.bf2) {
      var bf = S.bf2, m = r2(num(bf.costo));
      if (bf.id || !(m > 0) || (bf.f && bf.f !== iso(TODAY)) || !String(bf.n || '').trim()) return;
      graba(); S.bf2 = null; /* ni el interceptor ni el guardado principal corren antes de contestar */
      preB89([
        '¿Pagaste ' + money(m) + ' por "' + bf.n + '" con efectivo de la caja?\n\nAceptar = sí, de la caja.\nCancelar = te pregunto si fue del banco.',
        function (r) { return r[0] ? null : '¿Lo pagaste del banco (transferencia o tarjeta de débito)?\n\nAceptar = sí, del banco.\nCancelar = ya lo tenía o lo pagó alguien más (no mueve dinero).'; }
      ], function () { S.bf2 = bf; }, rec);
      return;
    }
    if (a === 'vbsave' && S.vb && S.role === 'admin') {
      var vb = S.vb, co = r2(num(vb.costo));
      if (!(co > 0) || (vb.tipo === 'Choque' && vb.seg)) return;
      var v = vehById(+vb.vid), que = vb.tipo + ' de ' + (v ? v.n : 'el vehículo');
      graba(); S.vb = null;
      preB89([
        '¿Pagaste ' + money(co) + ' de ' + que + ' con efectivo de la caja? (hay ' + money(Math.max(0, cajaEsp())) + ')\n\nAceptar = sí, de la caja.\nCancelar = te pregunto si fue del banco.',
        function (r) { return r[0] ? null : '¿Lo pagaste del banco (transferencia o tarjeta de débito)?\n\nAceptar = sí, del banco.\nCancelar = no lo registro todavía.'; }
      ], function () { S.vb = vb; }, rec);
      return;
    }
    if (a === 'enviar' && S.role === 'rep' && S.cierre && !S.cierre.sent && !S.cierre.fmOk86 && typeof fm66N === 'function') {
      var n = fm66N(S.chofHoy); if (!(n > 0)) return;
      graba(); var sent0 = S.cierre.sent; S.cierre.sent = true; /* el envío no corre antes de contestar */
      preB89(['¿Traes en el camión las ' + n + ' caja' + (n === 1 ? '' : 's') + ' con fruta mala del cambio?\n\nAceptar = sí, las traigo\nCancelar = no las traigo'],
        function () { S.cierre.sent = sent0; }, rec);
      return;
    }
    if (a === 'tr79no' && S.role === 'admin') {
      var x = (S.bancoMov || [])[+b.dataset.i];
      if (!x || x.t !== 'Transferencia' || x.pend79 !== 1 || x.falt81 || x.cli86) return;
      var q = String(x.n || '').split(' · '), cn = q[0], chn = q[q.length - 1];
      graba(); x.pend79 = 'pend89'; /* ni la guarda ni la elección ni la acción principal corren antes */
      preB89([
        '¿Seguro que NO llegó la transferencia de ' + money(num(x.m)) + '? Después te pregunto si no pagó el cliente o se le cobra a ' + chn + '.',
        function (r) { return r[0] ? 'La transferencia de ' + money(num(x.m)) + ' de ' + cn + ' no llegó.\n\n¿Quién no pagó?\nAceptar = el cliente no pagó (le queda de deuda a ' + cn + ')\nCancelar = se le cobra a ' + chn : null; }
      ], function () { x.pend79 = 1; }, rec);
      return;
    }
  } catch (er) { console.error('B89 pre', er); }
}, true);
