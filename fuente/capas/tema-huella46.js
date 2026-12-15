/* ===================== TEMA · Huella sin trabarse (15 dic · punto 46) =====================
   Ricardo: "la app se congela al pedir la huella si el teléfono no la tiene configurada, traba todo".
   Antes se pedía la huella sin preguntar primero si el celular tenía una guardada: en algunos celulares el aviso del sistema
   nunca contestaba y la pantalla de "¿Entrar con tu huella?" se quedaba encima hasta 30 segundos.
   Ahora, ANTES de cada petición de huella se pregunta al celular si tiene huella (máximo 3 segundos):
   - Si no tiene: no se abre nada del sistema; se explica cómo ponerla y se entra con el PIN. Si estaba activada en la app,
     se quita en este celular (se puede volver a poner en Ajustes cuando la configure).
   - Si el sistema no contesta en 40 segundos, se cierra solo y se usa el PIN.
   No cambia ningún dato del negocio (la huella es de cada celular).
   ============================================================================================ */
function hue46Tiempo(pr, ms, valor) {
  return new Promise(function (res, rej) {
    var ya = false, t = setTimeout(function () { if (!ya) { ya = true; valor instanceof Error ? rej(valor) : res(valor); } }, ms);
    Promise.resolve(pr).then(function (r) { if (!ya) { ya = true; clearTimeout(t); res(r); } }, function (e) { if (!ya) { ya = true; clearTimeout(t); rej(e); } });
  });
}
/* ¿el celular tiene huella guardada? (siempre se pregunta de nuevo: pudo ponerla o quitarla) */
function hue46Hay(p) {
  if (!p || typeof p.isAvailable !== 'function') return Promise.resolve(false);
  var pr; try { pr = p.isAvailable(); } catch (e) { return Promise.resolve(false); }
  return hue46Tiempo(pr, 3000, null).then(function (r) { return !!(r && r.isAvailable); }, function () { return false; });
}
function hue46Explica(k) {
  try { if (k) localStorage.removeItem(bioLlave(k)); } catch (e) {}
  try { _bioHay = false; } catch (e) {}
  try { if (typeof _bioHay73 !== 'undefined') _bioHay73 = false; } catch (e) {}
  setTimeout(function () {
    try { var o = document.getElementById('bioa'); if (o) o.remove(); } catch (e) {}
    if (S.px && S.px.t === 'bio') S.px = null;
    if (S.modal && S.modal.t === 'Este celular no tiene huella') { render(); return; }
    abrirModal('Este celular no tiene huella', 'Entra con tu PIN. Para usar la huella: en el celular ve a <b>Ajustes → Seguridad → Huella digital</b>, regístrala y luego en la app ve a <b>Ajustes → Huella en este celular</b>.', [['Entendido', 'modalx']]);
  }, 60);
}
var _bioPl46 = bioPl;
bioPl = function () {
  var p = _bioPl46.apply(this, arguments);
  if (!p || p.__h46) return p;
  var q = {
    __h46: true,
    isAvailable: function () { return p.isAvailable ? p.isAvailable() : Promise.resolve({ isAvailable: false }); },
    verifyIdentity: function (o) {
      var k = null; try { k = (o && o.title === 'Pon tu huella') ? (S.px && S.px.k) : (_pin && _pin.k); } catch (e) {}
      return hue46Hay(p).then(function (si) {
        if (!si) { hue46Explica(k); var er = new Error('Este celular no tiene huella configurada'); er.code = 'sin_huella'; throw er; }
        var pr; try { pr = p.verifyIdentity(o); } catch (e) { return Promise.reject(e); }
        var tarde = new Error('El celular no contestó'); tarde.code = '13'; /* como "Usar mi PIN": se cierra en silencio */
        return hue46Tiempo(pr, 40000, tarde);
      });
    }
  };
  return q;
};
