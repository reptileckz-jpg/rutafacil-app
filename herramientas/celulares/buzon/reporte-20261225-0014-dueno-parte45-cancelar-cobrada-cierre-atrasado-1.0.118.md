# Reporte del DUEÑO · parte 45 · Cierre atrasado, cobrar y cancelar, otra vuelta (los dos en 1.0.118)

Lunes 7 y martes 8 de junio de 2027 simulados.

## (a) Huecos que el repartidor pudo aprovechar

1. **La gasolina falsa anulada el mismo día sigue sin cobrarse** (parte 44 #1, repetida con los dos celulares en 1.0.118).
   - Anotó $200 pagados con lo cobrado; el dueño recibió el cierre y anuló el gasto. No preguntó ni anotó faltante (captura 1630). El gasto trae `tmp: 1`.
2. **Si repite la misma trampa, al dueño no le llega aviso nuevo.**
   - Pasos: el 28 de mayo cobró $450, canceló con motivo "ya no la quiso" y salió el URGENTE. El 8 de junio hizo lo mismo con la misma clienta, monto y motivo.
   - Esperado: otro URGENTE, del 8 de junio.
   - Pasó: en `S.avPrecio` solo queda uno, el de mayo. El texto es idéntico (tema-buzon86.js:340).
   - Pasa igual con "salió con 2 cajas: la vuelta sale con pérdida (−$128.56)" del 1 y del 8 de junio.
   - **Causa probable:** los avisos iguales se juntan al sincronizar los celulares.
   - **Sugerencia:** ponerles fecha y hora. Hoy ningún aviso dice de qué día es.

## (b) Errores y cosas confusas para el dueño

3. Después de contestar que no devolvió los $450, la recepción dice "Todo cuadra ✓ Recibiste $0".
4. En Pendientes hay 146 renglones. "Macho maduro ya se pasó de tiempo" sale 7 veces.
5. El chofer ve "Te pagaron $0 · 4 faltas", pero no su sueldo base, cuánto quitan las faltas ni la comisión. También le enseña un descuento de $335.56 que ya se había cobrado el 29 de mayo.
6. En la otra vuelta, "Revisa antes de salir" dice 0 cajas, sin "ya traías 2".

## Aclaración de la parte 43 #2

Probé el riesgo de `firma86` en el rescate. El dueño vendió lo mismo a la misma clienta y no recibió su cierre. **No se perdió:** el camino normal lo guardó y salió como urgente en Inicio. El riesgo queda solo para cuando falle ese camino, que no pude provocar. La fecha cambiada (parte 43 #1) sigue abierta.

## Probado y bien en la 1.0.118

- **Cierre atrasado:** recibido al día siguiente. La caja pasó de $4,148.06 a $4,598.06, la bodega no cambió y la venta quedó en el lunes 7.
- **Cobrar y cancelar:** al recibir pregunta si devolvió el dinero; al decir que no, anotó $450. No lo repite en la segunda vuelta, y "Tenía producto" ya no lo tapa.
- **Segunda vuelta:** $700 exactos, caja en $5,298.06 y bodega en 2 cajas, 100 kg y 34 vacías. La vacía que faltó se le cargó ($35).
- **Pendientes:** los 141 avisos distintos aparecen; ya no esconde ninguno.
- **Odómetro:** ya corregido, el chofer salió sin problema.
