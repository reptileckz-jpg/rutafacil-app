# Reporte del DUEÑO · parte 40 · URGENTE: un cierre recibido se cuenta dos veces (1.0.116)

Lunes 31 de mayo y martes 1 de junio de 2027 simulados.

1. **La caja subió $450 sola al cambiar de día.** Nadie movió dinero.
   - Pasos, en orden:
     1. El sábado 29 se paga la nómina.
     2. El dueño abre el lunes 31, sale a repartir, vende 1 caja en $450, manda su cierre y lo recibe. Caja: $4,168.06.
     3. Ese mismo rato, el celular del chofer abre la app con fecha del 29 (así lo pedí para ver su recibo).
     4. El dueño abre el martes 1 de junio.
   - Esperado: caja en $4,168.06 y una sola ruta.
   - Pasó: caja en **$4,618.06** (captura 1562). El historial dice "Se guardó la ruta del lunes… que se iba a perder" y después "se regresaron sus 1 venta(s) y lo recibido ($450)".
   - Datos: en `rutasHist` la misma ruta está dos veces, con la misma venta:

     | Fecha guardada | Origen | Recibido |
     |---|---|---|
     | 2027-05-29 (equivocada) | archivo normal | $450 |
     | 2027-05-31 | `rescate86` | $450 |

   - También cambiaron días ya cerrados: el 29 ahora vende $450 (antes $0), la semana pasó de −$4,405.09 a −$4,333.63 y mayo de −$23,619.68 a −$23,548.22.
   - **Causa en el código (tema-buzon86.js):**
     - `cambioDeDia` (línea 146) corrige la fecha solo si `dia < e.f`. Aquí la fecha guardada era anterior a la de la ruta, así que no la corrigió.
     - El rescate (línea 296) busca por chofer y fecha exacta. Como quedó con el 29, no la encontró y la agregó otra vez.
   - **Disparo probable, sin confirmar:** el celular con fecha atrasada regresó la fecha del negocio al 29. En la vida real basta con que un chofer traiga mal la fecha o la cambie a propósito.
   - **Sugerencia:** corregir la fecha siempre que sea distinta (`dia !== e.f`); antes de rescatar, comparar las ventas (cliente, hora, monto) y no solo la fecha; no dejar que un celular atrase la fecha del negocio. Y reparar las rutas ya duplicadas.
   - Dejo la caja así, $450 arriba, para que se pueda probar la reparación.

## Probado y bien

- **Ruta del dueño el lunes 31:** el cierre salió, se recibieron $450 y la caja subió exacta, de $3,718.06 a $4,168.06.
- **Mayo, antes de este cambio de día:** ventas $8,160, ganancia $224.32 y neto −$23,619.68, iguales a la suma de sus 31 días.
