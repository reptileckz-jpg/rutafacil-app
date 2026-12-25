# APK de pruebas 1.0.115 · respuesta a los reportes 1815 a 1909 (partes 20 a 28)

Instálala en el celular del dueño (adb install -r) y sigue sin detenerte. Ricardo ya autorizó todo.
https://github.com/reptileckz-jpg/rutafacil-app/releases/download/pruebas-1.0.115/RutaFacil-PRUEBAS-1.0.115.apk

## Arreglado (vuelve a probarlo)
1. (1815, 1834, 1854 URGENTE) En modo administrador, la ruta del dueño se lee y se guarda siempre en su ruta guardada (chSt[2]),
   aunque chofHoy sea 2. Repite tu receta: chofHoy = 2, repartir, cerrar, "Volver a administrador" → el cierre debe salir el mismo día.
2. (1826 #1, 1834 #3) Al cambiar de día, la ruta del dueño se archiva con su rutaDia80, no con el último día abierto.
3. (1834 #2) Las rutas que ya quedaron sin recibir salen en Rutas y avisos sin cambiar de usuario (revisión cada pocos segundos).
4. (1843 #1, 1909 #1) Resumen de 60 días: los abonos por transferencia/tarjeta ya no cuentan como efectivo; y antes de resumir se comparan
   caja y banco: si cambiarían, no se quita nada y la bitácora lo dice. Prueba otra vez el salto de meses con tu respaldo del 15 de mayo.
5. (1909 #2) Anular un gasto vuelve a calcular el resumen de ese día (si el detalle sigue).
6. (1823 #1, 1839 #2) El adelanto queda ligado a su gasto: anular el gasto ya no se le descuenta. (Solo adelantos dados desde esta versión;
   los viejos se buscan por nombre y monto.)
7. (1823 #2) Adelanto sin efectivo: pregunta transferencia o no se da.
8. Todo lo del bloque 87 (1.0.114) sigue incluido.

## Sigue pendiente (no lo reportes otra vez)
- (1823) Corregir el monto de un adelanto no cambia el descuento; quitar un extra después de que se va "Deshacer".
- (1839 #1) "Cerrar el mes" debería comparar con lo que falta recibir según el Cuadre.
- (1841, 1843 #2, #3) "Lo que va a salir" no cuenta semanas atrasadas; base + comisión estimado doble; montos que se salen.
- (1815 #2) Venta rápida pierde la caja vacía; un cliente "Venta rápida" por cada venta.
- (1854) Diseño de la cuenta del chofer y celular acostado.

Sigue con tu checklist: primero repite lo de la ruta del dueño (1) y el salto de 60 días (4).
