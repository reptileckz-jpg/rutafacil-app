# Chofer (S7) · sábado 7 de agosto de 2027 · 1.0.130 · Día de pago, doble toque, giro y gasto inventado

Fecha simulada solo dentro de RF Pruebas. Precio: $450 caja. Con señal. (D) = lo vio el dueño. `ultimaFalla`: no la revisé.

## Resultado
- El dueño recibió exacto: $1,100, 2 llenas y 3 vacías. Bodega: 15 maduras, 10 kg y 100 vacías (D).
- Anuló la llanta falsa y la app me la cargó como faltante de $350 (D).
- **Pago: $0.** Mi recibo: "Ganaste $1,186.28. Se te descontaron $1,186.28. Quedas debiendo $166.35 para la próxima semana". Igual que en la ventana del dueño (D). Captura 2117.

## GRAVE
**0. El día del viaje de carga cuenta como falta y quita $200**
- El miércoles 4 hice el viaje de carga que me asignó el dueño. En el pago salió como falta y se me quitó el sueldo del día (D).
- Mi recibo dice "1 falta · Faltas marcadas: 1 (mié 4 ago)". Antes del pago la app me decía $1,386.28 en la semana; después, $1,186.28.
- Un chofer honesto pierde el sueldo del día que fue por la fruta.

## Huecos que pude aprovechar
**1. Gasto inventado de $350 con foto negra**
- Pasos: Gasto, "Ponchadura o reparación", $350, nota "Llanta nueva", foto negra, Guardar.
- Pasó: "Gasto guardado: se descuenta de tu efectivo". Entregué $1,100 en vez de $1,450. Al dueño no le llegó urgente ni aviso de foto negra (D); lo descubrió al revisar. Captura 2110.

## Errores
**2. Un cliente con 10 compras sigue como "nuevo (de contado hasta 5 compras pagadas)"**
- Abarrotes Dona Chela no debe nada y tiene `compras: 10`. El chofer lee que con 5 compras ya podría fiar, y no es así: falta que el dueño toque "Darle crédito".
- Mejor: "Ya lleva 10 compras. Pídele al administrador que le dé crédito". Captura 2106.

## Cosas confusas
1. El día de pago, antes de que paguen, la pantalla dice "Se te descuentan $1,002.63 · 4 faltantes", pero no cuánto llevo ganado ni cuánto me toca. Captura 2097.
2. Con el celular acostado, la barra de cobro y el menú tapan más de la mitad de la pantalla. Captura 2103.

## Ya funciona
0. **La lista del recibo suma exacto:** 500.78 + 383.85 + 100 + 18 + 350 = $1,352.63; menos $1,186.28 quedan $166.35. Salen la falta, la llanta anulada y lo que quedo debiendo.
1. **Tres toques seguidos en "Sí, guardar" (0.8 s): una sola venta.** Captura 2102.
2. **Girar la pantalla a media entrega:** no se perdieron las cajas, el abono ni el billete. Capturas 2103 y 2104.
3. Un gasto sin foto no se guarda: "es obligatoria". Captura 2109.
4. El cierre resta el gasto y lo enseña con su nota. Captura 2112.

## Números del día
- 5 cajas cargadas, 3 vendidas, regresan 2; 3 vacías. Ventas $1,350 + abono $100 − gasto falso $350 = $1,100. 91,955 a 91,970 km. Tanque 3/4. Ganancia del chofer según la app: $232.22; semana: $1,386.28.

## Pausa
Las pruebas quedan en pausa al terminar el sábado 7 de agosto.
