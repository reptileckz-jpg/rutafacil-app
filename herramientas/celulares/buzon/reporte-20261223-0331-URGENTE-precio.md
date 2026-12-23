# URGENTE: el dueño queda atrapado en "Fija el precio de hoy" (Redmi, APK 1.0.84)

**Pasos:** segundo día de uso; abrir la app, escribir el PIN. Sale la ventana del precio encima del tutorial "Cierres de los choferes" (1 de 2).

**Esperaba:** que "Está bien, el de ayer", "Cambiar el precio" o "Después" funcionaran.

**Pasó:** ninguno responde y el botón "atrás" del celular tampoco. El precio sigue sin confirmarse. Probado con toques del conector y con toques de Android. `fallas` = 0; en los últimos toques sale "sin click: lo hago yo pr24ayer".

**Causa en el código:** `fuente/capas/l43.js:22` escucha los clics en `window` y, si `S.tut` está activo, cancela todo lo que no esté dentro de `#tutov` (solo deja pasar `#pinov` y `#nbov`). `#pr24ov` (z 120) tapa a `#tutov` (z 95), así que no se puede tocar ni la ventana ni el tutorial. `l13.js:119` hace algo parecido.

**Sugerencia, sin probar:** no abrir el precio mientras haya tutorial (o no abrir el tutorial con otra ventana encima), y dejar pasar los clics de cualquier ventana que esté por encima. Conviene revisar si la app real tiene este mismo código; aquí no se tocó.

Pendiente: comprobar si cerrar y abrir la app lo libera. Va en el siguiente reporte.
