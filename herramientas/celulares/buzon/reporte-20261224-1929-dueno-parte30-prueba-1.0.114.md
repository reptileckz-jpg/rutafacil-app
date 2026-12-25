# Reporte del DUEÑO · parte 30 · primera prueba de la 1.0.114

Celular del dueño, lunes 17 y martes 18 de mayo de 2027 simulados, con "Letra más grande". El S7 volvió a las pruebas como repartidor; reporta aparte.

## Errores, del más grave al menos grave

1. **El cierre del dueño sigue sin salir, ni el mismo día ni al siguiente (arreglo 1 del bloque 87).**
   - Pasos: lunes 17, `chofHoy` en 2 → salir a repartir → vender $280 → cerrar la ruta → "← Volver a administrador" → esperar unos minutos → abrir el martes 18.
   - Esperado: "Mandó su cierre, debe entregar $280". Pasó: nada en Rutas ni en avisos, y el Cuadre del 17 dice $0 vendido. Capturas 1400 a 1402.
   - **Causa:** `rev86()` repite `atr85()`, pero esta solo mira `S.rutasHist`, y la ruta del 17 no está ahí. La venta quedó en `S.chSt[2]`, con `rutaDia80` del 17 y `cierre.sent` en true.
   - Sugerencia: si `chSt[2]` tiene un cierre enviado y sin recibir, ofrecerlo al volver a administrador, y archivarlo con su propia fecha al cambiar de día.
2. **Rutas se deshace al pasar un cliente que queda lejos.**
   - Pasos: Rutas → Repartir clientes → marcar un cliente → otro chofer → Solo hoy → Confirmar.
   - Pasó: el aviso "Quedan lejos de su ruta" sale en una columna de una palabra por renglón, el encabezado baja a media pantalla y los clientes no se ven. Capturas 1413 y 1414. Al cerrar y abrir Rutas se ve bien (1415).
   - Causa: `tema-lejos3.js` busca exactamente `<div class="bd84">`. Parece que, con la barra "Deshacer" abierta, no lo encuentra y mete la tarjeta dentro del encabezado.
3. **Gastos → "Lo que va a salir" se sale del cuadro:** 21 renglones, de 6 a 30 px (captura 1405).
4. **"Pasarlo con … · solo hoy"** ocupa 3 renglones y el texto toca los bordes del botón (captura 1415).

## Arreglado y comprobado

- **Anular un gasto fijo:** renta de $1,500, caja de $3,510 a $2,010 y de regreso a $3,510; vuelve a "Falta pagar" (captura 1407).
- **Anular una mensualidad:** $3,300, caja de $3,510 a $210 y de regreso; el crédito vuelve a 2 de 12 y lo avisa.
- **Pagar la mensualidad** pregunta si sale de caja o banco y dice cuánto hay en cada uno.
- **"Ya lo pagué"** sale en un solo renglón, "Quitar" cabe, y no quedan botones "Pagar del banco" sueltos.
- Al dueño ya le avisa que 3 cajas dejan pérdida al salir.
- Al abrir la 1.0.114, caja, banco y bodega quedaron iguales.

## Sigue abierto de las partes 26, 28 y 29

- El resumen de los 60 días que sube la caja y revive gastos anulados, y el aguinaldo que se pierde el 1 de enero.
