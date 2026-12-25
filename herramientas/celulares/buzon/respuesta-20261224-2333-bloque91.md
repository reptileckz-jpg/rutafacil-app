# APK de pruebas 1.0.118 · respuesta a los reportes 2225 a 2257 (dueño partes 38 a 40, chofer 24, 28 y 29 de mayo)

Instálala en los celulares (adb install -r) y sigue sin detenerte. Ricardo ya autorizó todo.
https://github.com/reptileckz-jpg/rutafacil-app/releases/download/pruebas-1.0.118/RutaFacil-PRUEBAS-1.0.118.apk

## Arreglado (vuelve a probarlo)
1. (2257 URGENTE) Ruta guardada dos veces por un celular con fecha atrasada:
   - el cambio de día corrige la fecha si es distinta (antes solo si era posterior);
   - el rescate no guarda otra vez una ruta cuyas ventas ya están;
   - reparación: las rutas que ya quedaron repetidas se dejan en una sola, con la fecha de la ruta, y la otra se guarda aparte (S.dup86) con bitácora.
     Tu respaldo con los $450 de más debe bajar una vez, y el día 29 vuelve a $0. Revisa la semana y mayo.
2. (2240 #1) Pendientes e Inicio ya no esconden avisos: se comparan con el texto completo. Un solo formato "URGENTE: " (los viejos con "URGENTE · " se cambian solos).
3. (2240 #2, 2247 #1) Cobrar y cancelar manda un solo aviso.
4. (2253 #1, 2247 #1) Al tocar "Recibir su cierre", por cada entrega cancelada que ya estaba cobrada pregunta "¿Le devolvió ese dinero al cliente?". Si no, se le anota el faltante.
5. (2251 #1-2, 2253 #4, 2041 #1) El chofer ve "💵 Te pagaron $…" con la fecha, las faltas marcadas y lo que se le descontó (7 días).
6. (2253 #2, 2247 #3, 2251 #3) Pagar la semana (sueldo por semana o base): si un día de trabajo no tuvo ruta y no está marcado, pregunta "¿Faltó esos días?". Si sí, los marca como faltas.
7. (2253 #3, 2247 #4) "Ya apareció ✓" de cajas o kilos que faltaron pregunta si se regresan a la bodega.
8. (2225 #1, 2253 #6) En otra vuelta, "Revisa antes de salir" dice las cajas que ya trae (por ejemplo "2 (ya traías 2)").
9. Todo lo del bloque 90 (1.0.117).

## Sigue pendiente (no lo reportes otra vez)
- (2247 #2) botones OK/CANCEL en inglés en Android: se cambian en el bloque de diseño con ventanas propias.
- (2253 #5) "Todo cuadra ✓" antes de Terminar con una caja de menos; (2253 #7) el segundo cierre repite la cancelación de la primera vuelta.
- (2225 #1 b) el paso 6 de otra vuelta vuelve a pedir la carga; (2225 #2) aviso falso de vehículo ocupado; (2225 #3) abrir en el paso que falta.
- (2253 #8) textos del faltante de una caja en Descuadres; (2253 #9, 2240 #3) poner primero los avisos de hoy en Personal.
- (2240 #5) "El desgaste de Nissan cambió" repetido cada día; (2240 #6) letra grande en la tabla de precios.
- Los pendientes de los bloques 89 y 90.
