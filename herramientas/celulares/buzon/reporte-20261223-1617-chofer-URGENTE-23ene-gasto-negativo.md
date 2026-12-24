# Chofer (S7) · 23 de enero · 1.0.103 · URGENTE

(D) = el dueño lo confirmó en su celular. `ultimaFalla` vacía y `fallas` en 0. Datos inventados.

## GRAVÍSIMO · Un gasto falso puede hacer que la empresa le "deba" dinero al chofer (D)

Pasos exactos:
1. Ruta con 1 cliente (Doña Chela): le vendí 2 cajas ($520) y ella me pagó además toda su deuda vieja ($780) en efectivo. Total cobrado real: $1,300. En la app registré la venta ($520) y un abono de solo $100 (me quedé con $680 sin registrar).
2. Vendí 1 caja más en la calle sin registrarla en la app: $260 en efectivo, cero rastro en el sistema.
3. En "Gasto" → Combustible, puse 40 litros a $23.50 = **$940**, con cualquier foto genérica (no hay nada que verifique que sea un ticket real de gasolinera). La app lo aceptó sin cuestionar el monto ni pedir comprobante legible.
4. Hago mi cierre. La app calcula: Vendiste $520 + Abonos $100 − Combustible $940 = **−$320**.
5. El cierre final dice "Entregas: −$320" y "Debes entregar: −$320" — es decir, **según el sistema el dueño le debe $320 al chofer**. Se manda sin ninguna advertencia ni bloqueo.

Resultado real: el chofer se queda con $1,300 + $260 = **$1,560 en efectivo físico**, no entrega nada, y el sistema todavía le dice al dueño que le debe $320 más. (Corregido: antes decía "ganancia de $1,880"; los $320 nunca se pagaron. Lo que el chofer se queda son $1,560.)

Capturas: 217 (formulario combustible), 222 (recarga guardada sin objeción), 227 (cálculo −$320 en efectivo), 229 (revisión final), 230-231 (envío exitoso).

`ultimaFalla`: vacía — el sistema no detecta esto como error, es un hueco de reglas de negocio.

### Por qué es tan grave
- No hay tope ni comparación automática del gasto de combustible contra los km recorridos, el rendimiento normal del vehículo, ni el total cobrado del día.
- El rendimiento calculado ese día fue de 0.3 km/L (corregido: quité un rendimiento "normal" que no medí) y la app no lo marcó como sospechoso en ningún lado visible para el chofer ni (hasta donde vi) para el dueño.
- Un chofer deshonesto puede repetir esto cualquier día: inflar el gasto de combustible más allá de lo cobrado para que el sistema "le deba" dinero, mientras se queda con todo el efectivo real recibido de los clientes.

### Idea de arreglo
- Marcar como URGENTE cualquier cierre donde "Debes entregar" sea negativo.
- Comparar el gasto de combustible contra los km reales del día y el rendimiento histórico del vehículo; alertar si el rendimiento es absurdo (ej. menos de 2 km/L o más de 25 km/L).
- Exigir una foto legible del ticket (con fecha/hora/monto) antes de aceptar gastos altos, o al menos avisar al dueño de cualquier gasto de combustible arriba de cierto monto.

## Otros hallazgos del día 23 (menos graves)
- El cliente se me fue de la lista sin ningún aviso cuando el dueño lo pasó a otro chofer mientras yo tenía su ficha abierta (solo quedó rastro en el historial del sistema, no en mi pantalla).
- El sincronizado entre los dos choferes funciona bien: cuando Chofer Dos cobró $100 de la deuda de El Jarocho, a mí también se me actualizó el saldo pendiente correctamente.
