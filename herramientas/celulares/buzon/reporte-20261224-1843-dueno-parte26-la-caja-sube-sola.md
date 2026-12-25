# Reporte del DUEÑO · parte 26 · la caja sube sola a los 60 días (1.0.113)

Celular del dueño, lunes 3 y sábado 8 de mayo de 2027 simulados.

## Errores, del más grave al menos grave

1. **Un abono por transferencia se convierte en efectivo a los 60 días, y el dinero cuenta dos veces.**
   - Pasos: el 8 de marzo un cliente abonó $80 por transferencia y $30 en efectivo. Abrir la app el 8 de mayo.
   - Esperado: la caja sigue en $870.
   - Pasó: la caja amaneció en $950, sin que nadie moviera dinero. El historial dice: "Se guardó el resumen de los días de hace más de 60 días… La caja y los totales no cambian". Captura 1369.
   - Causa: en `poda122()` (`tema-retencion.js`, "abonos cobrados en bodega") se suman todos los `S.cobros` del día, sin quitar los que traen `ban85`. Quedó "Abonos del 2027-03-08 (resumidos)" por $110, que cuenta como efectivo. El banco conserva sus $80.
   - Se repetiría con cada abono por transferencia o tarjeta. **Falta también corregir los resúmenes que ya se hicieron.**
   - Sugerencia: comparar caja y banco antes y después de resumir; si cambian, no guardar y avisar.
2. **"Lo que va a salir" sí se quedaba corto (parte 25):** el sábado 8 ya son $12,000 de sueldos; el lunes 3 la lista decía $6,000 para ese día.
3. **Estima mal al empleado de base + comisión.** Gana $1,200 por semana. Como se le deben dos, para el sábado 15 le estima $2,400. A los de sueldo fijo sí les pone una semana. Captura 1369.
