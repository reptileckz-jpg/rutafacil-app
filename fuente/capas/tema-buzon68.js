/* ===================== 68 · Cuadre de Semana y Mes: no contar sueldos de días antes de empezar (pruebas en celulares, 23 dic) =====================
   Reportes 1013 y 1049 del Claude de la PC: después de "Borrar datos de prueba" (o al empezar el negocio a medio mes), Cuadre → Mes contaba
   el sueldo de todos los días desde el 1 del mes (−$6,484 en vez de −$2,084). Ahora Semana y Mes empiezan el día en que se borraron
   los datos de prueba (si fue después del inicio del periodo).
   ============================================================================================ */
function ini68() {
  var a = '';
  try { if (S.borrado68 && S.borrado68 > a) a = S.borrado68; } catch (e) {}
  return a;
}
var _cR68 = cuadreRango121;
cuadreRango121 = function (d0, d1) {
  var a = ini68(), args = [].slice.call(arguments);
  if (a && d0 < a) { args[0] = a <= (d1 || a) ? a : d1; }
  var r = _cR68.apply(this, args);
  try { if (a && d0 < a) r.desde68 = a; } catch (e) {}
  return r;
};
var _bp68 = borrarPrueba;
borrarPrueba = function () {
  var r = _bp68.apply(this, arguments);
  try { S.borrado68 = iso(TODAY); } catch (e) {}
  return r;
};
try { if (NB_SH.indexOf('borrado68') < 0) NB_SH.push('borrado68'); } catch (e) {}

/* ---------- 68b · vacías propuestas: nunca más de las que puede devolver (lo que le dejas + lo que debe) — reporte 1049 #2 ----------
   Se ajusta solo cuando sale el botón "✓ Sí, me dio X" (antes de dibujarlo), así se confirma el mismo número que se guarda. */
function v68Tope() {
  try { var d = S.d; if (S.role === 'rep' && S.tab && S.tab.rep === 'entrega' && d && d._vAuto && !d.vOk62 && typeof tope5 === 'function') { var t = tope5(d); if (t && num(d.V) > t.max) { var lim = S._d0 === JSON.stringify(d); d.V = t.max; if (lim) S._d0 = JSON.stringify(d); } } } catch (e) {}
}
var _rdV68 = render;
render = function () {
  try { if (!window.__vac62No && typeof vac62Falta === 'function' && vac62Falta()) v68Tope(); } catch (e) {}
  return _rdV68.apply(this, arguments);
};
