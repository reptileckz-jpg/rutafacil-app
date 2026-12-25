# Reporte del DUEÑO · parte 31 · comisión con ventas y segunda vuelta (1.0.114)

Martes 18 de mayo de 2027 simulado, con dos celulares: el dueño recibe y el S7 reparte dos veces el mismo día. "Letra más grande".

## Errores, del más grave al menos grave

1. **"Iniciar otra vuelta" cuenta la misma caja dos veces y se la cobra al chofer.**
   - Pasos: recibir el primer cierre → chofer: "Iniciar otra vuelta" → registrar 1 caja → el paso 6 sale vacío y vuelve a preguntar cuántas cargas → poner 1 → salir.
   - Esperado: sale con 1 caja. Pasó: "Sales con 2 cajas (ya traías 1)"; la bodega bajó 2 y físicamente salió 1.
   - Al recibir 0 llenas: "Falta 1 caja. ¿Qué fue? Faltante del chofer ($280) / Merma". Se le cobraron $280 por una caja que nunca existió, y la bodega quedó con 1 menos de las reales. Capturas 1431, 1438 y 1439.
   - **Causa:** `tema-buzon81.js`, punto 10, suma lo que ya va en el camión a lo que se escribe en "Antes de salir", pero esa pantalla no dice que ya trae fruta y el chofer repite el mismo número.
   - Sugerencia: si ya trae fruta, mostrar "Ya llevas 1 caja. ¿Subes más?" con 0 puesto. Al recibir, agregar "Error de conteo: nunca salió", que regrese la caja a bodega.
2. **No avisa que la salida deja pérdida.**
   - Pasos: caja a $280 de venta y $373.86 de costo; el S7 sale con 5 cajas y 40 kg, y luego con 1 caja.
   - Pasó: ningún aviso en ninguno de los dos celulares, ni autorización.
   - Causa: sin confirmar. Lo que se ve en `viaje160()`: devuelve vacío si no quedan clientes pendientes o si ya hay una venta. Tampoco cuenta los kilos de macho.
   - Sigue pendiente la autorización ya decidida (reporte 0842).
3. **Anular un adelanto regresa el dinero, pero se le sigue descontando al empleado.** $4,000 con $3,510 en caja dejó −$490 sin aviso; al anularlo la caja volvió a $3,510, pero su pago siguió en $0 en lugar de $500. Capturas 1418 a 1420. Hay un arreglo ya subido y sin armar: falta saber si también corrige los adelantos que se anularon antes.
4. **Al recibir dice "Todo cuadra ✓" aunque falte fruta.** Con 0 llenas de 1 y el efectivo completo, dice "Todo cuadra ✓ · Terminar", y después "Faltan 1 caja". Sí la detecta, pero se contradice. Ese paso (`l50.js`, `x.p===3`) solo compara el efectivo. Capturas 1436 y 1438.
5. **"Te alcanzan hasta el 3 de febrero de 2028"** (Cargas). Son 224 cajas, 219 verdes de hace más de 70 días, sin ningún aviso de que se echan a perder. Las maduras pasadas sí avisan. Capturas 1429 y 1430.

## Confuso para el dueño

6. **La resta del cierre no se entiende:** ventas $1,480, crédito "−$0", gastos −$60, debe entregar $960. Falta el renglón "Con tarjeta −$460" (captura 1422).
7. **"Entregó sus tickets · No"** parece un botón para contestar que no, y al tocarlo cambia a "✓ Sí". Mejor dos botones, Sí y No (capturas 1423 y 1424).
8. **"¿Seguro que NO llegó el pago de $441.32?"**, pero anota $460. Decir los dos: "$460 ($441.32 ya sin comisión)".
9. El chofer conserva la comisión de la venta que no se cobró. Decidir si debe ser así.
10. **Cargas:** el botón "Faltan 71" tapa "8 pendientes" (captura 1429). **Inicio:** "quitar" mide 45 × 28, muy chico. **Gastos:** siguen 21 renglones salidos.

## Probado y bien

- **Comisión con ventas:** 4 cajas × $10 + 20 kg × $1 = $60, igual en los dos celulares; con la segunda vuelta, $70.
- **Tarjeta falsa:** el chofer cobró $460 en efectivo y anotó tarjeta. "No llegó" le carga los $460 completos y cancela la comisión del banco. Antes cargaba menos.
- **Dos cierres el mismo día:** caja $3,510 → $4,470 → $4,750. El segundo no tocó el primero y los gastos no cambiaron.
- **Cuadre:** venta $1,760, fruta −$338.54, gastos −$60, desgaste −$4, sueldos −$900, comisión −$70 = −$1,372.54, exacto.
- **Diseño con letra grande:** sin textos salidos en Clientes, Vehículos, Estadísticas, Mi sueldo, Bienes, Personal, Rutas, Bodega y el detalle del cierre.

Sigue abierto lo de las partes 28 a 30.
