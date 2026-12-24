# Dueño · revisión por apartados, parte 1 · 1.0.109

Ganancias, Estadísticas, alta de clientes, proveedores, gastos fijos, bienes, papeles y taller. Probado con toques en el Redmi, 6 de febrero simulado.

## Errores, de lo más grave a lo menos grave

1. **El servicio del vehículo no sale de la caja.** Vehículos → Freightliner → Taller → Registrar servicio → Llantas, $14,000 → Guardar. Esperaba caja -14,000 y un gasto. La caja siguió en 365,980.65, los gastos en 28 y el Cuadre no lo cuenta; solo queda en `veh.serv`. `mfsave` no agrega el gasto. Tampoco avisa, y Taller no enseña el servicio guardado. Captura 849.
2. **Un bien comprado tampoco sale de la caja.** Más → Bienes → Agregar → celular con costo $2,500 y fecha de hoy. No baja caja ni banco, no crea gasto y no pregunta cómo se pagó. Captura 836.
3. **Un proveedor se puede duplicar.** Alta con "macho la tuxtleca" existiendo "Macho La Tuxtleca": pasa al siguiente paso sin avisar. No lo guardé. En clientes pasa igual si solo cambia un acento. La deuda quedaría en dos. Capturas 813 y 826.
4. **El estado de cuenta del proveedor no cuadra.** Cargas 21,100 menos pagos listados 18,000 = 3,100, pero el saldo decía 2,540.43. Faltan 559.57 en la lista de pagos. Es lo que se comparte por WhatsApp. Captura 822.
5. **Febrero tiene tres resultados.** Ganancias -14,728; Meta del mes -15,167; Cuadre -16,815.40. Ganancias cuenta sueldos pagados y Cuadre sueldos ganados (2,037.82 de diferencia) más desgaste (50.05); la Meta resta además los gastos fijos prorrateados. Ninguna pantalla lo explica. Capturas 804 a 806.
6. **Atrás del celular en el simulador de vehículos.** No cierra ni regresa el paso: cambia la pantalla de atrás sin verse (Vehículos → Más → Bienes). 2 de 2. Captura 838.
7. **Simulador de compra con la tasa vacía:** calcula 0 % y 36 meses sin avisar ($14,583.33 al mes por $525,000). Con 14 % y 48 meses el cálculo es exacto. Captura 842.
8. **Gastos fijos solo se pagan de la caja;** no deja escoger banco. Renta, luz e internet suelen pagarse por transferencia. Captura 831.
9. **Seguro de $9,600: sale de la caja sin confirmar;** un gasto fijo de $450 sí pregunta. Captura 847.
10. **Estadísticas → Ganancias abre en "No hay movimientos"** en Día, Mes y Año, aunque el selector ya dice feb 2027. Día abre en el 30 de diciembre de 2026. Captura 804.
11. **Estadísticas → Gastos → "Registrado hoy"** suma todo el historial (sueldos 6,223.78, mensualidad 12,160). `base-v38.html:869` no filtra por fecha.
12. **Estadísticas → Vehículos:** "Mensualidades de crédito $0" con una pagada de 12,160.
13. **Compras:** "Más barato $0.00" y "Última compra $0.00", por entradas sin precio. Captura 807.
14. **Tres ritmos de venta el mismo día:** 3, 5 y 6 cajas diarias, según la tarjeta. Con eso se decide cuándo ir por fruta. Capturas 817 y 820.
15. **"Plan Samsung A15 de reparto (undefined)"** en Gastos fijos, y cobra un mes anterior al alta del bien. Captura 829.
16. **"✓ Todo al día"** en vehículos sin seguro, tarjeta ni verificación, y en la Tornado que sí debe verificar. Capturas 837 y 845.
17. **Bienes no tiene depreciación:** "Vale hoy" se escribe a mano y no cambia.
18. **Clientes:** 21 pendientes de deudas ya pagadas (uno de "$0") antes de la lista; la ficha no enseña el historial de compras y dice "Sin historial" a quien sí compró. Capturas 810 a 812.

## Confuso para el dueño

- Para pagarle a un proveedor hay que abrir "Estado de cuenta"; no se ve ningún botón de pagar.
- "Buró y crédito", "excepción tuya", "R amarillas: +1".
- "Terminaría como a las 9:21. Sí alcanza antes de las 8 de la noche": no dice que es de la mañana.
- "sábado, 6 de febrero (ayer)" siendo hoy sábado 6.
- El historial guarda "Cambio: ×" y "Cambio: Más9+".

## Funcionó

- Ventas y ganancia de la fruta: iguales en Ganancias y Cuadre (enero, febrero y año).
- Alta de cliente: avisa nombre vacío, teléfono corto y falta de día.
- Pagos a proveedor: transferencia 540.43 y efectivo 1,000, exactos. Si el banco no alcanza, lo dice y no mueve nada.
- Deuda anotada a mano, gasto fijo nuevo y seguro: exactos.
- Cuadre del día: 800 + 450 + 9,600 = -10,850.
