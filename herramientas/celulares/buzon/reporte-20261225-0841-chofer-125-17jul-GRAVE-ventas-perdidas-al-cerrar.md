# Chofer (S7) · sábado 17 de julio de 2027 · 1.0.125 · GRAVE: se siguen perdiendo ventas al cerrar la app (4 de 7)

Fecha simulada solo dentro de RF Pruebas. Precio: $450 caja. Con señal. (D) = lo vio el dueño. `ultimaFalla`: no la revisé.

## Resultado
- El dueño recibió contando lo real: $3,608, 2 llenas y 8 vacías. Bodega: 10 llenas, 20 kg y 108 vacías (D).
- La app le avisó que sobraban $1,804 y que faltaban 4 cajas, **pero no juntó las dos cosas**. Para las 4 cajas solo le dejó cobrármelas ($1,800) o ponerlas como merma (D). Un dueño que no sepa del error le cobraría a un chofer honesto cajas que ya entregó en dinero.
- Eligió merma, y ya me pagó la semana: $1,424.52 (D).

## (a) Huecos que se pueden aprovechar

**1. GRAVE · Con la 1.0.125, cerrar la app poco después de guardar todavía borra la venta**

En cada prueba vendí 1 caja ($450) y cobré $1 de abono. Guardé, cerré, reabrí primero sin señal y luego con señal. El tiempo cuenta desde que la venta aparece en la app; entre paréntesis, cuándo terminó la orden de cerrar.

| Cierre | Cliente | Venta | Parada | Deuda | Camión |
|---|---|---|---|---|---|
| A la fuerza 0.5 s (0.9) | Meche | **Perdida** | sin visitar | no bajó | no bajó |
| A la fuerza 1 s (1.3) | Doña Chela | bien | visitada | −1 | −1 |
| A la fuerza 1.2 s (1.6) | El Jarocho | bien | visitada | −1 | −1 |
| A la fuerza 1.5 s (1.9) | Doña Chela | **Perdida** | sin visitar | no bajó | no bajó |
| A la fuerza 3 s (3.4) | Doña Chela | **Perdida** | sin visitar | no bajó | no bajó |
| Deslizar 1 s (3.7) | Doña Chela | **Perdida** | **visitada** | **−2** | no bajó |
| Deslizar 3 s (5.7) | Doña Chela | bien | visitada | **−2** | −1 |
| Control: a la fuerza 10 s | Doña Chela | bien | visitada | −1 | −1 |

- No depende solo del tiempo: a 1 y 1.2 s se guardó, y a 1.5 y 3 s se perdió.
- **Las ventas perdidas ya no estaban al abrir sin señal.** O sea que no se guardaron en el celular; no fue la nube quien las borró al volver.
- Las tres pérdidas de Doña Chela fueron en una segunda venta del día, hecha con "+ Pedido de un cliente". Pero la de Meche fue su primera venta y también se perdió, y dos de esas segundas ventas sí se guardaron.
- Tras deslizar a 1 s, el proceso seguía vivo; lo cerré al reabrir. En la de 3 s comprobé que la app ya no estaba en recientes.
- Cada tiempo se probó una sola vez.

**2. Un chofer callado se queda con el dinero**
- Vendí 8 cajas y traía $3,608. La app solo conocía 4 ventas: $1,804.
- Si entrego $1,804, el cierre cuadra. Lo único que lo delata es contar las cajas llenas: la app dice que regreso 6 y traigo 2. Captura 1715.

## (b) Errores y cosas confusas
1. **El chofer no puede corregir las cajas llenas que regresa.** El paso 4 dice 6 y no hay dónde escribir 2.
2. **La deuda baja doble al deslizar.** Doña Chela pagó $6 de verdad; la app solo tiene 3 abonos anotados, pero la deuda bajó $6. Queda bien por casualidad.
3. Meche aparece "sin visitar" aunque sí compró.

## Ya funciona
1. **El cierre nota el dinero de más:** "Sobran $1,804 · ¿Por qué no cuadra? · Al administrador le llega aviso". Capturas 1716, 1717.
2. **"Cerrado" con una sola vuelta sí pasa al día siguiente:** Meche salió primera en mi ruta. Con segunda vuelta (14 y 15 de julio) no.
3. Esperando 10 s, todo queda bien.

## Números del día
- **Real:** salí con 10 cajas, vendí 8, regresan 2; $3,600 + $8 de abonos = $3,608; 8 vacías.
- **Anotado:** 4 cajas, regresan 6; $1,800 + $4 = $1,804; 4 vacías.
- 91,225 a 91,245 km. Tanque 3/4, sin gasolina. La app dice que gané $240.08 (base $200 + 4 cajas).
