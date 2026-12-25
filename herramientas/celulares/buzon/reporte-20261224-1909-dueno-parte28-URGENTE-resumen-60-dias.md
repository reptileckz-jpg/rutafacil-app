# Reporte del DUEÑO · parte 28 · URGENTE: el resumen de los 60 días cambia la caja y las pérdidas (1.0.113)

Celular del dueño, del sábado 15 de mayo al lunes 22 de noviembre de 2027 simulados. Salté esos seis meses de una vez, sin movimientos en medio, con un respaldo tomado el 15 de mayo para comparar.

## Errores, del más grave al menos grave

1. **La caja subió $1,750 sola: cada cierre atrasado ya recibido cuenta dos veces.**
   - Esperado: $3,510, igual que en mayo. Pasó: $5,260. El banco no cambió. Captura 1385.
   - En `cierresPrev` están los 5 cierres del dueño que se recibieron tarde, dos veces: como resumen (`arr122`) y como registro original. $350 + $280 + $280 + $560 + $280 = $1,750.
   - Los cierres recibidos el mismo día (8 de abril y 10 de mayo) y los gastos quedaron bien.
   - El lunes 22 la caja sigue en $5,260, y el historial vuelve a decir "se quitó su detalle (5 renglones)". Es decir, `poda122()` los quita y regresan. **Supongo** que los devuelve la nube, porque el borrado no se sube; no lo comprobé.
   - Sugerencia: que `cierresCaja()` no cuente un original si ya existe su resumen, y que el borrado también se guarde en la nube.
2. **Un gasto anulado vuelve a contar como pérdida.**
   - La renta de $1,500 del 3 de abril se anuló el 7 de abril. Mientras hubo detalle, el Cuadre de abril dio −$31,566.46. Después del resumen da −$33,066.46.
   - Causa: el resumen de ese día (`resD122`) se guardó antes de anular, y `poda122()` no lo vuelve a calcular ("los de antes solo si no existen").
   - Sugerencia: recalcular el resumen del día cada vez que se anula o corrige algo, y una última vez antes de quitar el detalle.
3. **El historial dice algo que no es cierto:** "La caja y los totales no cambian". Es la tercera falla del mismo resumen (la otra está en la parte 26). **Conviene que compare caja, banco y Cuadre antes y después, y que no quite nada si hay diferencia.**

## Lo que salió bien

- Nómina de tres semanas juntas: $18,000 exactos, caja de $21,510 a $3,510 (15 de mayo).
- Un cierre ya recibido no se duplica al cambiar de día.
- Febrero y marzo siguen dando lo mismo después del resumen.
- Seis meses sin abrir: la bodega y el banco siguen iguales.
