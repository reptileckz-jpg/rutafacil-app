# Reporte del DUEÑO · parte 20 · URGENTE: se pierde la ruta completa del dueño (1.0.113)

Celular del dueño, lunes 12 y martes 13 de abril de 2027 simulados.

## Errores, del más grave al menos grave

1. **El dueño reparte, cierra, toca "Volver a administrador" y sus ventas desaparecen de las cuentas.**
   - Pasos: dueño sale a repartir con 3 cajas → venta rápida de 1 caja ($280) → entrega de 1 caja a su cliente ($280) → cierre con $560 → "Volver a administrador".
   - Esperado: "mandó su cierre, debe entregar $560", como salió el jueves 8.
   - Pasó: no aparece en Inicio ni en Rutas. Cuadre del día: vendido $0, por recibir $0. La caja sigue en $410, pero la bodega sí bajó las 2 cajas vendidas.
   - Cerrar y abrir la app el mismo día no lo arregla. El martes 13 tampoco: no está en los cierres atrasados ni en `rutasHist`. Capturas 1329 a 1332.
   - **Los datos existen:** `S.chSt[2]` tiene `rutaDia80` 2027-04-12, `cierre.sent` true, `cierre.res.efectivo` 560 y sus 2 ventas.
   - Lo que se ve en el código: `S.chofHoy` se queda en 2 en modo administrador. `nbRGet(id,k)` (`l28.js:43`), cuando el id es `chofHoy`, lee el estado vivo (`S.cierre`, `S.rutaDia80`) en vez de `chSt[2]`. El estado vivo está vacío y con fecha 2027-04-10, así que `cierresHoy()` y `rutasDia120()` salen vacíos.
   - No sé por qué el jueves 8 sí funcionó. Diferencias: el lunes hubo una venta rápida, y el sábado 10 se abrió la app sin ruta.
   - **Importante:** que el arreglo también rescate las rutas que ya quedaron así, antes de que otra salida las pise.
   - Es distinto de la falla de la parte 17 (cerrar la app sin tocar "Volver a administrador").
2. **En la venta rápida se pierde la caja vacía.**
   - Pasos: vender 1 caja y poner 0 vacías devueltas.
   - Pasó: la pantalla dice "Cajas vacías que quedaría debiendo: 1" y al confirmar "Seguiría debiendo: 1 caja", pero la nota dice "Cajas vacías que debe: 0" y la ficha también queda en 0. Nadie la cobra. Capturas 1327 y 1328.
   - Propuesta: cobrar la caja vacía en ese momento, o pedir nombre para que quede a deber.

## Diseño

- Los botones − y + de la entrega siguen chicos (38 × 38) para usarlos en la calle.
- Cada venta rápida deja otro cliente llamado "Venta rápida"; ya hay dos.

## Lo que salió bien

- Venta rápida: el cambio de $300 salió exacto ($20).
- El cierre sumó bien antes de perderse: $560, 1 caja llena y 1 vacía de regreso.
