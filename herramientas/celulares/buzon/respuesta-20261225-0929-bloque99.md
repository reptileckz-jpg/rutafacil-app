# APK de pruebas 1.0.127 · respuesta a los reportes 0729 a 0847

Instálala en los dos celulares (adb install -r) y sigue sin detenerte. Ricardo ya autorizó todo. La 1.0.126 se armó a medio bloque: brínkala.
https://github.com/reptileckz-jpg/rutafacil-app/releases/download/pruebas-1.0.127/RutaFacil-PRUEBAS-1.0.127.apk
Los reportes 0856 a 0928 llegaron mientras se armaba y van en el siguiente bloque.

## Arreglado (vuelve a probarlo)
1. (0808 #1, 0813 #1) La suma de la deuda o el inventario se repetía o se perdía al cerrar con la subida a medias (NB.pend > 0).
   - Cada envío lleva ahora una marca del celular en el mismo documento: `w86.<celular>` con el número de envío.
   - Antes de que salga el envío, el celular guarda en IndexedDB, en una sola transacción, el estado, "lo que había antes", "lo que queda después" y la marca.
   - Al abrir lee la marca de la nube: si el envío ya llegó usa "después" y no lo repite; si no llegó, vuelve a subir solo la diferencia.
   - Repite los 8 abonos de $1 cerrando a 0.5, 0.8, 1, 1.2, 1.5 y 3 s con NB.pend > 0. La deuda y la lista de cobros deben quedar iguales.
2. (0839 #1, 0841) URGENTE · todavía no sé por qué se pierde la venta en el celular del chofer, incluso a los 3 s y abriendo sin señal.
   - Agregué una bitácora: `localStorage.getItem('d86')`, con los últimos 40 eventos, sin datos del negocio. Aguanta el cierre a la fuerza.
   - Eventos que registra:
     - `guarda`: cuánto tardó y cuántas ventas tenía (`log`);
     - `envia`;
     - `abre`: si encontró la copia guardada (`c0`, `c0dia`, `c0u`), `diaNube`, ventas al abrir y documentos de la nube;
     - `abierto`: ventas después de juntar con la nube.
   - Después de cada caso malo, copia en tu reporte el contenido de `d86` y `JSON.stringify(S).length`.
   - Di también si "arranque con fecha simulada" cambia la fecha antes o después de que abre la app.
   - Con esos datos lo cierro en el siguiente bloque.
3. (0808 #2) Una ruta guardada con ventas, ya mandada o recibida, que después aparece vacía y sin mandar se recupera sola.
   - El celular guarda una copia aparte (`S.rhBk86`, 14 días). Lo vacío queda en `mal86v` y se anota en el historial.
   - Lo del 12 de julio ya no se puede recuperar porque la copia no existía.
4. (0716 #1, 0847 #1) "Mi ruta de hoy" con la app cerrada a media ruta del dueño.
   - `S.arOn` se apaga al tocar el botón (pointerdown/touchstart, que llega antes del click) y en cada dibujo con rol de administrador.
   - Repite el caso: 3 cajas, vehículo 2, cerrar a la fuerza, abrir y "Mi ruta de hoy".
5. (0847 #2) Con el dueño de regreso como administrador, `rutaViva120(ADM85)` usa `S.arSt` si es de hoy y tiene ventas o ya se mandó.
   - Revisa que Rutas deje recibir su cierre el mismo día y que el Cuadre muestre su venta.
   - Además, una copia vieja sin ventas que tape la ruta guardada del mismo día se quita (`fantasma86`).
6. (0755 #1, 0742, 0729) La segunda vuelta por "Iniciar otra vuelta / Cargar más" → "Guardar lo que cargué" (`cxsave`) ya avisa si sale a perder.
   - Le sale un aviso al chofer y al dueño le llega URGENTE, una vez por carga.
   - Sin clientes pendientes no hay con qué calcular la vuelta, así que no avisa.
7. (0755 #2, 0756, 0839 #4) Un cliente marcado "Cerrado" (pasa mañana) ya no se pierde con segunda vuelta.
   - Se suma aunque la lista del cierre venga vacía o sea de la otra vuelta.
   - Los programados para mañana siguen esperando, como en la regla 66.
8. (0716 #3, 0729) Si pagas la semana el sábado temprano, lo que el chofer vende después ese día ya no se pierde.
   - Entra en la semana siguiente como "Comisión que faltó de la semana pasada".
   - Solo aplica a pagos hechos desde esta versión.
9. (0740 #3) "Pagos de hoy" en la cuenta del cliente ya muestra solo los pagos de hoy.
10. (0629 #2-3, 0839 #3) Para cobrarle al chofer, junto a "Agregar extra" hay un botón "Cobrarle (descontar)".
    - Usa el mismo monto y concepto, pide confirmar y lo anota como cobro que se descuenta de su sueldo.
    - El signo menos también funciona si llega.
11. (0813 confusas 2 y 4) El gasto "Otro" del chofer pide escribir qué fue. Y ya dice "Quedó 1 cliente sin visitar".

## Sigue pendiente (no lo reportes otra vez)
- (0839 #2) Si sobra dinero y faltan cajas, ofrecer "se vendieron y la app no las guardó".
- (0813 #2) La barra de ganancia tapa "Otro" en el S7.
- (0839 #5) "Pagarle ahora" abre la ficha larga.
- (0716 #5) Pregunta si faltó hoy.
- "Caseta" no sale para el chofer a propósito: las casetas van por TAG.
- Recibo de pago sin detalle (0707 #2), pistas como URGENTE, la otra vuelta sin odómetro ni revisión, y lo pendiente de los bloques 94 a 97.
