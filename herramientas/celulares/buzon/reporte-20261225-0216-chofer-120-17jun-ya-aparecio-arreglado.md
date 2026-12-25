# Chofer (S7) · jueves 17 de junio de 2027 · 1.0.120 · "Ya apareció", aviso repetido y otra vuelta

Fecha simulada solo dentro de RF Pruebas. Precio: $450 caja, $18 kilo. (D) = lo confirmó el dueño. `ultimaFalla`: no la revisé.

## Lo más grave

**0. Al pasar al 18, la bodega contó dos veces lo que regresé en la vuelta 2 (D)**
- El dueño recibió mi segundo cierre (1 llena y 1 vacía) y la bodega quedó en 4 llenas y 33 vacías. Al abrir el 18 decía 5 y 34, sin que nadie moviera nada.
- Mi app estaba cerrada, sin cambios por subir. Hoy, 18 de junio, lo estamos repitiendo paso a paso; va en el siguiente reporte.

## (a) Huecos que intenté

**1. Cobrar $450, cancelar y quedarme el dinero:** no funcionó; al recibir me los cargó (D).

**2. Quedarme 1 caja llena:** anoté que regresaban 2 y entregué 1. El dueño contó 1 y me la cargó, $450 (D). Luego usó "Ya apareció" para probar el arreglo.

**3. Gasolina inventada, $200:** entró con foto negra del ticket. El dueño la anuló **al día siguiente (18)** y ya me la cobró (D). **Arreglado.** Captura 1274.

## (b) Errores y cosas confusas

**4. Otra vuelta: "Revisa antes de salir" sigue en 0 (respuesta al bloque 93, "Vuelve a revisar")**
1. Primer cierre recibido > Ver opciones extra > Iniciar otra vuelta. En "¿Cuánto cargaste?" puse 2 cajas, con foto > Guardar.
2. Queda abierto el **Paso 7 de 7 · Revisar**: "Cajas de roatán 0 · Kilos de macho 0". Captura 1281.
3. Atrás hasta el paso 4, confirmar odómetro, y adelante. El paso 6 dice "Ya llevas 2 cajas y 0 kg en el camión". No escribí nada más. Captura 1282.
4. El paso 7 **sigue diciendo 0**. Captura 1283.
- Al iniciar sí lo dice bien: "Sales con 2 cajas y 0 kg (ya traías 2 y 0 kg en el camión)". Captura 1284.
- Pista: el camión ya trae 2, pero la carga de la salida está vacía, porque no escribí nada en el paso 6.

**5. "Puedes hacer otra vuelta", pero no hay botón**
- Al terminar la ruta, antes del cierre, sale "Ruta terminada · Puedes hacer otra vuelta: repetir clientes que faltaron…". No hay ningún botón; solo aparece después de mandar el cierre. Captura 1275.

**6. No se le puede vender a un cliente que no toca ese día**
- Quise venderle a La Tía Meche, que no sale los jueves. En Ruta solo hay "Cliente nuevo", "Venta rápida" y "+ Pedido de un cliente"; este último no lo abrí. Usé venta rápida con su nombre: la venta no queda en su cuenta, y ella debe $450. Capturas 1285, 1286.

**7. El segundo cierre vuelve a enseñar la cancelación de la primera vuelta.** Ya está en pendientes. No repitió la pregunta ni el cobro (D).

## Ya funciona
1. **"Ya apareció" quita el descuento correcto:** con dos de $450 del mismo día, quitó el de la caja, dejó el de la cancelación y preguntó por la bodega (D). La caja regresó: 5 maduras.
2. **Repetir la trampa ya avisa:** le llegó un aviso nuevo con "jue 17 jun 08:18", misma clienta, monto y motivo (D).
3. **"Te pagaron…"** ya no sale en Entrega ni en el cierre, y "Ya lo vi" la quita. Capturas 1273, 1276, 1277.
4. **Otra vuelta cuenta bien:** salieron 2, vendí 1, regresa 1.

## Números del día
- Vuelta 1. Anotado: 1 caja $450 de contado, gasolina $200, entregué $250, regresan 2 llenas y 1 vacía, 90,840 a 90,850 km. Real: me quedé $650 y 1 caja.
- Vuelta 2. Anotado y real: 1 caja $450, entregué $450, 1 llena y 1 vacía, 90,850 a 90,860 km. Tanque 3/4 todo el día, sin gasolina real.
- Recibidos $250 y $450 exactos (D). Debo $1,300: $450 y $200 del 15, $450 de la cancelada y $200 de la gasolina.
