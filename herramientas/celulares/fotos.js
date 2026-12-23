// Hace fotos de prueba (fachadas, tickets, básculas, tanque…) y las pasa al celular, a la galería (carpeta Pictures/RFPruebas).
// Uso: node fotos.js SERIAL [cuántas]
const fs = require('fs'), path = require('path'), { chromium } = require('playwright'), L = require('./lib');
(async () => {
  const [serial, n] = process.argv.slice(2); const N = +n || 12;
  const dir = path.join(__dirname, 'fotos'); fs.mkdirSync(dir, { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 900, height: 1200 } });
  const tipos = ['Fachada', 'Ticket de báscula', 'Tanque de gasolina', 'Odómetro', 'Cajas cargadas', 'Cierre de caja', 'Factura', 'Llanta'];
  for (let i = 0; i < N; i++) {
    const t = tipos[i % tipos.length], col = 'hsl(' + (i * 47 % 360) + ',55%,45%)';
    await p.setContent('<body style="margin:0;background:' + col + ';display:flex;align-items:center;justify-content:center;height:100vh;font:700 64px system-ui;color:#fff;text-align:center">🧪 PRUEBA<br>' + t + '<br>#' + (i + 1) + '</body>');
    const f = path.join(dir, 'prueba-' + String(i + 1).padStart(2, '0') + '.jpg'); await p.screenshot({ path: f, type: 'jpeg', quality: 80 });
  }
  await b.close();
  if (serial) {
    L.adb(serial, ['shell', 'mkdir', '-p', '/sdcard/Pictures/RFPruebas']);
    fs.readdirSync(dir).filter(f => f.endsWith('.jpg')).forEach(f => { L.adb(serial, ['push', path.join(dir, f), '/sdcard/Pictures/RFPruebas/' + f]); L.adb(serial, ['shell', 'am', 'broadcast', '-a', 'android.intent.action.MEDIA_SCANNER_SCAN_FILE', '-d', 'file:///sdcard/Pictures/RFPruebas/' + f]); });
    console.log(N + ' fotos en el celular ' + serial + ' (galería → RFPruebas).');
  } else console.log(N + ' fotos en ' + dir);
  process.exit(0);
})().catch(e => { console.error('Error:', e.message); process.exit(1); });
