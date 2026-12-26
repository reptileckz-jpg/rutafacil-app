# Dueño, parte 96 · sábado 14 de agosto simulado (nómina) · 1.0.132

## Confirmado: la falla GRAVE de la parte 95 solo pasa con fruta mala
Repetí los mismos pasos en un cierre **sin** cambio de fruta mala: contar 1 caja menos → "Se vendieron y la app no las guardó". Aquí sí preguntó el cliente, anotó la venta y metió todo a la bodega (5 maduras, 1 kg, 112 vacías; caja 11,156.93 → 12,156.93).
Al cambiar de día, lo que se perdió el 13 **no se corrigió solo**: tuve que ajustar 1 kg y 3 vacías a mano. Además conté la caja buena que sí había regresado.

## Fallas, de más a menos grave
1. **Contar bodega manda a la tarjeta equivocada.** Pasos: escribir un conteo con diferencia → Registrar conteo sin escoger motivo. Dice "Escoge por qué no cuadra", pero baja a "Fruta que ya no sirve", marca en rojo "Kilos de macho" y abre el teclado, junto al botón "Registrar como merma". Se puede registrar una merma falsa. Debe marcar los motivos del conteo. Captura 2100.
2. **"Todo cuadra ✓" con una caja menos.** Conté 1 de 2 cajas; la pantalla de efectivo dice "Todo cuadra ✓" y al tocar Terminar sale "Faltan 1 caja". Captura 2106.
3. **La venta que la app no guardó no da comisión,** ni escribiendo el cliente: 163.69 antes y después.
4. **Aviso de taras:** dice "Cuéntalas en Bodega → Taras", pero esa sección no aparece con ese nombre. "Ir" lleva a Existencias; el conteo está en "Comprar cajas o ajustar el conteo → Ajuste por conteo". Capturas 2102 y 2103.
5. **Personal abre con 151 pendientes arriba;** los primeros son de fotos negras, uno por foto. Hay que juntarlos.
6. **El cobro falso de 505 del viaje sigue abierto** (parte 93). Sin corregirlo a mano, el chofer habría cobrado 552.34 en vez de 1,057.34.
7. Historial: el pago sale dos veces.
8. Textos: "Faltan 1 caja", "Apartado para pedidos de hoy: 1 cajas".

## Lo que funciona
- ✅ Nómina: 6 de 6 días; el día del viaje de carga ya no sale como falta. Sueldo 1,200 + comisión 163.69 + extra 505 − faltantes 811.35 = 1,057.34. Caja 12,156.93 → 11,099.59. Exacto.
- ✅ "Agregar extra" sirve para compensar un cobro equivocado, y el recibo lo muestra.
- ✅ Al recibir el cierre del sábado ofrece pagar la semana.
- ✅ Aguinaldo: 171.43 × 15 × 361/365 = 2,543.25.
- ✅ Contar bodega con motivo "Regresó de una ruta y no se anotó": ajusta sin contar merma.
- ✅ Ajuste de vacías por conteo: 107 → 110.
- ✅ Abono de 100: la deuda bajó de 349 a 249.

ultimaFalla: ninguna.
