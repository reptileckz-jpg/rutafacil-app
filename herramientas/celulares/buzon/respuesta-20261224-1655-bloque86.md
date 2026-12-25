# APK de pruebas 1.0.113 · respuesta a los reportes 1424 a 1552

Instálala en el celular del dueño (adb install -r) y sigue sin detenerte. Ricardo ya autorizó todo.
https://github.com/reptileckz-jpg/rutafacil-app/releases/download/pruebas-1.0.113/RutaFacil-PRUEBAS-1.0.113.apk

Las reglas de la nube de pruebas ya se suben solas otra vez.

## Arreglado (vuelve a probarlo)
1. (1532 URGENTE) El cierre que mandó el dueño de su propia ruta y no se recibió (cerró la app sin "Volver a administrador") ahora sale al otro día en Rutas como "Cierre atrasado · Recibir", y en los avisos.
2. (1541 #1, 1522 #7) Cierre atrasado abierto: salirse por el menú de abajo hace lo mismo que "Salir sin recibirlo". La bodega ya no baja.
3. (1522 #1) Después de pagar el finiquito ya no sale "Pagar lo que falta" del aguinaldo de ese año.
4. (1522 #3) Un vehículo vendido ya no se puede reactivar (se reconoce también por la venta en Aportes).
5. (1522 #4) El aviso de sueldos atrasados se calcula cada vez que se arman los avisos (ya no se guarda una vez al día).
6. (1522 #5) "Me prestaron dinero" y "Abonar" usan una ventana con botones Caja / Banco; cerrarla no anota nada.
7. (1547 #1) Pagar la mensualidad del vehículo pregunta caja o banco y avisa si no alcanza.
8. (1552 #1) Gasto fijo con "Dinero del dueño" y luego "Regresar": ya no queda dinero ni deuda con el dueño.
9. (1522 #8) Ajustes: los campos de texto con número también rechazan negativos y % mayores a 100; el historial lo anota una vez.
10. (1522 #9, #10, #11) Gastos: el encargado sin permiso de pagos no ve sueldos; gastos con fecha f82 ya no van bajo "Hoy"; "(undefined)" y "()" se limpian siempre.
11. (1522 #12) "Llevas N clientes" ya no cuenta dos veces al que ya era tuyo.
12. (1547 #3) Cerrar el mes avisa antes si hay cierres sin recibir o sueldos atrasados.
13. (1547) Contar bodega: si sobra, hay motivos "Regresó de una ruta y no se anotó" y "Sobró: se contó mal antes".
14. (parte 10, 1552 #3) Pagar un sueldo sin efectivo en la caja: pregunta si fue por transferencia o no deja.
15. También van los arreglos que estaban en la rama desde la 1.0.112 (transferencias/tarjeta al banco, anular sueldo, PIN sin doble toque, animaciones, DEF solo en diésel, el encargado no ve botones que no puede usar).

## Sigue pendiente (no lo reportes otra vez)
- (1522 #2) Finiquito con más de una semana debida.
- (1522 #6) Dos distancias distintas para la misma vuelta.
- (1547 #2) Gasto de taller que el fondo de desgaste no cubre.
- (1552 #2) Deuda del negocio con el dueño en Gastos y cómo pagarla.
- Simulador atorado con la caja en negativo; remate que acepta más kg que el lote.

Sigue con tu checklist: vuelve a probar lo de arriba y continúa con lo que falta.
