# Chofer (S7) · miércoles 28 de julio de 2027 · 1.0.128 · Permiso de mayoreo para 1 caja sirvió para 2

Fecha simulada solo dentro de RF Pruebas. Precio: $450 caja. Con señal. (D) = lo vio el dueño. `ultimaFalla`: no la revisé.

## Resultado
- El dueño recibió contando lo real: $1,760, 0 llenas y 4 vacías. Bodega: 13 llenas, 15 kg y 144 vacías (D).
- **Arreglado: la venta cancelada ya no se cobra doble.** Quedó un solo cargo de $450 "Cobró y canceló", y el faltante de la caja quedó en 0 (D).
- Mayoreo: la ventana del dueño decía 1 caja. Le llegó aviso de que fueron 2, pero sin decir que solo autorizó 1 (D).

## (a) Huecos que pude aprovechar
**1. GRAVE: el permiso de mayoreo no cuida cuántas cajas son**
- Pasos: entrega a El Jarocho, 1 caja, "Más opciones", "Mayoreo a mano", $430, "Pedir permiso". El dueño dijo que sí. Cambié a 2 cajas, Siguiente, guardar.
- Esperaba: que pidiera otro permiso, porque el primero era por 1 caja.
- Pasó: guardó 2 cajas a $430 = $860. En `mayPide` sigue `R:1, pR:430, est:ok`. Con 3 cajas también me dejó pasar al cobro ($1,290); eso no lo guardé.
- Daño: el chofer pide permiso por 1 caja, le vende muchas a precio normal y se queda la diferencia ($20 por caja hoy).
- Capturas 1892, 1893, 1895.

## (b) Cosas confusas
1. **La ganancia del chofer baja sin explicarlo.** Vendí 4 cajas y "Tu ganancia hoy" dice $230 ($200 de base + $30). Con 4 cajas a $450 esperaba $240. Supongo que las de mayoreo pagan menos, pero no vi que lo diga.

## Ya funciona
1. **Mayoreo debajo del mínimo:** pedir $400 ya no se puede mandar: "El mínimo por caja es $420: no se puede pedir menos". Captura 1890.
2. **Cambiar el precio después del permiso:** de $430 a $421 sí pide otro permiso. Captura 1894.
3. **El permiso llega solo:** la respuesta apareció en menos de 2 minutos, con cuenta regresiva de 5. Capturas 1891, 1892.
4. **Cancelar una venta cobrada:** pide motivo, genera URGENTE para el dueño y sale en el cierre con el monto. Captura 1889.

## Números del día
- Salí con 5. Anoté 4 vendidas (2 a $430 y 2 a $450): $1,760, 1 llena y 4 vacías.
- **Real:** $1,760, 0 llenas, 4 vacías. Me quedé $450 de la venta cancelada; esa caja la tiene Meche.
- 91,405 a 91,425 km. Tanque 3/4, sin gasolina.
