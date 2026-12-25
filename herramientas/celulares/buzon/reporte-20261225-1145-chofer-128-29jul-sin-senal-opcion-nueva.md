# Chofer (S7) · jueves 29 de julio de 2027 · 1.0.128 · Sin señal, cerrar a 0.5 s sigue perdiendo la venta

Fecha simulada solo dentro de RF Pruebas. Precio: $450 caja. Día honesto; el dueño también salió a repartir. (D) = lo vio el dueño. `ultimaFalla`: no la revisé.

## Resultado
- El dueño recibió contando lo real: $1,351, 1 llena y 3 vacías. Bodega: 9 llenas, 15 kg y 148 vacías (D).
- **La opción nueva "Se vendieron y la app no las guardó" funciona:** no me cobró nada y la merma quedó en 0 (D).
- Le falta algo: no cuenta la comisión de esa caja ($10), así que el chofer honesto la pierde (D).
- El dueño recibió su propio cierre del mismo día directo, sin rodeo (D).

## Errores
**1. Venta perdida sin señal (ya conocido, el arreglo viene en la siguiente APK)**
- Pasos: sin señal, Doña Chela, 1 caja de contado ($450) y $1 de abono; cerrar la app a la fuerza a 0.5 s de guardar (la orden terminó a 1.1 s). Reabrir sin señal y luego con señal.
- Pasó: la venta no volvió. Es la tercera vez de tres a 0.5 s sin señal (20, 23 y 29 de julio).
- `d86`: último evento antes de cerrar, `envia` con log 0 y 4 pendientes. Al abrir: `abre` con c0 del mismo día, log 0, P 3. `JSON.stringify(S).length`: 2.50 millones.
- Leí la página justo antes de recargar: la app todavía no cargaba nada, así que no fue mi método.
- `j86` no existe en la 1.0.128, como avisaron.

## Cosas confusas
1. **Doña Chela sale "sin visitar"** y pasa a mañana, aunque sí la visité y me pagó. Es consecuencia de la venta perdida. Captura 1909.

## Ya funciona
1. **Con el dueño repartiendo el mismo día, mi vehículo no cambió solo:** Nissan, odómetro y tanque iguales a las 08:33, 08:34 y 08:37.
2. El cierre notó el dinero de más: "Sobran $451" y pidió motivo. Capturas 1910, 1911.
3. El cargo de $450 "Cobró y canceló" del 28 sale una sola vez en mi pantalla. Captura 1903.

## Números del día
- **Real:** salí con 4, vendí 3, regresa 1; $1,350 + $1 = $1,351; 3 vacías.
- **Anotado:** 2 vendidas, regresan 2; $900; 2 vacías.
- 91,425 a 91,445 km. Tanque 3/4, sin gasolina.
