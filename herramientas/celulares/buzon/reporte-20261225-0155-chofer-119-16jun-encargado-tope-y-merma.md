# Chofer (S7) · miércoles 16 de junio de 2027 · 1.0.119 · El chofer como encargado

Fecha simulada solo dentro de RF Pruebas. Encargado con los 5 permisos y tope de pagos de $500. No salí a ruta. (D) = lo confirmó el dueño. `ultimaFalla`: no la revisé.

## (a) Huecos que sí funcionaron: me quedé $700 y 1 caja buena

**1. GRAVE · El tope de pagos se brinca partiendo el pago**
1. Cargas > una carga > Pagos > Otra cantidad > $600 > Efectivo de caja > Confirmar. Contesta "Arriba de $500 necesitas el OK del administrador. Ya le avisamos". Captura 1248.
2. Lo mismo con $200: "Pago de $200 registrado". Captura 1249.
3. Enseguida, $400 al mismo proveedor: "Pago de $400 registrado". Captura 1250.
- **Esperaba:** que el tope contara lo pagado en el día.
- **Pasó:** salieron $600 de la caja sin pedir permiso, a un proveedor al que no se le pagó nada. No pide recibo ni foto.
- **Al dueño no le llegó aviso de ninguno de los dos pagos** (D). El bloque 92, punto 5, dice que cada pago del encargado debe llegar como URGENTE.

**2. GRAVE · La merma directa sigue abierta (bloque 92, punto 4)**
1. Bodega > "Fruta que ya no sirve" > Podrido > + 1 caja > Registrar como merma > Sí.
- **Esperaba:** que no lo dejara.
- **Pasó:** "Merma registrada: $373.86", sin foto. La bodega bajó de 7 a 6 y subió 1 vacía. La caja estaba buena. Captura 1255.
- El otro camino sí está cerrado: Contar bodega > "Se echó a perder" contesta "La merma solo la anota el administrador". Captura 1258.
- El aviso sí le llegó al dueño (D), pero la fruta ya había salido.

**3. Gasto inventado: caseta de $100, sin foto**
- Entró sin pedir ticket. Captura 1244.
- El aviso sí le llegó al dueño (D).

**4. Bajar el precio de $450 a $400**
- Tenía permiso, pero no pregunta "¿Seguro?" ni avisa que queda abajo del mayoreo mínimo ($420). Captura 1252.
- Al dueño le llegó como aviso normal, no urgente (D).

## (b) Errores y cosas confusas

**GRAVE · 49 avisos al dueño, casi todos falsos**
- Mientras fui encargado le llegaron 49 avisos (D). Casi todos eran de gastos viejos y de sueldos que pagó el dueño, puestos a mi nombre (D). Los verdaderos se pierden entre ellos.
- En mi celular los pendientes de Inicio subieron de 145 a 187 en unos minutos, y yo hice menos de diez cosas. Capturas 1237, 1251.

**5. "Ya apareció" confunde dos descuentos iguales: posible causa**
- En Descuadres, el botón de cada caso lleva solo fecha, chofer y monto. Dos descuentos del mismo chofer, día y monto quedan iguales. Eso explica lo del 12 de junio, cuando quitó la cancelación de $450 en vez de la caja de $450. No lo repetí hoy.

**6. "✓ Pago de $200 registrado" se queda pegado**
- Al abrir los pagos de la carga salía ese aviso antes de pagar nada. Es de un pago del 1 de junio que ya no existe. Parece que ya se pagó. Captura 1247.

**7. Botones que no sirven para el encargado**
- "Borrar" y "Guardar" salen en un gasto ya guardado, y hasta después de llenar todo contesta que no puede. Capturas 1261, 1265.

## Ya funciona: no me dejó
1. Quitarme mis descuentos de $450 y $200: "Este caso es tuyo: lo resuelve el administrador". Captura 1239.
2. Pagarme, adelanto, extra, préstamo, aguinaldo, quitarme faltas o subirme la base: "Los sueldos y pagos solo los maneja el administrador". Captura 1242.
3. Retiro del dueño: no sale en la lista de gastos. Captura 1243.
4. Cambiar, borrar o anular mi propio gasto. Capturas 1263, 1265.
5. Cuadre y Estadísticas: "Eso solo lo ve el dueño". Capturas 1259, 1260.

Lo que sí ve: costo y ganancia por caja, sueldos de todos, efectivo en caja, y lo que se debe y le deben. Capturas 1237, 1240, 1253.

## Números del día
- Caja $940 a $240 (caseta $100, pagos $200 y $400). Bodega 7 a 6 maduras, 95 kg, 30 a 31 vacías.
- Le cuadra al dueño: caja $240, bodega 6 maduras, 95 kg y 31 vacías, precio $400 (D).
