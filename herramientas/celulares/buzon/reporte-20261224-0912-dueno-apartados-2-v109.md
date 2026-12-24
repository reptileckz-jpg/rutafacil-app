# Dueño, apartados parte 2 · RF Pruebas 1.0.109 · sábado 6 feb simulado

Solo el celular del dueño. Crédito de vehículo, caja y banco, gastos, bodega, personal y mi sueldo. "ultimaFalla": vacía en todos.

## Dinero, de lo más grave a lo menos grave

1. **Anular un abono a capital regresa el dinero, pero no la deuda.** Moto a crédito, saldo $28,240. Se abonan $50,000 y luego se anula ese gasto (deslizar > "Me equivoqué de monto" > Anular). La caja recupera los $50,000, pero el crédito sigue en $0, "¡Ya es tuyo!". Se esperaba saldo $28,240. `cred.extras` conserva el abono. Falta probar lo mismo con una mensualidad (`cred.pagados`). Captura 868.
2. **El abono a capital acepta más de lo que se debe.** Vehículos > Crédito > Abono extra: debiendo $28,240 acepta $50,000; salen $21,760 de más de la caja, sin aviso. `credext` (base-v38.html:3656) no compara con `credInfo().saldo`. Tampoco hay un botón "Liquidar" con el monto exacto. Captura 854.
3. **Los gastos por transferencia no bajan el banco.** Gastos > Retiro del dueño $200 y Estacionamiento $100, los dos por Transferencia: el banco sigue en $5,738.46. Solo los pagos a proveedor crean `bancoMov` (tema-caja34.js:77-91). Falta probar "Tarjeta". Capturas 863-864.
4. **"Borrar" no hace nada en un gasto guardado.** Gastos > tocar el gasto > Borrar: ni borra ni avisa. El botón usa `gxdel` y l5.js:32 lo busca en `S.gch` (gastos del chofer); con `gxdel2` buscaría en `S.gastos`. Deslizar el renglón sí funciona. Capturas 865-866.
5. **Abonos a capital y aguinaldo no se ven en el Cuadre.** Salieron $55,000 de abonos y ninguna línea los enseña (van en `fuera`). El aguinaldo de $1,000 tampoco baja el Neto. El dueño ve menos dinero y no sabe por qué. Capturas 855, 881.
6. **El enganche no sale de ningún lado.** Simulador > "Ya lo compré": moto de $48,000 con $12,000 "de tus ahorros"; ni baja la caja ni queda como aporte, y no lo dice. Captura 851.
7. **Cierre de caja con faltante:** contando $50 de menos lo registra, pero la caja sigue en lo esperado y no ofrece ajustarla ni anotar la causa. El mismo faltante saldría en el siguiente cierre. Captura 858.

## Datos que engañan

8. **Maduración: el clima y el método no cuentan.** Soleado, Nublado, Lluvia, Frío, con o sin carburo: siempre las mismas horas. Solo cambia con la temperatura. Captura 870.
9. **"Cada lote registrado afina este cálculo" no se cumple:** `estFor` (base-v38.html:213) es una fórmula fija. Además acepta 60 °C.
10. **El recibo de pago trae otro nombre de negocio,** escrito fijo en tema-agui36.js:107 y también en tema-prest39.js:124 (este último visto solo en el código). Debe usar `S.cfg.nombre`. Captura 883.
11. **Conteo de bodega:** si no se escoge la causa, guarda "Ajuste de arranque", que no está entre las opciones. Captura 874.

## Confuso para el dueño

12. Personal enseña "50 pendientes" antes de la lista de empleados. Captura 876.
13. Empleado sin sueldo puesto: dice "Fijo semanal, A pagar $0", sin avisar que falta ponerlo. Captura 877.
14. El recibo corta textos ("prima del", "por kilo co") y pega "Comisión$10". Captura 883.
15. Da vacaciones a quien no cumple un año, sin avisar. Captura 882.
16. A la moto le pone tanque de 80 L y 105 km/h. Captura 851.
17. Modo oscuro: "Ir ›", "cerrar ▲" y el número de Clientes casi no se leen (contraste de 1.9 a 2.3). Captura 887.

## Lo que salió exacto

- Mensualidad: $36,000 al 18% a 12 meses = $3,300.48; al pagar $3,300 el saldo queda en $33,240. Abono de $5,000: $28,240 y termina un mes antes.
- Caja a banco: $5,000; no deja pasar más de lo que hay.
- Retiro en efectivo de $500: baja la caja y no la ganancia.
- Mi sueldo: la casa necesita $24,690 y, con los números reales, el negocio puede pagar $0. Ya no sugiere de más.
- Maduración por temperatura: 15 °C 41 h, 24 °C 30 h, 35 °C 17 h.
- Merma de 1 caja: $243.60, y regresa la caja vacía. Compra de 10 cajas: $900.
- Conteo con 2 cajas y 12 kg de menos: $622.56.
- Base + comisión: $200 por día × 16 − 1 falta = $3,000. Falta probar la comisión con ventas.
- Vacaciones: prima de $42.86 por día. Pago de $3,042.86 exacto.
- Aguinaldo: $2,564.38 al año; pago parcial de $1,000, deja $1,564.38 y no permite pagar de más.
