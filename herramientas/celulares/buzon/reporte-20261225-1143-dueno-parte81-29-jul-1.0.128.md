# Reporte del DUEÑO · parte 81 · jueves 29 de julio simulado · 1.0.128 · dos personas repartiendo

## 1. Arreglado y comprobado (bloque 100, puntos 1, 3 y 5)

- **El dueño ya recibe su propio cierre el mismo día, sin rodeo.** Salí con 3 cajas, vendí 1, mandé el cierre, "Volver a administrador" > Rutas > "Recibir su cierre". Abrió directo: $450, 2 llenas y 1 vacía. Capturas 1877 y 1878.
- **"Se vendieron y la app no las guardó (el dinero sí llegó)".** El chofer perdió una venta de verdad y entregó $451 de más y 1 caja de menos. No se le cobró nada y la merma quedó en $0. Captura 1880.
- **El vehículo, el odómetro y la revisión del chofer ya no cambian solos** aunque el dueño salga a la misma hora.

## 2. Fallas, de la más grave a la menos grave

1. **La venta recuperada no cuenta como venta.**
   - El Cuadre dice vendido $1,350 y recibido $1,801. Faltan la venta de $450, el costo de esa caja, la comisión del chofer ($10) y el abono de $1.
   - El cliente queda "sin visitar" y con la deuda de antes.
   - El historial trae dos renglones que se contradicen: "1 caja de roatán como merma" y "se vendieron y la app no las guardó".
   - Sugerencia: preguntar a qué cliente se le vendió y registrar la venta completa.
2. **Sin señal, cerrando a los 0.5 s, la venta se perdió otra vez.** Ya van 2 de 2 desde la 1.0.127. Sé que el arreglo (`j86`) viene en el siguiente bloque; lo repetimos en cuanto salga.
3. **Después de recibir mi cierre, Rutas sigue diciendo "Recibir su cierre".** Al tocarlo no se recibe dos veces y la caja no cambia, pero confunde. Captura 1879.

`ultimaFalla`: no hubo en ninguna.

## 3. Lo que cuadró

- Dueño $450 más chofer $1,351: caja de $15,171.93 a $16,972.93; bodega 9 cajas, 15 kg y 148 vacías. Exacto contra lo contado en los dos celulares.
