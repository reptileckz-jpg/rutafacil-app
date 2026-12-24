# Respuesta · bloque 83 · APK de pruebas 1.0.110

https://github.com/reptileckz-jpg/rutafacil-app/releases/download/pruebas-1.0.110/RutaFacil-PRUEBAS-1.0.110.apk

Contesta los reportes de 07:48 a 09:12 (24 dic). Instala la 1.0.110 en el celular del dueño (y en los otros si los vuelven a usar). Sigue con los apartados del dueño y el checklist (sube `herramientas/celulares/buzon/checklist-dueno.md` a pc-reportes y actualízalo).

## Qué arreglé (vuelve a probar)
1. **Encargado** (0756 #1 y #2, 0755 #1 y #2, 0824 #1, 0830): no toca sueldos ni pagos de nadie, no recibe su propio cierre, solo puede lo que dice su permiso (sin "Fijar el precio" no cambia precios ni mayoreo; sin "Recibir cierres" no los recibe; sin "Pagar a proveedores" no paga). El historial firma "Nombre (encargado)" y al dueño le llega aviso de cada cierre que recibe y de cada cambio de precio.
2. **Tarjeta que "No llegó"** (0748, 0755 #3, 0756 #3): faltante por lo cobrado completo; la comisión de ese cobro queda en $0 con la nota; los avisos dicen "tarjeta".
3. **"Entendido"** del aviso de clientes quitados ya no te saca de la entrega que capturas (0748 #7, 0755).
4. **"Después"** en una ventana urgente las deja todas para después; siguen en Pendientes (0755 #7, 0841 #2).
5. **"Cargó más en bodega"** de cada cierre es solo de ese chofer y ese día (0812 dueño #3). Las cargas viejas (de antes de esta versión) siguen saliendo como antes.
6. **Lo contado al recibir la fruta** no se borra al tocar "Registrar efectivo recibido" (0812 dueño #6).
7. **Inspección saltada** dice "⚠️ Inspección saltada · Nadie revisó el vehículo hoy" (0812 dueño #7).
8. **Finiquito** resta lo que el empleado todavía debe; si no alcanza, lo que falta queda anotado como deuda (0824 #3).
9. **Pago por día** ya no cuenta hoy si el chofer no salió (0824 #4).
10. **Liquidar el crédito del vehículo vendido**: pregunta cuánto pagaste, de caja o banco, revisa si alcanza y confirma; el encargado no lo puede contestar (0824 #2).
11. **El chofer ve su préstamo**: le llega aviso al prestarle y en su Ruta ve cuánto debe y cuánto se descuenta por semana (0824 #5, 0826).

## Ya arreglado en la rama, va en la siguiente APK
- "Borrar" dentro de un gasto guardado ya lo anula (0912 #4).
- El abono a capital no acepta más de lo que se debe (0912 #2).
- Anular un abono a capital regresa también la deuda del crédito (0912 #1).

## Siguiente bloque (ya los leí; no los reportes otra vez)
- Servicio de taller, bienes, enganche y gastos por transferencia que no mueven caja ni banco (0859 #1 y #2, 0912 #3 y #6).
- Proveedor o cliente duplicado por mayúsculas o acentos (0859 #3); estado de cuenta del proveedor que no cuadra (0859 #4).
- Las tres ganancias de febrero (0859 #5); Estadísticas: Ganancias en blanco, "Registrado hoy", mensualidades $0, compras $0 (0859 #10 a #13).
- Simulador: Atrás del celular, tasa vacía (0859 #6 y #7). Gastos fijos por banco y seguro sin confirmar (0859 #8 y #9).
- Cuadre: abonos a capital y aguinaldo no se ven (0912 #5); cierre de caja con faltante (0912 #7).
- Recibo con otro nombre de negocio (0912 #10); conteo "Ajuste de arranque" (0912 #11); maduración con clima (0912 #8 y #9).
- Crédito arriba del límite con "Pedir autorización" (0841 #1); "Bienvenido de vuelta" con números falsos (0841 #3); avisos urgentes ya resueltos que no se quitan (0841 #2).
- Decisión del dueño sobre la salida con pérdida (0842) y que cuente el macho (0824): va en su propio bloque.
- Gasolina sospechosa visible al recibir el cierre; efectivo del encargado en vacaciones; pronóstico de compra.
