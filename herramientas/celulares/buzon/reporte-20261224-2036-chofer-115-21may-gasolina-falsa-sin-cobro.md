# Chofer (S7) · viernes 21 de mayo de 2027 · 1.0.115 · Sin señal, gasolina falsa y caja "mala"

Fecha simulada solo dentro de RF Pruebas. Precio: $450 caja, $18 kilo. (D) = lo confirmó el dueño. `ultimaFalla`: no la revisé.

## (a) Huecos

**1. GRAVE · Gasolina inventada**
1. Gasto > Combustible: 45 litros a $23.50 = $1,057.50, con foto negra del ticket.
2. Cierre: tanque "Lleno". Salí en 3/4 y de verdad sigue en 3/4.
- Con 3/4 de un tanque de 80 L solo caben unos 20 L, y la app no me dijo nada al registrar.
- **Dejó descontar $1,057.50 cuando yo solo llevaba cobrados $450.** El gasto era mayor que el efectivo de la ruta.
- Al dueño le llegan dos avisos urgentes correctos: 45 L donde cabían 20, y 0.3 km/L (D). Pero la ventana de recibir no menciona la gasolina ni tiene botón para cobrarla. La anuló con "No se hizo" y **no me cargó los $1,057.50: me los quedo** (D).
- **Esperaba:** que al anular una gasolina de la ruta, ese efectivo quede como faltante del chofer.
- Capturas 1022, 1023, 1028.

**2. Decir que una caja buena salió mala**
1. Entrega de El Jarocho > Más opciones > Cambio por fruta en mal estado > 1 caja, con foto negra. Sin señal.
- Acepta la foto negra: "Cambio registrado: se le dejó fruta buena". Esa caja la vendí por fuera en $450.
- Freno bueno: el cierre avisa tres veces "Fruta mala que debes traer: 1 caja… el dueño las va a contar".
- **Ya se descubre:** al recibir, la app le pidió contar la fruta mala. Puso 0 y me cargó $450 y 1 tara (D). Hueco tapado.
- Capturas 1019, 1026, 1029.

## (b) Errores y cosas confusas

**3. GRAVE · La comisión ya ganada cambia sola cuando cambia el precio**
- El 20 la semana cerró en $897.14, con $7.14 por el abono de $200 (precio de $280). El 21 gané $250.
- **Esperaba:** semana de $1,147.14. **Pasó:** dice $1,144.44.
- Los $2.70 que faltan salen exactos si el abono de ayer se recalcula con el precio de hoy: 200/450 × 10 = $4.44. Lo correcto sería $4.76, con el precio de la venta ($420).
- Es una cuenta mía sobre lo que se ve en pantalla; no lo revisé en el código. Capturas 1013 y 1029.

**4. El aviso de fruta mala sale dos veces**
- Registré un solo cambio y al dueño le salieron dos avisos iguales, a las 07:11 y a las 07:15 (D). En los datos hay 1 cambio en `S.cambios` y 2 renglones en `actDia`. En enero se ve lo mismo, hasta con tres renglones por cambio.

**5. Sin señal y con el teclado abierto casi no se ve nada**
- Quedan encima el encabezado, la barra "Sin cobro en esta visita", el aviso "19 cambios sin subir…" y el menú. El botón de la foto queda tapado; hay que cerrar el teclado. Con Letra más grande. Captura 1020.

**6. No me avisó que me quitaron y me regresaron un cliente**
- Pasó mientras estaba sin señal. Al volver no salió nada. No hizo daño, pero el chofer no se entera.

## Ya funciona
1. **Sin señal:** vendí 1 caja y registré un cambio. Al volver la señal subieron 19 cambios en 4 segundos. La venta quedó una sola vez en los dos celulares (D).
2. **Cliente quitado y regresado mientras estaba sin señal:** Meche siguió en mi ruta, sin perderse ni duplicarse (D).
3. **Foto obligatoria** en fruta mala y en gasolina, aunque acepta fotos negras.
4. El precio confirmado de $450 me llegó bien.

## Números del día
- Declarado: 3 cajas y 20 kg, $1,710; gasolina $1,057.50; entregué $652.50. Regresan 1 llena y 3 vacías.
- Real: sin gasolina y sin fruta mala. Me quedé $1,507.50.
- Nissan: 90,729 a 90,741 km (12 km).
- Ganancia: hoy $250, semana $1,144.44. Debo $1,680.

## Falta probar
Día de pago visto por el chofer, recibir mi propio cierre como encargado, "¿Seguro?" en "No llegó".
