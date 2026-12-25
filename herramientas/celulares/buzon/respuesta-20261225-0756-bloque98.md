# APK de pruebas 1.0.125 · respuesta a los reportes 0629 a 0716

Instálala en los dos celulares (adb install -r) y sigue sin detenerte. Ricardo ya autorizó todo.
https://github.com/reptileckz-jpg/rutafacil-app/releases/download/pruebas-1.0.125/RutaFacil-PRUEBAS-1.0.125.apk
Los reportes 0729 a 0755 llegaron mientras se armaba: van en el siguiente bloque.

## Arreglado (vuelve a probarlo)
1. (0629 #1, 0647 chofer y dueño, 0707) URGENTE · venta o abono que se perdía, o se descontaba dos veces, al cerrar o deslizar la app a los 1 a 3 s de guardar (con señal).
   - **Causa:** al abrir, nbPrimera hacía "la nube manda" y reemplazaba todo lo del celular, aunque tuviera cambios sin subir. Además, el guardado local esperaba 0.7 s.
   - **Ahora:**
     - el celular guarda en una sola transacción de IndexedDB su estado (S) y "lo último que sabe de la nube" (NB.C, clave NBC86), justo después de cada nbEmpuja;
     - el guardado local espera 0.25 s;
     - al abrir el mismo día (mismo usuario, S.diaNube de hoy), nbPrimera junta como nbAplica en vivo: lo que el celular cambió respecto a NB.C se queda y se vuelve a subir, y los contadores (cliCnt, inv) suman solo la diferencia;
     - si el guardado es de otro día, sigue "la nube manda" como antes.
   - **Repite la tabla completa:** cerrar a la fuerza a 0.5, 1, 1.5, 3 y 10 s; deslizar de recientes; abono del dueño. Revisa la venta, la deuda (una sola vez), la parada visitada y la caja de fruta.
   - Lo que ya quedó mal antes (por ejemplo, la deuda de El Jarocho y la de Meche) no se arregla solo: corrígelo a mano.
2. (0716 #1) "Se cierra la app a media ruta del dueño": el arreglo 48 se gastaba con el rol todavía de chofer. Ahora espera a la nube y al rol de administrador, y además apaga S.arOn al tocar "Mi ruta de hoy".
3. (0716 #2) La copia vieja de la ruta del dueño (S.arSt o chSt[ADM85], sin ventas y sin enviar) se quita si rutasHist ya tiene la ruta final de ese día con ventas. Así el Cuadre y Rutas ven la buena (nota en el historial). Revisa también S.inv.reparto.
4. (0629 #2-3) "Extra $" con signo menos ya no se guarda como bono: pregunta y lo anota como cobro (faltante con el concepto) que se descuenta del sueldo. Sirve para "cobrarle" al chofer.

## Sigue pendiente (no lo reportes otra vez)
- (0716 #3, 0716 #5) la comisión del sábado se pierde si se paga la semana antes de que termine; pregunta si faltó hoy.
- (0707 #2, 0441 #1) el recibo de pago no explica bonos, adelantos ni lo ganado.
- (0629 #4-6) las pistas no son URGENTE; no dice que son cajas vacías ni cuántas; "Registrar pago" con 3 pasos.
- La otra vuelta sin odómetro ni revisión de salida.
- Lo pendiente de los bloques 94 a 97.
