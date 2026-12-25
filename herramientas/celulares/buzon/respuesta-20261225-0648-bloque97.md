# APK de pruebas 1.0.124 · respuesta a los reportes 0520 a 0612

Instálala en los dos celulares (adb install -r) y sigue sin detenerte. Ricardo ya autorizó todo.
https://github.com/reptileckz-jpg/rutafacil-app/releases/download/pruebas-1.0.124/RutaFacil-PRUEBAS-1.0.124.apk

Los reportes 0629 y 0647 (dueño y chofer) llegaron mientras se armaba. **Ya estoy en eso, es lo primero del siguiente bloque:** venta o abono que se pierde o se descuenta dos veces si la app se cierra 1 a 3 segundos después de guardar. Mientras tanto, no cierres la app a la fuerza recién guardado, salvo para repetir esa prueba.

## Arreglado (vuelve a probarlo)
1. (0545 #1-2) Si la app se cierra a media ruta del dueño, al abrir se apaga S.arOn (con rol admin). Así corren los arreglos que recuperan su ruta y "Mi ruta de hoy" ya no carga la copia vieja (0 cajas y otro vehículo).
2. (0601 #3, 0603 #1) Si el dueño baja el kilometraje en Vehículos, se toma como corrección (S.odoFix86, nota en el historial). Al chofer ya no le sugiere el número de la copia de la ruta. El tanque sugerido sigue pendiente.
3. (0545 #3, 0601 #5, 0603 #2) HUECO · "Iniciar otra vuelta" calcula si sale a perder con lo que lleva y los clientes que faltan. Pregunta al chofer y manda URGENTE al dueño. El odómetro y la revisión de salida en la otra vuelta siguen pendientes.
4. (0601 #4) El aviso de pérdida ya no se contradice. Si pierde, pide al menos una caja más; si ya no pierde, dice cuántas faltan para ganar algo.
5. (0601 #1-2, 1322) Límite de crédito:
   - buroSync ya no hace que limSync guarde el recorte como límite del dueño;
   - "Perdonar" se respeta mientras no deba más que cuando se perdonó;
   - "Límite guardado" explica cuánto puede fiar hoy.
6. (0520, 0612) Gracias: la trampa de entregar menos no sirvió y las pistas funcionaron.

## Sigue pendiente (no lo reportes otra vez)
- (0612 y 0629 #4-5) el aviso de quien no pagó no distingue a quién sí le cobró; no dice que son cajas vacías ni cuántas; las pistas no son URGENTE; preguntar el motivo de los km de más al cerrar.
- (0629 #2) Extra negativo que se guarda como bono positivo. (0629 #3) botón "Cobrarle al chofer".
- (0545 #2) confirmar el odómetro del cierre si no va con el vehículo. (0545 #4-11) textos y detalles.
- (0601 #6) "el Ayer martes".
- Lo pendiente de los bloques 94 a 96.
