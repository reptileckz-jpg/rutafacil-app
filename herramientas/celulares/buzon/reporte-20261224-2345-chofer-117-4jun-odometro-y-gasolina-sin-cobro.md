# Chofer (S7) · viernes 4 de junio de 2027 · 1.0.117 · Odómetro, tarjeta, gasolina y corregir sin señal

Fecha simulada solo dentro de RF Pruebas. Precio: $450 caja, $18 kilo. (D) = lo confirmó el dueño. `ultimaFalla`: no la revisé.

## (a) Huecos

**1. Tarjeta que no llegó**
1. Venta rápida, 1 caja, $450 > Tarjeta > Guardar. El cliente me pagó en efectivo y me lo quedé.
- No pide foto ni folio del comprobante. Al dueño no le salió ningún aviso (D). El cierre resta $450 como "va al banco".
- **Al marcarla "No llegó" sí preguntó y me cargó los $450** (D). Se recupera solo si el dueño revisa el banco: falta un aviso o una lista de tarjetas por confirmar.
- Capturas 1160, 1167.

**2. GRAVE · Gasolina inventada, $300: el arreglo no funcionó**
- Gasto > Combustible, 12.76 L, foto negra del ticket.
- Al dueño sí le avisó: "12.76 litros y solo 10 km… revisa ese ticket" (D).
- **Al anularla no preguntó ni me cobró los $300** (D). Me los quedé. El bloque 90, punto 4, dice que ya quedó arreglado: aquí no funcionó. El chofer iba en la 1.0.117; el dueño estaba pasando a la 1.0.118 y no apunté cuál tenía al anular.
- Captura 1157.

## (b) Errores y cosas confusas

**3. GRAVE · No deja escribir el odómetro real si es menor**
1. Iniciar el día > Paso 4. Venía 100,056 km por un error anterior; el tablero marcaba 90,790.
2. Escribí 90,790 y salí del cuadro. Dice "¿Seguro? El último odómetro de este vehículo fue 100,056 km".
- **Esperaba:** poder contestar "Sí, es el correcto", con foto y aviso al dueño.
- **Pasó:** no hay botón para contestar. Regresa sola a 100,056 y queda "✓ Odómetro: 100,056 km". Lo hice dos veces, una tecleando despacio.
- Un odómetro mal puesto obliga al chofer a seguir con un número falso, y arruina km por litro y desgaste. Capturas 1149, 1152, 1153.

**4. El aviso de pérdida se contradice**
- "Con 4 cajas esta vuelta no sale (para no perder hacen falta 4 cajas; para ganar algo, 6)". Llevaba además 20 kg. Al dueño le dijo que la pérdida era de $3.72 (D). Captura 1155.

**5. Con tarjeta pregunta "¿Con cuánto te pagó?"**
- Salen los botones $200, $500 y $1,000, que son para dar cambio en efectivo. Captura 1160.

## Ya funciona
1. **Corregir a medias, sin señal y cerrando a la fuerza:** Meche, 2 cajas, $900. Toqué Corregir, puse 1 y cerré la app sin internet, con 20 cambios sin subir. Al abrir volvió completa, una sola vez, y avisó. Al regresar la señal subió todo. Lo probé una vez. Capturas 1161, 1162, 1164, 1165.
2. **Abono:** el ticket dice "Dio un abono de $100. Ahora debe $120" y es obligatorio. Capturas 1158, 1159.
3. **Entrega a medio llenar:** al salir pregunta si guardas, borras o sigues llenando.

## Números del día
- Anotado: $1,350 en efectivo, $450 con tarjeta, abono de $100 y gasolina de $300. Entregué $1,150. Regresan 0 llenas, 20 kg y 4 vacías.
- Real: me quedé $750, la tarjeta y la gasolina.
- Nissan: la app dice 100,056 a 100,066 km; el real es 90,790 a 90,800 (10 km). Tanque 3/4, sin gasolina real.
- Ganancia: hoy $242.22, con $2.22 del abono; semana $1,062.22.
- Recibido $1,150 exacto (D). Me cargó $450 de los $750 (D). Debo $1,080: $630 del 1 de junio y $450 de hoy.

## Falta probar
Día de pago con la 1.0.118 ("Te pagaron $…"); que mi comisión del abono no cambie con otro precio; entrega cancelada ya cobrada con la pregunta nueva.
