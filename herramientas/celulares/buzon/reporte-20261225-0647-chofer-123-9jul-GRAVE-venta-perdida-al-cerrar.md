# Chofer (S7) · viernes 9 de julio de 2027 · 1.0.123 · GRAVE: si la app se cierra justo después de guardar, se pierde la venta

Fecha simulada solo dentro de RF Pruebas. Precio: $450 caja. Día honesto. (D) = lo vio el dueño. `ultimaFalla`: no la revisé.

## Resultado
- El dueño recibió el cierre exacto: $1,725, 4 vacías y bodega 2 llenas, 75 kg y 77 vacías (D).
- Las deudas son iguales en los dos celulares: $225, $104 y $300 (D). O sea, la de El Jarocho está mal en los dos.
- **De las dos ventas perdidas no le llegó nada al dueño** (D).

## Errores

**1. GRAVE · con señal, una venta ya "guardada" desaparece si la app se cierra enseguida**
1. Con señal: El Jarocho debe $204. Le vendo 1 caja en $450 y me abona $50. Guardar.
2. La pantalla dice "Entrega guardada en Frutería El Jarocho". Captura 1584 (tomada en el tercer intento).
3. Cierro la app a la fuerza y la vuelvo a abrir.

| Tiempo entre guardar y cerrar | Venta de $500 | Deuda (correcto: $154) |
|---|---|---|
| 1.3 segundos | **Se perdió** | $204 |
| 3.2 segundos | **Se perdió** | $154: bajó sin que haya cobro anotado |
| 10 segundos | Se guardó | $104, por el registro repetido |

- En los dos primeros casos la caja volvió a salir en el camión y no hubo ningún aviso al reabrir.
- Como la venta no estaba, la registré otra vez, igual que haría un chofer honesto. La deuda bajó dos veces: **El Jarocho quedó en $104 y debe $154**.
- **Hueco posible:** guardar frente al cliente, cerrar la app y quedarse el abono. La caja faltaría en el conteo; el abono no.
- Lo probé una vez con cada tiempo. Cerré a la fuerza desde la computadora; no probé quitarla deslizando ni apagar el celular.

**2. El abono del dueño también se descontó doble en mi celular**
- Doña Chela debía $450 y el dueño le registró $200. Al abrir me salió $50, no $250.

**3. El bono equivocado de $200**
- El dueño quiso descontarme $200 y se guardó un bono de +$200 "Cobro que no anotó" (D). En mi celular también está. En las pantallas que vi no aparece ninguna explicación.

## Ya funciona
1. **Sin señal no se perdió nada:** hice ventas, un abono y un fiado, cerré a la fuerza, reabrí y regresó la señal. Las tres deudas quedaron iguales en cada paso.
2. **Venta mitad pagada y mitad fiada:** $225 y $225, y el cierre la separó bien. Capturas 1573, 1574.
3. **Aviso de 4 cajas:** ahora dice "casi no deja ganancia, ~$3.72". Ya no se contradice. Captura 1566.
4. **Efectivo del cierre exacto:** $1,800 − $225 fiado + $150 de abonos = $1,725. Captura 1586.

## Números del día
- Subí 4 cajas y vendí 4; 4 vacías. 91,130 a 91,140 km. Tanque 3/4, sin gasolina. Anotado y real iguales, menos la deuda de El Jarocho.
