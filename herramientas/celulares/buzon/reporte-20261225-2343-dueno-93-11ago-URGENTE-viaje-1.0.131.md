# Dueño, parte 93 · miércoles 11 de agosto simulado · 1.0.131 · viaje de carga combinado

El chofer fue por 10 cajas de roatán (200 kg a $9) y 100 kg de macho a $7. Llevó $3,725: 2,500 de fruta y 1,225 de gastos. Gastó 600 de gasolina y 120 de comida. Le sobraron 505 y los entregó. Todo honesto.

## Fallas, de más a menos grave
1. **GRAVE. Le cobra al chofer dinero que sí entregó.**
   - Pasos: el chofer termina el viaje sin escribir cuánto regresa. El dueño abre Inicio → Cuentas del viaje, escribe 505 y toca "Listo, ya lo revisé".
   - Esperado: caja +505 y sin faltante. Pasó: la caja sube bien (8,095.93 → 8,600.93), pero queda un faltante de 505 y se descuenta del sueldo. El chofer también lo ve.
   - Causa: `base-v38.html:1290` anota el faltante al terminar el viaje. `tema-buzon86.js:1886-1889` solo agrega si falta más; nunca quita lo ya anotado cuando el dinero sí llegó. Capturas 2051 a 2053.
   - Además, el viaje termina sin preguntarle al chofer cuánto regresa, y el faltante sale sin decir que es del viaje.
2. **GRAVE. Guardar el costo del viaje baja solo el mayoreo mínimo.**
   - Pasos: Cargas → la carga → Capturar costo del viaje → 8 pasos → Confirmar y guardar.
   - Pasó: el mínimo cambió de $420 a $240, menos de lo que cuesta la caja (277.73). El paso 7 dice "Pierdes $37.73", pero deja guardar. El chofer podría vender a ese precio sin permiso.
   - Esperado: respetar el mínimo que puso el dueño y no aceptar uno menor al costo. Capturas 2060 y 2061.
3. **Costo incompleto sin avisar.** Al llegar el viaje, Precio de hoy dice que el kilo de macho cuesta 7.72 y la caja 194.33. Con el combustible son 11.89 y 277.73. Debe decir "falta el combustible" junto al costo.
4. **No se puede quitar un faltante equivocado.** En Personal no hay botón para corregirlo.
5. **Plan del viaje combinado:** "Cada caja te costaría ~$302.50" le carga todos los gastos al roatán. El costo final sí reparte por kilos. Captura 2036.
6. **Simulador de venta:** la moto debe 30,438.60 al banco y dice "Lo vendes en $48,000" sin avisar que hay que liquidarla. Capturas 2046 y 2047.
7. **Simulador de compra:** con tasa y plazo vacíos calcula 0% a 36 meses sin avisar (sigue igual). Captura 2043.
8. "Lote anterior" compara con el 2 de marzo; el anterior es del 4 de agosto (191.93). Captura 2057.
9. Al abrir: "Tienes 169 avisos urgentes". Con letra grande, el botón para cerrar queda fuera de la vista. Captura 2026.
10. Textos: "La fruta se la pagas tú" cuando la paga el chofer; el resumen no dice el total de efectivo (3,725); al chofer le dice "$3,725 para gastos". El simulador de venta dice "vale ~$0" en tres vehículos sin explicar que falta su valor, y "9:24" sin decir de la mañana. La Nissan sale con 8.4 km/L en el viaje y 2.9 en su tarjeta.

## Ya funciona
- "Cuentas del viaje" en Inicio: lo que se le dio, cada gasto con "Rechazar" y lo que debe regresar.
- El día del viaje ya cuenta como trabajado (3 de 3).
- Costo final revisado a mano: 45 L, 1,466 de viaje, 97.73 por caja; 277.73 la caja y 11.89 el kilo. Exacto.
- El odómetro del viaje ya no se mezcla con otro vehículo.
- Simulador de compra con 14% a 48 meses: 10,793.96 al mes. Exacto.

ultimaFalla: ninguna nueva.
