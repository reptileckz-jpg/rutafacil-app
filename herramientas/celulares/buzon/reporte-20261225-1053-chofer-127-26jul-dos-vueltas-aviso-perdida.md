# Chofer (S7) · lunes 26 de julio de 2027 · 1.0.127 · Dos vueltas: el aviso de pérdida ya sale en la segunda

Fecha simulada solo dentro de RF Pruebas. Precio: $450 caja. Con señal, día honesto. (D) = lo vio el dueño. `ultimaFalla`: no la revisé.

## Resultado
- El dueño recibió exacto: $860, 2 llenas y 2 vacías. Bodega: 23 llenas, 15 kg y 137 vacías (D).
- El aviso de pérdida de la vuelta 2 sí le llegó (D).
- Meche, "Cerrado" en la vuelta 2, sí sale el 27 y es la primera (D).

## Qué hicimos
1. Vuelta 1: salí con 3 cajas, vendí 2 y dejé a Meche sin visitar. Mandé cierre ($900, 1 llena).
2. Vuelta 2: cargué 1 caja más (2 en el camión), marqué a Meche "Cerrado" y metí un gasto "Otro" de $40. Mandé el cierre final.

## Errores
No encontré errores de cuentas hoy.

## Cosas confusas
1. **El aviso de pérdida de la vuelta 2 no deja arrepentirse.** Sale al tocar "Guardar lo que cargué" y solo trae "OK"; la carga ya quedó guardada y el aviso dice que ya se le avisó al administrador. En la vuelta 1 sí se puede cancelar para cargar más. Capturas 1847, 1856.
2. **La comisión que faltó y el Extra no se ven por separado.** Al mandar el cierre dice "Acumulado semana $680.00", que es $220 de hoy + $10 de comisión del sábado + $450 de Extra. En la pantalla de Ruta no encontré ninguno de los dos; lo que debo ($1,189.82) sí sale. Capturas 1839, 1855.
3. **Lo que debo sigue diciendo solo "Faltante · Antier sábado"**, sin explicar que viene de la semana pasada (ya reportado el 24).

## Ya funciona
1. **Aviso de pérdida en la vuelta 2, con un cliente pendiente:** "Con 2 cajas esta vuelta pierde ~$128.56 (para no perder hacen falta 4 cajas; para ganar algo, 6)". No probé sin clientes pendientes.
2. **Gasto "Otro" pide qué fue.** Sin nota no guardó: "Escribe qué fue el gasto Otro". Con nota sí. Capturas 1850, 1851.
3. **"Cerrado" en la vuelta 2** dice "Pasa a la ruta de mañana", y el cierre dice "Quedó 1 cliente sin visitar". El dueño confirmó que sale el 27 (D). Captura 1849.
4. **La vuelta 2 no contó doble la carga:** salieron 4, entregué 2, regresan 2.
5. La comisión de lo vendido después del pago del sábado sí pasó a esta semana.

## Números del día
- 4 cajas cargadas en total, 2 vendidas, 2 regresan, 2 vacías. $900 − $40 = $860.
- 91,365 a 91,385 km. Tanque 3/4, sin gasolina. Ganancia del chofer según la app: $220. Anotado y real iguales.
