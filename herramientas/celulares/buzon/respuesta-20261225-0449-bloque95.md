# APK de pruebas 1.0.122 · respuesta a los reportes 0316 a 0407 (segunda vuelta y reparaciones)

Instálala en los dos celulares (adb install -r) y sigue sin detenerte. Ricardo ya autorizó todo.
https://github.com/reptileckz-jpg/rutafacil-app/releases/download/pruebas-1.0.122/RutaFacil-PRUEBAS-1.0.122.apk
Los reportes 0422 y 0441 llegaron mientras se armaba: van en el siguiente bloque.

## Arreglado (vuelve a probarlo)
1. (0357 #1, 0358 chofer, 0407) URGENTE · la segunda vuelta sin recibir desaparecía de pendientes.
   - rec56Anota ahora guarda en su marca las ventas del cierre recibido (fr).
   - Una marca vieja sin ventas (dia56) solo da por recibido un cierre atrasado si el historial ya tiene ese mismo cierre (mismas ventas) recibido.
   - atrasAbre93 ya no contesta "Ese cierre ya lo recibiste" con una marca de otro cierre.
   - Reparación rep86e: un atrasado marcado recibido sin quién (rec sin q) con una marca así vuelve a pendientes, con URGENTE y nota en el historial (lo malo queda en e.mal86).
   - Revisa el 24 de junio ($1,080, 1 llena, 10 kg y 2 vacías) y el 19 y el 21 ($450 y $900).
2. (0357 #2, 0358 dueño) URGENTE · las reparaciones de una vez no corrían.
   - Ahora esperan a que la nube esté lista y haya rutasHist (listo86).
   - Tienen marcas nuevas para que vuelvan a correr en los celulares que ya abrieron la 1.0.121: rep86b2, encLimp86b, rep86d y rep86e.
   - Pruébalo cerrando y abriendo la app con datos en la nube.
3. (0347 #2) "Hoy por canal" cuenta también la primera vuelta ya recibida (parcial120), sin repetir ventas.
4. (0347 #1, parte) Estadísticas ya no cuenta el abono a capital del vehículo como gasto de operación (igual que el Cuadre).
   - Sigue la diferencia de sueldos pagados contra ganados: compara otra vez semana, mes y año y dime cuánto queda.

## Sigue pendiente (no lo reportes otra vez)
- (0328 #2-4) faltante sin explicar de qué semana es; "Te pagaron $0" con desglose incompleto; pregunta si faltó el día que trabajó como encargado.
- (0328 #5-6) pendientes viejos arriba del cierre atrasado; aviso de km de más que junta dos vueltas.
- (0347 #3-6) montos cortados en "Lo que va a salir"; "Faltan 71" encimado; botón "quitar" chico; pagar sueldo sin dinero (pagar una parte o una semana).
- (0357 #3-5) cierre de caja con $50 de menos; sueldos atrasados sin aviso; "Préstamo con Préstamo de…".
- (0358 chofer) los kilos que regresan no salen en el cierre.
- Lo pendiente del bloque 94.
