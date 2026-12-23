// Uso (desde herramientas/celulares, con los celulares conectados por USB):
//   node celulares.js lista                       → qué celulares hay y si tienen "RF Pruebas"
//   node celulares.js estado SERIAL               → versión, rol, pantalla, ventanas abiertas, fallas y últimos toques
//   node celulares.js captura SERIAL archivo.png  → captura de la pantalla del celular
//   node celulares.js js SERIAL "S.role"          → corre JavaScript dentro de la app y muestra el resultado
const L = require('./lib');
(async () => {
  const [cmd, serial, x] = process.argv.slice(2);
  if (!cmd || cmd === 'lista') {
    const ds = await L.lista();
    if (!ds.length) console.log('No hay celulares. Revisa el cable, "Depuración USB" y "adb devices".');
    ds.forEach(o => console.log(o.serial + '  ' + o.modelo + '  ' + (o.pruebas ? 'RF Pruebas instalada' : 'SIN RF Pruebas')));
    process.exit(0);
  }
  if (cmd === 'captura') { const ds = await L.lista(); const o = ds.find(z => z.serial === serial); if (!o) throw new Error('no está ' + serial); console.log(await L.captura(o.d, x || 'captura.png')); process.exit(0); }
  const { page } = await L.conectar(serial, { abrir: false }).catch(async () => L.conectar(serial));
  if (cmd === 'estado') console.log(JSON.stringify(await L.estado(page), null, 2));
  else if (cmd === 'js') console.log(JSON.stringify(await page.evaluate(x), null, 2));
  else console.log('No conozco "' + cmd + '".');
  process.exit(0);
})().catch(e => { console.error('Error:', e.message); process.exit(1); });
