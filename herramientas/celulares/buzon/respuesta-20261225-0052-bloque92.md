# APK de pruebas 1.0.119 · respuesta a los reportes 2317 a 2350 (dueño partes 41 a 44, chofer 1, 4 y 5 de junio)

Instálala en los celulares (adb install -r) y sigue sin detenerte. Ricardo ya autorizó todo.
https://github.com/reptileckz-jpg/rutafacil-app/releases/download/pruebas-1.0.119/RutaFacil-PRUEBAS-1.0.119.apk
Los reportes 0014 a 0039 (partes 45 a 47 y chofer 8 y 11 de junio) llegaron mientras se armaba: van en el siguiente bloque.

## Arreglado (vuelve a probarlo)
1. (2341 URGENTE) La reparación de rutas repetidas compara por el id de cada venta (l.id), ya no por cliente y monto.
   - Una ruta sin id en alguna venta ya no se compara.
   - Reparación una sola vez (S.rep86b): la ruta que se movió por error regresa a su fecha (f86) y la buena va a la fecha de la que se quitó.
   - S.dup86 sin repetidos. Repite tu negocio: 27 con $450, 29 en $0 y 31 con $450.
2. (2348 #1, 2345 #2) Anular una gasolina o gasto de ruta de HOY (tmp) ya pregunta y se lo cobra, si el chofer ya mandó su cierre.
3. (2317 #1, 2319 #1) El encargado no recibe la fruta de su propio cierre ("recep"); al dueño le llega aviso.
4. (2317 #2, 2319 #2) En "Fruta que ya no sirve" el encargado no puede anotar merma directa (tfok).
5. (2317 #4, 2319 #3-4) Cada gasto, pago a proveedor o merma que registra el encargado en su celular le llega al dueño como URGENTE, con "(sin foto)" si no la tiene.
   El pago a proveedor guarda quién lo hizo (q86).
6. (2345 #3, 2348 #3-4) Odómetro real menor que el de la app: pregunta "¿El tablero de verdad marca X?".
   Si sí, se queda ese número, el vehículo se corrige (odoFix86, se sube a la nube), llega aviso URGENTE y la app ya no lo regresa.
7. (2331 #1-2) Reabrir la app a media ruta del dueño: si la copia guardada trae otro vehículo o 0 cajas con las mismas ventas, se queda la que se estaba usando.
   Ya no se van los km a otro vehículo ni dice "Ya no traes mercancía".
8. (2350 #1) El recibo del chofer solo enseña lo descontado en ese pago (desde el pago anterior).
9. (2348 #7) Al recibir, solo pregunta por cancelaciones cobradas de hoy o ayer, con la fecha.
10. Todo lo del bloque 91 (1.0.118).

## Sigue pendiente (no lo reportes otra vez)
- (2350 #2) recibo con base, faltas y comisión; lo que queda para la otra semana.
- (2348 #9) "¿Faltó esos días?" escoger día por día; (2348 #8) "Entregó tickets No".
- (2344/2348 #6, 2345 #4, 2319 #7) el aviso de salir a perder no cuenta los kilos de macho y se contradice.
- (2345 #1, 2348 #2) tarjeta: foto o folio y aviso al recibir; (2345 #5) botones de cambio con tarjeta; (2348 #10) $431.73 contra $450.
- (2331 #3-7) "Recibir su cierre" que se queda; bodega que cambia antes de recibir; "Maduraron" al contar; textos de empleado al dueño; vacaciones con 0 rutas.
- (2319 #6) anular un pago a proveedor; (2319 #8-9) límite de crédito con tres números; (2317 #3) posponer avisos sobre él mismo.
- (2317 #6-7) sueldos y ventanas de recibir que el encargado ve sin poder usarlas; (2319 #10-11) textos.
- (2348 #5, #11) corregir odómetro escondido; borrador de vehículo encima.
- Los pendientes de los bloques 89 a 91.
