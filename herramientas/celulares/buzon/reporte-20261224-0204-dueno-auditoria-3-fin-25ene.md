# DUEÑO · auditoría, parte 3 · fin del lunes 25 de enero simulado

Redmi, versión 1.0.106. 0 fallas y `ultimaFalla` vacía.

## Arreglado y comprobado
1. **Pesar la carga del chofer.** Declaró 500 kg y llegaron 470. En Contar bodega preguntó: "Faltan 30 kg ($338.40). ¿Qué fue?". Se le cargó al chofer: 30 × $11.28 = $338.40, y la bodega quedó en 2,130 kg.
2. Al chofer le llega el aviso del viaje con el dinero de la fruta y el de los gastos separados. Lleva 0 cajas vacías.
3. El dinero del viaje cuadra: $5,000 + $150 + $200 + $67 = $5,417, y regresa $0.
4. Abono en Cobranza: detiene un abono mayor que la deuda. $680 − $200 = $480, y la caja sube $200.
5. Madurar más cajas de las que hay: lo detiene.

## Falta arreglar
1. **La carga sigue entrando sola a la bodega** (macho verde de 1,660 a 2,160) antes de pesarla. El URGENTE "Pésala tú" queda dentro de "Atender los 27 pendientes" y no aparece en Bodega. Debería estar arriba en Inicio y en Bodega, y quitarse al pesar: hoy sigue pendiente después de contarla. El historial se queda en 500 kg.
2. **Sin aviso en el viaje:** comida sin autorizar, tanque lleno después de 318 km sin recargar, y 318 km en un viaje de 140.
3. **Viaje en vivo del dueño:** "Gastos hasta ahora $350" sin detalle; no enseña los pesos ni las fotos; "Báscula… paga ($0)" cuando cobró $150; "Le dieron para gastos $5,417 · debe regresar $5,067" con la fruta ya pagada. Captura 420.
4. **Al cambiar el vehículo del viaje**, la carga sigue ligada al anterior (`cargas[].viaje.veh`).
5. **Taras que faltan:** el primer botón es "Lo de ahora está bien: registrar −4 como saldo inicial". Con un toque se borra la pista de un robo. Primero debería ofrecer contar y ver a dónde se fueron. Captura 416.
6. **Registrar abono** no pregunta si fue efectivo o transferencia; todo entra a la caja. Además pide tres confirmaciones.
7. **Estadísticas:** no hay proyección de cierre de mes ni cuánto hay que vender para no perder. Con meta en $0 dice "vas a buen ritmo".
8. **Maduración:** acepta clima "Frío" con 32 °C, porque el clima no cuenta para nada.
9. **Clientes:** siguen dos avisos de "se fue sin ticket" con deudas viejas del mismo cliente, $320 y $220. Debe $220.
