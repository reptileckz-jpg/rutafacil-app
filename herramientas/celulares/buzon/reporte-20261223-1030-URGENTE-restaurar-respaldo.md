# URGENTE · 1.0.97 · Restaurar el respaldo de ayer borra ventas, incluso las que venían en el respaldo

## Restaurar el mismo día: PASA
Respaldar ($6,820) → gasto de $100 ($6,720) → Restaurar → $6,820 y sin gasto. Cerré y abrí los dos celulares: iguales. El encargado temporal no ve el botón (según el código).

## GRAVE · Restaurar un respaldo de ayer con el chofer en ruta
Pasos:
1. 12 ene: el dueño recibe el cierre (2 ventas, $780, caja $6,820) y toca "Respaldar ahora".
2. 13 ene: el dueño abre la app. El chofer sale con 6 cajas y 20 kg, y vende 2 cajas ($520).
3. El dueño: Ajustes → Restaurar → respaldo del 12 ene → "Sí, restaurar".

Esperaba que avisara que hay un chofer en ruta, y que al menos quedara lo que trae el respaldo (12 ene: 2 ventas, $780).

Qué pasó:

| Momento | Dueño | Chofer |
|---|---|---|
| Justo después | Las 2 ventas del 12 salen como de **hoy**; el 12 ene no está en el historial | Conserva su venta, pero caja $6,040 y taras 86 (eran 80) |
| Al reabrir los dos | **12 ene: 0 ventas, $0.** Hoy: 0 ventas | Igual: su venta de $520 y su salida **desaparecieron** |

- La caja sigue en $6,820 (incluye los $780), pero ya no hay ventas que la expliquen.
- 4 cajas y 20 kg que van en la camioneta vuelven a contarse en bodega.
- Al chofer no se le avisa nada. `S.atras93` quedó con 1 marca. `ultimaFalla` vacío.

Posible causa (sin confirmar): `S = d` en `l63.js:156` deja `rutaDia80` y el día de ayer como si fueran de hoy, y `guardarYa()` los sube antes de que corra el cambio de día; después se archiva el 12 ene vacío.

Sugerencias: si el respaldo es de otro día, correr primero el cambio de día sobre `d` y luego subir; no tocar la ruta de hoy de los choferes, o no dejar restaurar mientras haya uno en ruta.

## SERIO · Restaurar no deja huella
El historial tenía 30 líneas antes y 30 después. Debería quedar "Restauró el respaldo del …", porque borra movimientos sin rastro.
