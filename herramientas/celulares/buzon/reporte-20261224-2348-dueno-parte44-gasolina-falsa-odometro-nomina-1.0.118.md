# Reporte del DUEÑO · parte 44 · Gasolina falsa, kilómetros y nómina (dueño 1.0.118, chofer 1.0.117)

Viernes 4 y sábado 5 de junio de 2027 simulados.

## (a) Huecos que el repartidor pudo aprovechar

1. **Anular una gasolina falsa el mismo día no se la cobra.**
   - Pasos: el chofer anota 12.76 L por $300, pagados con lo cobrado → manda su cierre → el dueño lo recibe → Gastos → abre ese gasto → Anular.
   - Esperado: la pregunta del bloque 90 ("lo pagó con lo que cobró…") y $300 de faltante.
   - Pasó: "Anulado", sin pregunta ni faltante. El chofer se quedó con $300 (captura 1612). La semana mejora $300 y ese dinero no está en ninguna parte.
   - **Causa:** en `anularHaz` (tema-buzon86.js, punto 24) se sale si `it.tmp`. El gasto de una ruta de hoy, ya recibida, trae `tmp: 1`.
2. **Una tarjeta inventada no avisa al recibir.** Cobró $450 en efectivo y anotó tarjeta. La recepción dice "Todo cuadra ✓"; solo se ve después en Inicio, en "¿Te llegaron estos pagos?".

## (b) Errores y cosas confusas para el dueño

3. **Con el odómetro mal, el chofer no puede poner el real** (sigue de la parte 42 #1). El último era 100,056 por error y el real 90,790. La app pregunta "¿Seguro?", no da botón para decir que sí y regresa sola a 100,056 con palomita.
4. **Acusación falsa por la misma causa:** "salió con el tanque en 3/4 y ayer regresó en 1/2, sin registrar gasolina". Era la ruta del dueño en otro vehículo.
5. **Corregir el odómetro está escondido:** Vehículos → ficha → Editar datos → paso 2 de 4, hasta abajo. Los avisos de kilómetros y de aceite no llevan ahí. "Corregir kilometraje" solo sale si el día pasa de 1,000 km.
6. **Aviso que se contradice:** "salió con 4 cajas: la vuelta sale con pérdida ($3.72). Para no perder hacían falta 4 cajas". Son $3.72 de ganancia. Al chofer también le dice "Con 4 cajas no sale (para no perder hacen falta 4 cajas)".
7. **Cancelaciones viejas:** al recibir el cierre del 4 preguntó por dos de días pasados ($420 y $450), sin decir la fecha.
8. **"Entregó sus 1 ticket · No":** parece pregunta, pero es un botón. Al tocar "No" cambia a "✓ Sí" (captura 1608).
9. **"¿Faltó esos días?" es todo o nada.** Si faltó 1 de 4 días, no se puede escoger cuál.
10. Al marcar "No llegó" un pago con tarjeta, la pregunta y el historial dicen $431.73, pero anota $450. El historial lo llama "transferencia".
11. Después de "Cancelar" en Editar vehículo, el borrador tapa la recepción con "¿Dejas esto a medio llenar?".

## Probado y bien

- **Cierre del chofer:** $1,150, 20 kg y 4 vacías. La caja pasó de $4,698.06 a $5,848.06, exacto.
- **Venta corregida sin señal**, con la app cerrada a la fuerza: los $900 llegaron una sola vez.
- **Tarjeta "No llegó":** pregunta, anota $450 de faltante y quita la comisión del banco.
- **Días sin ruta al pagar:** los pregunta y los marca. Al chofer le tocaron $1,200 − $800 + $62.22 = $462.22; se descontaron de $1,080 y quedó debiendo $617.78.
- **Nómina:** $1,700; la caja quedó en $4,148.06. La semana (−$2,949.90) es igual a la suma de sus días.
- **Corregir el odómetro** a 90,800 quitó solo el aviso falso de aceite vencido.
