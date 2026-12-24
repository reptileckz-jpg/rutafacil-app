# Reporte del DUEÑO, parte 8: borrar datos de prueba, descuadres y baja de vehículo

Redmi · RF Pruebas 1.0.110 · lunes 1 de marzo de 2027 (simulado) · `ultimaFalla` vacía.

## Errores

**1. "Borrar datos de prueba" regresa a la nómina a un empleado dado de baja.**
- Pasos: 1) dar de baja a un empleado y pagarle su finiquito; 2) Más > Ajustes > Respaldo y datos > Borrar datos de prueba > Sí, borrar.
- Esperado: el personal queda como estaba. Pasó: se borran su baja y su finiquito, y el Cuadre le vuelve a contar $200 diarios (el día pasa de −$1,000 a −$1,200).

**2. Después de borrar sale un urgente falso.** "Un gasto fijo pagado no salió de la caja (Renta…). Es un error de la app". El gasto fijo conserva su fecha de pago, pero el gasto ya se borró. También siguen cerrados los meses de diciembre a febrero.

**3. Un vehículo dado de baja ya no se puede recuperar.** Vehículos > Resumen > Dar de baja. El botón cambia a "Confirmar baja" en el mismo lugar, sin explicar qué pasa, y con dos toques el vehículo desaparece. No hay "Deshacer" ni lista de bajas. Con clientes y empleados sí existe "Reactivar". Captura 1063.

**4. Descuadres: lo ya cobrado sigue "Por resolver".** De 25 casos, 22 son faltantes **ya descontados del sueldo** (el mismo caso lo dice) y siguen abiertos. Solo se cierran uno por uno con "Ya apareció ✓", que no es lo que pasó. Capturas 1059 y 1060.

## Lo que confunde a un señor de 50 años

5. "Último respaldo: mié 20 ene", aunque la app guarda una copia automática cada día. Asusta sin razón.
6. Al restaurar pide confirmar el "respaldo del 2027-02-28", pero se hizo el 1 de marzo. Parece usar la hora universal; en México pasaría por la tarde.
7. Un vehículo dice "2.0 km/L esta semana" en una semana en que nadie salió.
8. A una moto le pone tanque de 80 litros y 26,400 km al año si uno no lo corrige.

## Lo que quedó bien

- **Borrar datos de prueba:** quita ventas, gastos, deudas y rutas; deja 14 clientes, 2 proveedores, el personal y los vehículos. Antes explica y hace un respaldo, y al final pide el efectivo inicial.
- **Restaurar después de borrar:** regresó todo idéntico: caja, banco, bodega, 52 gastos, 31 rutas, meses cerrados y la baja del empleado.
- **Detalle de un descuadre:** día, chofer, lo que vendió y mandó, y pistas de qué preguntar. Muy útil.

Con esto quedó probada toda la lista del dueño, menos la comisión con ventas, que necesita un chofer. Falta repetir lo que arregle el bloque 84 cuando salga su APK.
