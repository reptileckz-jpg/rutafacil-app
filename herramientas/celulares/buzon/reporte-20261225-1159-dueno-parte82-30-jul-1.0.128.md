# Reporte del DUEÑO · parte 82 · viernes 30 de julio simulado · 1.0.128 · carga nueva y transferencias

## 1. Fallas, de la más grave a la menos grave

1. **El resumen de la carga usa un precio de venta viejo.**
   - Pasos: Cargas > Registrar carga nueva > roatán, la trajo el proveedor, 600 kg, 30 cajas, $9 el kilo, transporte $600 > "Revisa y guarda".
   - Esperado: el precio de hoy, $450.
   - Pasó: "A cuánto la vendes $280.00 · ganas $25.27 (10%) · utilidad del viaje $758.20". Con $450 serían $195.27 por caja y unos $5,858. La carga se guardó con $280 (`vCaja`). Captura 1889.
2. **La pantalla siguiente da otra ganancia:** "Ganas por caja $250 (125%)", porque no resta los $54.73 de repartirla. Captura 1890.
3. **"No llegó" una transferencia solo se le puede cargar al chofer.** Dije que no llegaron $225 y quedaron como faltante suyo. No ofrece dejarlos como deuda del cliente, que pudo ser quien no pagó. Captura 1893.
4. **Transferencia del lado del chofer:** no pide foto ni folio del comprobante, y la ventana de guardar dice "Pagó $450" sin decir que fue transferencia.
5. **La trajo el proveedor y aun así pide "Falta: combustible del viaje".** Captura 1891.
6. **Celular del chofer acostado:** en Entrega, las barras fijas dejan libres 63 de 336 puntos y tapan "Cajas de roatán" y el cobro. En Cierre, el menú tapa "Atrás".
7. **Entrega empezada y app cerrada antes de guardar:** al volver sale en blanco y no avisa que se quedó a medias. No se pierde dinero ni fruta.
8. **Vacías de más:** si el cliente debe 1 y el chofer pone 4, el número regresa a 1 sin explicar por qué.
9. **Confuso al registrar la carga:**
   - En "¿Quién fue por la fruta?" el dueño sale dos veces: con su nombre y como "Yo".
   - Dice "Pago a al proveedor".
   - El resumen dice "Le debes $2,400" y no menciona los $800 de antes.
   - Descuenta 30 cajas vacías mías sin preguntar si las cajas eran del proveedor.

`ultimaFalla`: no hubo en ninguna.

## 2. Lo que funcionó

- **Carga con pago parcial:** $5,400 de fruta y $600 de transporte; pagué $3,000. La caja bajó $3,600 exactos, entraron 30 cajas verdes y la deuda total quedó en $3,200 ($2,400 más $800).
- **Pago mixto** en una entrega: $225 en efectivo y $225 por transferencia.
- **Confirmar transferencias:** el dinero no cuenta en el banco hasta decir "Sí llegó". El banco subió $450 exactos.
- **Cierre del chofer:** $675, 3 llenas, 5 kg y 3 vacías. Caja en $14,047.93; bodega 17 cajas, 15 kg y 121 vacías.
