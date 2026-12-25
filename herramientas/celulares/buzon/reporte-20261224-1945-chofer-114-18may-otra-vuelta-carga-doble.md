# Chofer (S7) · martes 18 de mayo de 2027 · 1.0.114

Fecha simulada solo dentro de RF Pruebas; el celular sigue con su fecha real. (D) = lo confirmó el dueño. `ultimaFalla`: no la revisé.

## (a) Huecos

**1. GRAVE · En "otra vuelta" la app pide la carga dos veces y la cuenta doble**
1. Cierre enviado y recibido > Ver opciones extra > Iniciar otra vuelta.
2. Sale "¿Cuánto cargaste?". Puse 1 caja y tomé la foto. Dijo "Carga extra registrada: 1 caja".
3. El resumen del paso 7 dice "Cajas de roatán 0", y al tocar Iniciar pide confirmar el odómetro.
4. Regresé al paso 4. En el paso 6 el campo de cajas sale vacío, sin decir que ya cargué. Puse otra vez 1.
- **Esperaba:** salir con 1 caja, que es la que de verdad cargué.
- **Pasó:** "Sales con 2 cajas y 0 kg (ya traías 1…)". La bodega bajó de 5 a 3 maduras. El aviso llega cuando ya salí. Capturas 929 a 933.
- La segunda caja no existía. En el segundo cierre la app esperaba 1 llena de regreso; el dueño contó 0. Le dijo "Todo cuadra ✓" y después "Falta 1 caja" (D). Me cargó **$280** sin que yo hiciera trampa, y la bodega quedó en 3 maduras cuando de verdad hay 4 (D). Capturas 935 y 939.

**2. Salir a perder sin aviso ni permiso**
- En la vuelta 2 salí con 1 sola caja. No avisó de pérdida ni pidió autorización. En la primera, con 5 cajas y 40 kg, tampoco. Captura 933.

**3. Una venta rápida sin nombre puede quedar debiendo cajas vacías**
- Venta rápida, 1 caja, 0 vacías, sin escribir nombre. Dice "Seguiría debiendo 1 caja" y deja guardar.
- Nadie sabría a quién cobrarle esa caja. Un chofer se puede quedar la vacía y decir que no se la dieron. Captura 934.

**4. Tarjeta falsa: ya no me deja ganancia**
- El Jarocho me pagó $460 en efectivo y registré tarjeta. No pide foto del comprobante.
- El dueño puso "No llegó" y me cobró los **$460 completos** (D). Arreglado.
- Queda un detalle: los $20 de comisión de esa venta siguen contando, aunque no se cobró (D).

## (b) Errores y cosas confusas

**1. Con "Letra más grande", la barra de ganancia tapa botones en Gasto**
- Menú > Ajustes > Letra más grande. Después de vender, tocar Gasto.
- **Esperaba:** poder tocar los cuatro tipos de gasto.
- **Pasó:** la barra verde "$60 hoy · Esta semana" queda encima de "Estacionamiento" y "Otro". Hay que minimizarla con "–". Capturas 920 (tapado) y 921 (minimizada).

**2. La ganancia en ruta no es la del final**
- Sueldo: $1,200 de base por semana, más $10 por caja y $1 por kilo. Vendí 4 cajas y 20 kg.
- En ruta la barra dice "$60 hoy". Al mandar el cierre dice "TU GANANCIA HOY $260.00". El final está bien; la barra no suma los $200 de base ni lo explica. Capturas 920 y 926.

**3. Cobro con tarjeta: textos que se contradicen**
- Al escoger Tarjeta en una entrega de $460, arriba dice "A cobrar $0" y abajo "A cobrar con tarjeta $460". Además sigue preguntando "¿Con cuánto te pagó?" con billetes de $200, $500 y $1,000. Captura 913.

**4. Ya entregué y me sigue diciendo "Llegaste con Frutería El Jarocho · Abrir su entrega"**
- Sale en Ruta después de guardar su entrega, y sigue con el cierre ya enviado. Capturas 917-estado y 926.

**5. Detalle:** "¿Te dio 1 cajas vacías?". Debe decir "caja vacía".

## Ya funciona
1. **"Entendido" no me saca de la entrega.** Con 2 cajas, 10 kg y $1,000 capturados, el dueño me quitó a otro cliente. Toqué Entendido y todo siguió igual. El aviso dice bien quién lo lleva. Capturas 903, 904, 905.
2. **No propone más de lo que traigo.** Propuso 0; al escribir 9 con 3 cajas dice "Solo traes 3 cajas" y no avanza. Captura 911.
3. **Cliente que me regresan:** volvió a mi ruta sin duplicarse (D).
4. **Letra más grande:** sin palabras partidas en botones ni texto fuera de pantalla en Ruta, Viaje, Entrega, Cobro, Ticket y los pasos 1, 3, 4, 5 y 6 del Cierre. Capturas 909 a 925.
5. **Vacías:** obliga a confirmar cuántas dio el cliente antes de guardar.
6. **Salto de febrero a mayo:** la app bajó precio, bodega y clientes de mayo, sin datos viejos.
7. **Otra vuelta ya no borra gastos:** 45 gastos y $436,201.39 antes, durante y después, igual en los dos celulares (D).
8. **Segundo cierre:** la última pregunta dijo $280, solo lo de la vuelta 2. Al dueño le salieron solo esos datos y no se tocó lo ya recibido (D).
9. **Comisión:** $70 en los dos celulares (5 cajas y 20 kg) (D).

## Números del día
- Vuelta 1: 4 cajas y 20 kg, $1,480 ($1,020 efectivo y $460 "tarjeta"), estacionamiento $60, entregué $960. Regresaron 1 llena, 20 kg y 4 vacías.
- Vuelta 2: 1 caja, $280 en efectivo.
- Real distinto de lo declarado: solo la tarjeta de El Jarocho.
- Nissan: 90,690 a 90,706 km (16 km), tanque 3/4, sin gasolina. Ganancia: hoy $270, semana $470. Faltantes: $810.

## Falta probar
Encargado sin permisos en la 1.0.114, recibir mi propio cierre, "¿Seguro?" en "No llegó", crédito y abonos con sueldo por comisión, sin señal con el reloj nuevo.
