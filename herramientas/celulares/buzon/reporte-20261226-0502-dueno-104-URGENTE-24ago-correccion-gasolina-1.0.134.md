# Dueño, parte 104 · URGENTE · martes 24 de agosto simulado · 1.0.134

## 1. GRAVE · Aprobar la corrección de un cliente cambia la venta de OTRO cliente
**Pasos**
1. Vuelta 1: el chofer vende 1 caja a la clienta A ($450) y otras tres. Manda su cierre y se lo recibo.
2. Vuelta 2: vende 2 cajas al cliente B ($900). Luego abre "Corregir" de la clienta A (vuelta 1) y pone 1 caja, $430, "Le cobré menos".
3. A mí me sale: "Clienta A · Antes: 2 cajas, pagó $900 · Ahora: 1 caja, pagó $430". Apruebo.

**Esperaba:** que A pasara de $450 a $430.
**Pasó:** la venta de **B** bajó de 2 cajas/$900 a 1 caja/$430, y a **A** le subió la deuda de $250 a $270. La venta del día bajó de 2,700 a 2,250 y al chofer le quedó 1 caja que no trae.

**Es un hueco:** a su cierre solo le pide $430. Un tramposo entrega $430, la app le dice "✓ Cuadra" y se queda con $470.

**Causa:** `S.corrs` guarda `logI` (la posición en el log) y no el `id` de la venta. En la vuelta 2 el log empieza de nuevo, y la posición 0 ya es B (`c: 11, logI: 0`, y `S.log[0].c` es 14). Hay que guardar el `id`, comprobar que el cliente coincida antes de aplicar, y buscar la venta también en las vueltas ya recibidas. Capturas 2234 a 2236.

**Cómo se arregló a mano:** conté 0 llenas y $900, guardé el sobrante en la caja y escogí "Se vendieron y la app no las guardó". La caja y la venta quedaron bien, pero A sigue debiendo $20 de más.

## 2. GRAVE · El rendimiento de gasolina está mal calculado de raíz
- La app usa **km del día ÷ litros del día**. El día que se llena el tanque sale absurdo: 60 L y 10 km = 0.2 km/L.
- Entonces pasan dos cosas: llega un URGENTE falso ("cargó 60 litros y solo recorrió 10 km… revisa ese ticket") a un chofer honrado, y `rendInfo` (`tema-buzon79.js`, punto 10) **descarta** ese día por imposible. La gasolina de reparto nunca entra al cálculo; de la Nissan solo quedan 6 datos.
- Lo correcto es de **tanque lleno a tanque lleno**: km entre dos llenadas ÷ litros de la segunda. Y para el aviso, comparar con lo que le cabía: iba en 1/4 de 80 L y quedó lleno, o sea 60 L exactos. La app ya sabe los dos niveles.
- La recarga no pide odómetro ni pregunta "¿quedó lleno?".
- "5.2 km/L esta semana" son los últimos 7 registros aunque sean de hace meses (`l66.js:83`). La ficha dice 8.4.

## 3. GRAVE · El desgaste por km no aprende de lo que se gasta
- La Nissan lleva **$7,470** en servicios (aceite, llantas, frenos y una ponchadura) en 3,390 km: **$2.20 por km**. La app sigue con $0.25 fijos.
- El Cuadre no resta los $2,400 de llantas de hoy: en el mes dice "se pagan del fondo del desgaste", pero ese fondo juntó $64.75 en agosto. La ganancia sale inflada.
- El costo real por km es de unos **$5.05** (gasolina 2.85 + servicios 2.20), no $3.10.
- Propuesta: "Según tus servicios, el desgaste real es de $2.20 por km. ¿Lo cambio?".

## 4. Otras fallas
1. **Ticket de $1,440 de gasolina con foto negra:** no llegó aviso, y al recibir tampoco lo dice.
2. **"Sobran $470" y "Falta 1 caja ($450)"** salen en dos pantallas separadas. La app debería juntarlas: "Parece una venta que no se anotó".
3. **"Le cobré menos"** se vuelve deuda del cliente ($20) sin preguntar si fue descuento.
4. **"Registrar servicio"** no pregunta si se paga de la caja o del banco: lo toma de la caja.
5. El servicio "queda en el historial", pero en Taller no hay lista de servicios. Llantas y frenos no tienen recordatorio; solo el aceite. Captura 2230.
6. En Cuadre → Mes, "Por chofer" dice 28,354 y 16 días; arriba dice 27,454 y 19 días.
7. "Sobró $1,252" en el mes no dice de qué días viene (2, 6 y 10 de agosto).
8. La foto de la camioneta Nissan es de un camión de carga. Captura 2225.

## Bien
- ✅ Llantas $2,400: la caja bajó exacto (11,666.15 → 9,266.15).
- ✅ Costo de gasolina por km: 24 ÷ 8.4 = 2.85. Desgaste anual: 0.25 × 26,400 = 6,600.
- ✅ Vuelta 1 ($360) y vuelta 2 ($900) recibidas: caja 10,526.15; bodega 5 llenas y 130 vacías; neto −1,336.46, exacto.
- ✅ Transferencia confirmada: banco 1,900.46 → 2,350.46.
- ✅ Arreglo 12: "Revisar" en la vuelta 2 ya dice 2 cajas.
- ✅ Al recibir, se ve la explicación que escribió el chofer.

ultimaFalla: ninguna.
