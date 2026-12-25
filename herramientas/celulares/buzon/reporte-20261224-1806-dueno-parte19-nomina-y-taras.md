# Reporte del DUEÑO · parte 19 · nómina y descuento de taras (1.0.113)

Celular del dueño, jueves 8 y sábado 10 de abril de 2027 simulados.

## Errores, del más grave al menos grave

1. **La app dice que descontó taras del sueldo, pero no las descontó.**
   - Aviso: "Se descontaron $70 del sueldo de un chofer por 2 taras que un cliente no regresó en 30 días".
   - Esperado: $70 menos en su pago y "Descontado a choferes: $70" en Estadísticas.
   - Pasó: se le pagaron sus 4 semanas completas ($7,200) y después $1,800 completos. `S.faltantes` no tiene ese descuento, no hay "Descuento a…" en el historial y Estadísticas dice $0. Captura 1323.
   - Comprobado con respaldos: el 18 de marzo no había aviso ni marca; el 6 de abril ya estaban 2 avisos y 2 marcas en los clientes, y ningún descuento.
   - Causa probable: `tarBuro72()` (`l72.js`) corre una sola vez al abrir, igual que `atr85()`; los datos de la nube llegan después y pisan `faltantes` y el historial, pero la marca del cliente se queda y ya no se reintenta. **Conviene revisar todas las tareas que corren "una vez al día" al abrir** y hacerlas cuando la nube esté lista.
2. **Abril da ganancias distintas según la pantalla** (sigue como en la parte de marzo): Cuadre −$14,040.04; Estadísticas −$26,437 y, en la meta del mes, −$33,106. No explica la diferencia. Captura 1325.

## Lo que confunde

- También "descuenta" taras al dueño que reparte, que no tiene sueldo.
- En Estadísticas, las revisiones buenas dicen "✓ Hay inventario en negativo" o "✓ Falta un número en las cuentas". Parece que sí hay problema; mejor "✓ Inventario sin negativos".

## Lo que salió bien

- Si el dueño reparte y toca "Volver a administrador", su cierre sí aparece: recibí $280, caja de $1,130 a $1,410, con 2 cajas llenas y 1 vacía de regreso. La falla de la parte 17 pasa solo si cierra la app antes.
- Nómina del sábado: $1,800 + $1,200 + $1,500 + $1,500 = $6,000; caja de $6,410 a $410, exacta.
- Cuadre de la semana: −$7,352.32, igual que la suma de sus 7 días.
