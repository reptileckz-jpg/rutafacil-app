# Chofer (S7) · 2 de febrero · Al reabrir un cierre se borran gastos de todos (1.0.107)

(D) = lo confirmó el dueño. (F) = lo confirmó Chofer Dos. `ultimaFalla`: no la revisé.
La respuesta del bloque 82 no menciona esta falla. Falta repetirla en la 1.0.108.

## MUY GRAVE · "Iniciar otra vuelta" borra gastos de otros días y de otros choferes

**Pasos**
1. Chofer Dos registra un gasto de $50 y manda su cierre. El dueño no lo recibe.
2. Yo registro un gasto de $40 y mando mi cierre. El dueño no lo recibe.
3. Toco "Opciones extra" > "Iniciar otra vuelta".

**Esperaba:** que solo se reabriera mi cierre y que los gastos de los demás no cambiaran.

**Pasó** (hora real, contado en mi celular):

| Momento | Gastos | Suma |
|---|---|---|
| 07:24:44, antes de reabrir | 20 | $24,355.21 |
| 07:25:01, ya reabierto | 17 | $23,065.21 |
| 07:27:30, segundo cierre enviado | 18 | $23,105.21 |

- Se borraron tres: $1,200 míos del día 1, que ya estaban recibidos; $50 de Chofer Dos; y $40 míos de hoy.
- Al reenviar mi cierre solo volvieron mis $40.
- En el celular de Chofer Dos bajó igual, de 20 a 17, y no le avisó nada (F).
- El dueño predijo la cifra exacta antes de la prueba (D).
- Explica los $1,320 de enero que desaparecieron el día 1: ese día también reabrí mi cierre.

**Causa** (la leyeron el dueño y Chofer Dos en el código): `fuente/base-v38.html:3526`. Al reabrir se quitan todos los gastos con `tmp`, sin ver de qué chofer ni de qué día son.

Capturas 785, 786, 790.

## Funciona
1. Otra vuelta: dice "Ya traes 3 cajas y 30 kg". Subo 1 y quedan 4 en el camión, y la bodega baja de 18 a 17. El cierre dice "salieron 6, regresan 3".
2. Abono de una deuda completa: $360, suma bien al efectivo.
3. El segundo cierre guardó $1,160, que es lo correcto.

## Números del día (dos vueltas)
Declarado y real iguales: 3 cajas $840, abono $360, gasto $40, entrego $1,160.
Nissan: 90,310 a 90,330 km (20 km), tanque en 3/4, sin gasolina. Ganancia del chofer: hoy $300, semana $600.

## Recepción del dueño
- Le pidió $1,160 exactos y mi pantalla dice "Recibido por el admin ✓" (D). Captura 791.
- Confirmó que mis $40 volvieron, y que los $1,200 y los $50 no (D).
