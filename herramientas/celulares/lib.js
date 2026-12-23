// Conexión con la app "RF Pruebas" en celulares Android por USB (ADB), con Playwright.
// SOLO la app de pruebas (com.rutafacil.pruebas). La app real (com.rutafacil.app) NO se puede revisar así, y no se debe tocar.
const { _android } = require('playwright');
const { execFileSync } = require('child_process');
const PKG = 'com.rutafacil.pruebas';
const REAL = 'com.rutafacil.app';

function adb(serial, args, opts) { return execFileSync('adb', ['-s', serial].concat(args), Object.assign({ encoding: 'utf8' }, opts || {})); }

// Lista los celulares conectados: [{serial, modelo, pruebas: true/false}]
async function lista() {
  const ds = await _android.devices();
  const out = [];
  for (const d of ds) {
    let modelo = '';
    try { modelo = (await d.shell('getprop ro.product.model')).toString().trim(); } catch (e) {}
    let pruebas = false;
    try { pruebas = /package:/.test((await d.shell('pm list packages ' + PKG)).toString()); } catch (e) {}
    out.push({ serial: d.serial(), modelo, pruebas, d });
  }
  return out;
}

// Abre "RF Pruebas" en ese celular y regresa {d, page} (page = la app por dentro, como en las pruebas de siempre).
async function conectar(serial, { abrir = true } = {}) {
  const ds = await _android.devices();
  const d = ds.find(x => x.serial() === serial) || (serial ? null : ds[0]);
  if (!d) throw new Error('No encuentro el celular ' + (serial || '') + '. Revisa "adb devices".');
  if (abrir) { try { await d.shell('am force-stop ' + PKG); } catch (e) {} await d.shell('monkey -p ' + PKG + ' -c android.intent.category.LAUNCHER 1'); }
  const wv = await d.webView({ pkg: PKG }, { timeout: 30000 });
  const page = await wv.page();
  await page.waitForFunction(() => typeof window.S === 'object' && typeof window.render === 'function', null, { timeout: 30000 });
  const ok = await page.evaluate(() => !!window.PN_PRUEBAS && (window.PN_FB || {}).projectId !== 'platanos-nietos');
  if (!ok) throw new Error('Esta app NO es la de pruebas (o apunta a la nube real). Me detengo.');
  return { d, page, serial: d.serial() };
}

// GPS falso dentro de la app (lo que la app lee con navigator.geolocation).
// Para el GPS "de fondo" (servicio nativo con la app cerrada) hace falta una app de ubicación falsa en el celular (ver GUIA).
async function gps(page, lat, lng, precision = 8) {
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Emulation.setGeolocationOverride', { latitude: lat, longitude: lng, accuracy: precision });
  return cdp;
}

// Captura de la pantalla COMPLETA del celular (lo que ve la persona, con barras de Android) a un archivo .png
async function captura(d, archivo) { const b = await d.screenshot(); require('fs').writeFileSync(archivo, b); return archivo; }

// Estado útil para buscar errores: versión, rol, pantalla, ventanas abiertas, fallas guardadas, últimos toques.
async function estado(page) {
  return page.evaluate(() => {
    const ovs = Array.from(document.querySelectorAll('body > [id], [role="dialog"]')).filter(x => { const c = getComputedStyle(x); return (c.position === 'fixed' || x.getAttribute('role') === 'dialog') && c.display !== 'none' && x.offsetWidth > 100; }).map(x => (x.id || x.getAttribute('aria-label')) + ':' + getComputedStyle(x).zIndex);
    return {
      version: typeof APP_VER !== 'undefined' ? APP_VER : '?', nube: (window.PN_FB || {}).projectId, nubeEst: typeof NB !== 'undefined' ? NB.est : '?',
      rol: S.role, pantalla: S.tab && S.tab[S.role], ventanas: ovs, modal: S.modal && S.modal.t,
      fallas: typeof FALLO77 !== 'undefined' ? FALLO77.n : 0, ultimaFalla: typeof FALLO77 !== 'undefined' ? String(FALLO77.ult || '').slice(0, 600) : '',
      toques: typeof T50 !== 'undefined' ? T50.L.slice(-8) : []
    };
  });
}

module.exports = { PKG, REAL, adb, lista, conectar, gps, captura, estado };
