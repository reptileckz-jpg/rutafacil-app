# Reporte del DUEÑO · URGENTE · viaje de carga hecho por un chofer · 24 de enero · 1.0.103

Redmi (dueño) y S7 (chofer). Solo macho, camión nuevo, "Efectivo que lleva el chofer". `ultimaFalla` vacía.

| | Real | Declarado por el chofer | Lo que ve el dueño |
|---|---|---|---|
| Kilos | 950 | 1,000 | 1,000, "Recibida" |
| Fruta | $9,025 | $10,000 | "Pagada" |
| Báscula, cargadores y comida | $100 | $750 | $750 |
| Efectivo que le di | $10,400 | $400 | $400 |
| Camino recorrido | 0 km | 318 km | 318 km |

El chofer se quedó con **$1,275** y 50 kg que no existen quedaron en la bodega.

## 1. GRAVÍSIMO: la carga entra sola a la bodega con lo que dijo el chofer
- Al terminar el viaje, la carga queda "Recibida" y el macho verde sube de 710 a **1,710 kg**. Al dueño **no se le pide pesarla ni recibirla**, y no llega aviso. Capturas dueno/278 y 279.
- **Esperaba:** "Llegó la carga: pésala y recíbela", con la diferencia a nombre del chofer, igual que en el cierre de ruta.

## 2. GRAVÍSIMO: el dinero de la fruta no existe para la app
- El pago de $10,000 queda como "Efectivo del viaje", pero la caja solo bajó $400.
- Mientras dura el viaje, el dueño ve "Debe regresar **−$10,350**", sin explicación (dueno/277). Al terminar, esa cuenta **desaparece**: no sale en Inicio, Cargas ni avisos.
- Viene de no sumar la fruta al asignar (reporte 1633, punto 2).

## 3. GRAVE: el dueño ve y puede tocar el formulario del chofer
- Mientras el chofer anotaba un gasto, en el celular del dueño apareció "**Agregar gasto del viaje**" con su botón "Guardar gasto". Yo no lo abrí. Se fue cuando el chofer lo cerró. Es `S.vw.side`, igual que `S.vw.open`, que abre la ventana sola. Captura dueno/275.

## 4. GRAVE: nada revisa que el viaje sea real
- El chofer nunca salió de la bodega. "Ya llegué" y las pesadas se aceptan sin comparar la ubicación.
- 318 km con el tanque igual, 1/2 y 1/2, sin registrar combustible: sin aviso.
- El pago trae $10,000 ya puesto y dice "Pídele recibo", pero no exige foto.
- La revisión de 16 puntos se aprueba con un toque.

## 5. SERIO: Pendientes tiene ruido que tapa lo importante
- El reporte de un chofer sobre un **cliente** sin visita quedó en Personal, el **último de 9**. No sale en Clientes ni en Inicio.
- Pendientes que no lo son: "Falta pagarle: $0", "Recibir los cierres: nadie salió hoy", "Ver a los choferes en ruta" sin nadie en ruta, y "empezó su cierre 2 de hoy", que fue el viernes.
- Capturas dueno/273 y 274.

## Lo que sí funcionó
- **Seguimiento en vivo:** cada paso del viaje se vio al momento, con hora de llegada. Captura dueno/276.
- El costo por kilo, $10.97, es exacto con lo declarado, y avisa que falta el combustible.
- Pendientes por secciones, uno por uno, es fácil de seguir.
- Un reporte mandado sin señal llegó una sola vez. Cinco PIN equivocados sí mandan aviso urgente.
