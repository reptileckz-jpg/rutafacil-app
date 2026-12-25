# Reporte del DUEÑO · parte 84 · lunes 2 de agosto simulado · 1.0.129 · cerrar el mes y ventas sin señal

## 1. Fallas, de la más grave a la menos grave

1. **La renta atrasada de varios meses se borra al pagar un mes.**
   - Pasos: la renta es de $1,500 cada día 21 y el último pago fue el 3 de abril. El 2 de agosto, Gastos > Fijos > "Ya lo pagué".
   - Esperado: que diga cuántos meses se deben (abril, mayo, junio y julio) y pregunte cuál se paga.
   - Pasó: solo decía "Falta pagar · tocaba mié 21 jul". Al pagar una vez, ya no debe nada (`S.fijos[0].pag` pasó de 2027-04-03 a 2027-08-02). Lo mismo se ve en luz, teléfono y planes. Capturas 1904 a 1906.
2. **Venta rápida sin regresar la vacía: el aviso no llega (bloque 101, punto 4).**
   - El chofer vendió 1 caja en venta rápida y no recibió la vacía.
   - Ni en su celular ni en el del dueño se creó `S.vacRap86`, y no hay aviso al recibir.
   - Causa probable: `tema-buzon86.js:1619` revisa con `setTimeout(…, 0)` si el registro ya creció, pero "Guardar" primero abre su ventana de confirmación. Todavía no crece y se sale.
3. **Sin señal, cerrar al instante todavía pierde la venta (2 de 2).** El cierre terminó entre 0.6 y 0.7 s después de guardar. La nota `j86` no traía la venta nueva, así que no había qué recuperar.
4. **"Cerrar el mes" deja meses olvidados.** Solo ofrece el mes anterior. Cerré julio, y abril, mayo y junio se quedaron abiertos sin aviso y sin botón para cerrarlos.
5. **El paso 1 de cerrar el mes dice "✓ No hay cierres sin recibir ni sueldos atrasados"**, pero no menciona los 5 gastos fijos sin pagar. Captura 1900.
6. **Confuso:** al tocar "Cerrar el mes", la pregunta "¿Seguro?" sale en una franja que tapa el mismo botón. Parece que no pasó nada.

`ultimaFalla`: no hubo en ninguna.

## 2. Arreglado y comprobado (bloque 101, punto 1)

- **Ventas sin señal cerrando la app a la fuerza:** a 0.5, 0.8 y 1 s se guardaron las 3. Al volver la señal subieron una sola vez. Antes se perdían.

## 3. Lo que cuadró

- **Cierre de julio:** total de gastos $30,285.07, exacto. La caja, las ventas y el neto no cambiaron. Un gasto de julio ya no se puede editar y la app explica qué hacer.
- **Cierre del chofer:** $2,705, 3 llenas y 5 vacías. Con "Se vendieron y la app no las guardó" no se le cobró nada. Caja $11,952.93; bodega 9 cajas, 15 kg y 128 vacías.

## 4. No se pudo probar

- "Cancelar" en el aviso de pérdida (punto 3): con 5 cajas ya no avisa. Se repite mañana con menos.
