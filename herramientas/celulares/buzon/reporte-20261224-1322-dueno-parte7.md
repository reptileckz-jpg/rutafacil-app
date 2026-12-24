# Reporte del DUEÑO, parte 7: fin de mes, sueldos, aguinaldo y morosos

Redmi · RF Pruebas 1.0.110 · del 10 de febrero al 1 de marzo de 2027 (simulados) · `ultimaFalla` vacía en todos.

## Graves (números que engañan al dueño)

**1. "Lo que va a salir" dice que alcanza cuando no alcanza.**
- Pantalla: Más > Gastos > "Lo que va a salir" > Semana, el lunes 1 de marzo, con $6,212 en caja.
- Esperado: sueldos del sábado 6 por $6,000 y aviso de que no alcanza.
- Pasó: suma solo **un día** de cada sueldo ($300 + $200 + $250 + $250 = $1,000) y sale "🟢 Alcanza bien" con $3,198.
- También suma $1,200 por semana de un empleado **dado de baja** y con finiquito pagado (en Semana y en Mes).
- No toma en cuenta los $13,800 que se deben a proveedores.
- Causa probable: `tema-buzon74.js` línea 18 usa `szCalc(c).pagar`, que es lo ganado hasta hoy y no la semana completa. Captura 1048.

**2. El mismo periodo da ganancias distintas según la pantalla, sin explicarlo.**

| Periodo | Cuadre | Estadísticas |
|---|---|---|
| Año 2027 | −$70,549 | −$371,136 |
| 1 de marzo | −$1,000 | −$12,096 (Meta del mes) |
| Semana del 22 al 28 de febrero | −$6,000 | $0 (Resumen de la semana pasada) |

- Las ventas ($26,092) y la ganancia de la fruta ($3,695) sí son iguales.
- El Año de Estadísticas parece contar como gasto los $300,000 con que se liquidó el crédito de un vehículo; la meta del mes cuenta el sueldo el día que se paga, y el Cuadre lo reparte por día. Capturas 1044 a 1047.

**3. Al cerrar el mes, el resumen no enseña todos los gastos.** Cerrar febrero > paso 1 dice "12 gastos, $11,887.03". En realidad son **31 por $349,928.82**. Faltan sueldos, multa, combustible, compra de cajas y mensualidades (los que traen la fecha en `f82`). Es la misma falla que en enero (1245). El dueño cierra algo que "no se puede deshacer" con un total equivocado. Captura 1050.

## Medianos

**4. "Morosos" siempre dice 0.** Un cliente con 21 días de deuda, 16 de vencido y una promesa rota sale en Cobranza como vencido, pero Clientes > Morosos dice 0. Causa probable: `base-v38.html:2885` se fija en cómo pagaba antes, no en lo que debe hoy. Captura 1037.

**5. Se pierde el límite de crédito que puso el dueño.** Puse $600. Al atrasarse el cliente quedó en "$67 (excepción tuya)". Pagó todo, toqué "Perdonar: regresar a Bueno" y quedó en **$200, no en $600**. El historial no lo dice. Causa probable: `limSync()` toma el límite ya recortado como si el dueño lo hubiera escrito. Capturas 1038 y 1039.

**6. No avisa que se deben sueldos.** Pasaron 2 semanas sin pagar ($12,000) y ninguno de los 115 avisos lo menciona. Captura 1040.

**7. La promesa de pago rota queda en el último lugar** (aviso 105 de 105). Captura 1026.

## Lo que confunde a un señor de 50 años

8. Aguinaldo: ya se habían dado $1,000 y ofrece "Pagar la mitad ($1,282.19)". Para la mitad solo faltaban $282.19.
9. Sueldo: dice "Días de trabajo 6 de 6" aunque ningún chofer abrió su día en toda la semana. No lo pregunta.
10. La ventana "Mi sueldo" quedó abierta un miércoles y salió sola el sábado, encimada con otras dos.
11. En el Cuadre, Mes y Año dicen "DÍA CON PÉRDIDA" y "Margen libre: −545.7%".
12. Estadísticas nombra "Mejor cliente" y "Mejor chofer" en una semana con $0 de venta.

## Lo que quedó bien

- **Aguinaldo completo:** $1,000 + $1,564.38 = $2,564.38 exactos, con aviso de "pagado completo".
- **Sueldos:** una semana ($5,631.37, con el préstamo descontado y liquidado) y dos semanas juntas ($12,000). La caja bajó exacto.
- **Mi sueldo:** recuerda las respuestas y usa números reales (el promedio de 28 días se comprobó).
- **Cuadre:** febrero y el año suman exacto con sus partes.
- **Pago total de un cliente:** deuda en $0 y la caja subió lo mismo.
- **Renta:** la confirmación dice cuánto sale y cuánto hay en la caja.
- **Buró:** baja solo cuando el cliente se atrasa y explica por qué.

## Bloqueado

- Comisión con ventas y "que el empleado vea su préstamo": necesitan un chofer, y sus celulares están detenidos.
