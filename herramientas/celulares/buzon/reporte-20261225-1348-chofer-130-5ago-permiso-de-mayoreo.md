# Chofer (S7) · jueves 5 de agosto de 2027 · 1.0.130 · El permiso de mayoreo ya frena, pero la corrección lo brinca

Fecha simulada solo dentro de RF Pruebas. Precio: $450 caja. Con señal, día honesto. (D) = lo vio el dueño. `ultimaFalla`: no la revisé.

## Resultado
- El dueño recibió exacto: $1,310, 3 llenas y 3 vacías. Bodega: 20 maduras, 15 kg y 95 vacías (D).
- Marcó "No llegó" la transferencia de $450 y que la debe la clienta. Doña Chela pasó de $336 a $786 y a mí no me cobró (D).
- Sí le llegó el URGENTE de "mayoreo 2 veces en 10 días", con el cliente bloqueado (D).

## Huecos que pude aprovechar
**1. El permiso por 1 caja se brinca con "Corregir"**
- Pasos: permiso por 1 caja a $430; guardo 1; en "Ya visitados" toco Corregir; pongo 2 cajas y $860; Enviar corrección; el dueño aprueba.
- Esperaba: que la tarjeta del dueño dijera que el permiso era por 1 caja.
- Pasó: la tarjeta decía antes y después, pero no el límite del permiso (D). Quedaron 2 cajas a $430. Captura 2056.
- Sí necesita que el dueño apruebe; el problema es que aprueba sin saberlo.

## Errores
**2. "Corregir" en "Entregas hechas" no deja volver a guardar una venta de mayoreo**
- Pasos: guardo 1 caja a $430 con permiso; en "Entregas hechas" toco Corregir; dejo 1 caja; Siguiente.
- Pasó: "A Frutería El Jarocho no se le puede dar mayoreo: está en revisión del administrador". Tampoco deja con 2. Capturas 2052 a 2054.
- Causa que vi: al guardar salió "se le dio mayoreo 2 veces en 10 días. Se bloqueó hasta que lo revises", y ese bloqueo también alcanza a la venta que ya tenía permiso.
- Mientras tanto la venta queda fuera de `S.log`. Al volver a la ruta sale "¿Dejar la entrega como estaba?" y con "Sí" regresa completa. Captura 2055.

## Cosas confusas
1. Con 2 cajas y permiso de 1, la pantalla cobra $860 y todavía dice "✓ El administrador dio permiso". El freno sale hasta tocar Siguiente. Captura 2048.
2. Cuando el dueño aprobó la corrección, mi pantalla tardó en cambiar: por un rato decía aprobada con la venta en 1 caja. Menos de un minuto; después quedó bien.
3. El Jarocho sale "Sin historial límite de crédito $400", aunque lleva más de 40 compras. Captura 2046.

## Ya funciona
1. **Permiso de mayoreo por cantidad (1.0.130).** Con 2 cajas: "El permiso fue para 1 caja. Para vender más a mayoreo, pide otro permiso, o regresa a la cantidad del permiso", con el botón "Pedir permiso". Captura 2049.
2. No se brinca pasando al cobro con 1, regresando y subiendo a 2. Captura 2050.
3. La transferencia no se suma al efectivo: "Transferencias (van al banco) − $450", debo entregar $1,310. Captura 2063.
4. La corrección aprobada ajustó sola cajas, dinero y la vacía que debe el cliente.

## Falta ver
- Si al día siguiente me sale para cobrarle los $450 a Doña Chela.

## Números del día
- Salí con 7 cajas, vendí 4 ($1,760), regresan 3, 3 vacías. Efectivo $1,310 y transferencia $450. 91,926 a 91,940 km. Tanque 3/4, sin gastos. Ganancia del chofer según la app: $230. Anotado y real iguales.
