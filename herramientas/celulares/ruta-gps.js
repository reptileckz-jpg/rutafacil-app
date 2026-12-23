// Simula que el celular va manejando por una ruta (GPS falso DENTRO de la app).
// Uso: node ruta-gps.js SERIAL [puntos.json] [segundos_por_punto]
//   puntos.json = [[lat,lng],[lat,lng],...]. Si no se da, usa una vuelta de ejemplo (datos-prueba.json → "rutaEjemplo").
// Nota: esto mueve el GPS que la app lee mientras está abierta. Para el GPS de fondo (app cerrada) usa una app de ubicación falsa (GUIA).
const fs = require('fs'), L = require('./lib');
(async () => {
  const [serial, archivo, seg] = process.argv.slice(2);
  const P = archivo ? JSON.parse(fs.readFileSync(archivo, 'utf8')) : require('./datos-prueba.json').rutaEjemplo;
  const { page } = await L.conectar(serial, { abrir: false }).catch(() => L.conectar(serial));
  const espera = (+seg || 4) * 1000;
  for (let i = 0; i < P.length; i++) {
    // pasos intermedios para que se vea como manejo (no brincos)
    const [a, b] = [P[i], P[i + 1] || P[i]];
    for (let k = 0; k < 4; k++) { const t = k / 4; await L.gps(page, a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t); await new Promise(r => setTimeout(r, espera / 4)); }
    console.log('punto ' + (i + 1) + ' de ' + P.length + ': ' + a.join(', '));
  }
  console.log('Llegó al final de la ruta.'); process.exit(0);
})().catch(e => { console.error('Error:', e.message); process.exit(1); });
