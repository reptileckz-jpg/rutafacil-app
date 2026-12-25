# Reporte del DUEÑO · parte 64 · La ruta del dueño sigue mal en la 1.0.124, y una comisión que se pierde

Del sábado 10 al martes 13 de julio de 2027 simulados. Los dos celulares en 1.0.124.

## 1. Fallas de dinero

1. **URGENTE · El arreglo de "se cierra la app a media ruta del dueño" (0545 #1) no funciona.**
   - Pasos: el dueño sale con 3 cajas en el vehículo 2; se cierra la app; se abre; "Mi ruta de hoy".
   - Pasó: otra vez "Ya no traes mercancía", 0 cajas y vehículo 1. `S.arOn` seguía en `true` con rol administrador.
   - **Causa:** `AO86.ya` (`tema-buzon86.js:1013-1017`) se gasta en el primer `render`, cuando el rol guardado todavía es `rep`. `nbForzarRol` lo pasa a administrador después, y ya no se revisa.
   - Sugerencia: marcar `ya` solo cuando el rol sea administrador, o revisar también en el clic de `arentrar`. La copia buena sigue en `S.arSaved`.
   - Rodeo que sí funciona: "← Volver a administrador" y entrar de nuevo. Regresan las 3 cajas y el vehículo 2.
   - Capturas 1812 y 1813. `ultimaFalla`: no hubo.
2. **URGENTE · Después de eso, la venta del dueño no sale en el Cuadre y aparecen 3 cajas que no existen.**
   - Vendió $450, regresó 2 cajas y mandó su cierre. En Rutas: "todavía no manda su cierre de hoy". Al otro día salió atrasado y se recibió bien: caja $4,450.45 a $4,900.45.
   - El Cuadre del 12 de julio se quedó en **vendido $0, recibido $0**, aun después de recibirlo. `S.inv.reparto` quedó en 3.
   - **Causa:** `rutasHist` tiene la ruta buena (1 venta, $450), pero `chSt[2]` conserva la copia fantasma del mismo día (`invR` 3, 0 ventas, sin enviar) y `rutasDia120` usa esa.
   - Sugerencia: si `rutasHist` ya tiene ese chofer y ese día enviado o recibido, gana la guardada y se limpia la copia viva.
   - Capturas 1814 a 1816.
3. **La comisión del sábado se pierde si se paga la semana antes de que termine.**
   - Pasos: sábado 10, a las 7 de la mañana, pagar la semana ($1,398.33). El chofer sale después, vende 5 cajas y 35 kg y cobra $79 de abonos.
   - Esperado: unos $87 de comisión en la semana siguiente, o como pendiente.
   - Pasó: el pago marca la semana pagada hasta el sábado 10; el lunes su comisión empieza en $0 y nada avisa. Captura 1811.
4. **Quitar la app de recientes pierde la venta** (completa las partes 62 y 63; ya está en camino):

   | Qué se hizo, con señal | Resultado |
   |---|---|
   | Botón de inicio a los 2.5 s, 1 minuto fuera | bien |
   | Bloquear la pantalla a los 1.4 s, 1 minuto | bien |
   | Deslizarla de recientes a los 3 s | se perdió la venta ($680) y la deuda bajó dos veces |

   - Además, su parada quedó como visitada: "Ya visitados 3" y "Entregas hechas 2". El chofer no se entera y ya no regresa.

## 2. Cosas confusas

5. Al pagar el sábado temprano pregunta si faltó "sáb 10 jul", que es hoy y todavía no sale. Si contesta que sí, le descuenta el día.
6. "Tenías algo a medias" puede salir al abrir y tapa todo.

## 3. Lo que ya quedó bien en la 1.0.124

- **Límite de crédito:** con el cliente bloqueado dijo "Límite guardado: $600. Como está en Bloqueado, hoy puede fiar hasta $0". Perdonar lo regresó a Bueno con sus $600, y siguió igual después de cerrar y abrir. Los límites que ya se habían encogido no regresan solos (quedaron en $222 y $333).
- **Cierre del chofer del 10 de julio:** $2,959 = $2,880 de ventas + $79 de abonos; regresó 1 caja, 5 kg y 5 vacías. Exacto en los dos celulares.
- **Pagos del sábado 10:** tres sueldos y un adelanto, $7,798.33; caja exacta.
