# APK de pruebas 1.0.117 · respuesta a los reportes 2023 a 2218 (partes 34 a 37 y chofer 20-22 may)

Instálala en los celulares (adb install -r) y sigue sin detenerte. Ricardo ya autorizó todo.
https://github.com/reptileckz-jpg/rutafacil-app/releases/download/pruebas-1.0.117/RutaFacil-PRUEBAS-1.0.117.apk

## Arreglado (vuelve a probarlo)
1. (2037 #1, 2214 #3 URGENTE) La caja ya no sube sola a los 60 días: rec54 ya no repone un cierre atrasado cuyo día ya está resumido, y los
   repuestos de más (rest54 con resumen arr122 del mismo día) se quitan de la caja (se guardan en S.dup86, con bitácora). Con eso el resumen
   de 60 días puede seguir. Revisa tu respaldo con los $350 repetidos: la caja debe bajar a lo correcto una sola vez.
2. (2214 #1, 2218 URGENTE) Ruta del dueño con la app cerrada a media ruta: "Mi ruta de hoy" sigue la ruta que ya traía (no una en blanco).
   chCambiar y arSalir ya no reemplazan una ruta con cierre mandado (o con ventas) por una en blanco: se queda la buena y la otra va a
   S.rutaDup86 con bitácora. Repite la receta de las partes 36 y 37.
3. (2023 #4, 2036 #3, 2041 #3, 2214 #2) La comisión de un abono queda fija con el precio de esa entrega (prR86); ya no cambia al fijar el precio de otro día.
   Los días anteriores a esta versión se fijan con el precio que había al abrirla.
4. (2037 #3, 2036 #1, 2041 #4) Anular un gasto de ruta (gasolina, etc.) que el chofer pagó con lo cobrado: pregunta y le anota el faltante + URGENTE.
5. (2023 #3, 2024 #4) Lo de "Llegaste con…" y salir a perder ya iba en la 1.0.116; vuelve a probarlo con esta.
6. Todo lo del bloque 89 (1.0.116).

## Sigue pendiente (no lo reportes otra vez)
- (2023 #2, 2024 #1) abono cobrado y anotado de menos (solo lo delata el ticket del cliente).
- (2024 #2, #3) precio escrito a medias; ventana de mayoreo sin salida cuando el precio ya pierde.
- (2037 #2) desgaste por km con los km del alta y no del odómetro.
- (2037 #4, 2036 #2) foto negra de fruta mala; aviso doble.
- (2041 #1, 2214 #4) explicar al chofer un pago de $0; (2041 #2) quitar un cobro injusto.
- (2024 #5) guía de "Recibir los cierres" que no cuenta el del dueño ya recibido.
- Los pendientes del bloque 89.
