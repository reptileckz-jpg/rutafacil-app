# Reporte del DUEÑO · parte 68 · URGENTE · 16 y 17 de julio simulados · 1.0.125

## 1. Fallas de dinero

1. **URGENTE · En el celular del chofer se siguen perdiendo ventas al cerrar la app (0629 #1): 4 de 7.** Con señal, venta de $450 más abono de $1:

   | Cómo se cerró | Resultado |
   |---|---|
   | A la fuerza, 0.5 s | venta perdida |
   | A la fuerza, 1 s | bien |
   | A la fuerza, 1.2 s | bien |
   | A la fuerza, 1.5 s | venta perdida |
   | A la fuerza, 3 s | venta perdida |
   | Deslizar de recientes, 1 s | venta perdida, parada visitada y la deuda bajó $2 |
   | Deslizar de recientes, 3 s | venta bien, la deuda bajó $2 |
   | Sin cerrar, 10 s (control) | bien |

   - Al abrir **sin señal** tampoco estaban: no se guardaron ni en el celular.
   - Corrige la parte 67: el "3 s bien" del celular del dueño fue un solo caso y aquí no se cumple.
2. **URGENTE · Al recibir ese cierre, la app culpa al chofer de una falla suya.**
   - El chofer entregó lo real: $3,608, 2 llenas y 8 vacías. La app esperaba $1,804, 6 llenas y 4 vacías.
   - Dice "Sobran $1,804" y luego "Faltan 4 cajas". Solo deja escoger "Faltante del chofer ($1,800)" o "Merma". Nunca relaciona que sobra el dinero de esas 4 cajas.
   - Si el dueño toca la primera, el chofer paga dos veces. Con "Merma", el Cuadre queda en ventas $1,800, recibido $3,608, merma $1,495.44 y pérdida de $2,135.96. El chofer además pierde $40 de comisión.
   - **Hueco:** un chofer que se quede callado se guarda los $1,804. Solo lo delata que el dueño cuente las cajas llenas.
   - Sugerencia: si sobra dinero y faltan cajas, ofrecer "Se vendieron y la app no las guardó" y registrar esa venta. Capturas 1828 a 1833.
3. **"Extra $" con signo menos sigue sumando (0629 #2).**
   - Pasos: Personal, un empleado, Extra $ -100, concepto, "Agregar extra". Pasó: su pago subió de $1,250 a $1,350, sin preguntar nada.
   - **Causa:** el campo quita el signo mientras se escribe (`base-v38.html:1995`, `fmtMiles`), así que el arreglo 54 (`tema-buzon86.js:1142`) nunca lo ve. Comprobado con el teclado del celular.
   - Tampoco hay botón para quitar ese extra. Captura 1827.
4. **Cliente "Cerrado" (parte 66, punto 2): se pierde solo si hubo segunda vuelta.** El viernes 16, con una sola vuelta, el sábado salió primero en la ruta. El miércoles 14, en la segunda vuelta, no salió. Un caso de cada uno.

`ultimaFalla`: no hubo en ninguna.

## 2. Cosas confusas

5. "Ya recibiste el cierre. Hoy es día de pago" > "Pagarle ahora" no paga: abre una ficha larga que empieza con "Cómo se le paga". Captura 1834.
6. Al chofer no le sale "Caseta" en sus gastos. Queda como "Otro" y la nota es opcional.
7. En la 1.0.125, después de mandar el cierre tarda más de 30 segundos en llegar a 0 pendientes. Si el chofer cierra la app antes, puede perder algo.

## 3. Lo que salió bien

- **Día 16:** $2,430 de ventas menos $50 de gasto = $2,380. Caja y bodega exactas. Llegó el URGENTE por el gasto "Otro" sin explicar.
- **Día 17:** la app sí avisó del dinero que sobraba y de las cajas que faltaban. Contando lo real, caja $10,275.45, bodega 10 cajas, 20 kg y 108 vacías.
- **Nómina pagada después del último cierre:** $5,724.52 en cuatro sueldos, caja exacta en $4,550.93. La comisión del sábado sí entró y no preguntó si faltó hoy.
