# Reporte del DUEÑO · parte 51 · URGENTE: segunda vuelta, comprobada con montos distintos (1.0.120)

Completa el punto 1 del reporte 50. Lunes 21 y martes 22 de junio de 2027 simulados, los dos celulares en 1.0.120.

## 1. Se pierde la venta real y entra dinero que nadie contó

**Pasos**
1. El chofer manda la vuelta 1: 1 caja, $450. El dueño la recibe.
2. El chofer manda la vuelta 2: 2 cajas, **$900**, y regresa 1 llena y 2 vacías. Cierra su app con todo subido.
3. El dueño **no** la recibe y abre la app al día siguiente.

| | Antes de cambiar de día | Al abrir el martes | Debía decir |
|---|---|---|---|
| Caja | $3,290 | **$3,740** | $3,290 |
| Vendido el lunes | $1,350 | **$900** | $1,350 |
| Cierres por recibir | 1 | **0** | 1, de $900 |
| Bodega (llenas y vacías) | 8 y 38 | 8 y 38 | 8 y 38, y 9 y 40 al recibir |

- La vuelta 2 quedó en `rutasHist` con las ventas y los $450 de la vuelta 1, con `rep58: 1`.
- El chofer se puede quedar los $900, y la venta ya no sale en ningún lado.
- **Los datos reales no se borraron:** `S.atras93['chofer|2027-06-21'].pack` todavía tiene los $900. Solo está marcado `hecho: 1`.
- Captura 1711. Misma causa del reporte 50: la clave `chofer|fecha` de `rec58` y `rec54` no distingue la vuelta.

**Sugerencia de reparación:** si una ruta con `rep58` tiene las mismas ventas que la vuelta anterior del mismo chofer y día, y en `atras93` hay un `pack` con otras ventas, devolverle las suyas, quitar el dinero copiado y regresar el cierre a pendientes. En este negocio aplica al 19 ($450) y al 21 ($900).

## Lo que cuadró
- **Vuelta 1 del 21:** caja $2,840 a $3,290; bodega 11 llenas y 38 vacías.
