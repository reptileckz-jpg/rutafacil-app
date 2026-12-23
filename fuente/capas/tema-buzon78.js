/* ===================== 78 · El dueño que reparte ya no pierde sus clientes ni su cierre (reporte 1440 del Claude de la PC, 23 dic) =====================
   Lo que pasaba:
   - El celular del CHOFER, al abrir su día, cerraba también la ruta del dueño (que no traía fecha: la tomaba como de ayer) y luego subía a la
     nube una ruta en blanco con el número del dueño: al dueño se le borraban todos sus clientes a media salida.
     Ahora: el celular de un chofer solo sube SU ruta (las de los demás solo las lee), y la ruta del dueño nace con la fecha de hoy.
   - Al tocar "Volver a administrador", el celular del dueño guardaba su ruta aparte y en la nube quedaba otra copia vieja (sin sus ventas ni su
     cierre), que al rato pisaba a la buena: su efectivo nunca entraba a la caja y su cierre no se podía recibir.
     Ahora la ruta del dueño es una sola: la que se ve en Rutas y la que va a la nube.
   No cambia cuentas guardadas ni borra nada.
   ============================================================================================ */
/* el celular de un chofer no sube rutas ajenas */
function nb78Ajena(u) {
  try {
    if (!u || u.ruta == null) return false;
    var p = NB.perfil || {}; if (p.rol !== 'chofer' || num(p.encHasta) > Date.now()) return false;
    var mio = p.chId != null && p.chId !== '' ? +p.chId : (S.chofHoy != null && S.chofHoy !== '' ? +S.chofHoy : NaN);
    return isFinite(mio) && +u.ruta !== mio;
  } catch (e) { return false; }
}
var _nsa78 = nbSoloAdm120;
nbSoloAdm120 = function (u) { if (nb78Ajena(u)) return true; return _nsa78.apply(this, arguments); };
/* la ruta del dueño nace con la fecha de hoy */
var _arN78 = arNuevo;
arNuevo = function () { var o = _arN78.apply(this, arguments); try { if (o && !o.rutaDia80) o.rutaDia80 = iso(TODAY); } catch (e) {} return o; };
/* una sola ruta del dueño: S.arSt es la misma que S.chSt[2] */
function ar78Une() {
  try {
    if (S.role !== 'admin' && S.role !== 'cont' && !S.arOn) return;
    if (S.arOn || +S.chofHoy === ADM85) return;
    S.chSt = S.chSt || {};
    var c = S.chSt[ADM85];
    if (!S.arSt) return;   /* el dueño no ha entrado a su ruta: nada que unir */
    if (!c) S.chSt[ADM85] = S.arSt;
    else if (S.arSt !== c) { if ((S.arSt.rutaDia80 || '') <= (c.rutaDia80 || '')) S.arSt = c; else S.chSt[ADM85] = S.arSt; }
  } catch (e) {}
}
var _arS78 = arSalir;
arSalir = function () { var r = _arS78.apply(this, arguments); try { S.chSt = S.chSt || {}; if (S.arSt) S.chSt[ADM85] = S.arSt; } catch (e) {} return r; };
var _rdA78 = render;
render = function () { ar78Une(); return _rdA78.apply(this, arguments); };
/* el cambio de día no archiva dos veces la ruta del dueño */
var _cdd78 = cambioDeDia;
cambioDeDia = function () {
  var al = !!(S.arSt && S.chSt && S.arSt === S.chSt[ADM85]);
  if (al) S.arSt = null;
  try { return _cdd78.apply(this, arguments); }
  finally { try { if (al) { var c = (S.chSt || {})[ADM85]; S.arSt = c && c.rutaDia80 === iso(TODAY) ? c : null; } } catch (e) {} }
};
