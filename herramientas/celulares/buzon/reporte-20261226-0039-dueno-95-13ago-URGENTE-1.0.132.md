# Dueño, parte 95 · viernes 13 de agosto simulado · 1.0.132 · URGENTE

## 1. GRAVE: si hubo cambio de fruta mala, el conteo de cajas del cierre no se guarda
**Pasos:** el chofer cambia 1 caja mala a un cliente y manda su cierre (1 llena, 1 kg, 3 vacías, 1 mala, efectivo 1,668). Dueño: Recibir → "No, llegó diferente" → 0 llenas → Siguiente → Terminar → "Faltan 1 caja de roatán. ¿Qué fue?" → "Se vendieron y la app no las guardó".
**Esperaba:** que preguntara el cliente, anotara la venta y metiera a la bodega 3 vacías y 1 kg.
**Pasó:** la ventana se cerró sin mensaje. No quedó venta, faltante ni merma. La bodega siguió en 7 maduras, 0 kg y 107 vacías (debían ser 7, 1 y 110). El dinero sí entró: caja 9,488.93 → 11,156.93. Rutas dice "✓ cierre recibido" y no encontré botón para volver a contar.
**Causa (leída en el código):** `tema-buzon66.js:30` crea `S.recep` al anotar la fruta mala. Después `l12.js:43` (`recfal`) solo aplica el conteo si `!S.recep`, así que no hace nada. Quedan `porContar=true` y `regPend()=false`. Por el código, lo mismo pasaría con "Faltante del chofer" y "Merma"; solo probé la tercera opción.
**Arreglo sugerido:** guardar `fm66` en otro lugar, o revisar si `S.recep` ya trae el conteo (R, M, V). `recAplicar` también reemplaza `S.recep` completo: hay que conservar `fm66`. Revisar también el camino "Sí, llegó todo eso" cuando hay fruta mala. Capturas 2093 a 2097.

## 2. "Compra en 30 días" nunca baja
`c.c30` solo suma (`base-v38.html:3416`). Comparado con las rutas guardadas: 39,878 contra 16,398; 25,892 contra 11,836; 13,192 contra 4,502; y un cliente sin ninguna venta guardada, 8,260 contra 0. Se usa en "Mayoreo en revisión", en el orden de clientes y en la baja automática de mayoreo (`l20.js:35`), que por el código nunca se dispararía. Estadísticas sí lo recalcula. Debe salir de las ventas de los últimos 30 días.

## 3. Bloquea el mayoreo aunque el dueño lo autorizó
Un cliente quedó "en revisión" por 2 mayoreos "a mano" en 10 días, pero los dos tenían permiso del dueño. `l19.js:39` no distingue.

## 4. La tarjeta para desbloquear está escondida
"Mayoreo en revisión" se quita de Inicio (`tema-pantallas.js:159`) y solo sale al fondo de Clientes → Cobranza. Otro cliente llevaba bloqueado desde el 5 de agosto. Al desbloquear, el aviso URGENTE no se borra. Captura 2089.

## 5. Gasto con foto negra: siguen llegando DOS urgentes (punto 4 del bloque 104)
"Subió una foto negra en la revisión del vehículo (…, gch)" y "Revisa el gasto… $120". El primero además se equivoca: la foto es del gasto. Lo mismo con la foto del cambio de fruta ("…, cambio"). Captura 2087.

## 6. Detalles al recibir
- El botón "−" pasa de 1 a casilla vacía, no a 0.
- "El efectivo cuadra · revisa las vacías" no dice que falta una caja; se sabe hasta tocar Terminar.
- "Entregó sus 1 ticket" (debe ser "su ticket").

## Lo que ya funciona
- ✅ 6 Mayoreo autorizado: ya no sale el aviso "mayoreo a mano".
- ✅ 7 Al recibir: "Pídele 1 caja vacía de venta rápida".
- ✅ Al dueño ya se le pide contar las cajas con fruta mala, y van a merma (277.73).
- ✅ Efectivo: 1,788 de ventas menos 120 de gasto = 1,668. Exacto.
- ✅ Maduración: el lote de 10 pasó a maduras (3 → 13).

ultimaFalla: ninguna.
