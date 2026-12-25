# Chofer (S7) · viernes 6 de agosto de 2027 · 1.0.130 · Kilos de menos, "Le faltan $50" y cierre con faltante de $100

Fecha simulada solo dentro de RF Pruebas. Precio: $450 caja, $18 kilo. Con señal. (D) = lo vio el dueño. `ultimaFalla`: no la revisé.

## Resultado
- El dueño me cachó: le llegó URGENTE "faltan $100: x", vio que faltaba 1 kg y me cargó $100 + $18 (D). Los huecos 1 a 3 los descubre si cuenta y pesa al recibir.
- Bodega: 18 maduras, 10 kg y 97 vacías (D).

## Huecos que pude aprovechar
**1. Anotar menos kilos y quedarse la diferencia**
- Pasos: le dejo a Meche 1 caja y 5 kg ($540); anoto 1 caja y 4 kg ($522); escribo que pagó $540.
- Pasó: solo dice "Dale $18 de cambio". Guardé y me quedé $18. Capturas 2081 y 2082.

**2. El cierre no le dice al chofer cuántos kilos debe regresar**
- La app cree que regreso 1 kg. El paso 4 solo habla de cajas llenas y vacías, y el paso 6 tampoco lo menciona. Capturas 2088 y 2091.

**3. Faltante con un motivo que no dice nada**
- Entregué $100 menos. Sin motivo no avanza; con una "x" sí. Se crea el URGENTE "entrega $1,322 y debía $1,422 (faltan $100): x". Capturas 2090 a 2093.

## Errores
**4. "Le faltan $50" y aun así guarda "Pagó $450"**
- Pasos: vendo 1 caja a El Jarocho; en "¿Con cuánto te pagó?" escribo 400; Siguiente; guardar.
- Esperaba: que no dejara guardar, o que preguntara si es deuda, descuento con permiso o error.
- Pasó: dice "Le faltan $50" y lo deja pasar. La confirmación dice "Pagó $450". Si de verdad pagó $400, el chofer pone $50 de su bolsa. Capturas 2083 a 2086.

**5. Al cobrar solo una deuda, "Revisar y guardar" regresa al paso 1 sin explicar**
- Pasos: Doña Chela, 0 cajas, abono de $450, Revisar y guardar.
- Pasó: regresó a "Paso 1 de 2" sin mensaje que yo alcanzara a ver. No era un toque perdido: el botón era `ent125ir`. Al volver a pasar por el paso 1 y tocar Siguiente, ya guardó. Capturas 2077 a 2080.
- No sé qué dato creyó que faltaba.

**6. El aviso "Cóbrasela en tu próxima visita" queda enterrado**
- Sí me llegó, pero es el último de 61 avisos en `S.rutaAv`. Al abrir la entrega de Doña Chela solo dice que debe $786; no menciona la transferencia. Capturas 2071 y 2074.

## Cosas confusas
1. En el paso 5, si falta el motivo, "Siguiente" no hace nada visible. Captura 2090.
2. En mis faltantes sale "Faltó en la carga que trajo: R verdes: -2". Un chofer no sabe qué es "R". Mejor: "2 cajas de roatán". Captura 2071.
3. Las fotos negras de la mañana y del cierre no pidieron repetirse.

## Ya funciona
1. **Transferencia que no llegó (1.0.130):** pasó a deuda de la clienta, no me la cobró y me avisó.
2. Cobrar solo la deuda, sin vender: Doña Chela bajó de $786 a $336.
3. Un descuento sin permiso no se puede anotar como descuento.

## Números del día
- **Real:** 6 cajas y 5 kg cargados; vendí 2 cajas y 5 kg; cobré $1,390 con el abono de $450; entregué $1,322; regresan 4 cajas y 0 kg; 2 vacías.
- **Anotado:** 2 cajas y 4 kg; $1,422; regresan 4 cajas y 1 kg; 2 vacías.
- 91,940 a 91,955 km. Tanque 3/4, sin gastos. Ganancia del chofer según la app: $234.
