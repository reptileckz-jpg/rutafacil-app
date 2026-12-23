/* ===================== 51 · APK de PRUEBAS: se nota a simple vista (23 dic) =====================
   La APK de pruebas ("RF Pruebas", se arma a mano en Actions con la palomita "pruebas") usa OTRA nube (proyecto de Firebase de pruebas)
   y se puede revisar desde la PC por USB. Para no confundirla con la real: etiqueta "🧪 PRUEBAS" fija arriba (no tapa toques) y el
   reporte lo dice. En la app real (sin window.PN_PRUEBAS) esta capa no hace nada.
   ============================================================================================ */
(function () {
  if (!window.PN_PRUEBAS) return;
  try {
    var st = document.createElement('style');
    st.textContent = '#pr51{position:fixed;top:calc(env(safe-area-inset-top,0px) + 2px);left:50%;transform:translateX(-50%);z-index:2147482000;pointer-events:none;background:#7C3AED;color:#fff;font:800 11px/1 system-ui,sans-serif;letter-spacing:.06em;padding:4px 10px;border-radius:999px;opacity:.9}';
    document.head.appendChild(st);
    var pon = function () { if (!document.getElementById('pr51') && document.body) { var b = document.createElement('div'); b.id = 'pr51'; b.textContent = '🧪 PRUEBAS · ' + ((window.PN_FB || {}).projectId || ''); document.body.appendChild(b); } };
    if (document.body) pon(); else document.addEventListener('DOMContentLoaded', pon);
  } catch (e) {}
})();
if (window.PN_PRUEBAS && typeof diagTxt77 === 'function') { var _dgPr51 = diagTxt77; diagTxt77 = function () { return 'APK de PRUEBAS · nube ' + ((window.PN_FB || {}).projectId || '?') + '\n' + _dgPr51.apply(this, arguments); }; }
