# 1.0.96 · 12 ene: el día anterior no cambia; el Cuadre del Mes sale mal después de borrar

- ✓ 11 ene sigue con 3 ventas, $1,560 y su cierre. Caja $6,040. Todo igual al cambiar de día.
- ✓ Cuadre del 11 ene: $1,560 − costo $1,050 = $510; menos sueldos $550 y desgaste $14.70 = −$54.70. La Semana también cuadra (debían $1,040, entregaron $1,040, recibido $1,040).

## Fallas
1. **SERIO · Pérdida falsa en el Mes.** Dueño, Cuadre → Mes, después de "Borrar datos de prueba" (10 ene). Cuenta $550 de sueldos por cada día desde el 1 de enero (10 días, $5,500), aunque esos días ya no existen. Muestra **−$5,004.70**; contando desde el arranque sería **−$604.70**, como en Semana. Un dueño que apenas empieza creería que ya perdió $5,000. Convendría contar sueldos desde el día en que se borró o desde el primer movimiento.
2. **CONFUSO · Textos del Cuadre.** En Semana y Mes dice "DÍA CON PÉRDIDA", "Ventas del día", "Proporcional del día" y "6 cajas vendidos".
3. **DISEÑO · Ficha de personal.** "Referencias" se sale de su pestaña y queda tapada por "Ruta y metas"; "Sin asignar (él esc…" sale cortado.

`ultimaFalla` vacío.
