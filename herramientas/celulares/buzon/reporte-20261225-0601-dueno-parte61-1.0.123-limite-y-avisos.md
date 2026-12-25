# Reporte del DUEÑO · parte 61 · Comprobación de la 1.0.123, límite de crédito y avisos falsos

Miércoles 7 de julio de 2027 simulado. Redmi en 1.0.123.

## 1. Fallas

1. **El límite de crédito que pone el dueño se pierde** (viene del reporte 1322; sigue). Causa exacta.
   - Pasos: cliente que debe $220 desde hace 49 días (Bloqueado) → Crédito → Ponerle exactamente $600 → Guardar límite → Perdonar: regresar a Bueno.
   - Pasó: el aviso dijo "Límite guardado: $0", sin explicar que es por estar bloqueado. "Perdonar" dijo "regresó a Bueno", pero la pantalla siguió en Bloqueado y los $600 se volvieron $0.
   - **Causa:** `buroSync` (`l19.js`) pone `c.lim = limEf(c)`, ya recortado. Después `limSync` (`l27.js:24`) ve que `c.lim` cambió contra `c._limS`, cree que lo escribió el dueño y lo guarda en `limMan`. Cada recorte se vuelve el límite nuevo, y el siguiente recorta sobre el recortado: un cliente sin deuda ya va en 222 y 148.
   - Sugerencia: que `buroSync` también actualice `c._limS`, y que solo los botones del dueño escriban `limMan`.
   - Capturas 1790 y 1791. `ultimaFalla`: no hubo.
2. **"Perdonar" no sirve si el cliente todavía debe:** en el mismo momento lo vuelve a bajar por los días de atraso, y aun así avisa que sí lo perdonó.
3. **La falla de la ruta del dueño (0545) acusa al chofer al otro día.** El vehículo ya estaba corregido a 91,060 km, pero al chofer le sugirió 100,068 km y tanque en 1/2. Al dueño le llegaron tres URGENTES falsos: odómetro raro, odómetro corregido y tanque que subió sin registrar gasolina.
   - El odómetro sugerido debe leerse del vehículo, no de la copia guardada en la ruta.
4. **Aviso de salir a perder, contradictorio:** "salió con 4 cajas: la vuelta sale con pérdida ($3.72). Para no perder hacían falta 4 cajas". Debe decir 5. Al chofer le sale igual. No se comprobó qué versión traía el S7 al salir.
5. **Segunda vuelta con señal (2 cajas):** otra vez sin aviso de pérdida, sin "Antes de salir" y sin odómetro.

## 2. Cosas confusas

6. Un aviso dice "el Ayer martes regresó en 1/2".

## 3. Lo que salió bien en la 1.0.123

- **Cierre del 8 de abril:** ya no se reabre y sale el URGENTE para revisar la caja. La caja no cambió: $2,149.78.
- **Estadísticas del año:** gastos de $464,049 a $161,721; ventas $55,806, igual que el Cuadre. Queda la diferencia de sueldos pagados contra ganados, ya anotada.
- **Dos vueltas con señal, sin recibir la primera:** llegó un solo cierre de $2,700. Caja $2,149.78 a $4,849.78; bodega 4 llenas, 75 kg y 67 vacías en los dos celulares. En el Cuadre, vendido y recibido $2,700.
- **Cierre atrasado del dueño:** regresó sus 3 cajas una sola vez.
- **Deuda a proveedores:** los $13,500 de Estadísticas son la suma exacta de los tres.
