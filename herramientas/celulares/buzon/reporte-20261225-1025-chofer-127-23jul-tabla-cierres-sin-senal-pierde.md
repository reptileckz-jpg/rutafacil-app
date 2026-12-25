# Chofer (S7) · viernes 23 de julio de 2027 · 1.0.127 · Cerrar la app a la fuerza: 6 de 6 bien con señal, 1 perdida sin señal

Fecha simulada solo dentro de RF Pruebas. Precio: $450 caja. (D) = lo vio el dueño. `ultimaFalla`: no la revisé.

## Resultado
- El dueño recibió contando lo real: $3,157, 1 llena y 7 vacías. Bodega: 13 llenas, 15 kg y 132 vacías (D).
- La caja que "falta" la puso como merma para no cobrármela (D).

## Tabla de cierres a la fuerza
Cada venta: 1 caja ($450) y $1 de abono. El tiempo cuenta desde que la venta aparece en la app; entre paréntesis, cuándo terminó la orden de cerrar.

| Cierre | Cliente | ¿Ventas cargadas antes de recargar? | ¿Está después? | ¿Duplicada? | Deuda |
|---|---|---|---|---|---|
| 0.5 s (0.9) | El Jarocho | la app aún no cargaba | sí | no | −1 |
| 0.8 s (1.1) | Doña Chela | aún no cargaba | sí | no | −1 |
| 1 s (1.3) | Meche | aún no cargaba | sí | no | −1 |
| 1.5 s (1.9) | Doña Chela | aún no cargaba | sí | no | −1 |
| 3 s (3.3) | Doña Chela | aún no cargaba | sí | no | −1 |
| Deslizar 1 s (4.0) | Doña Chela | aún no cargaba | sí | no | −1 |
| **Sin señal 0.5 s (0.8)** | Doña Chela | aún no cargaba | **no** | no | no bajó |

## Errores
**1. Sin señal, cerrar a 0.5 s de guardar pierde la venta (igual que el 20 de julio)**
- Al reabrir sin señal ya no estaba, y al volver la señal tampoco.
- `d86`: último evento antes de cerrar, `envia` con log 6; al abrir, `abre` con c0 true, mismo día, **log 6** y P 3; `abierto` con log 6. La venta 7 no llegó a la copia del celular.
- Ojo: en el caso de 0.5 s con señal la venta sí se guardó, aunque `d86` tampoco alcanzó a anotar ese `guarda`. La falta del evento por sí sola no prueba nada; lo que cuenta es el log al abrir.
- `JSON.stringify(S).length`: 2.09 millones. Cada `guarda` tardó de 0.12 a 0.42 s, más la espera de 0.25 s antes de guardar.

## ¿App o método?
- **En este caso, la app.** Mi guion abre un momento con la fecha real, pero en las 8 aperturas del día leí la página justo antes de recargar (a 0.5 s de abrir): `S` todavía no existía y `d86` no tenía ningún `inicio` con la fecha real. La app no tuvo oportunidad de tocar los datos.
- Las pérdidas del 9, 10, 17 y 20 de julio fueron con el mismo guion, así que lo más probable es que también fueran de la app. No tengo esa lectura de aquellos días, así que no está probado.
- **Con señal, la 1.0.127 va 8 de 8 bien** (2 el 22 y 6 hoy); la 1.0.125 había perdido 4 de 7. Deslizar ya no baja la deuda doble. Cada tiempo se probó una vez.

## Cosas confusas
1. "Pedido de un cliente": en 3 de 4 pedidos el primer intento de Guardar no guardó; el segundo sí. Puede ser mi forma de tocar.

## Ya funciona
1. El cierre notó el dinero de más: "Sobran $451". Capturas 1818, 1819.
2. La deuda de El Jarocho coincide con la del dueño: $83 al abrir.
3. Los 6 descuentos se ven con fecha y motivo ($3,040), incluidos los dos de $450 del 22. Captura 1803.
4. Subida después del cierre: 0 pendientes a los 11.2 s.

## Números del día
- **Real:** salí con 8 cajas, vendí 7, regresa 1; $3,150 + $7 de abonos = $3,157; 7 vacías.
- **Anotado:** 6 cajas, regresan 2; $2,700 + $6 = $2,706; 6 vacías.
- 91,325 a 91,345 km. Tanque 3/4, sin gasolina.
