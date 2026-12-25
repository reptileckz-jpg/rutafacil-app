# Reporte del DUEÑO · parte 74 · jueves 22 de julio simulado · 1.0.127 · ruta del dueño

## 1. Falla que sigue

1. **El dueño todavía no puede recibir su propio cierre el mismo día, aunque ya sale el botón** (bloque 99, punto 5: arreglado a medias).
   - Pasos: salir como dueño con 3 cajas > vender 1 de $450 > mandar el cierre > "Volver a administrador" > Rutas > "Recibir su cierre".
   - Esperado: que abra "Recibir el cierre". Pasó: Rutas ya dice "(tú) ✓ mandó su cierre" y el Cuadre ya cuenta la venta, pero al tocar el botón la pantalla dice **"todavía no manda su cierre de hoy"**.
   - **Causa:** la copia suelta `S` tiene la venta (`log` 1) pero `cierre.sent` en falso; `S.arSt` tiene la venta y `sent` en verdadero.
     - `arBuena86` (`tema-buzon86.js`) regresa `null` si `S` tiene ventas, aunque no esté enviada.
     - Además, `cierreAdm87` (`l87.js`) lee `S.cierre` directo, no `rutaViva120`.
   - Sugerencia: si `arSt` está enviada y `S` no, usar `arSt`. Y al tocar "Recibir su cierre" del dueño, cargar primero esa copia en `S`.
   - Rodeo: en Rutas abrir la ruta de otro chofer y luego la del dueño. Así sí se recibió: caja $8,802.93, bodega 7 cajas, 15 kg y 121 vacías. Capturas 1855 a 1857.

`ultimaFalla`: no hubo.

## 2. Cosas confusas

2. "Tenías algo a medias" > "Seguir donde iba" lleva a Inicio, no al cierre. Hay que tocar "Mi ruta de hoy" (captura 1854).
3. Inicio dice "todavía sin clientes: pásatelos en Rutas" junto a "1 cliente · 1 visitado".
4. Lo cobrado con "Cobrarle" sale en el desglose como "Faltantes de efectivo", sin el motivo que escribí. El botón queda pegado a "Agregar extra".

## 3. Arreglado y comprobado

- **Mi ruta de hoy después de cerrar a la fuerza (0716 #1, 0847 #1):** regresé con mis 3 cajas y el vehículo correcto. Antes quedaba con 0 cajas y otro vehículo.
- **Segundo cierre a la fuerza, con una venta y en el paso 4 del cierre:** conservó la venta, el paso y la foto.
- **Cuadre:** ya cuenta la venta del dueño el mismo día.
- **"Cobrarle (descontar)":** pide confirmar; el pago bajó de $1,000 a $900 y la caja no cambió.

## 4. Falta

- Ver mañana que la venta del dueño siga en el historial.
- Repetir los abonos cerrando a la fuerza, y recibir el cierre del chofer de hoy.
