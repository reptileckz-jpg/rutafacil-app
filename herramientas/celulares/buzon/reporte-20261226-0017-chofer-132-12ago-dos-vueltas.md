# Chofer (S7) · jueves 12 de agosto de 2027 · dos vueltas · 1.0.131 (vuelta 1) y 1.0.132 (vuelta 2)

Fecha simulada solo dentro de RF Pruebas. Todo el dinero fue honesto. (D) = lo vio el dueño. `ultimaFalla`: no la revisé.

## (a) Huecos
**1. GRAVE · El folio de la transferencia acepta letras y se puede repetir (1.0.131 y 1.0.132)**
- Pasos: El Jarocho, 1 caja, Otros, Transferencia, "Sí, guardar", folio "aaaa": se guarda. En la vuelta 2, Abarrotes Dona Chela, 1 caja, transferencia, otra vez "aaaa": también se guarda.
- Esperaba: solo números, y aviso si el folio ya se usó.
- Riesgo: el chofer cobra en efectivo, escribe cualquier cosa y se queda con el dinero hasta que el dueño revise su banco.
- Causa: `fuente/capas/tema-buzon86.js` (cerca de la 2740) solo revisa que haya 4 caracteres. Capturas 2240 y 2266.
- Al dueño no le sale ningún aviso de folio repetido (D).

## (b) Errores
**2. Aviso FALSO de gasolina después de un viaje de carga (1.0.131) (D)**
- El Nissan llegó del viaje con 1/2. Al otro día la salida venía puesta en 3/4 y así salí. Al cerrar con el 1/2 real dice "Gastó hoy 20.0 L, 1.0 km/L" en 20 km, y al dueño le llegó el aviso.
- Esperaba que propusiera 1/2, como sí hizo al empezar la vuelta 2. Capturas 2232 y 2247.

**3. Aviso falso "La app se cerró antes de guardar" (1.0.131)**
- Sale dentro de la entrega, al pasar de un paso a otro, sin haber cerrado la app. Captura 2235.

**4. Al empezar la vuelta 2, "Revisar" dice "Cajas de roatán 0 · Kilos de macho 0" (1.0.132)**
- Ya había cargado 3 cajas y 2 kg; el paso 6 sí lo dice, y al salir también. Capturas 2258 y 2261.

**5. "Confirma el odómetro" no dice dónde (1.0.132)**
- Al tocar "Iniciar reparto" en la vuelta 2 sale ese aviso y se queda en el paso 7. Hay que dar "Atrás" tres veces. Capturas 2259 y 2260.

**6. El aviso de foto negra trae un código interno (1.0.132) (D)**
- Dice "foto negra en la revisión del vehículo (2027-08-12, cxF)". Era la foto de la carga: debería decir eso.

**7. La vuelta 2 no vuelve a pedir la revisión del vehículo**
- Quedan la inspección y las 4 fotos de la mañana; solo pide odómetro y tanque. Si hubo un golpe entre vueltas, no se sabe en cuál.

## Cosas confusas
1. Para pedir permiso de crédito son tres toques; en el segundo parece que ya se pidió. Capturas 2263 y 2264.
2. En el mayoreo no propone precio: viene en blanco. Captura 2241.
3. En la vuelta 2 la hora de llegada decía "~8:12" y eran las 9:46. Captura 2258.

## Ya funciona
1. **Permiso para pasar el límite de crédito (1.0.132):** límite $333, venta de $450. Con permiso ya guarda, y al dueño le avisa. Capturas 2262 a 2265.
2. **Foto negra de la mañana (1.0.132):** al dueño le llega URGENTE (D).
3. **Abrir la app (1.0.132):** en el S7 no se congeló.
4. Transferencia sin folio o con "12": no deja. La ventana ya dice "Por transferencia (todo)". Captura 2239.
5. Mayoreo: a $400 no deja ni pedir permiso ni seguir; con permiso a $420 guarda. Capturas 2242 a 2245.
6. La vuelta 2 no se mezcla con la primera: ventas, cajas, efectivo, odómetro y tanque empiezan bien.
7. Sin la foto de las cajas no deja enviar el cierre y regresa a ese paso. Captura 2269.
8. Mi comisión de hoy, $36, está bien: el mayoreo paga la mitad y lo fiado paga hasta que se cobra.
9. El dueño recibió las dos vueltas por separado: 2 cierres, venta total $2,238 y su caja exacta (D).

## Números
| | Vuelta 1 | Vuelta 2 |
|---|---|---|
| Ventas | $1,338 | $900 |
| Efectivo | $888 | $0 |
| Transferencia | $450 | $450 |
| Crédito | $0 | $450 |
| Regresó | 1 caja, 2 kg, 3 vacías | 1 caja, 2 kg, 2 vacías |
| Odómetro | 92,380 a 92,400 | 92,400 a 92,410 |
