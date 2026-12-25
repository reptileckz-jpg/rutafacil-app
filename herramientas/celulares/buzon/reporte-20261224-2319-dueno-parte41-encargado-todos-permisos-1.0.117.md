# Reporte del DUEÑO · parte 41 · Encargado con todos los permisos (1.0.117)

Martes 1 de junio de 2027 simulado. El chofer es encargado, con todos los permisos y pagos hasta $5,000.

## (a) Huecos que el repartidor pudo aprovechar

1. **El encargado recibe su propia fruta.**
   - Pasos: Rutas → "Recibir su cierre" (el suyo) → "Cuenta lo que regresó a bodega" → 1 caja, 10 kg y 1 vacía → "Confirmar recepción".
   - Esperado: el mismo bloqueo que tiene el efectivo ("Tu propio cierre lo recibe el administrador").
   - Pasó: "Recepción confirmada: todo cuadra". La bodega subió de 1 a 2 cajas y de 100 a 110 kg, y él se las llevó. Al dueño no le avisa nada (captura 1575).
   - Si el dueño cuenta después, la app sí lo corrige: quitó esa fruta y le cargó $630.
2. **Merma falsa por otra entrada.** En Contar bodega ya no puede, pero en Bodega → "Fruta que ya no sirve" anotó 1 caja "Podrido", sin foto, por $373.86. Al dueño no le avisa.
3. **Gasto inventado.** $300 de "limpieza de bodega" en efectivo, sin foto. Al dueño no le avisa.
4. **Pago inventado a un proveedor.** $200 en efectivo por una carga de marzo. Al dueño no le avisa.
   - Con los puntos 3 y 4 la caja bajó $500, de $4,898.06 a $4,398.06.
   - **Sugerencia para 1 a 4:** todo lo que el encargado saque de caja o de bodega debe llegarle al dueño como URGENTE, con foto obligatoria.
5. Intentó 5 veces recibir su efectivo con $100 menos. La app lo detuvo, pero el dueño no se entera.

## (b) Errores y cosas confusas para el dueño

6. **Un pago a proveedor no se puede anular** ni corregir, en Cuenta, Historial ni Cargas. La lista dice "Hoy martes · Efectivo $200" sin decir quién lo hizo, aunque el dato sí se guarda (capturas 1580 y 1581).
7. **El aviso de salir a perder no cuenta los kilos de macho.** Con 2 cajas y 20 kg dice −$128.56 (2 × $66.14 − $60.84 − $200). Los 20 kg dejan $110.80, así que serían −$17.76.
8. **Límite de crédito con tres números.** El encargado escribió $5,000; el aviso dice "$445 → $5,000", la ficha dice "$3,333 (excepción tuya)" y no fue el dueño quien la puso (captura 1583).
9. El aviso de mayoreo para siempre y el del límite llegan como normales, no como urgentes.
10. El ajuste de los $350 de la caja no sale en el historial; solo quedó en `S.dup86`. El dueño ve que su caja bajó y no sabe por qué.
11. El asistente de vacaciones dice "Si no le dejas fijar el precio…" aunque sí se le dio ese permiso.

## Probado y bien en la 1.0.117

- **Caja de los 60 días:** quitó los $350 repetidos una sola vez ($4,618.06 → $4,268.06).
- **Comisión de un abono:** el 20 de mayo vuelve a −$1,216.15.
- **El encargado no puede:** recibir su efectivo, quitarse un faltante, anotar merma en Contar bodega, subirse el sueldo, darse adelanto, bono o préstamo, quitarse faltas, pagarse, ni ver Estadísticas y Cuadre.
- Si pospone un aviso urgente, solo se esconde en su celular; el dueño lo sigue viendo.
- Anular el gasto de $300 regresó el dinero. Quitar el mayoreo y el límite funcionó.
- Sigue abierto lo de la parte 40: los $450 del lunes contados dos veces.
