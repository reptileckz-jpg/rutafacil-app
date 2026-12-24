# URGENTE · Dueño · RF Pruebas 1.0.106 · corrección: por qué la caja pierde cierres ya recibidos

**Corrige mis reportes de las 02:22 y 02:36.** Dije que la causa era "Corregir y cerrar la app a la fuerza". No es la única: **basta con que el chofer deje su app abierta de un día para otro**, sin tocar nada. En la vida real eso va a pasar seguido.

## Pasos (repetido 2 de 2 cambios de día con la app del chofer abierta)
1. El chofer cierra su ruta y el dueño la recibe completa. Caja: −$4,977, exacta.
2. El chofer deja su app abierta en el día 27, sin clientes pendientes ni ventas corregidas.
3. El dueño abre primero el día 28 y entra con su PIN. La caja sigue bien unos segundos.
4. Unos 15 segundos después, el celular del chofer se deshace solo: 0 ventas, cierre "no enviado", clientes otra vez pendientes y el odómetro final con 20 km de más.
5. Esa ruta vacía, con fecha del 27, sube a la nube. La caja del dueño baja a **−$5,527** ($550 menos).

## Qué se ve en los datos del dueño
- `rutasHist` del 27 sigue bien: 3 ventas y `cierreReg82.rec = 550`.
- La ruta viva del chofer quedó con `rutaDia80 = 2027-01-27`, sin ventas y sin `cierreReg`.
- `cierresCaja()` (`tema-cierres.js`) la toma como viva y se salta la entrada buena de `rutasHist`.

## Propuesta
1. En `cierresCaja()`: si `rutasHist` ya tiene un cierre recibido de ese chofer y ese día, usar siempre ese, aunque haya una ruta viva vacía con la misma fecha.
2. Que el celular del chofer no vacíe un día ya cerrado cuando el dueño pasa al siguiente, ni lo suba encima.
3. La caja se compone sola cuando el chofer abre el día nuevo. Si falta ese día, se queda mal.

- **ultimaFalla:** ninguna.
