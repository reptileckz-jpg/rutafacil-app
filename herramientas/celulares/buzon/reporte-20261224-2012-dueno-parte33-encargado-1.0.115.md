# Reporte del DUEÑO · parte 33 · encargado con un solo permiso y cierre con trampa (1.0.115)

Miércoles 19 de mayo de 2027 simulado, los dos celulares con la 1.0.115. El dueño "se fue de vacaciones" y dejó al chofer como encargado, solo con "Recibir los cierres".

## (a) Huecos que el repartidor pudo aprovechar

1. **Corregir un gasto de ruta lo descuenta dos veces de la caja.**
   - Pasos: Gastos → estacionamiento de $60 del 18, ya recibido en el cierre → cambiar a $61 → regresarlo a $60.
   - Esperado: la caja no cambia. Pasó: bajó de $4,750 a $4,690 y el gasto pasó del 18 al 19 (Cuadre del 18: gastos de $60 a $0; el 19: de $0 a $60).
   - **Causa:** el registro tenía `caja:false` y fecha del 18. "Gasto corregido" (`S.gastos[gs.i]=rec`) lo reemplaza completo y pierde esos datos. Hay que conservar lo que no se editó.
2. **Hace pasar una caja por merma.** Bodega → Contar bodega → 1 madura menos → "Se echó a perder". La bodega bajó de 2 a 1 y se anotaron $373.86 de pérdida. Podría llevarse fruta así.
3. **Cambia el crédito de un cliente:** límite de $1,000 a $5,000, y "siempre lleva mayoreo", sin tener "Autorizar fiados" ni "Fijar el precio".
4. **Resuelve su propio faltante** con "Ya apareció ✓". El descuento sigue, pero el caso sale de "Por resolver".
5. **Ve datos privados:** sueldos con montos en Gastos → Anulados, préstamos, y costo y ganancia por caja.
6. **El dueño no se entera.** De los puntos 2, 3 y 4 no llegó ningún aviso; solo están en el historial. El del gasto salió en "Lo que pasó hoy". Al volver dice "74 cosas hechas por el encargado", sin decir cuáles (captura 1474).
   - Sugerencia: al volver, enseñar primero lo que movió dinero, fruta, precios o crédito.
7. **Cobrar $420, cancelar y decir que la caja regresa:** si el dueño cuenta, falta 1 caja y se cargan los $420. Si toca "Sí, llegó todo eso", no se entera. El cierre lista "me equivoqué de cliente (ya había cobrado $420)" y dos minutos después "Cerrado" de la misma clienta, sin resaltarlo. La caja vacía que recogió no aparece (capturas 1461 y 1463).

## (b) Errores y cosas confusas para el dueño

8. **La merma falsa no se corrige:** al contar otra vez y encontrar la caja, la bodega sube, pero los $373.86 siguen como pérdida (captura 1475).
9. **Descuadres:** el caso del 19 enseña los números del 18 (3 entregas, $1,480).
10. **Avisos en vacaciones:** se escogió "Te llega: solo lo urgente", pero Inicio dice "Tus avisos urgentes le llegan" al encargado. Si el encargado es el chofer, recibe los avisos sobre él mismo (captura 1473).
11. **Repartir clientes:** a la clienta cancelada y "Cerrado" le pone "✓ Ya se le entregó" (captura 1462).

## Probado y bien

- **El encargado no pudo:** cambiar el precio, anular el gasto, tocar gastos fijos, darse adelantos, entrar a Personal, reabrir su cierre ni ver el neto.
- **"Me voy de vacaciones":** 6 pasos claros, un botón por permiso y resumen antes de confirmar. "Ya regresé" quita los permisos.
- **Comisión:** la venta fiada no cuenta hasta que se cobre.
- **Cuadre del 19 antes del encargado:** $420 fiados, fruta $46.14, desgaste −$3, sueldos −$900 = −$856.86, exacto.
- El S7 se actualizó con los mismos números.

Sigue el jueves 20: el dueño y el chofer reparten el mismo día.
