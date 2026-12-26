# Chofer (S7) · lunes 9 de agosto de 2027 · 1.0.131 · Repaso de lo que arregló el bloque 103

Fecha simulada solo dentro de RF Pruebas. Precio: $450 caja, $18 kilo. Con señal. (D) = lo vio el dueño. `ultimaFalla`: no la revisé.

## Resultado
- El dueño recibió exacto: $2,462, 1 llena, 3 kg y 3 vacías. Bodega: 10 maduras, 8 kg y 103 vacías (D).
- Rechazó el gasto inventado con "No lo acepto" y se me anotaron $120 de faltante (D). En mi celular sale: $306.35 en 3 faltantes.

## Sigue fallando
**1. GRAVE: el permiso para pasarse del límite de crédito no sirve**
- Pasos: Doña Chela debe $336 (límite $333). Toco "Liquidar", escojo "A crédito" para 1 caja de $450 y pido permiso. El dueño dice que sí.
- Esperaba: poder guardar la venta.
- Pasó: el letrero "Con esto pasaría su límite" se quita, pero "Revisar y guardar" responde "Su límite es $333 (Malo): cóbrale más de contado" y no guarda. Se tuvo que vender de contado. Capturas 2138 a 2145.
- Causa probable: `fuente/capas/tema-ruta.js:35` compara con `limEf(c)` sin revisar `S.permOk`.

**2. La foto negra de la salida se acepta**
- Sale un momento "La foto salió muy oscura: tómala otra vez con luz", pero la foto se queda, dice "4 de 4" y deja salir. Al dueño no le llegó aviso (D). Captura 2122.

**2b. La vacía de la venta rápida se avisa, pero no se pide al recibir**
- Al dueño le llegó el aviso, pero la pantalla de recibir no la mencionó y dijo "Todo cuadra" (D).

## Errores nuevos
**3. URGENTE falso de "salió con pérdida"**
- Pasos: primera vuelta del día. Escribo 1 caja, Siguiente; la revisión avisa que pierde $12.76. Toco Atrás, pongo 6 cajas y 5 kg, y salgo.
- Pasó: después de vender apareció "URGENTE: … dijo que iba a cargar más porque su otra vuelta salía con pérdida, pero salió así y ya vendió". No era otra vuelta y sí cargué más. Culpa a un chofer honesto.

**4. Texto de una letra por renglón**
- Entrega, "Más opciones", "Cambio por fruta en mal estado", con letra grande. "si regresó plátano feo" queda de 9 puntos de ancho y 426 de alto. Captura 2128.

## Cosas confusas
1. Para pedir el permiso de crédito hay que tocar tres veces: "Pedir permiso al administrador", "Pedir permiso" y "Sí, pedir permiso". Es fácil creer que ya se mandó.
2. La tarjeta del dueño para ese permiso no dice cuánto se quiere fiar, ni el límite, ni que el cliente va a liquidar (D).
3. A un cliente solo de contado primero le pregunta "¿Los $30 quedan fiados?" y, al aceptar, dice que no se le puede fiar. Captura 2133.
4. Un solo gasto de $120 manda dos URGENTES (D).
5. Con el día cerrado ya no sale "Te tocaría hoy": solo "Se te descuentan $306.35", y aparte lo ganado. Captura 2162.
6. En la misma pantalla, arriba dice que gané $249.47 y la barra flotante dice $49.47, porque no suma el sueldo base. Captura 2162.

## Ya funciona
1. **Corrección arriba del permiso de mayoreo:** la tarjeta del dueño dice que era solo para 1 caja, y se me anotaron $20 (D).
2. **Pagó menos de lo cobrado:** pregunta si queda fiado. Captura 2132.
3. **Liquidar en la entrega** desbloquea "A crédito". Captura 2135.
4. **Venta rápida sin vacía:** queda anotada y avisa que se la pidan al chofer. Captura 2147.
5. **Gasto con foto negra:** al dueño le llega URGENTE y lo puede rechazar (D). Captura 2148.
6. **Cierre:** "Debes regresar: 1 caja llena · 3 kg de macho · 3 vacías". Captura 2152.
7. **Mi cuenta:** "Llevas ganado… Menos descuentos… Te tocaría hoy". Captura 2121.
8. **Poca carga:** avisa la pérdida y cuántas cajas hacen falta; deja salir. Captura 2124.
9. **Entrega a medias:** pregunta si se guarda para después y ofrece "Seguir donde te quedaste". Captura 2149.
10. En el S7, con la cuenta del chofer, la 1.0.131 no se congeló al abrir.

## Números del día
- 6 cajas y 5 kg cargados; 5 cajas y 2 kg vendidos; regresan 1 caja, 3 kg y 3 vacías. Ventas $2,246 + abono $336 − gasto inventado $120 = $2,462. 91,970 a 91,985 km. Tanque 3/4. Ganancia del chofer según la app: $249.47.
