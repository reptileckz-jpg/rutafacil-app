# Reporte del DUEÑO · parte 18 · encargado y cierre de marzo (1.0.113)

Celular del dueño, miércoles 7 de abril de 2027 simulado. El encargado se probó con un solo permiso: recibir cierres.

## Errores, del más grave al menos grave

1. **Anular un gasto fijo no lo regresa a "por pagar".**
   - Pasos: anular la renta de $1,500 pagada el 3 de abril ("Me equivoqué de monto").
   - Esperado: el dinero regresa y la renta queda pendiente.
   - Pasó: la caja subió de −$370 a $1,130, pero Gastos → Fijos sigue diciendo "Renta ✓ Pagado sáb 3 abr". No la vuelve a pedir. `pag` no se quita del gasto fijo. Capturas 1298 y 1300.
2. **El encargado puede ver los sueldos de todos.** En Gastos → "Lo que va a salir" → "Ver fecha por fecha" sale el nombre de cada empleado y lo que lleva ganado. En la lista de gastos las filas de sueldo ya no traen nombre, pero sí el monto. Capturas 1310 y 1312.
3. **El encargado puede quitar un gasto fijo del dueño.** Gastos → Fijos → Quitar → Sí: lo borró. Solo queda en el historial; no encontré aviso para el dueño, y el resumen de regreso tampoco lo menciona. Captura 1315.
4. **El encargado ve en Inicio el neto, la ganancia del día y cuánto cuesta la fruta**, aunque el Cuadre y Estadísticas estén cerrados para él. Captura 1307.

## Lo que confunde

- "Bienvenido de vuelta" dice "40 cosas hechas por el encargado" cuando solo hizo una, ese mismo día.
- Al encargado le sale "Ya lo pagué" y al tocarlo le contesta que no puede "pagar a proveedores".
- "¿Quién se queda a cargo?" dice "Él recibe el efectivo"; mejor "Recibe el efectivo".

## Lo que salió bien

- Cerrar marzo: 15 gastos y $21,769, igual que mi suma. Ya no quedaban cierres ni sueldos pendientes y lo dijo bien.
- Con el mes cerrado, anular una multa de marzo se rechaza: "Ese mes ya está cerrado".
- El encargado ya no puede anular gastos del dueño ni marcar gastos fijos como pagados.
- Al regresar el dueño, los permisos se quitan.
