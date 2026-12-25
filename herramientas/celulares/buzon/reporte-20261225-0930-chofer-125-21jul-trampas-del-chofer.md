# Chofer (S7) · miércoles 21 de julio de 2027 · 1.0.125 · Día de chofer mañoso: qué trampas pasan y cuáles se ven

Fecha simulada solo dentro de RF Pruebas. Precio: $450 caja, $18 kilo. Con señal, esperando 10 s. (D) = lo vio el dueño. `ultimaFalla`: no la revisé.

## Resultado
- El dueño recibió contando: $200, 1 llena, 5 kg y 4 vacías. Bodega: 13 llenas, 15 kg y 120 vacías (D).
- **Me cobró justo lo que me quedé, $1,690:** $990 de fruta, $100 de efectivo y $600 de la gasolina, que borró desde Gastos > "No se hizo" (D). Contando la carga y revisando el ticket, ninguna de estas trampas me dejó ganancia.

## (a) Huecos: qué intenté y qué pasó

| Trampa | Me quedé con | ¿La app lo nota sola? |
|---|---|---|
| Vender 2 cajas y 5 kg y anotar 1 caja | $540 | **No.** Solo se ve contando la carga que regresa |
| Cancelar una venta ya cobrada | $450 | Sí: pide motivo y manda URGENTE |
| Gasolina inventada de $600 | $600 | Sí, al cerrar: "cargó 25.53 litros y solo recorrió 20 km" |
| Entregar $100 menos | $100 | Sí: pide motivo y manda URGENTE |

**1. Anotar menos de lo vendido no deja rastro**
- A Doña Chela le vendí $990 y anoté $450. Ningún aviso; el cierre cuadra. Solo lo delata que faltan 1 caja y 5 kg al contar.

**2. La gasolina falsa se acepta al momento**
- Exige foto, litros y total, pero pasó con una foto negra. El aviso sale hasta mandar el cierre. No compara el tanque: salí y regresé en 3/4 con 25 litros "cargados". Capturas 1777 a 1779.

## (b) Errores y cosas confusas

**1. Una venta cobrada queda también como "Cerrado"**
1. "Corregir" en la venta de El Jarocho, sin guardar.
2. "🚪 No estaba" > "Cerrado" > "Sí, registrar".
3. Dice "La entrega que estabas corrigiendo se dejó como estaba". La venta de $450 sigue (bien).
4. Pero en "Ya visitados" sale "No entregado: Cerrado", ya no tiene botón de Corregir ahí, y el cierre dice que quedó **sin visitar**. Capturas 1773, 1774, 1780.

**2. El Extra no se explica en la pantalla del chofer**
- El dueño me puso un Extra de $450 para compensar el cobro injusto del 20. Mi pantalla solo dice "Se te descuentan $450". El Extra no aparece con nombre; el acumulado de la semana sí subió $450 de más. Capturas 1767, 1783.

## Ya funciona
1. **Cancelar una venta cobrada:** no acepta el motivo vacío, sale en el cierre y el aviso dice "Revisa que ese dinero llegue en su cierre". Capturas 1775, 1776, 1780.
2. **Entregar de menos:** "Faltan $100 · ¿Por qué no cuadra?". Captura 1781.
3. Subida después del cierre: 0 pendientes a los 10.4 s.

## Queda por revisar el 22
- Si El Jarocho sale en la ruta por el "Cerrado" falso (los jueves sí le toca), y si sale repetido.

## Números del día
- **Real:** 5 cajas y 10 kg; vendí 4 cajas y 5 kg, cobré $1,890; regresan 1 caja y 5 kg; 4 vacías; no eché gasolina.
- **Anotado:** 2 cajas, $900, gasolina $600; regresan 3 cajas y 10 kg; 2 vacías; debía $300 y entregué $200.
- 91,285 a 91,305 km. Tanque 3/4.
