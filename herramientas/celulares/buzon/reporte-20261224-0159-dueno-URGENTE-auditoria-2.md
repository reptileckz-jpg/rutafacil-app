# URGENTE del DUEÑO · auditoría, parte 2 · lunes 25 de enero simulado

Redmi, versión 1.0.106. 0 fallas y `ultimaFalla` vacía. Todo se hizo con toques en la app. Es continuación de la parte 1.

## (a) Graves de dinero y fruta
1. **Pagar un gasto fijo sin dinero en caja duplica la deuda con el dueño.**
   - Pasos: Más → Gastos → Fijos → "Ya lo pagué" (luz, $850) con la caja negativa → "Dinero del dueño (el negocio se lo debe)" → Sí.
   - Vuelve a preguntar lo mismo y cada vez anota otra deuda. Al terminar, `S.aportes` tiene 2 de $850: **$1,700 por un recibo de $850**. Con la renta del 21 pasó igual: 3 de $1,500, **$4,500 por $1,500**.
   - La caja sube de más: de −$10,077 a −$9,227, y debió quedar igual. Capturas 412 y 413.
2. **"Iniciar otra vuelta" hace desaparecer fruta.** Pide la carga dos veces y la segunda pisa a la primera. La bodega bajó 1 caja y 15 kg; en reparto quedaron 0 cajas y 5 kg.
   - Al recibir, la pantalla dice "Cargó más en bodega 1 caja · 10 kg" y a la vez "Debe regresar 0 cajas, 5 kg". Resultado: "**Todo cuadra ✓. Dale $120 de la caja**".
   - El chofer se quedó 1 caja, 10 kg y $120 de gastos inventados, sin faltante. Al dueño no le avisa que empezó otra vuelta. Capturas 396 a 399.
3. **El finiquito no resta el aguinaldo adelantado.** Le adelanté $600 y el finiquito siguió en $708.55; debía ser $108.55. `finiq118` mira `agui118` y no los pagos en partes (`aguiP36`). Captura 392.
4. **Un empleado nuevo pierde los días de su primera semana.** Entró el viernes 22; el lunes 25 la app paga "del dom 24 al sáb 30". Faltan viernes y sábado ($500). En `periodo118`, sin `pagoHasta118`, empieza en el domingo de esta semana. Captura 385.
5. **"Mi sueldo" sugiere $9,533 por quincena a un negocio que va perdiendo.** El Cuadre del mes dice −$9,222 y la caja está en negativo, pero usa la ganancia que el dueño escribió a mano. Con menos de 6 días de venta debería avisar que los números reales van en pérdida. Captura 414.
6. **La falla de seguridad que reporta el chofer se borra.** Reportó una llanta con el alambre de fuera y luego la cambió a "Bien". En Inicio quedó "Falla en la inspección… reporta:" **vacío**, con "Liberar vehículo" como primer botón. Al darle otro vehículo, el camión no quedó fuera de servicio. Captura 394.

## (b) Números que llevan a decidir mal
1. **Simulador de viaje:** la cuenta es exacta, pero usa "1.7 km/L (real)", que incluye la gasolina inventada por los choferes. La ficha del vehículo dice 6.8. Cobra $1,960 de combustible en vez de unos $482. Conviene no usar cargas marcadas como sospechosas.
2. **Simulador de viaje, paso 10:** con caja negativa y $0 de efectivo dice "Baja el efectivo" y no deja seguir. Además sugiere $30,140 para un viaje de $18,820: suma la deuda vieja y $1,500 fijos por proveedor sin explicarlo (`svSug`, `l54.js:18`). Captura 407.
3. **Cargas:** "se venden ~1 caja al día" y, más abajo, "vendes ~4 al día". Bodega dice 5. Captura 400.
4. **Armar viaje:** sugiere $417 de gastos para el camión y $1,347 para la Nissan, en el mismo viaje. Sin rendimiento registrado cuenta $0 de diésel y no avisa.
5. **Cambiar el vehículo de un viaje** conserva el DEF y el odómetro del camión anterior, y no recalcula el efectivo.
6. **Comisión:** se paga también por una transferencia marcada como "No llegó".
7. **Cierre de la vuelta 2:** Gastos $4,820; los del chofer fueron $120.

## (c) Sueldos: confuso o injusto
1. La falta de "Hoy no vino" se queda aunque el chofer salga, venda y cierre.
2. Descuenta el 100 % del sueldo por faltantes, sin tope ni aviso. Conviene revisar con un contador el límite legal.
3. Pregunta "¿Pagarle $0? Sale del efectivo en caja" y no dice que le descontó $1,200.
4. Al chofer no le llega nada: ni el pago, ni el descuento, ni lo que todavía debe.
5. "Faltantes de efectivo" mezcla cajas y dinero, sin decir de qué día.
6. El adelanto de aguinaldo deja la caja en negativo sin preguntar; los gastos fijos sí preguntan.
7. Aguinaldo, baja y finiquito usan una ventana con "CANCEL / OK" en inglés.
8. Recibir: "se le descuenta de su pago", y no se le descontó.

## (d) Comprobado con cuenta aparte: correcto
- Sueldo semanal, por día, base más comisión por caja y kilo ($230), y comisión por porcentaje ($235).
- Aguinaldo, lo ganado a la fecha y los días de vacaciones por antigüedad.
- Finiquito sin adelantos. Descuento de faltantes y lo que pasa a la siguiente semana.
- Simulador de viaje combinado: compra, venta con merma, costo por caja y ganancia. No mueve dinero.
- Gastos fijos al mes. Viaje de solo macho con 0 cajas vacías y dinero de fruta separado.
- Falla que impide salir: llega como URGENTE y se puede dar otro vehículo.
