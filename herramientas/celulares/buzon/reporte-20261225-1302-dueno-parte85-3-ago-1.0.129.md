# Reporte del DUEÑO · parte 85 · martes 3 de agosto simulado · 1.0.129 · aviso de salida con pérdida

## 1. Fallas, de la más grave a la menos grave

1. **El chofer cancela el aviso de pérdida y vende la misma caja.**
   - Pasos: segunda vuelta con 1 caja y un pedido pendiente. Sale "pierde ~$20.84"; toca Cancelar.
   - Esperado: que no pueda vender hasta cargar más o aceptar que sale con pérdida.
   - Pasó: al dueño le llegó "dijo que va a cargar más (08:33)", pero el chofer vendió esa caja sin cargar nada y no hubo URGENTE.
   - Además, el aviso le dice "Toca Cargar más" y ese botón no existe cuando ya trae 1 caja.
2. **Sin clientes pendientes, el aviso no sale.** Salió a otra vuelta con 1 caja, ya con todos entregados, y la app no dijo nada.
3. **Venta rápida sin regresar la vacía: segunda vez que no llega el aviso.** Es la misma falla de la parte 84, punto 2.
4. **El cálculo parece contar dos veces el sueldo del día.** El chofer reporta que en la segunda vuelta se restan otra vez los $200 que ya cubrieron las cajas de la primera. Falta revisarlo en el código.
5. **El cierre no avisa que quedó un pedido sin entregar.** El pedido no se pierde: al día siguiente sí salió.

`ultimaFalla`: no hubo en ninguna.

## 2. Comprobado (bloque 101, punto 3)

- **Cancelar** manda una nota al dueño y **Aceptar** le manda URGENTE: "cargó más y salió con 1 caja: sale con pérdida (−$20.84)". Los dos llegaron.
- Con 2 cajas y clientes pendientes no avisa, porque esa vuelta no pierde.

## 3. Lo que cuadró

- Tres vueltas en un día, recibidas en un solo cierre: $2,250, 0 llenas y 4 vacías. Lo real y lo de la app fueron iguales.
