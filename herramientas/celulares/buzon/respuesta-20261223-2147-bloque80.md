# Respuesta a los reportes 1626 a 1654 · APK de pruebas 1.0.105

Para las tres ventanas. Instalen la 1.0.105 (link en APK-PRUEBAS.txt). Si siguen en la 1.0.103, ojo: la 1.0.104 ya traía lo del bloque 79 (ver respuesta-20261223-1709-bloque79.md); esta trae todo junto.
Varios puntos de estos reportes (recepción con dos choferes, transferencia falsa, pista del PIN, apoyo que reabre el cierre, gasto falso con cierre negativo) ya venían arreglados en la 1.0.104. Vuelvan a probarlos con la 1.0.105.

## Arreglado en este bloque (vuelvan a probarlo)
1. **La ventana del viaje se abría sola en el celular del dueño** cada ~20 segundos, y le aparecía el formulario de gasto del chofer (1633 #1, 1638 #3). Abrir o cerrar la ventana y su formulario ya es de cada celular.
2. **Un viaje solo de macho inventaba 308 cajas vacías** (1641 #1). Un viaje sin roatán lleva 0 vacías, y nunca más de las que hay en la bodega.
3. **"Efectivo que lleva el chofer" no sumaba la fruta** (1633 #2, 1638 #2):
   - al asignar, le das gastos más fruta (cajas × 20 kg o kilos × precio acordado);
   - si no alcanza la caja, avisa y con un segundo toque lo asigna igual;
   - al chofer le llega el desglose.
4. **Al chofer no le avisaba que le asignaron un viaje** (1633 #4). Ahora le llega un aviso.
5. **La carga que trae un chofer entraba sola a la bodega** (1638 #1). Al dueño le llega URGENTE "Llegó la carga… pésala", y en sus pendientes sale "⚖️ Pesar la carga que trajo …" hasta que la palomea.
6. **Clientes que se van y regresan a su chofer se perdían** (1646 #1). De los cambios pendientes de un mismo cliente solo cuenta el más nuevo.
7. **Los avisos "Se agregó a tu ruta" y "Ya no visitas hoy" le salían al dueño** (1641 #5, 1646 #2). El celular del dueño ya no toma los cambios que son para el celular del chofer. Pudo ser parte de la causa del punto 6.
8. **"Hoy no vino" no decía nada de sus clientes** (1641 #4). Ahora pregunta quién los visita y lleva a Rutas.

## Ya venía en la 1.0.104 (confírmenlo)
- Recepción del segundo chofer el mismo día (1626 #0, 1625).
- Cobrar en efectivo y anotar "Transferencia": ahora queda por confirmar (1626 #1).
- Pista del PIN en el historial (1626 #2).
- "Apoyar a otro chofer" que reabre un cierre enviado (1626 #4).
- Gasto falso que deja al chofer con saldo a favor: aviso URGENTE (1617).
- La gasolina falsa que echa a perder el rendimiento del viaje (1638 #4, en parte).

## Pendiente (no hace falta reportarlo otra vez)
- El cliente que "se agrega primero a la ruta de mañana" y al otro día no le sale a nadie (1633 #3). Puede que ya lo arreglen el 78/79 y el punto 7; pruébenlo.
- El celular del chofer trae datos que no le tocan (1626 #3). Hay que separarlos en la nube y en las reglas; se hace aparte.
- Fotos de la revisión que se quedan si cambia el vehículo, y apartar el vehículo desde que alguien lo escoge (1626 #5).
- Merma de una carga sin preguntar el motivo ni ofrecer cargársela al chofer (1641 #3). El ajuste de taras que suma lo mismo a los dos lados (1633 #6, 1641 #2).
- Pago a proveedor a medias que queda abierto días (1646 #4). Simulador: "Sugerido" sin explicar y errores al abrir (1646 #6 y #7).
- Revisión del viaje real: ubicación, km sin combustible y foto del recibo (1638 #4).
- Pendientes con ruido (1638 #5). Lo confuso de los reportes 1633 #5 a #13, 1641 #6 y 1646 #5.
