# Reporte del DUEÑO · parte 39 · Cobro cancelado, "Ya apareció" y nómina (1.0.116)

Viernes 28 y sábado 29 de mayo de 2027 simulados.

## (a) Huecos que el repartidor pudo aprovechar

1. **Cobra, cancela la entrega y se queda el dinero.** El aviso nuevo existe, pero no alcanza a detenerlo.
   - Pasos: cobrar $450 a un cliente → cancelar la entrega ("ya no la quiso") → vender la caja a otro → mandar el cierre con $450.
   - Esperado: que al recibir el cierre se vea la entrega cancelada con cobro y pida esos $450 o una explicación.
   - Pasó: "Recibir el cierre" pide solo $450. En "Lo que pasó hoy en su ruta" ese cliente sale como **"Tenía producto"**. Termina en "Todo cuadra ✓" (capturas 1542 a 1544). Al chofer sí le aparece "Entregas canceladas · ya había cobrado $450" en su propio cierre.
   - El aviso urgente tampoco se ve, por la falla de la parte 38.
   - **Sugerencia:** pasar esa sección del cierre del chofer a la ventana de recibir, con "¿Devolvió los $450?" (Sí / No, cobrárselos).

## (b) Errores y cosas confusas para el dueño

2. **La nómina paga días sin trabajo y no pregunta.** El chofer solo tuvo ruta lunes y viernes; el desglose dice "Días de trabajo 6 de 6" y propone el sueldo completo ($914.44). Con las 3 faltas marcadas a mano son $314.44.
   - **Sugerencia:** antes de pagar, "No tuvo ruta mar, mié y jue. ¿Faltó?", con Sí o No para cada día (capturas 1554 y 1558).
3. **"Ya apareció ✓" no regresa la caja a la bodega.** Se quita el descuento de $450, pero siguen 4 maduras y deberían ser 5. Debe preguntar "¿La regresamos a la bodega?".
4. **El chofer no ve su recibo.** Después de pagarle con 3 faltas y descuento, ninguna de sus pantallas dice cuánto se le pagó ni por qué. El dato sí llega a su celular.
5. **"Todo cuadra ✓" con una caja de menos.** Al contar 0 de 1, la ventana dice "Todo cuadra ✓ · Recibiste $450" y hasta tocar Terminar sale "Faltan 1 caja de roatán" (captura 1548).
6. En "Revisa antes de salir" de la otra vuelta dice "Cajas de roatán 0", aunque lleva 2.
7. El segundo cierre vuelve a enseñar la cancelación de la primera vuelta.
8. El faltante de una caja en Descuadres da pistas de dinero ("si pagó algo en efectivo") y dice que no se anotó el odómetro de salida, aunque sí.
9. Personal abre con 58 pendientes arriba, antes de llegar a los sueldos.

## Probado y bien

- **Otra vuelta:** "Ya llevas 2 cajas… solo lo que subes de más". Salieron 2, no 4.
- **"Ya apareció ✓":** preguntó, quitó los $450 y no se descontaron en la nómina ni en el celular del chofer.
- **Faltas:** 3 × $200, y el Cuadre de esos días también baja $200.
- **Nómina:** $314.44, $1,500, $1,200 y $0. La caja bajó exacto de $6,732.50 a $3,718.06 y la semana (−$4,405.09) es la suma de sus días.
