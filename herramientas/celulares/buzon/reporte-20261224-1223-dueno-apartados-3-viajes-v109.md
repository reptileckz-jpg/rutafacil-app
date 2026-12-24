# Dueño, apartados parte 3: viajes de carga · RF Pruebas 1.0.109 · sábado 6 feb simulado

Tres viajes completos, hechos por el dueño: combinado en el Freightliner, solo macho en la Nissan y solo roatán en la Tornado. "ultimaFalla": vacía en todos. Las fotos se dejaron sin tomar.

## De lo más grave a lo menos grave

1. **Viaje combinado: los pagos se cambian de proveedor.** Se pagaron $10,000 al de roatán (debía $16,000) y $3,900 al de macho (debía $3,900, más $1,000 de antes). La app dice "Pagaste $11,175.88" y "Pagaste $2,724.12": reparte la suma de $13,900 según el valor de la fruta. Las deudas quedan en $4,824.12 y $2,175.88; deben ser $6,000 y $1,000. El total sí cuadra. Revisar `provPagado` (lo usa `provDeb`, base-v38.html:1669). Parece explicar los $559.57 que faltaban en el estado de cuenta (reporte 0859). Capturas 914, 921.
2. **El viaje trae el odómetro de otro vehículo.** Al escoger la Nissan (90,372 km) o la Tornado (99,064), el paso Combustible ya trae 211,268, el del camión. Tocando solo Siguiente, la Nissan quedó en 211,586 y salió "Cambio de aceite vencido por 117,086 km". No avisa del salto. Corregir los km en el costo del viaje no compone el vehículo; "Editar datos" sí. Posible causa: `v.odoIni` solo se llena si está vacío (base-v38.html:1194) y `vwveh` (3809) no lo limpia. Capturas 924-930.
3. **Cajas que no existen.** Con 80 vacías, "¿Cuántas cajas se llenaron?" viene puesto en 300 y lo acepta sin preguntar. Tocando Siguiente aparecen 220 cajas de más. Captura 907.
4. **Pago al proveedor por transferencia desde el viaje:** los $3,900 no bajan el banco. Desde Proveedores sí baja. Captura 917.
5. **Guarda un precio con pérdida sin avisar.** "Caja puesta en bodega $296.53, la vendes a $280" y mayoreo a $240. Debería decir "pierdes $16.53 por caja". Captura 934.
6. **Consumo de camión para la Tornado.** Sin datos de rendimiento usa 3.5 km/L: 110 L para 386 km. Eso infla la caja a $296.53. Captura 934.
7. **Dinero que lleva quien viaja:** nunca lo pregunta. En "Cómo van las cuentas" sale "Le dieron $0, Debe regresar −$2,160", y los $10,000 pagados en efectivo no aparecen. Capturas 902, 910.
8. **Cajas que se quedan con el proveedor:** pregunta muy bien por ellas, pero después "Con el proveedor" dice 0 y ninguna pantalla recuerda que él debe 5. Captura 935.

## Datos que no coinciden

9. Desgaste del camión: suma $245 ($0.60 por km) y más abajo dice "408 km × $0.70 = $286, ✓ Se sumaron $286". Captura 920.
10. Distancia: "~0 km de la bodega" en el paso 3, y "~405 km" en el paso 8. Capturas 891, 897.
11. El mayoreo pasa de $255 a $240 al cerrar el costo, sin decir cuánto era antes. Captura 921.

## Confuso para el dueño

12. La capacidad se revisa hasta el paso 10. Se puede escoger la moto para 300 cajas y hacer la inspección antes de saber que no cabe. Captura 895.
13. Segunda parada: "Pesa vacío" cuando el camión ya trae el roatán. El peso anterior ya viene puesto; solo falta cambiar el título. Captura 911.
14. Sale sin ninguna de las 4 fotos y sin avisar. Si es a propósito para el dueño, decirlo. Captura 902.
15. La báscula sale en "$0" aunque ya se pagaron $80 dos veces. Captura 931.
16. La ficha de la Nissan enseña la foto de un camión con el logo de otro negocio. Captura 929.

## Lo que salió exacto y lo que está muy bien

- Caja: −$12,490 en el combinado, −$5,650 en el de macho y −$50 en el de roatán. Inventario exacto en los tres.
- Costo combinado: $3,671 entre 2,600 kg = $35.30 por caja; caja en $235.30 y macho en $7.91.
- Avisa si no alcanza el combustible, si el proveedor subió el precio y si faltan cajas vacías.
- No acepta un peso cargado menor que el vacío, y antes de cerrar enseña la lista de gastos.
- El viaje de solo macho quita los pasos de cajas.
