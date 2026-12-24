# Dueño, apartados parte 5: encargado, configuración, mes y respaldo · RF Pruebas 1.0.110 · sábado 6 feb simulado

Se probó con el encargado que solo tiene permiso de "Recibir los cierres", entrando con "Cambiar de usuario" en el celular del dueño. Como ese celular tiene la sesión de nube del dueño, falta repetirlo en el celular del chofer. "ultimaFalla": vacía.

## (a) Huecos que el encargado puede aprovechar

1. **Saca dinero de la caja como si fuera el dueño.** Pasos: menú, Entrar como encargado, Más, Gastos, "Retiro del dueño", $100, Efectivo de caja, Guardar. Lo aceptó, bajó la caja y no salió aviso para el dueño. El historial solo dice "Gasto guardado: $100". También registró una caseta de $100. Capturas 976, 979.
   - Esperaba: "Retiro del dueño" cerrado para el encargado, y aviso al dueño de cada gasto con tipo y monto.
2. **Cambia el precio de mostrador sin permiso.** En Precio de hoy, Venta local, pasó el roatán de $14 a $5 por kilo sin aviso. Menudeo y mayoreo sí dicen "Tu permiso no incluye cambiar el precio". Falta cubrir los productos de venta local (`vlpp0`, `vlpp1`, agregar y quitar). Captura 972.
3. **"Programar viajes: No" no se respeta.** Le abre "Armar viaje" completo, y dentro del viaje se registran pagos a proveedores. Captura 981.
4. **Ve Neto, costo por caja, ganancia, Cuadre, sueldos y accesos del personal.** Capturas 971, 975, 977.
5. **Bodega abierta:** le salen compra de cajas, ajuste por conteo y merma. No los probé. Captura 980.

## (b) Errores y cosas confusas para el dueño

6. **Cerrar el mes enseña otra cuenta.** La tarjeta dice "enero: 16 gastos" y la ventana "4 gastos, total $2,671.11". Lo real son 16 y $10,905.21. La ventana (l63.js) solo cuenta los que tienen `f`; los demás traen `f82`. Captura 956.
7. **"Bienvenido de vuelta" no dice lo importante:** "40 cosas hechas por el encargado", sin mencionar que sacó $200. Además cuenta cosas de otros días. Captura 984.
8. **El historial de precios no sirve para investigar:** dice "Dato: 28", "Dato: 500". Debería decir "Precio de la caja: de $280 a $28". Captura 955.
9. **Ajustes acepta cualquier cosa, sin avisar que guardó:** comisión de tarjeta 150 %, "Bueno: 40 días" mayor que "Regular: 15 días", nombre del negocio vacío, teléfono "12" y RFC "XX". Un límite de −500 se vuelve 500. De 8 cambios, el historial solo anotó uno. Capturas 952, 953.
10. **Mayoreo más caro que el menudeo:** aceptó mayoreo de $500 con menudeo de $28. Captura 955.
11. **Vacaciones:** acepta "$2,000 la caja y $2,000 el kilo" como precio base sin avisar. El efectivo que se le deja no sale en la revisión ni queda anotado. Capturas 966, 967.
12. **El encargado no se entera:** su pantalla no dice que quedó a cargo; el botón está escondido en el menú. Capturas 969, 970.
13. **No hay botón para meter dinero propio a la caja.** Solo se ofrece cuando la caja no alcanza.
14. **Aviso con "(undefined)":** "Falta pagar Plan Motorola G24 de bodega (undefined) ($249), tocaba 20 ene". Captura 958.
15. **La caja vacía tiene tres valores en tres secciones** ($35, $45 y $35) y comprarla costó $50. Ajustes tiene más de 20 secciones y no tiene buscador. Captura 951.
16. **El historial trae ruido:** "Cambio: ☰", "Cambio: ×", "Cambio: Más9+".

## Lo que está bien

- **Respaldar y restaurar el mismo día:** caja, banco, inventario, deudas, préstamos, sueldos y mes cerrado quedaron idénticos, y el historial lo anota. Capturas 961-963.
- **Mes cerrado:** ya no deja tocar sus gastos y explica qué hacer.
- **Encargado:** no cambia menudeo ni mayoreo, y sus Ajustes no traen límites ni respaldo.
- **Precio de hoy:** no acepta $0, avisa de cambios grandes, y la tabla "Te cuesta, Precio, Ganas" enseña claro cuando pierdes.
- **Vacaciones:** seis pasos fáciles, y no acepta regresar antes de irse.
