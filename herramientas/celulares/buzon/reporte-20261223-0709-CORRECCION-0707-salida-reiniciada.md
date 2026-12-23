# Corrección al reporte 0707: la salida del chofer SÍ se reinició (1.0.90)

En el 0707 puse "✅ la ruta de hoy del chofer no se reinicia". **Eso está mal o al menos en duda.** Yo solo había revisado las ventas del día (seguían 2), no la salida.

**Al reabrir el chofer a las 9:58 (1 ene):**
- `salida.ok = false`, carga 0/0, "Inspección: falta", "Fotos 0 de 4", tanque "Lleno". Había salido a las 9:53 con 20 cajas y 50 kg.
- 7 paradas en vez de 5: las 2 ya entregadas aparecen repetidas como pendientes.
- Las 2 ventas del día y `inv.reparto` (15 cajas, 50 kg) siguen bien.

**Orden de lo que pasó:** 9:51 abre el chofer → 9:53 sale → 9:54 dos ventas → 9:55 abre el dueño por primera vez en el día → 9:57 el dueño recibe el cierre revivido del 31 → 9:58 reabre el chofer: ruta reiniciada.

**Dos causas posibles; todavía no sé cuál es:**
1. El dueño también arranca con el **caché** viejo (`nbPrimera` con `cache = true`), hace el cambio de día con la ruta del 31 y le arma una nueva. Lo apoya que el historial **no** tiene la línea "Cambio de día: la ruta de hoy que ya estaba en curso se dejó como estaba".
2. Recibir el cierre atrasado (`atrasSale93` → `arLoad(S.chSt[prev] || chNuevo(prev))`).

Voy a repetirlo sin recibir nada dos veces para separar las dos.

Lo que sí sigue confirmado como arreglado: las ventas de ayer ya no se borran y la caja no cambia al cruzar el día.
