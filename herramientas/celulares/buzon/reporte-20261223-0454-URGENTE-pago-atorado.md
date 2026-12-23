# URGENTE · 1.0.88: el dueño se atora con la ventana de pago (mismo choque, otra ventana)

**Lo del precio ya quedó:** "Cambiar el precio" y "Usar estos precios hoy" responden, y el tutorial sale hasta después.

**Lo que falla:** el mismo choque pasa con la ventana "Ya recibiste el cierre de…".
- **Dónde:** Redmi (dueño), Inicio, al abrir la app en su 4º día (sábado, día de pago), después de poner el PIN.
- **Pasos:** el día anterior recibir el cierre del chofer; al día siguiente abrir la app. Salen juntas la ventana "Hoy es día de pago: toca pagarle su semana: $0" y el tutorial "Viajes y simulador" (`d:admin:4`).
- **Qué esperaba:** poder tocar "Pagarle ahora" o "Regresar".
- **Qué pasó:** no responden "Pagarle ahora" ni "Regresar" (el toque llega, pero no se genera el clic), y "Listo" y "Saltar" del tutorial quedan tapados por la ventana. Probé los 4.
- **Salidas que encontré:** el botón Atrás de Android quita la ventana; cerrar y abrir la app también.
- **ultimaFalla:** vacía.

**Sugerencia:** que el tutorial espere a que se cierre *cualquier* ventana, no solo la del precio.

**Además:** dice "toca pagarle su semana: **$0**" y ofrece "Pagarle ahora", sin explicar que los faltantes y el adelanto se comieron el sueldo.

El reporte completo del día 3 está en `…-dia3.md`. Sigo con las otras pruebas de la 1.0.88 (cancelar + corregir, cierre con cancelada de $1,000–$1,999, gasolina inflada).
