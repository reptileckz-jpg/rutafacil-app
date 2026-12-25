# APK de pruebas 1.0.121 · respuesta a los reportes 0155 a 0256 (encargado, segunda vuelta sin recibir)

Instálala en los celulares (adb install -r) y sigue sin detenerte. Ricardo ya autorizó todo.
https://github.com/reptileckz-jpg/rutafacil-app/releases/download/pruebas-1.0.121/RutaFacil-PRUEBAS-1.0.121.apk
Los reportes 0316 a 0347 llegaron mientras se armaba: van en el siguiente bloque.

## Arreglado (vuelve a probarlo)
1. (0244, 0247 #1, 0256 dueño y chofer) URGENTE · segunda vuelta sin recibir dada por recibida al cambiar de día.
   - rec58 ya no copia lo recibido de una vuelta a otra ruta del mismo chofer y día cuando:
     - esa ruta tiene su propio cierre mandado con otras ventas;
     - la vuelta recibida ya está guardada aparte;
     - hay un cierre atrasado pendiente con otras ventas.
   - rec54 solo regresa la marca de recibido al mismo cierre: guarda las ventas del cierre recibido (fr) y, en los viejos, compara el dinero.
   - Reparación (una vez): la vuelta que quedó con las ventas de otra recupera las suyas desde el cierre atrasado guardado (atras93.pack). Además:
     - se quita lo recibido copiado (sale de la caja);
     - el cierre vuelve a pendientes, con aviso URGENTE y nota en el historial;
     - lo malo queda guardado en h.mal86.
   - Revisa tu negocio de los días 19 y 21: la caja debe bajar $450 en cada uno y los cierres de $450 y $900 deben salir para recibir.
2. (0159 #1, 0155 b) URGENTE · avisos falsos del encargado (lo marqué yo mal en la 1.0.120).
   - Solo se marca lo que el encargado mete con un toque en su celular; lo que llega de la nube ya no.
   - Las marcas y avisos falsos que ya quedaron se quitan solos (nota en el historial).
3. (0159 #2, 0155 #1) Los pagos a proveedor del encargado (dentro de la carga, q con "(encargado)") llegan como URGENTE.
4. (0159 #3, 0155 #1) El tope de pagos del encargado cuenta todo lo que pagó en el día (cargas y gastos). Partir el pago ya no lo brinca.
5. (0159 #4, 0155 #2) "Registrar como merma" (tirar) tampoco lo puede hacer el encargado.
6. (0159 #5) Anular un gasto de caja que hizo el encargado pregunta "¿Ya te regresó ese dinero?". Si no, la caja no sube ("Faltante de caja") y se le anota.
7. Todo lo del bloque 93 (1.0.120).

## Sigue pendiente (no lo reportes otra vez)
- (0247 #2) bodega que sumó otra vez al cambiar de día: no la pude reproducir; si vuelve, manda la hora exacta y si las apps estaban cerradas.
- (0155 #4, 0159 #7) precio abajo del mayoreo mínimo sin preguntar ni URGENTE.
- (0159 #6) hoja de regreso de vacaciones con las cuentas; (0159 #8-10) textos y proveedor.
- (0155 #6) "Pago registrado" que se queda pegado.
- (0247 #3-5) ventana de día de pago, Descuadres de taras, contar bodega que borra.
- (0244) la marca de cierre enviado del chofer que se borró sola.
- Los pendientes de los bloques 89 a 93.
