# Chofer (S7) · sábado 24 de julio de 2027 · 1.0.127 · Día de pago: el recibo en $0 no explica la cuenta

Fecha simulada solo dentro de RF Pruebas. Precio: $450 caja. Con señal, día honesto. (D) = lo vio el dueño. `ultimaFalla`: no la revisé.

## Resultado
- El dueño recibió exacto: $1,350, 1 llena y 3 vacías. Bodega: 10 llenas, 15 kg y 135 vacías (D).
- A él ya le sale "Comisión que faltó: $10" (D).
- Reconoció el cobro doble del 22 y lo compensó con otro Extra de $450 para la semana siguiente, porque la app no deja quitarlo (D).

## Qué hicimos
1. Vendí 2 cajas y el dueño me pagó la semana: sueldo $1,200 + comisión $200.18 + Extra $450 − descuentos $3,040 = −$1,189.82. Me pagó $0 y quedaron $1,189.82 para la próxima semana (D).
2. Vendí 1 caja más y mandé mi cierre.

## Errores
**1. El cobro doble del 22 de julio se quedó en mi pago**
- Por una sola venta cancelada de $450 me descontaron $450 "Cobró y canceló" y $450 "Faltó al regresar: 1 caja". El Extra de $450 era por otro cobro injusto, el del 20. Me siguen debiendo $450.

## Cosas confusas
1. **"Te pagaron $0" no dice cuánto gané.** Muestra los 6 descuentos con fecha y motivo, pero no el sueldo, la comisión, el Extra ni la resta. El chofer solo ve que le quitaron todo. Captura 1827. (Es parte del pendiente "recibo sin detalle".)
2. **Lo que quedo debiendo no se explica.** Dice "Se te descuentan $1,189.82", y al abrirlo solo "Faltante · Hoy sábado". Esperaba algo como "Lo que faltó descontar de la semana del 18 al 24". Captura 1831. (En los datos viene con `arrastre` y sin `txt`.)

## Ya funciona
1. **La comisión de lo vendido después del pago ya no se pierde.** Al mandar el cierre, "Acumulado semana" dice $10.00, justo la caja que vendí después. No vi el letrero "Comisión que faltó de la semana pasada"; el lunes reviso si sigue. Captura 1835.
2. Los 6 descuentos ya pagados dejaron de salir como pendientes.
3. El cierre cuadró: $1,350, 1 llena y 3 vacías. Subida: 0 pendientes a los 8.1 s.

## Números del día
- Salí con 4 cajas, vendí 3, regresa 1. 91,345 a 91,365 km. Tanque 3/4, sin gasolina. Anotado y real iguales.
