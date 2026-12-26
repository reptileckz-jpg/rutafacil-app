# Dueño, parte 101 · URGENTE · viernes 20 de agosto simulado · 1.0.133

## 1. GRAVE: "🏦 Pagar del banco" borra los meses atrasados de un gasto fijo
- Pantalla: Más → Gastos → Fijos.
- Pasos: Internet decía "Debes 6 pagos (mar 6 … ago 6) · $2,700. 'Ya lo pagué' paga el más viejo". Toqué "Pagar del banco" una vez y acepté 450.
- Esperaba: quedar debiendo 5 pagos (2,250).
- Pasó: el gasto salió como pagado y ya no debe nada. En el gasto tampoco dice de qué mes es.
- Con "Ya lo pagué" sí funciona: el plan del Samsung pasó de 5 pagos a 4 y anotó "(abr 15)".
- Causa: el ajuste de `tema-buzon86.js` (cerca de la línea 1748, `fijoAtras86`) solo escucha `fijopag`; falta `fijopag84b` (`tema-buzon84.js:114`), que deja `pag` en hoy.
- Capturas 2175 a 2177.

## 2. GRAVE: el chofer se queda con parte de un abono y el dueño casi no puede enterarse ni cobrarlo
El cliente pagó 450 de deuda; el chofer registró 200 y se quedó con 250.
- La app sí genera una buena pista: URGENTE "quedó con deuda de $250 (abonó $200, antes debía $450) y se fue SIN ticket: confírmalo con el cliente".
- **No se ve en Inicio.** Ahí salen cuatro avisos viejos. Está en Pendientes → Clientes, en el lugar 62 de 87: 61 toques de "Siguiente". Los avisos van del más viejo al más nuevo.
- **"Resolver" no lo resuelve.** Lleva a la ficha con "Registrar abono", "Voy a cobrarle" y "Pagó todo". Ninguno pregunta a quién le pagó.
- Al recibir el cierre sale "Abonos a deudas: $200" y "Todo cuadra ✓", sin recordar que falta confirmarlo.
- Propuesta: los de hoy primero, y en ese aviso dos botones: "Sí, solo abonó $200" y "Pagó más: cobrarle la diferencia al chofer".
- Capturas 2183 a 2188.

## 3. Diseño: botones con una letra por renglón
Ficha del cliente → Cuenta. "Registrar abono" y "Pagó todo" miden 44 de ancho por 335 de alto y se leen letra por letra. El botón "Voy a cobrarle" se queda con el espacio (222 de ancho). Es la pantalla para cobrar, y así no se puede usar bien. Captura 2186.

## 4. Correcciones por aprobar
Funciona: enseña antes y ahora, el motivo, y al rechazar la venta sigue en 450 y el chofer entrega completo. Falta que diga "baja $200 lo cobrado" y que ese dinero quedaría como deuda del cliente. No sale como URGENTE. Captura 2179.

## 5. Menores
- Una sección dice 85 pendientes y la otra 87.
- "se queda 1 cajas".

## Bien
- ✅ Los gastos fijos ya dicen cuántos meses se deben, cuáles y el total. Los botones ya no parten palabras.
- ✅ Plan de 249 desde el banco: banco 2,599.46 → 2,350.46 y el Cuadre bajó lo mismo.
- ✅ Tres toques seguidos en "Sí, guardar" no duplican (chofer). Tickets del día sin repetir.
- ✅ Cierre: 1,350 + 200 = 1,550. Caja 9,970.59 → 11,520.59. Neto −1,406.14, exacto.

ultimaFalla: ninguna.
