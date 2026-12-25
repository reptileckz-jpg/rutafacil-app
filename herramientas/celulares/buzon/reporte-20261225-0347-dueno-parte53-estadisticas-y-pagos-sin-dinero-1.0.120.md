# Reporte del DUEÑO · parte 53 · Estadísticas contra Cuadre, y pagos sin dinero (1.0.120)

Jueves 24 de junio de 2027 simulado. Repetí funciones que estaban marcadas con falla en la lista.

## Números que no coinciden

1. **Estadísticas y Cuadre dan ganancias muy distintas** (ya reportado en 0859 y 1322; ahora con la causa del año).

| Periodo | Estadísticas | Cuadre |
|---|---|---|
| Semana del 13 al 19 de junio | −$1,068 | −$5,105 |
| Junio, en "Meta del mes" | −$9,381 | −$17,820 |
| 2027, en "Desempeño financiero" | −$459,649 | −$167,095 |

   - La venta ($46,716) y la ganancia de la fruta ($4,956 contra $4,961) sí coinciden en el año. La diferencia está en los gastos.
   - Causa principal del año (leída en el código): `hist82`, en `l82.js`, suma los "Abono a capital de vehículo" como gasto de operación: 2 abonos, $305,000. El Cuadre los deja fuera a propósito, según el comentario de `tema-cuadre.js`.
   - Además, Estadísticas usa los sueldos **pagados** y el Cuadre los **ganados** por día. No desglosé la semana ni el mes.
   - Sugerencia: que las tres pantallas usen `cuadreRango121`.
2. **"Hoy por canal" no cuenta la primera vuelta.**
   - Pasos: el chofer hace dos vueltas ($540 y $1,080); el dueño recibe la primera y abre Más → Estadísticas.
   - Esperaba: venta en ruta de $1,620, 3 cajas y 15 kg. Pasó: $1,080, 2 cajas y 10 kg. Captura 1725.
   - Causa: `log82Hoy`, en `tema-buzon82.js`, salta las rutas con `parcial120`.

## Textos y botones (letra grande)

3. **Gastos → "Lo que va a salir":** los montos se salen del cuadro de 6 a 30 px y se cortan en la orilla de la pantalla; la flecha cae en otro renglón. Captura 1722.
4. **Cargas:** "Faltan 71" queda encima de "8 pendientes en Cargas".
5. **Inicio:** el botón "quitar" del precio mide 45 x 28, muy chico para el dedo.

## Cosas confusas

6. **Pagar sueldo sin dinero:** primero pregunta "¿Pagarle $3,500? Sale del efectivo en caja" y hasta después dice que no alcanza. No ofrece pagar una parte ni una sola de las semanas atrasadas, y propone transferencia aunque el banco tampoco alcance. Capturas 1720 y 1721.

## Lo que ya quedó bien

- **Pagar sueldo sin efectivo suficiente:** avisa y no paga; la caja no se mueve.
- **Adelanto sin efectivo:** avisa. Si se escoge transferencia y el banco no alcanza: "No alcanza… No se dio el adelanto". Caja y banco iguales.
- **Sueldo de tres semanas:** pagó $3,600 y la caja bajó exacto.
- **Primera vuelta del 24, con cajas y kilos:** caja $4,940 a $5,480; bodega 11 llenas, 90 kg y 45 vacías.
- **Letra grande, sin textos cortados:** Rutas, Clientes, Bodega, Más, Personal, Vehículos, Cuadre, Estadísticas y Bienes.

La segunda vuelta del 24 ($1,080) quedó sin recibir a propósito, para probar el arreglo al cambiar de día con la siguiente versión.
