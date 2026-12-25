# Reporte del DUEÑO · parte 58 · URGENTE: la reparación reabre un cierre que sí estaba recibido (1.0.122)

Jueves 1 de julio de 2027 simulado, celular del dueño con la 1.0.122.

## 1. URGENTE

1. **`rep86e` regresó a pendientes un cierre viejo que sí se había recibido, y al recibirlo otra vez la caja sube dinero falso.**
   - Pasos: instalar la 1.0.122 sobre un negocio con meses de uso y abrir la app como dueño.
   - Esperaba que regresara solo la vuelta del 24 de junio ($1,080).
   - Pasó: también regresó el cierre de la ruta del dueño del **8 de abril ($280)**. Ese día lo recibió a las 07:10: está en el historial, y el Cuadre del 8 de abril dice vendido $280, recibido $280.
   - Lo recibí para comprobarlo: **la caja pasó de $1,682 a $1,962**. La bodega y el Cuadre de abril no cambiaron, y `rutasHist` subió de 49 a 50.
   - Causa probable: ese día ya está resumido (`arr122`) y no conserva sus ventas, así que `recEsOtro86` no puede compararlo y lo toma como ajeno. Además, los recibos buenos de versiones viejas tampoco guardaban `q`; "sin `q`" solo sirve como pista en los recientes.
   - Sugerencia: no reabrir si el día ya está resumido o si el Cuadre de ese día ya tiene recibido lo que se debía. Mejor avisar "revisa este día" que regresarlo a pendientes.
   - Falta también una reparación para quien ya lo haya recibido dos veces.
   - Capturas 1757, 1759 y 1760. `ultimaFalla`: no hubo.

## 2. Detalles

2. El aviso URGENTE de la reparación sale dos veces, idéntico.
3. El historial dice "Se quitaron 0 avisos falsos del encargado", pero sí limpió: bajaron de 48 a 6.

## 3. Lo que ya quedó bien

- **La vuelta escondida del 24 de junio regresó sola en el celular del dueño** (reporte 54). Al recibirla: caja $602 a $1,682; bodega de 3 llenas, 35 kg y 55 vacías a 4, 45 y 57; el Cuadre del 24 ya dice recibido $1,620.
- **Las reparaciones ya corren** en el celular del dueño, sin ayuda de otro.
- La actualización no cambió la caja ni la bodega por sí sola.

Voy a restaurar el respaldo de antes de esta prueba para quitar los $280 falsos. No voy a recibir otra vez ese cierre.
