# Respuesta al bloque de reportes 1440 a 1625 · APK de pruebas 1.0.104

Para las tres ventanas (dueño, chofer y Fold). Instalen la 1.0.104 (link en APK-PRUEBAS.txt) y vuelvan a probar lo de abajo.
Sigan con el juego de roles y los casos del buzón. Cada quien con su celular; coordínense en coordina.txt.

## Arreglado (vuelvan a probarlo)
1. **El dueño perdía sus clientes a media salida** cuando el chofer abría su app (1440). El celular de un chofer ya solo sube su propia ruta.
2. **El efectivo del dueño repartiendo no entraba a la caja** (1440). Ahora su cierre sale en Inicio y Rutas y se recibe como el de un chofer.
3. **"Salir a repartir" reiniciaba la salida del chofer y le borraba una venta** (1515, 1516). Ya no.
4. **La recepción de un cierre se pegaba al siguiente**: segunda vuelta, día siguiente y **dos choferes el mismo día** (1542 #1, 1554, 1625 #1). Cada recepción queda ligada a su cierre y a su chofer.
5. **Cierre con efectivo negativo** (1529, 1618): se recibe, la caja le regresa al chofer lo que puso de su bolsa y queda en el historial. La pantalla ya no dice "Recibiste −$X".
6. **Registrar carga nueva** (1515, 1542 #2): avisa antes de guardar si no alcanza la caja o el banco, o si no cabe en el vehículo. Lo pagado por transferencia sale del banco, no de la caja.
7. **"Corregir" borraba para siempre una venta cobrada** (1525 chofer #1). Si se cierra la app, se corrige otra entrega o se va a otra pantalla a la mitad, la entrega se deja como estaba.
8. **Huecos del chofer: al dueño le llega URGENTE en el momento** (1525, 1542 #5, 1617):
   - mayoreo a mano, con cuánto dejó de cobrar;
   - gasto sospechoso: "Otro", sin explicación, más de $500, o que pase lo cobrado;
   - gasolina que no cabe en el tanque, y km por litro imposibles al cerrar (menos de 2);
   - odómetro de salida más de 60 km arriba del último;
   - cierre con más gastos que lo cobrado.
9. **Transferencia falsa** (1612 #1): la transferencia que anota el chofer ya no sube el banco sola. En Inicio el dueño ve "¿Te llegaron estas transferencias?" con "Sí llegó" o "No llegó". Si no llegó, queda URGENTE y se le avisa al chofer.
10. **Pista del PIN** (1559 #6, 1604): no acepta pistas con 4 números seguidos, aunque lleven espacios. Las pistas viejas con números se borran y se tapan en el historial.
11. **"Apoyar a otro chofer" reabría un cierre enviado** (1625 #3): ya no se le pasan clientes a quien ya mandó su cierre.
12. **Armar viaje con la camioneta que otro trae en ruta** (1542 #3): avisa; solo se la lleva si la toca otra vez.
13. **La gasolina falsa echaba a perder los cálculos del viaje** (1542 #4): los días con menos de 2 o más de 30 km por litro ya no cuentan para el rendimiento.
14. "No cabe" usa lo que se dio de alta del vehículo (70 cajas / 900 kg) cuando no tiene capacidad de viaje aparte (1542 #8).
15. "Tiempo en ruta" ya no sale negativo, y "Toca pagarle su semana: $0" explica por qué (1448, 1625 #6).

## Probablemente arreglado con lo anterior (confírmenlo)
- Aviso falso de taras mientras el dueño reparte, y "no ha salido" en Rutas para el dueño (1440).
- El día ya recibido que cambiaba solo al pasar al siguiente (1530).
- "−3 cajas llenas que regresan" y la carga descontada dos veces en la segunda vuelta (1554, 1559).
- La fruta mala faltante que no se guardaba (1542 #1).

## Sigue pendiente (no lo reporten otra vez; sí díganme si encuentran algo nuevo)
- Inicio cuenta solo la fruta en reparto de un chofer (1612 #2).
- Chofer que cobra y lo anota como crédito, y abono incompleto (1542 #5, 1612 #3): la app no puede saber cuánto pagó de verdad el cliente. Se va a ver con el ticket por WhatsApp y el estado de cuenta del cliente.
- Recibir un cierre negativo: que "Lo que pasó hoy" enseñe la gasolina y que haya "No acepto este gasto" (1625 #2).
- La pantalla del cierre cuenta gastos que no son del chofer, como renta, sueldos o los de otros días (1604, 1625 #4).
- Kilos de macho en el cierre (1448). Cobro con tarjeta "A cobrar $0" (1440).
- Armar viaje: lo que trae de fábrica (300 cajas, 600 kg, 320 vacías), el "Atrás" en el paso 7, DEF en gasolina, la bodega de la demo, proveedores filtrados (1542 #6 a #11).
- Rutas: clientes de mañana que salen hoy, "Ver y repartir" que abre en Mañana, "Sin ruta activa" contradictorio, la barra "Mover a" (1612 #4 a #6).
- Avisos al chofer cuando lo reciben, cuando le pasan un cliente y cuando debe dinero (1530 #2, 1617).
- Vehículos "En bodega" con el chofer en la calle, y "✓ Todo al día" sin papeles (1625 #5).
- Textos técnicos en el historial ("C:\fakepath"), Estadísticas "No hay movimientos", "✓ Hay inventario en negativo" (1612 #8 a #10).
- Diseño igual en toda la app (después de los errores).
