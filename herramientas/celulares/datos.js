// Llena la "Configuración inicial" de RF Pruebas con datos INVENTADOS (datos-prueba.json) y la termina, como si el dueño lo hubiera escrito.
// Uso: node datos.js SERIAL_DEL_DUEÑO
// Antes: en ese celular, abre RF Pruebas, crea la cuenta del negocio (correo y contraseña de prueba) y llega a la "Configuración inicial".
const L = require('./lib'), D = require('./datos-prueba.json');
(async () => {
  const [serial] = process.argv.slice(2);
  const { page } = await L.conectar(serial, { abrir: false }).catch(() => L.conectar(serial));
  const r = await page.evaluate(D => {
    if (!window.PN_PRUEBAS) return 'NO es la app de pruebas';
    if (!S.setup || S.setup.fin) return 'No está en la Configuración inicial (ya se hizo o no se ha creado la cuenta).';
    const U = S.setup; U.yo = D.yo; U.veh = D.veh; U.per = D.per; U.prov = D.prov; U.cli = D.cli; S.precio.R = D.precio.R; S.precio.M = D.precio.M;
    const b = document.createElement('button'); b.dataset.act = 'sufin'; b.style.display = 'none'; document.body.appendChild(b); b.click(); b.remove();
    return 'Listo: ' + S.cli.length + ' clientes, ' + S.veh.length + ' vehículos, ' + S.choferes.length + ' personas.';
  }, D);
  console.log(r); process.exit(0);
})().catch(e => { console.error('Error:', e.message); process.exit(1); });
