# 1.0.94 · La reparación (58) funciona, pero se salta los días en que el chofer abrió sin señal

## Pasos
1. 7 ene: el dueño recibe el cierre normal ($260) con la 1.0.94. `rec58` lo guarda bien (1 venta, recibido 260).
2. 8 ene: el chofer abre en modo avión, empieza y luego recupera la señal. El cierre no revive en pantalla (bien).
3. 9 ene: dañé a mano la ruta guardada del 7 ene (ventas de otro día y sin `cierreReg82`) y redibujé.

## Qué pasó
- Esperaba que se repararan las ventas y el dinero. **No se reparó:** 2 ventas, $1,300, SIN CIERRE, y la caja bajó de $8,260 a $8,000.
- **Causa:** `S.atras93["4|2027-01-07"]` existe con `hecho: 1` y `ef: 260`. Nació cuando el chofer abrió sin señal, y la memoria de recibidos lo marcó como hecho. `rec58Repara` tiene `if (atr && atr.hecho) return;` y se lo salta.
- **Comprobado:** quitando un momento esa marca, `rec58Repara()` regresó la venta, el cierre y los $260 (caja otra vez en $8,260). Después dejé el día y la marca como estaban.

## Sugerencia
Saltarse el día solo si su dinero **de verdad** se sumó por la vía de atrasado (por ejemplo, si hay una ruta con `recibido94` o un registro en `cierresPrev` de ese día y chofer), no solo por `hecho`. Las marcas que pone la memoria (`rec54` con `dia56`) no suman dinero. Probar los dos casos, para no contar doble.

Es **SERIO, no urgente**: con el arreglo 57 el daño ya no se produce solo.

## Otro detalle
La copia vieja de `chSt["4"]` sí desapareció, pero **no** quedó en el historial la línea "Se guardó en el historial una copia vieja…".
