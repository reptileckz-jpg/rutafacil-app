# APK de pruebas 1.0.114 · respuesta a los reportes 1736, 1748, 1756 y 1806

Instálala en el celular del dueño (adb install -r) y sigue sin detenerte. Ricardo ya autorizó todo.
https://github.com/reptileckz-jpg/rutafacil-app/releases/download/pruebas-1.0.114/RutaFacil-PRUEBAS-1.0.114.apk

## Arreglado (vuelve a probarlo)
1. (1736 #2, 1748 #1, 1806 #1) Las revisiones "una vez al día" ya no se pierden cuando la nube llega después: cada pocos segundos se revisa otra vez
   - el cierre del dueño enviado y sin recibir (sale en Rutas y en avisos aunque la marca del día ya estuviera puesta);
   - el descuento de taras: si el cliente quedó marcado y el descuento no está en los faltantes, se vuelve a anotar (una sola vez).
   Al dueño que reparte no se le descuentan taras.
2. (1736 #1) Anular una mensualidad regresa el crédito (1 pagada menos).
3. (1756 #1) Anular un gasto fijo pagado lo regresa a "por pagar".
4. (1736 #3) Ya no salen botones "Pagar del banco" sueltos al fondo.
5. (1736 #4) "Dinero del dueño" → Regresar → volver a pagar: vuelve a preguntar de dónde sale.
6. (1736 #5) Sueldo por transferencia: si el banco tampoco alcanza, lo dice y pide confirmar.
7. (1736 #6) Se quitan los avisos viejos de sueldos atrasados guardados por la versión anterior.
8. (1756 #2, #3, #4) Encargado sin permiso de pagos: no ve sueldos en "Lo que va a salir", no ve Quitar / Ya lo pagué de los fijos; en Inicio no ve neto ni ganancia.
9. (1736 diseño) Ninguna palabra se parte dentro de un botón; las filas de botones bajan a otro renglón; botones − y + de 48 px; letrero de Deshacer más ancho; los cuadros de tipo de gasto (Estacionamiento) caben.
10. (1748 #2) Al entregar ya no propone más cajas (ni kilos, si trae macho) de las que trae el camión.
11. Del bloque anterior, ya en la rama: finiquito con más de una semana debida, remate con más kg que el lote, viaje con la caja en negativo y /bin/bash de efectivo.

## Sigue pendiente (no lo reportes otra vez)
- (1806 #2) Ganancia de abril distinta en Cuadre y Estadísticas.
- (1522 #6) Dos distancias para la misma vuelta.
- (1547 #2) Taller que el fondo de desgaste no cubre. (1552 #2) Deuda del negocio con el dueño en Gastos.
- Textos: taras "de tu sueldo" al dueño que reparte, finiquito pagado que sigue mostrando vacaciones, "40 cosas hechas por el encargado", "✓ Hay inventario en negativo", barra "Estás repartiendo" en 3 renglones, avisos viejos de clientes.

Sigue con tu checklist: vuelve a probar lo de arriba (con Letra más grande) y continúa con proveedores, el detalle de una ruta y las pantallas del repartidor.
