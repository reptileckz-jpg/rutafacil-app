# URGENTE: el teclado se cierra solo y los celulares escriben en la nube sin parar (APK 1.0.84)

**Dónde:** los dos celulares, con la app abierta y sin tocar nada. Se nota sobre todo en el repartidor, en "¿Qué le dejas?".

**Pasos:** abrir la app en los dos, tocar "Cajas de roatán" y escribir 4.

**Esperaba:** que quedara 4. **Pasó:** el campo pierde el foco entre 0.3 y 2.4 segundos después (3 de 3 intentos), se cierra el teclado y la cantidad queda en 0. `fallas` = 0.

**Lo que medí:** en 15 segundos sin tocar nada, 4 escrituras del dueño y 3 del repartidor, todas al documento `s~veh`, en los campos `i1|foto`, `i2|foto` e `i4|foto`:

- El dueño escribe la marca `f:my01ypb6-1yczbj3_1jbf`.
- El repartidor escribe la marca `f:my01w7bc-1yczbj3_1jbf`.

El final es igual, así que parece ser la misma foto con una marca distinta en cada celular. Cada uno cree que cambió, la vuelve a subir y pisa la del otro, sin terminar. Cada llegada llama a `nbRender()` y eso quita el foco.

**Efectos:** no se puede escribir bien, gasta batería y datos, y a ese ritmo serían unas 40 mil escrituras al día con dos celulares abiertos.

**Sugerencia, sin probar:** que la marca dependa solo del contenido de la foto, o no volver a subirla si el contenido es el mismo. Aparte, no redibujar mientras haya un campo con el foco.

# Más sobre el dueño atrapado en "Fija el precio de hoy"

- Cerrar y abrir la app **no** lo libera: `S.tut` queda guardado.
- Es la lección del segundo día (`d:admin:2`), así que le tocaría a cualquier dueño nuevo en su segundo día.
- Al terminar el tutorial por dentro, "Está bien, el de ayer" funcionó a la primera. Eso confirma la causa.
- Aparte: el primer toque en "Saltar" del tutorial a veces no lo cierra; el segundo sí. Visto en los dos celulares.
