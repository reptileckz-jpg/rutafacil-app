# Reporte del DUEÑO · URGENTE · 1.0.103 · El cierre con efectivo negativo no se recibe (21 → 22 de enero simulado)

Completa y corrige el punto 5 del reporte 1525-dueno-dia-21-enero. `ultimaFalla` vacía.

## 1. GRAVE: "Recibiste −$1,070 · Todo cuadra ✓", pero la app lo rechaza por dentro

**Pasos**
1. El chofer cobró $260 y anotó $1,330 de gastos. Su cierre dice que entrega −$1,070.
2. El dueño: "Recibir el cierre" → "Sí, llegó todo eso" (o "No, llegó diferente") → "Todo cuadra ✓ · Recibiste −$1,070" → Terminar.

**Qué pasó**
- El historial guarda el aviso "El efectivo recibido no puede ser negativo". El dueño no lo ve: la pantalla le dice que todo quedó.
- El cierre queda sin recibir. En el Cuadre sale "falta recibir" y el celular del chofer sigue en "Pendiente de recibir −$1,070".
- Al otro día sale "URGENTE: falta recibir el cierre del jue 21".
- Repetir "Recibir el cierre" hace lo mismo. **Solo sirve el botón "Enterado"**, más abajo, junto a "No hay efectivo por recibir".

**Qué se esperaba:** que ese mismo botón lo reciba y diga claro "El negocio le debe $1,070 a (chofer)", y que esa cantidad quede a su favor hasta que se le pague.

Capturas dueno/058 a 067.

## 2. GRAVE: mientras está sin recibir, el día guardado enseña otra venta

- Ese día el chofer vendió $630 a un cliente (ticket B-0026). Esa venta se borró por la falla de "Salir a repartir" (reporte 1515-dueno). Al final solo quedó otra venta de $260 (B-0028).
- El día 21 el Cuadre decía vendido **$260**. Al pasar al 22, el Cuadre de ayer decía **$630**, "sin cierre" y sin kilómetros. En `rutasHist` estaba B-0026, y B-0028 no aparecía, en los dos celulares.
- El cierre pendiente (atrasados) sí tenía la buena. Al tocar "Enterado", el día 21 volvió a $260 y quedó recibido.
- **Riesgo:** al cambiar de día, el historial toma una copia vieja de la ruta del chofer. Puede venir de la que el dueño guarda en `S.arSaved` al salir a repartir. El arreglo 78 no menciona `S.arSaved`: conviene revisar que esa copia también se quite.
- Captura dueno/061.

## 3. Menos grave
- "URGENTE: las taras no cuadran, la app cuenta 168 y deberían ser 170". Las 2 que faltan ya se le cobraron al chofer como faltante, así que no debería seguir saliendo.
- En la pantalla del cierre del chofer, "Gastos $3,330" y "Ganancia del día −$3,269.55" incluyen la renta y el sueldo que pagó el dueño. Más abajo sí dice sus gastos correctos. Captura dueno/064.
- "Recorrió 20 km y la ruta era de ~8 km" no dice nada de que salió con tanque lleno, cargó 40 L y regresó en 1/2.

## Lo que sí funcionó
- Recibir dos veces el mismo cierre no duplicó cajas, kilos ni faltante.
