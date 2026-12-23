# URGENTE · 1.0.98 · Un cambio por fruta mala se vuelve a restar TODOS los días

Por favor, que entre en la misma APK que el 66.

## Pasos
1. 13 ene: el chofer registra un cambio de 2 cajas por fruta mala. Cierra y el dueño recibe.
2. 14 ene: sale con 6 cajas y 20 kg. **No registra ningún cambio** y no vende; solo cobra un abono de $200.
3. Hace su cierre y el dueño lo recibe.

## Qué esperaba y qué pasó
| | Esperado | App |
|---|---|---|
| Cierre, cajas llenas que regresan | 6 | **4** |
| Dueño, "Lo que debe regresar" | 6 | **4** |
| Maduras en bodega al recibir | 14 | **12** |
| Taras en total | 82 | **80** |

Nadie recibe aviso. Con un solo cambio, el chofer puede quedarse 2 cajas ($520) cada día.

## Causa
`cierreRes()` (`base-v38.html:1081`) suma **todo** `S.cambios`, sin filtrar día ni chofer, y no encontré dónde se vacíe. Al 14 ene seguía guardado el cambio del 13. Según el código, también se le restaría a otro chofer (no probado).

El 66 marca `ch66` y `f66`, pero no cambia esa suma. Sugerencia: que `cierreRes()` cuente solo los cambios de hoy y de ese chofer (y que los viejos sin fecha no cuenten).

**Revisar también en el 66 (solo lo leí, no lo probé):** el dueño recibe con el asistente "¿Llegó todo esto?", que toca `recep` por dentro. Si el 66 lo detiene para pedir `rcFM66`, ese campo queda en la pantalla de atrás, tapado por el asistente.

## PASA
- Efectivo: debía $200 y declaró $100. No avanza sin explicar; el dueño ve la explicación, eligió "Descontárselo" y quedó faltante de $100. Caja $6,820 → $6,920.
- Ticket obligatorio: no deja ir a Cierre. "No tiene WhatsApp" manda URGENTE.

## Otros
1. **CONFUSO ·** Declaró $100, pero la confirmación dice "Entregas **$200** en efectivo" (`base-v38.html:3877` usa lo que debe, no lo declarado).
2. **LEVE ·** El aviso "quedó con deuda de $320 y se fue SIN ticket" no dice que abonó $200.
