# URGENTE · Causa confirmada: la app arranca con el CACHÉ y cree que ya tiene la nube (1.0.90)

Aclara los reportes 0707 y 0709. Lo repetí el 2 ene **sin recibir nada dos veces**: basta con que el dueño abra la app.

## Pasos
1. 1 ene: el chofer manda su cierre ($2,600), se cierra su app y el dueño lo recibe normal.
2. 2 ene: el chofer abre primero, hace su inspección y sale con 15 cajas y 40 kg.
3. El dueño abre su app por primera vez en el día. No toca nada, solo su PIN.

## Qué pasó
| | Chofer, antes de que abriera el dueño | Después, en los dos celulares |
|---|---|---|
| Salida de hoy | salió, 15 cajas | **no ha salido**, carga 0, inspección "falta", fotos 0 de 4 |
| Ventas del 1 ene | 3 ventas, $1,820, con cierre | **2 ventas, $1,300, SIN CIERRE** |
| Cierre del 1 ene (ya recibido) | revivió al abrir el chofer | "Falta recibir" |
| Caja | $15,040 | $15,040 ✓ |

Así que la 1.0.90 **todavía** reinicia la salida y daña las ventas de ayer. El historial no tiene la línea "Cambio de día: la ruta de hoy que ya estaba en curso…", o sea que la protección del 55 no llegó a actuar en el dueño.

## Prueba directa
Leí `DIAG77.watch` unos segundos después de abrir cada app:
- **Chofer:** `n: 1, cache: 1, docs: 257`, estado `listo`. Lo único que había recibido era caché, y ya estaba "listo".
- **Dueño:** `n: 5, cache: 3`, estado `listo`.

## Por qué falla el 55 en los dos celulares
En `l28.js`, `NB.ad.watch(nbP('d'), function(docs, cache){…})` llama a `nbPrimera` aunque `cache` sea verdadero (solo espera si el caché viene vacío). `nbPrimera` pone `NB.listo = true` y ahí mismo corre `cambioDeDia(viejo)`.
- **Dueño:** hace el cambio de día con la ruta de AYER que tenía guardada. Como `S.rutaDia80` todavía es de ayer, el 55 no la protege. Archiva una copia vieja, arma una ruta nueva y la sube encima de la del chofer.
- **Chofer:** `nb55Espera()` da falso con puro caché, y vuelve a guardar el cierre como "sin recibir".

## Sugerencia
Separar "ya puedo dibujar la pantalla" (caché) de "ya tengo la nube":
1. Con caché: mostrar la app, pero **no** correr `cambioDeDia`, `rutaRenueva80`, `cero7Aplica` ni `nbEmpuja`.
2. Con la primera respuesta que no sea caché: correr el cambio de día y subir.
3. Sin señal: que el chofer pueda empezar su día tras unos segundos, pero al volver la señal, primero bajar y combinar, y quitar los cierres que la nube diga que ya se recibieron.
4. La prueba automática debería simular una primera respuesta con `cache = true` y datos de ayer, y después la de la nube con datos de hoy.

## Daños que provoca (medidos el 1 ene)
- Al volver a salir, la carga se descuenta otra vez: maduras 30 → 15 y macho 120 → 70, con lo mismo en el camión.
- **El chofer se puede quedar con cajas:** traía 13 (20 − 7) y el cierre le pidió 8 (15 − 7). "Todo cuadra ✓".
- Los clientes ya visitados salen repetidos como pendientes (7 paradas en vez de 5).

## Buena noticia
El cierre del 31 dic, que se recibió por "cierre atrasado", ya no revive: `rec54` sí funciona. Falta que también guarde los que se reciben **normal**.

## Otra falla encontrada
**SERIO · El odómetro final viene llenado con un número equivocado.** Cierre, paso 1: nadie escribió nada y ya decía 88,855 (90 km). La app misma avisa "la ruta era de ~20 km: 70 km de más". Si el chofer no lo nota, al dueño le llega una alarma falsa.

## Ojo al arreglarlo (visto en `nube/entrada.js`, línea 45)
`onSnapshot(collection(db, path), snap => …)` está **sin** `{ includeMetadataChanges: true }`. Con esa forma, si el caché ya es igual a la nube, Firestore no manda un segundo aviso con `fromCache = false`. Si solo se espera "la primera respuesta que no sea caché", en un día sin cambios la app se quedaría esperando para siempre.

Opciones: usar `includeMetadataChanges: true` (y cuidar que no redibuje de más), o al arrancar pedir una vez los datos del servidor con `getDocsFromServer`, con un límite de tiempo por si no hay señal.
