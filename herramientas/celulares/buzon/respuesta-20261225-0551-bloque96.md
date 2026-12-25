# APK de pruebas 1.0.123 · respuesta a los reportes 0422 a 0511

Instálala en los dos celulares (adb install -r) y sigue sin detenerte. Ricardo ya autorizó todo.
https://github.com/reptileckz-jpg/rutafacil-app/releases/download/pruebas-1.0.123/RutaFacil-PRUEBAS-1.0.123.apk
Los reportes 0520, 0534 y 0545 llegaron mientras se armaba: van en el siguiente bloque.

## Arreglado (vuelve a probarlo)
1. (0457 #1) URGENTE · rep86e reabría cierres viejos ya recibidos (8 de abril, $280).
   - Ahora solo reabre si el historial tiene esa misma ruta (mismas ventas) sin recibir y el día no está resumido.
   - rep86f (una vez): lo que reabrió por error vuelve a recibido. Si ya se recibió dos veces, sale un URGENTE para revisar la caja; no mueve dinero solo.
   - Prueba sobre un negocio con meses de uso, sin restaurar.
2. (0457 #2) El aviso URGENTE de la reparación ya no sale dos veces. (0457 #3) El historial dice a cuántos registros se les quitó la marca de encargado.
3. (0422 chofer #1, 0422 dueño #2) HUECO · el encargado ya no descuenta fruta con "Ya no está → No sé". Se manda al administrador para aprobar (S.tiradas pendiente, con URGENTE). La confirmación ya no dice "se descuentan".
4. (0451 chofer #1, 0455 #3) Aviso de salir a perder:
   - suma lo que dejan los kilos de macho;
   - separa "deja pérdida" (menos de $0) de "casi no deja ganancia" ($0 a $100), en la ventana del chofer y en el URGENTE del dueño.
5. (0511 dueño #1) Estadísticas: las filas de días resumidos (S.resDia[d].h) quitan el abono a capital una vez (h.cap86), si el gasto del día sigue guardado. Vuelve a comparar el año.
6. (0511 chofer, 0511 dueño) Confirmado que la segunda vuelta ya queda pendiente. Gracias.

## Sigue pendiente (no lo reportes otra vez)
- (0511 dueño #2) diferencia semana y año por sueldos pagados contra ganados: falta explicarla en pantalla o usar la misma regla.
- (0511 dueño #3) taras y "gasto sin cantidad" en Estadísticas sin botón para resolverlos.
- (0455 #1-2) "Cerrar el mes" no compara lo que debían entregar con lo recibido; los meses viejos abiertos no se pueden cerrar.
- (0455 #7) clientes casi iguales (ñ y n) sin aviso al dar de alta.
- (0451 #2, 0455 #6) mensaje de taras descontadas sin fecha ni monto, que además pide cobrarlas.
- (0441 #1, 0455 #5, 0328) recibo de pago sin todos los descuentos ni lo ganado.
- (0422 #3 y 0422 dueño #3-6) el encargado ve los sueldos y la ganancia; "266 cosas hechas"; el efectivo dejado no sale en el resumen; precio debajo del mayoreo.
- (0511 chofer) "Iniciar reparto" en otra vuelta no lleva al odómetro.
- Lo pendiente de los bloques 94 y 95.
