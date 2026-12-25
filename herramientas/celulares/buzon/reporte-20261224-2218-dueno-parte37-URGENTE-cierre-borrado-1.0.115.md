# Reporte del DUEÑO · parte 37 · URGENTE: el cierre del dueño no se puede recibir y se borra (1.0.115)

Lunes 24 de mayo de 2027 simulado. Es la continuación de la parte 36: misma causa, consecuencia peor.

1. **El dueño entrega, manda su cierre y pierde la venta y el dinero.**
   - Pasos, en orden:
     1. El dueño sale con 3 cajas y se cierra la app a media ruta.
     2. La abre, toca "Mi ruta de hoy" (sale en blanco) e inicia otra vez.
     3. Vende 1 caja en $450, manda su cierre y toca "Volver a administrador".
     4. En Inicio no sale nada que recibir; el Cuadre dice "Vendido $0, 0 cierres" (captura 1517).
     5. En Rutas dice "✓ mandó su cierre · Recibir su cierre", y arriba, "En ruta · 0 de 1 paradas" (captura 1518).
     6. Al tocarlo dice "todavía no manda su cierre de hoy" (captura 1519).
     7. Toca el nombre de otro chofer y regresa al suyo: **el cierre desapareció** (captura 1521).
   - Datos medidos:

     | Momento | Raíz | `chSt[2]` | `arSt` |
     |---|---|---|---|
     | Después de mandar el cierre | sin enviar, 0 ventas | enviado, 1 venta | enviado, 1 venta |
     | Después de tocar a otro chofer | sin enviar, 0 ventas | sin enviar, 0 ventas | sin enviar, 0 ventas |

   - **Causa:** la raíz conserva la primera salida, que quedó atorada, con `chofHoy = 2`. `chCambiar` hace `S.chSt[S.chofHoy] = arPack()` y pisa el cierre bueno con esa ruta vacía.
   - **Sugerencia:** además de lo de la parte 36, `chCambiar` y `arSalir` nunca deben reemplazar un paquete con `cierre.sent` o con ventas por uno sin ellas; si pasa, guardar los dos y avisar. Al recibir, leer de `arSt` cuando la raíz no tenga cierre.
   - La fruta tampoco cuadra: salieron 6 cajas, se vendió 1 y regresaron 2. Faltan 3.

## Probado y bien

- El chofer corrigió una venta cobrada y se le cerró la app a la mitad: la venta de $900 volvió completa, con aviso.
