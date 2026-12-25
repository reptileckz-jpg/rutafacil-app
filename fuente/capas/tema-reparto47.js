/* ===================== TEMA · "Salir a repartir" en un solo botón (15 dic · punto 47) =====================
   Ricardo: "que sea más fácil para el administrador ingresar a la ruta de reparto".
   Antes: 1) prender "¿Repartes hoy?" en Inicio, 2) ir a Rutas → "Ver y repartir clientes" y pasarse clientes,
   3) regresar a Inicio y tocar "Mi ruta de hoy".
   Ahora: en Inicio, botón "🚚 Salir a repartir" → pasos a pantalla completa (uno por pantalla):
     1. ¿Qué clientes llevas? (los de un chofer que faltó · los que no tienen chofer · escoger uno por uno · los que ya tengo)
     2. ¿De qué chofer? / ¿Cuáles? (según lo que escogió)
     3. Revisa → "Salir a repartir": prende el reparto de hoy, se pasa los clientes SOLO POR HOY con la misma función
        de Rutas (aplica81: mismo registro, mismos avisos al chofer si ya salió) y entra directo a su ruta (Iniciar el día).
   No cambia cómo se cuentan ventas, cajas ni dinero: solo junta en un camino lo que ya existía.
   ============================================================================================ */
function rep47Hoy() { return iso(TODAY); }
/* clientes de hoy que todavía no se visitan, de cada chofer (sin el administrador) y los que no tienen chofer */
function rep47De(id) { try { return lista81(+id, hoy81()).L.filter(function (x) { return !x.done; }); } catch (e) { return []; } }
function rep47Chs() { return chs81().filter(function (c) { return !esAdm(c) && +c.id !== ADM85; }); }
function rep47Sin() { try { return sinCh81(hoy81()); } catch (e) { return []; } }
function rep47Todos() {
  var L = [];
  rep47Chs().forEach(function (c) { rep47De(c.id).forEach(function (x) { var k = cl(x.c); if (k) L.push({ c: k, from: +c.id }); }); });
  rep47Sin().forEach(function (k) { L.push({ c: k, from: null }); });
  return L;
}
function rep47Lleva(d) {
  if (d.que === 'chofer') return rep47De(d.ch).map(function (x) { return { c: cl(x.c), from: +d.ch }; }).filter(function (x) { return x.c; });
  if (d.que === 'sin') return rep47Sin().map(function (c) { return { c: c, from: null }; });
  if (d.que === 'escoger') return rep47Todos().filter(function (x) { return (d.sel || {})[x.c.id + '|' + (x.from == null ? '' : x.from)]; });
  return [];
}
function rep47Mios() { return rep47De(ADM85).length; }
WZ.rep47 = { tit: 'Salir a repartir', fin: 'Salir a repartir', pasos: [
  { q: '¿Qué clientes llevas hoy?', a: 'Se pasan contigo solo por hoy. Mañana regresan solos a su chofer.',
    c: [{ k: 'que', t: 'opc', falta: 'Escoge qué clientes llevas', o: function () {
      var O = [], nCh = rep47Chs().filter(function (c) { return rep47De(c.id).length; }).length, nSin = rep47Sin().length, nMios = rep47Mios();
      if (nCh) O.push(['chofer', '🧑 Los de un chofer que faltó']);
      if (nSin) O.push(['sin', '📋 Los que no tienen chofer (' + nSin + ')']);
      if (rep47Todos().length) O.push(['escoger', '✋ Escoger uno por uno']);
      if (nMios) O.push(['mios', '✅ Ya tengo mis clientes (' + nMios + ')']);
      if (!O.length) O.push(['nada', '🚚 Salir sin clientes (los paso después)']);
      return O; } }], auto: true },
  { q: '¿De qué chofer haces la ruta?', si: function (d) { return d.que === 'chofer'; },
    a: 'Te pasas todos los clientes que le faltan hoy. Si ya salió, le llega un aviso.',
    c: [{ k: 'ch', t: 'opc', falta: 'Escoge el chofer', o: function () {
      return rep47Chs().map(function (c) { var n = rep47De(c.id).length; return n ? [String(c.id), esc(chofN(c.id)) + ' · ' + n + ' cliente' + (n === 1 ? '' : 's')] : null; }).filter(Boolean); } }], auto: true },
  { q: '¿Cuáles clientes llevas?', si: function (d) { return d.que === 'escoger'; }, a: 'Toca para marcar. Puedes marcar varios.',
    ok: function (d) { return Object.keys(d.sel || {}).length ? '' : 'Marca al menos un cliente'; },
    html: function (d) {
      d.sel = d.sel || {};
      var L = rep47Todos(), h = '<div class="card" style="padding:6px 12px">';
      L.forEach(function (x) { var k = x.c.id + '|' + (x.from == null ? '' : x.from), on = !!d.sel[k];
        h += '<button class="row" data-act="rep47s" data-k="' + esc(k) + '" aria-pressed="' + on + '" style="width:100%;min-height:56px;border:0;border-top:1px solid var(--line);background:none;color:var(--fg);text-align:left;align-items:center;gap:10px;font-size:17px">'
          + '<span style="width:28px;height:28px;border-radius:8px;border:2px solid ' + (on ? 'var(--accent)' : 'var(--line)') + ';background:' + (on ? 'var(--accent)' : 'transparent') + ';color:#fff;display:inline-flex;align-items:center;justify-content:center;font-weight:900;flex:none">' + (on ? '✓' : '') + '</span>'
          + '<span style="flex:1;min-width:0"><b>' + esc(x.c.n) + '</b><span class="lbl" style="display:block">' + (x.from == null ? 'Sin chofer' : 'De ' + esc(chofN(x.from))) + '</span></span></button>'; });
      return h + '</div>'; } },
  { q: 'Revisa antes de salir', html: function (d) {
      var mi = rep47De(ADM85).map(function (x) { return +x.c; }), L = rep47Lleva(d).filter(function (x) { return x.c && mi.indexOf(+x.c.id) < 0; }), ya = mi.length, tot = L.length + ya, h = '<div class="card">'; /* 85 · no cuenta dos veces al que ya era suyo (1522 #12) */
      h += rw('Llevas', '<b>' + tot + ' cliente' + (tot === 1 ? '' : 's') + '</b>');
      if (ya) h += rw('Que ya tenías', String(ya));
      if (L.length) h += rw('Te pasas hoy', String(L.length));
      if (d.que === 'chofer') h += rw('De', esc(chofN(+d.ch)));
      h += '</div>';
      if (L.length) h += '<div class="card" style="padding:8px 12px">' + L.slice(0, 30).map(function (x) { return '<div class="lbl" style="padding:3px 0">• ' + esc(x.c.n) + (x.from == null ? '' : ' <span style="opacity:.7">(de ' + esc(chofN(x.from)) + ')</span>') + '</div>'; }).join('') + (L.length > 30 ? '<div class="lbl">… y ' + (L.length - 30) + ' más</div>' : '') + '</div>';
      return h + '<div class="lbl" style="margin-top:6px">Al tocar <b>"Salir a repartir"</b> entras a tu ruta: revisas el vehículo, tu carga y empiezas. Para regresar a administrar, en tu ruta toca "← Volver a administrador".</div>'; } }],
  guardar: function (d) {
    var hoy = rep47Hoy();
    var L = rep47Lleva(d); /* 85 · antes de marcar que reparte: si no, "los que no tienen chofer" ya no cuentan (1306 #2) */
    if (!admRep85()) { S.admRep85 = hoy; S.hist.push({ t: fmtF(hoy) + ' ' + hhmm(), q: quien(), x: 'Hoy sí reparte (el administrador)' }); }
    if (L.length) {
      var antes = S.rt81; S.rt81 = { dia: 'hoy', sel: {} };
      L.forEach(function (x) { S.rt81.sel[x.c.id + '|' + (x.from == null ? '' : x.from)] = 1; });
      try { aplica81(ADM85, 'dia'); } finally { S.rt81 = antes || null; }
    }
    setTimeout(function () { var b = document.createElement('button'); b.dataset.act = 'arentrar'; b.style.display = 'none'; document.body.appendChild(b); try { b.click(); } finally { b.remove(); } }, 60);
  }
};
/* marcar clientes en "Escoger uno por uno" */
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="rep47s"]'); if (!b || !S.wz || S.wz.k !== 'rep47') return;
  e.stopImmediatePropagation(); var d = S.wz.d, k = b.dataset.k; d.sel = d.sel || {}; if (d.sel[k]) delete d.sel[k]; else d.sel[k] = 1; S.wz.err = ''; render();
}, true);
/* Inicio: "¿Repartes hoy?" apagado → el botón dice "🚚 Salir a repartir" y abre los pasos */
var _admSw47 = admSw85;
admSw85 = function () {
  var r = _admSw47.apply(this, arguments);
  try {
    if (MODO !== 'vacio' || admRep85()) return r;
    var c = document.querySelector('main [data-x="adm85"]'); if (!c || c.dataset.r47) return r; c.dataset.r47 = '1';
    var b = c.querySelector('[data-act="adm85"]'); if (b) { b.dataset.act = 'rep47'; b.textContent = '🚚 Salir a repartir'; b.style.minWidth = '150px'; }
    var l = c.querySelector('.lbl'); if (l) l.textContent = 'No: la app no cuenta contigo para repartir. Si sales a ayudar, toca "Salir a repartir": escoges tus clientes y entras a tu ruta.';
  } catch (e) {}
  return r;
};
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act="rep47"]'); if (!b) return; e.stopImmediatePropagation();
  if (typeof chofViajeActivo === 'function' && chofViajeActivo(ADM85)) { toast('Estás en un viaje de carga'); return; }
  wzAbre('rep47', {});
}, true);
