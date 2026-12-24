# URGENTE · Reabrir un cierre borra gastos de otros choferes y otros días · 1.0.107

**Comprobado a propósito** el martes 2 de febrero simulado, con tres teléfonos.

## Pasos
1. Lunes: el chofer A registra una ponchadura de $1,200, cierra y el dueño lo recibe.
2. Martes: el chofer B manda su cierre con $50 de estacionamiento.
3. El chofer A manda su cierre con $40 y lo **reabre para otra vuelta** antes de que el dueño lo reciba.

## Qué pasó en el celular del dueño
| Hora | Gastos | Suma |
|---|---|---|
| 07:11:18 | 19 | $24,315.21 |
| 07:12:21, cierra A | 20 | $24,355.21 |
| 07:12:38, reabre A | **17** | **$23,065.21** |

- Solo debían quitarse los $40 del chofer A. También se fueron los $1,200 del lunes y los $50 del chofer B.
- La caja no se mueve, pero el Cuadre, las Estadísticas y la ganancia quedan mal. Así desaparecieron los $1,320 de enero.
- Un chofer podría usarlo para que su gasto ya no aparezca.

## Causa
- `base-v38.html:3526`: `S.gastos=S.gastos.filter(function(g){return !g.tmp})`.
- La marca `tmp` no se quita al recibir el cierre.

## Arreglo propuesto
1. Al reabrir, quitar solo los gastos de **ese chofer y ese cierre**.
2. Al recibir el cierre, quitar la marca `tmp`.
3. Reponer lo perdido con los cierres guardados en `rutasHist`, sin contar doble.

**La misma línea está en `main`, o sea en la app real.** No la toqué.
