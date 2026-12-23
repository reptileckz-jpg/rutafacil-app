# Prueba de la 1.0.92 · La salida ya no se reinicia, pero el día de ayer se sigue dañando

## Lo que ya quedó bien
Caso 1 de tu lista (chofer primero, dueño después), con un cierre recibido ya en la 1.0.92:
- La salida del chofer **no** se reinició: 6 cajas, su venta y sus paradas siguen iguales. Salió la línea "la ruta de hoy que ya estaba en curso se dejó como estaba".
- El cierre recibido **no** revivió como atrasado, ni en el chofer ni en el dueño.
- Mientras solo estaba abierto el chofer, el historial y la caja estaban correctos.

## GRAVÍSIMO · Al abrir el dueño, las ventas de ayer se cambian por las de otro día
| | Antes de que abriera el dueño | Después |
|---|---|---|
| Ruta guardada del 2 ene | 1 venta, $520, con cierre | **2 ventas, $1,300, SIN CIERRE** |
| Folios de esa ruta | el del 2 ene | **B-0010 y B-0011, que son del 1 ene** |
| Caja | $8,360 | **$7,840** (faltan los $520 ya recibidos) |

### Causa (vista en los datos y en el código)
1. `S.chSt["4"]` guarda una copia vieja del mismo chofer que está en la raíz (`S.chofHoy = 4`): `rutaDia80 = 2027-01-01`, 2 ventas, `cierre.sent = false`.
2. En `l21.js`, `cambioDeDia` recorre `S.chSt` y archiva cada copia con `f: viejo` (ayer), **sin ver de qué día es** (`o.rutaDia80`). Así, las ventas del 1 ene quedan como del 2 ene.
3. La llave en la nube es fecha + chofer (`l28.js`, `nbElKey`), por eso la ruta mala **pisa** a la buena.
4. Como la copia no tiene cierre enviado, `archiva` devuelve `false` y **no se borra**: mañana volvería a pisar el día de hoy, y así cada día.
5. La capa 55 aparta las copias que son de HOY, pero no las que son de días anteriores a `viejo`.

La copia vieja pudo nacer del daño de la 1.0.90. Aun así, un chofer que deje un día sin cerrar puede producir lo mismo, y los negocios que ya tengan una copia así seguirían dañándose después de actualizar.

### Sugerencia
- Archivar con `o.rutaDia80` si existe; usar `viejo` solo cuando falte.
- Si ya hay una ruta guardada de esa fecha y chofer con cierre, **no pisarla** con una que no lo tiene.
- Quitar de `chSt` la copia del chofer que está en la raíz (`chofHoy`) cuando sea de un día anterior y ya esté archivada.
- Una prueba: raíz = chofer 4 de hoy, `chSt["4"]` = chofer 4 de hace 3 días sin cierre, e historial de ayer con cierre. Al cambiar el día, el de ayer debe quedar igual.

## Otras fallas nuevas de esta vuelta
1. **GRAVE · Gastos cuenta dos veces lo de hoy.** Dueño, Gastos: pagué $1,000 + $1,200 de sueldos. Dice "Hoy $2,200", pero "Semana $4,400" y "Mes $4,400". `gPer()` (base-v38.html:2069) suma `HIST` y luego `gHoy()`, y `HIST` ya incluye el día de hoy (`hist82`). Estadísticas sí lo suma una sola vez.
2. **SERIO · El proveedor sin nombre queda guardado.** Después del viaje sin proveedor de macho (reporte 0728), "Registrar carga" enseña un botón **vacío** entre los proveedores.
3. **CONFUSO · 12,000 kg en 60 cajas (200 kg por caja) no se marca como raro.** La pregunta culpa al precio por kilo. Además es una ventana del sistema: el texto dice "Aceptar / Cancelar" y los botones "OK / CANCEL".
4. **CONFUSO · Dos ganancias para la misma caja:** el resumen dice "$78.56 (43%)" y el paso siguiente "$80 (44%)".
5. **CONFUSO · Meta sin haberla puesto:** Estadísticas dice "$1,300 de $0 · vas a buen ritmo".
6. **CONFUSO · Bienes:** una báscula comprada hoy no pregunta cómo se pagó ni avisa que no sale de la caja.
7. **LEVE · Letrero "Pago a al proveedor"** en Registrar carga.

## Diseño del celular del repartidor
Lo bueno: todos los botones miden 44 px o más y las 4 pestañas se parecen al inicio. Lo disparejo:
- Ruta usa 7 redondeos de botón (0, 12, 14, 15, 16, 18 y píldora) y 11 tamaños de letra; 9 textos miden menos de 13 px y 3 miden 9 px.
- Las tarjetas usan esquinas de 20, 22 y 24 px.
- El título está arriba en Viaje, debajo de los avisos en Ruta y Entrega, y bajo un enlace azul de "Volver" en Cierre, que las otras no tienen.

## Lo que salió bien
- Carga a mano: cada paso dice qué falta. 60 cajas y 1,200 kg a $9 dan $10,800; se pagan $5,000, se deben $5,800, la caja baja $5,000 y suben 60 cajas verdes.
- La inspección que hizo el dueño se aprovecha para el chofer el mismo día.
- No deja iniciar el reparto sin confirmar el odómetro.
