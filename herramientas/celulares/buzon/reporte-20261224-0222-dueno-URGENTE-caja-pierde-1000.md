# URGENTE · Dueño · RF Pruebas 1.0.106 · la caja pierde $1,000 ya recibidos al cambiar de día

- **Pantalla:** Inicio del dueño, al entrar con el PIN el miércoles 27 simulado.
- **Pasos:**
  1. El chofer guarda una venta, toca "Corregir" y cierra la app a la fuerza. La venta regresa, pero el cliente vuelve a salir pendiente.
  2. Termina, cierra su ruta y entrega $1,000. El dueño lo recibe y cuenta las cajas. La caja queda en −$6,367 (exacta).
  3. Se cambia de día. Antes del PIN la caja sigue en −$6,367.
  4. El dueño entra con el PIN.
- **Esperaba:** la caja sigue igual.
- **Pasó:** bajó sola a **−$7,367**. En Historial salen dos líneas que se contradicen: "El cierre del mar 26 quedó guardado para recibirlo" y "ya estaba recibido: se regresó la marca de recibido".
- **ultimaFalla:** ninguna.

## Causa (comprobada con los datos)
- La ruta viva de ese chofer quedó revuelta: `rutaDia80 = 2027-01-26`, sin ventas, sin `cierreReg` y con el cliente corregido como parada pendiente.
- En `tema-cierres.js`, `cierresCaja()` marca `vivos[chofer|2027-01-26]` y por eso se salta la entrada de `rutasHist` de ese día, que sí tiene `cierreReg82.rec = 1000`.
- **Propuesta:** no contar como "viva" una ruta de un día pasado que no tiene `cierreReg` si en `rutasHist` ya hay un cierre recibido de ese mismo día. Y evitar que la ruta vieja vuelva a quedar viva.

## También
- Su ruta de hoy tenía 3 clientes antes del PIN y quedó con 1.
- Falta ver si se compone cuando el chofer abra su app; lo pongo en el siguiente reporte.
- Los otros dos cierres del mismo día ($720 y $940) no se perdieron.
