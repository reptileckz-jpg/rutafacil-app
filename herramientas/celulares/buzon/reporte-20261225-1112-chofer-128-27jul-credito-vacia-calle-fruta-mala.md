# Chofer (S7) · martes 27 de julio de 2027 · 1.0.128 · Crédito, solo cobrar, vacía de la calle y fruta mala

Fecha simulada solo dentro de RF Pruebas. Precio: $450 caja. Con señal. (D) = lo vio el dueño. `ultimaFalla`: no la revisé.

## Resultado
- El dueño recibió contando lo real: $1,532, 2 llenas y 3 vacías. Bodega: 18 llenas, 15 kg y 140 vacías (D).
- **La fruta mala que no traje sí la descubrió:** al recibir, la app se la pidió, puso 0 y me anotó $450 y 1 caja vacía (D). Ese hueco está cerrado.
- Al mandar el cierre vi 138 vacías en bodega en lugar de 137. Era la del cambio y se quitó sola al recibir (D).

## (a) Huecos que pude aprovechar
**1. La vacía de una venta rápida se olvida**
- Pasos: Venta rápida, 1 caja, "Cajas vacías que devuelve" en 0, Guardar.
- Esperaba: que quedara apuntada en algún lado.
- Pasó: al guardar avisa "Seguiría debiendo 1 caja", pero el cliente "Venta rápida" queda con `vac: 0` y oculto. Nadie la va a pedir. Un chofer puede quedarse con la vacía y decir que no se la regresaron. Captura 1872.
- El 18 de mayo la app sí la dejaba debiendo, sin nombre; ahora ya ni eso.

## (b) Errores y cosas confusas
1. **Fruta mala: el cierre no pregunta si la traes.** Lo recuerda en los pasos 1, 3, 4, 5 y 6 ("Fruta mala que debes traer: 1 caja"), pero deja mandar sin contestar nada. Captura 1880.
2. **Botón "Foto de la fruta mala" tapado.** Si tocas registrar sin foto, se abre el teclado y la barra de "Siguiente" cubre el botón. Hay que cerrar el teclado. Captura 1868.
3. **Bloqueado para fiar aunque pague todo.** El Jarocho debía $82; con "Liquidar" en la misma entrega seguía "solo de contado". Hay que guardar y hacer otro pedido.

## Ya funciona
1. **Deuda vieja bloquea el crédito:** Meche (43 días) y El Jarocho (69 días). No aparece "A crédito". Captura 1862.
2. **Límite de crédito:** 3 cajas fiadas ($1,350) con límite de $600 no se guardan: "Pasa su límite de crédito de $600: cóbrale más de contado". No ofrece pedir autorización. 1 caja ($450) sí pasó. Capturas 1877 a 1879.
3. **Solo cobrar sin vender:** $100 de Doña Chela, de $437 a $337. Captura 1874.
4. El cambio por fruta mala exige foto.
5. El cierre suma bien: $1,800 − $450 de crédito + $182 de abonos = $1,532. Capturas 1881, 1882.

## Números del día
- Salí con 7: vendí 4, 1 fue para el cambio, regresan 2. 3 vacías.
- 91,385 a 91,405 km. Tanque 3/4, sin gasolina. Ganancia del chofer según la app: $234.04.
- **Real:** $1,532, 2 llenas, 3 vacías, 0 cajas malas. **Según la app:** igual, más 1 caja mala.
