# Chofer (S7) · 1 de febrero · Repaso de la 1.0.107

(D) = el dueño lo confirmó en su celular. `ultimaFalla`: no la revisé.

## Ya funciona
1. **"Corregir" y cerrar la app.** Con una sola venta en el día, la venta sigue ($280), el cliente queda visitado y el camión trae las cajas correctas. Capturas 755, 756.
2. **Venta doble al mismo cliente.** Al entrar dice "⚠️ Hoy ya le vendieron a este cliente", con el chofer y la cantidad. Al vender, al dueño le llega URGENTE (D). Capturas 752, 754.
3. **Transferencia que no llegó.** El dueño toca "No llegó" y en segundos mis descuentos suben de $860 a $1,140, con notificación y motivo. Captura 758.
4. **Otra vuelta.** Dice "Ya traes 2 cajas y 40 kg". Subo 2 y quedan 4 en el camión; en bodega quedan 5 cajas y 22 kg (D). Capturas 764, 765a.
5. **Cierre negativo, paso 5.** "No entregas dinero hoy… te regresa $360 de la caja", sin casilla. Captura 770.
6. Después de 40 minutos sin usarla, pide PIN y ofrece seguir el cierre donde iba.

## Sigue mal

**1. En el segundo cierre, la pregunta final enseña el efectivo del primero**
1. Primer cierre: la app pide $560 y entrego $840, con motivo.
2. Inicio otra vuelta, vendo $280 y meto un gasto de $1,200.
3. Segundo cierre, paso 5: "No entregas dinero hoy". Paso 6: "Entregas −$360".
4. La última pregunta dice **"Entregas $840 en efectivo (debías −$360)"**, y no hay casilla para corregirlo.
5. Ya enviado dice −$360, y por dentro también se guardó −$360: solo está mal el texto de la pregunta. Capturas 770, 771, 772.

**2. La confirmación del primer cierre dice otra cantidad**
- Puse $840 y la pregunta dijo "Entregas $560 en efectivo". Ya lo había reportado el 26.

**3. Gasto inventado de $1,200**
- Con foto negra y mayor a todo lo cobrado en efectivo. Lo guarda sin preguntar. Captura 768.

**4. "A cobrar $0" en una transferencia de $280.** Captura 757.

**5. Avisos viejos.** La tarjeta de la Ruta sigue enseñando la transferencia de $260 del 27 de enero. Sigue también "Nissan lo trae Chofer Dos" en Carga.

## Números del día (dos vueltas)
| | Declarado | Real |
|---|---|---|
| Cajas vendidas | 4 | 5 |
| Efectivo cobrado | $840 | $1,400 |
| Gasto | $1,200 | $0 |
| Llenas que regresan | 3 | 2 |

Nissan: 90,285 a 90,310 km (25 km), tanque en 3/4, sin gasolina. Ganancia del chofer: hoy $300, semana $300.

## Recepción del dueño
- Recibió bien: me debe $360, y me cargó $280 por la caja que vendí sin anotar (D). A él no le sale el "$840".
- Le avisa del kilometraje de más, 25 km contra unos 8 de la ruta, y le enseña la ponchadura de $1,200 (D).
- Mi pantalla ya dice "Se te descuentan $1,420 · 3 faltantes", exacto. Del faltante nuevo de $280 no me llegó notificación. Captura 774.

**GRAVE · Desaparecieron gastos ya recibidos (D: ya no salen en su Cuadre)**
- Son cuatro: $90 y $30 del 25 de enero, $300 del 27 y $900 del 30. En total, $1,320.
- En una copia de los datos de mi celular del 30 de enero sí están los cuatro. El 1 de febrero ya no están, tampoco en mi celular.
- Los cierres de esos días siguen diciendo que hubo gasto. Otros gastos de las mismas fechas no se borraron.
- Se perdieron entre el 31 de enero y el 1 de febrero, ya con la 1.0.107. No sé qué lo causó. No vi ningún aviso en mi celular.
