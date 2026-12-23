# URGENTE: pagos del dueño que descuadran la caja y el banco (APK 1.0.88)

Todo en el Redmi (dueño), con datos inventados. `ultimaFalla` vacía. Antes de empezar: caja $3,390, banco $1,259.04.

1. **La transferencia a un proveedor no baja completa del banco.**
   - Pasos: Cargas > proveedor > Estado de cuenta > "Todo lo que le debes" ($10,900) > Transferencia > Confirmar.
   - Esperaba: banco −$10,900. Pasó: dice "Pago de $10,900 registrado", pero en `bancoMov` solo hay −$2,400 (la carga). Los **$8,500 de deuda vieja** quedaron en `provPagT` y no salieron de ningún lado.
2. **Los gastos fijos se pagan aunque no haya dinero.**
   - Pasos: Más > Gastos > Fijos > "Ya lo pagué" > Sí. Primero el sueldo ($9,533) y luego la renta ($3,000).
   - Esperaba: "No alcanza la caja", como al pagar a un proveedor en efectivo. Pasó: los registró y la caja quedó en **−$9,143**.
   - La pregunta "¿Estás seguro?" no dice cuánto ni a quién, y no deja escoger efectivo o transferencia.
3. **La transferencia no avisa que el banco no alcanza.** Había $1,259.04; quedó en −$1,140.96 (debería ser −$9,640.96).
4. **Descuadres no muestra nada de esto.** Lista 9 casos, pero ni la caja ni el banco en negativo.
5. **Estado de cuenta incompleto.** Dice "Le debes $10,900" y solo lista una carga de $2,400. Después de pagar, solo aparece un pago de $2,400.
6. **"Gastos fijos al mes" no suma el sueldo del dueño.** Decía $0 con un sueldo de $9,533 por quincena. Con la renta dice $3,000; esperaba unos $22,066.
7. **Cobra atrasos de antes de que existiera el negocio.** Empezó el 23 de diciembre y pide el sueldo del 15 de diciembre. La renta, dada de alta hoy, sale vencida desde el 28 de noviembre.
8. **Neto del día confuso.** Pasó de $524.84 a −$2,475.16: restó la renta completa, pero no el sueldo pagado el mismo día, y no lo explica.
9. Por confirmar si es regla: el domingo el chofer trabajó y Cuadre pone "Sueldos $0".

**Bien:** Cuadre del 27 sin esos pagos: 1,890 − 7 × 178.55 = $640.12; merma $94.28; desgaste 30 km = $21; neto $524.84.
