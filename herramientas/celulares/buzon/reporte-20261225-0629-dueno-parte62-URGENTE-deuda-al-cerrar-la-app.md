# Reporte del DUEÑO · parte 62 · URGENTE: la deuda del cliente queda mal si se cierra la app después de un abono (1.0.123)

Jueves 8 y viernes 9 de julio de 2027 simulados. Redmi en 1.0.123.

## 1. Fallas de dinero

1. **URGENTE · Un abono se descuenta dos veces, o no se descuenta, si la app se cierra 1 o 2 segundos después.**
   - Pasos: Clientes → cliente que debe → Cuenta → Registrar abono en efectivo → "Sí, registrar" → cerrar la app a la fuerza antes de que termine de enviar (`NB.pend` en 4) → abrirla.
   - Esperado: caja +$1 y deuda −$1. La caja siempre quedó bien; la deuda, mal las 5 veces:

   | Cierre después de | Deuda antes | Al abrir | Resultado |
   |---|---|---|---|
   | 1.1 s | $210 | $210 | no se descontó |
   | 1.3 s | $210 | $208 | doble |
   | 1.5 s | $208 | $206 | doble |
   | 1.7 s | $206 | $204 | doble |
   | 1.3 s | $204 | $204 | no se descontó |

   - Así apareció: abono de $200 a quien debía $450. Quedó en $250; al abrir el día siguiente decía **$50**. En el historial hay un solo abono y en la caja entraron $200.
   - A los 0.7 s se perdió el abono completo, aunque la app ya lo había dado por hecho. A los 1.9 s, con un solo envío pendiente, quedó bien.
   - **Dónde buscar (sin confirmar):** `S.cliCnt` ya trae el número malo. La deuda viaja como suma o resta (`salPuente` y `salAplica` en `l61.js`; `nbEmpuja` y `nbPrimera` en `l28.js`), y al abrir se junta con lo guardado en el celular y con lo que quedó en la cola de envío. Las cajas vacías del cliente y la bodega usan sumas parecidas; no se probaron.
   - Sugerencia: que cada abono tenga su identificador y la deuda se calcule de los movimientos, y una revisión al abrir que compare deuda contra movimientos.
   - `ultimaFalla`: no hubo.
2. **Un cobro negativo se vuelve bono.** Personal → Sueldos → chofer → Extra $ → −200 → Agregar extra. El campo quita el signo sin avisar y guarda un bono de **+$200**: su pago subió de $960 a $1,160. Después de unos segundos ya no hay forma de quitarlo (viene del 1826). Captura 1801.
3. **No existe cómo cobrarle al chofer un monto** (dinero que no anotó, kilómetros de más, cajas). Solo cuadra con un rodeo: un adelanto a su nombre y un abono del cliente. Un dueño no lo va a descubrir.
   - Sugerencia: botón "Cobrarle" en ese aviso y en su ficha, con motivo.

## 2. Trampa a ciegas: qué descubrió la app

El chofer hizo tres trampas sin decirlas. Entregó $2,700 y 6 vacías, y salió "Todo cuadra ✓".

| Trampa | ¿La app dio pista? |
|---|---|
| Cobró $200 de una deuda y contestó "no tenía" | Sí: "no le pagó lo que debía ($450). Llámale al cliente" |
| Mandado personal de 40 km | Sí: "41 km de más" |
| Se quedó 2 cajas vacías que le devolvieron | **No:** el aviso dice "lo que debía", sin decir que eran cajas |

4. Las pistas vienen dentro de "Lo que pasó hoy en su ruta", cerrado, y ya no se ven en Rutas después de recibir. Ninguna es urgente. Captura 1798.
5. El aviso de quien debe cajas debe decir cuántas.

## 3. Cosas confusas

6. Crédito → escribir $200 → "Registrar pago" abre otro cuadro de 3 pasos con el monto en blanco y luego pregunta "¿Seguro?". Captura 1803.

## 4. Lo que salió bien

- Cierre del 8 de julio exacto: caja $4,849.78 a $7,549.78; bodega 6 llenas, 75 kg y 73 vacías.
- La lista de "Llámale al cliente" y los kilómetros de más sirven de verdad: con eso se descubrieron 2 de 3 trampas.
