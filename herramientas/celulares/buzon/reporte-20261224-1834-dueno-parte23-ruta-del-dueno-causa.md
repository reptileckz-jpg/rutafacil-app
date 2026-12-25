# Reporte del DUEÑO · parte 23 · la ruta del dueño: se repite y ya hay causa (1.0.113)

Celular del dueño, lunes 19 y martes 20 de abril de 2027 simulados. Completa las partes 20 y 22.

## Errores, del más grave al menos grave

1. **El cierre del dueño no sale al tocar "Volver a administrador": pasó en 2 de 3 rutas** (falló el 12 y el 19; funcionó el 8).
   - **No es por la venta rápida:** el lunes 19 no hice ninguna y falló igual. Vendí $280, cerré y volví: Cuadre $0 y nada por recibir. Captura 1358.
   - Al volver, `chofHoy` es 2; el estado vivo queda vacío y con `rutaDia80` 2027-04-15, mientras `chSt[2]` y `arSt` sí tienen la ruta del 19 enviada con $280. `nbRGet(2, …)` lee el vivo.
2. **Al día siguiente tampoco se puede recibir.** El martes 20 el Cuadre ya dice que el 19 vendí $280 y faltan $280, pero no hay aviso ni botón. Captura 1361.
   - `atr85()` corre una vez por día **y por rol** (`atrC85` = fecha + rol), antes de que lleguen los datos.
   - Por eso el cierre viejo de $560 apareció justo cuando el dueño entró a repartir y volvió: cambió el rol y la revisión se repitió. `rev86` debería cubrirlo; lo compruebo con la APK nueva.
3. **La fecha equivocada de la ruta del 12:** `cambioDeDia(viejo)` (`l21.js`) archiva con el último día guardado (`_dia`). El martes 13 no se archivó, y el jueves 15 se archivó con `_dia` = 13. Usar `rutaDia80` de la propia ruta lo evita. La ruta del 19 sí quedó con su fecha.
4. **Al recibir un cierre atrasado se mezclan los días.** En la ventana del cierre atrasado, "Lo que pasó hoy en su ruta" enseñó 3 cosas de las 07:22 de **hoy**. Además, `chSt[2]` pasó a una ruta vacía del 15; la de hoy solo quedó en `arSt`. Captura 1360.

## Lo que salió bien

- Cuando el cierre atrasado de $560 por fin salió, se recibió exacto: caja de $210 a $770, y la bodega no sumó dos veces lo que regresó. Capturas 1359 y 1360.
