# Reporte del DUEÑO · parte 43 · URGENTE · La reparación movió la ruta equivocada (1.0.118)

Viernes 4 de junio de 2027 simulado. Actualicé de la 1.0.117 a la 1.0.118 con el negocio que tenía los $450 de más.

## (b) Errores para el dueño

1. **La reparación de la ruta repetida cambia de fecha una venta real.**
   - Antes había tres rutas del dueño con la misma venta (misma clienta, 1 caja, $450): la del jueves 27 de mayo (real), la del lunes 31 guardada con fecha 29 y la misma del 31 rescatada.
   - Esperado: 27 con $450, 29 en $0 y 31 con $450.
   - Pasó: 27 en $0, 29 con $450 y 31 con $450. La ruta real del 27 quedó con fecha 31 (`f86` = 2027-05-27).
   - **Causa:** `firma86` (tema-buzon86.js:613) compara cliente, total, cajas y kilos. El quinto dato, `l.h`, viene vacío en las ventas. Dos ventas iguales de días distintos le parecen la misma ruta.
   - **Sugerencia:** comparar por `l.id`. Las tres rutas lo traen y es distinto en cada venta real (`en44…` la del 27 y `en4a…` la del 31).
   - Falta reparar los negocios donde ya se movió: `f86` guarda la fecha original.
2. **Riesgo por la misma causa (leído en el código, todavía sin probar).** En tema-buzon86.js:297 el rescate se salta una ruta si ya hay otra con la misma `firma86`, de cualquier fecha. Si el dueño le vende lo mismo a la misma clienta cada semana y no recibe su cierre ese día, esa ruta podría no guardarse y perderse su dinero. Lo pruebo el lunes 7 simulado.
3. `S.dup86` guardó dos veces la misma ruta quitada.

## Probado y bien en la 1.0.118

- **La caja se reparó una sola vez:** de $5,148.06 a $4,698.06, y el historial lo explica.
- **Mayo:** el mes es igual a la suma de sus 31 días ($8,160 vendido y −$23,622.38). El total es correcto; solo están mal las fechas.
