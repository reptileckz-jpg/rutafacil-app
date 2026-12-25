# Reporte del DUEÑO · parte 16 · prueba de la 1.0.113 y textos que no caben

Celular del dueño, domingo 4 de abril de 2027 simulado, con "Letra más grande" (la que usaría el dueño).

## Errores de dinero, del más grave al menos grave

1. **Anular una mensualidad regresa el dinero pero borra la deuda.**
   - Pasos: Vehículos → moto con crédito → Crédito → Pagar mensualidad ($3,300, de la caja) → Gastos → deslizar → Anular ("Me equivoqué de monto").
   - Esperado: 1 de 12 pagadas, saldo $33,240 y siguiente pago el 2 de mayo.
   - Pasó: la caja regresó bien, pero el crédito quedó en 2 de 12, saldo $30,438.60 y siguiente pago el 2 de junio. `cred.pagados` no se resta. Capturas 1247 y 1248.
2. **El cierre del dueño sin recibir no aparece al abrir la app.** Los $350 del 22 de marzo no salieron en Rutas ni en los avisos. Causa comprobada: `atr85()` corre al abrir, antes de que bajen los datos de la nube; estos lo pisan y el día ya quedó marcado en `S.atrC85`. Al borrar esa marca a mano y pintar otra vez, sí apareció, se quedó y se pudo recibir. Sugerencia: correrlo cuando la nube ya esté lista. Capturas 1236 y 1237.
3. **Quedan botones "Pagar del banco" sueltos al fondo de TODAS las pantallas.** Salió uno por cada gasto fijo pagado con "Ya lo pagué" (2 de 2). Están fuera de la página, sin diseño y medio tapados por el menú, y tienen la misma acción que los buenos (`fijopag84b`); no los toqué. Causa probable: `tema-buzon84.js:105` lo agrega junto a cualquier `fijopag`, también al botón temporal de la confirmación. Captura 1260.
4. **"Dinero del dueño" → Regresar → volver a pagar: ya no pregunta de dónde sale.** Paga con la caja en negativo ($200 → −$650) y no anota lo que puso el dueño. Causa probable: `FALT81` (`tema-buzon81.js`) guarda la aprobación 2 minutos y "Regresar" no la borra. A la primera sí funciona. Captura 1256.
5. **Pagar un sueldo sin efectivo deja el banco en negativo.** Dice "hay $1,969.46" en el banco y, al aceptar, paga $7,200: el banco queda en −$5,230.54. No dice que tampoco alcanza. Captura 1243.
6. **Avisos de sueldos atrasados viejos que no se quitan.** Salieron 11 para 4 empleados: 7 son de la versión anterior, con montos que ya no son, guardados en `S.avPrecio`.

## Textos que no caben y botones mal hechos (pedido directo)

1. **Gastos → Fijos, "Ya lo pagué":** queda en 4 renglones, "Ya / lo / pa- / gué", en un botón de 65 px. Captura 1256.
2. **Gastos → Fijos, "Quitar":** partido "Qui- / tar" y se sale del botón. Los tres botones no caben en una fila: conviene ponerlos uno abajo del otro.
3. **Gastos, "Estacionamiento":** la palabra se parte en dos (84 px).
4. **Vehículos → Dados de baja, "Reactivar":** la palabra se parte en dos (113 px).
5. **Cargas:** "Faltan 71" tapa "8 pendientes en Cargas · cerrar".
6. **Letrero negro de "Deshacer":** muy angosto, queda en 4 renglones y tapa la lista. Captura 1256.
7. **Bodega → Bodegas:** el nombre queda en 4 renglones porque "Cambiar ubicación" ocupa media fila. Captura 1260.
8. **Inicio, "quitar":** botón muy chico (45 × 28 px).
9. **Gastos:** la lista empieza con un título "arr", que es una clave interna.

Regla sugerida para toda la app: ninguna palabra partida dentro de un botón; si no cabe, el botón ocupa todo el ancho.

Sin textos partidos ni salidos en: Ajustes, Cuadre, Descuadres, Lo que pasó hoy, Mi sueldo, Estadísticas, Personal, Bienes, ficha y alta de cliente, ficha de vehículo, simulador y nueva carga. Falta revisar proveedores, el detalle de una ruta y las pantallas del repartidor.

## Lo que confunde

- Estando ya en Clientes, tocar "Clientes" en el menú abre la ficha de un cliente distinto cada vez. Es a propósito (salta al siguiente pendiente, `l67.js:25`), pero no lo explica y parece error.
- Clientes: avisos viejos como "quedó con deuda de $0 y se fue SIN ticket" o "$320" de alguien que ya está al corriente. Son 33 y empujan la lista hasta abajo.
- Pagar la mensualidad pide tres confirmaciones, una en un cuadro del sistema.
- "Hay $0 en caja" cuando la caja está en −$650.

## Lo que ya quedó bien en la 1.0.113

- Batería: Inicio quieto bajó de 217 % a 13 % de un núcleo.
- Salirse de un cierre atrasado por el menú de abajo ya no resta fruta (3 de 3), y al recibirlo entraron los $350 exactos.
- Me prestaron dinero: pregunta caja o banco y salirse no anota nada. Mensualidad: también pregunta y avisa.
- "Dinero del dueño" → Regresar ya no inventa dinero.
- Anular un sueldo: regresa el dinero y el empleado vuelve a tener su semana por pagar.
- Nómina: $19,200 de caja y $2,400 del banco, exacto.
- Cerrar el mes avisa de sueldos sin pagar. Ajustes rechaza negativos y más de 100 %.
- Conteo con sobrante: motivos nuevos y sin merma falsa. Un vehículo vendido ya no se puede reactivar. Ya no sale "(undefined)".
