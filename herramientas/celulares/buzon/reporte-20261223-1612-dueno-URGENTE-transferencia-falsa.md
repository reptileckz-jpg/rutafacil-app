# Reporte del DUEÑO · URGENTE · 1.0.103 · 23 de enero, dos choferes en ruta

Redmi, administrador, con dos choferes trabajando al mismo tiempo. `ultimaFalla` vacía. El día sigue.

## (a) Huecos y dinero

### 1. GRAVÍSIMO: el chofer cobra en efectivo, lo anota como transferencia y se queda el dinero
1. El cliente paga **$520 en efectivo** por 2 cajas.
2. El chofer escoge "Transferencia" y guarda. No le pide foto, folio ni hora del comprobante.
3. En el celular del dueño, **el banco sube solo de −$500 a $20** (`bancoMov`, "Transferencia"). No llega aviso ni hay que confirmar nada.
4. El Cuadre dice "Cobrado $960" y no separa cuánto fue transferencia.

**Esperaba:** que quede "por confirmar" y no cuente en el banco hasta que el dueño diga que llegó, con foto o folio, y que el ticket del cliente diga la forma de pago.

### 2. GRAVE: con dos choferes, Inicio solo cuenta la fruta de uno
| | Real | Inicio |
|---|---|---|
| Cajas en reparto | 8 | 6 |
| Kilos en reparto | 40 | 30 |
| Cajas llenas | 189 | 187 |
| Kilos de macho | 860 | 850 |

Usa `S.inv.reparto`, que es del chofer en pantalla. `cajasDonde().cam` sí da 8. Captura dueno/201.

### 3. Hueco: abono incompleto
- El cliente pagó $780 de su deuda y el chofer anotó $100. No llegó aviso; la deuda queda en $680.

## (b) Confuso o que no hace lo que dice

4. Al pasar un cliente con los dos en ruta, promete "**le llega un aviso al momento**". A ninguno le salió: a uno se le desapareció la ficha que tenía abierta. Captura dueno/199.
5. Rutas dice del segundo chofer "Sin ruta activa" y, más abajo, "en ruta, 3 de 4 entregados". Captura dueno/203.
6. "Ver y repartir clientes" se abre en **Mañana** si fue lo último que viste. Es fácil cambiar el día equivocado. Ahí dice "No se visitó hoy" de clientes que apenas van a visitar. Captura dueno/197.
7. Al chofer le dijo que la Nissan "la trae un viaje de carga", y ese viaje terminó el día anterior.
8. El historial muestra texto técnico: "Tomar: Frente: C:\fakepath\foto-….jpg".
9. Estadísticas → "Todo junto", enero: "No hay movimientos en esa fecha", cuando arriba dice ventas por $3,120. El "Resumen de la semana pasada" sale dos veces. Captura dueno/192.
10. La lista de revisiones confunde: "✓ Hay inventario en negativo" parece decir que sí hay. Mejor "Inventario sin negativos ✓". Misma captura.
11. Al registrar una carga, el proveedor se guardó como "Ambos" sin preguntar. Por eso el de macho sale en Roatán al armar un viaje.

## Lo que sí funcionó
- **Dos choferes cargando al mismo tiempo:** la bodega pasó de 14 cajas y 60 kg a 1 caja y 10 kg, exacta en los tres celulares.
- **Cliente ya visitado:** dice "✓ Ya se le entregó", no se puede marcar y "Pasar todos" lo deja fuera. Capturas dueno/198 a 200.
- El cambio de cliente explica qué va a pasar antes de confirmar. El cliente llegó con su deuda correcta, y el abono quedó exacto.
- **Cuadre en vivo con dos choferes:** ventas, ganancia, sueldos y lo de cada chofer, todo exacto. Captura dueno/202.
- Alta de un camión: 17 pasos, pero cortos, una pregunta por pantalla y resumen final.
