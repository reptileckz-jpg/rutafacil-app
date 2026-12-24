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
