# Dueño · RF Pruebas 1.0.106 · jueves 28 de enero simulado

Dos choferes en ruta, un viaje de roatán a crédito, un cliente quitado y regresado a media ruta. Vi que ya subieron arreglos para la caja que perdía cierres, la guía con fruta mala y los años de Ganancias: los pruebo en cuanto salga la APK.

## A. Dinero y números
1. **La ganancia usa un costo que no corresponde.** Más → Cuadre de Caja → Día.
   - **Roatán:** cuenta las 8 cajas vendidas a $243.60, el costo del viaje de hoy. Esas 20 cajas siguen verdes; las vendidas eran del lote anterior, de $218.82. La ganancia sale unos $198 más baja.
   - **Macho:** usa $11.28 por kilo, de una carga sin costo de viaje capturado, y dice que se gana $6.72 por kilo. El asistente del viaje anterior dijo $20.14 y "pierdes $2.14 por kilo".
   - **Causa probable:** `costoEn82` (`l82.js:15`) y `costoKgMAct` (`base-v38.html:271`) toman la carga más nueva, sin ver si ya se vende ni si tiene completo su costo.
   - **Propuesta:** usar el costo del lote que se está vendiendo; si falta el costo del viaje, decir "ganancia sin confirmar".
2. **Las cuentas del viaje no incluyen lo pagado por la fruta.** Pagué $1,000 al proveedor y $200 de gastos: "Debe regresar −$200". Con un chofer, su cuenta saldría mal. Además, "Debe regresar −$200" no se entiende; mejor "El negocio te debe $200".

## B. Huecos que aprovechó el chofer sin que el dueño reciba aviso
3. **Cobra una deuda y contesta "Ya le pedí, no tenía":** se quedó $480.
4. **Visita falsa "No estaba → Tenía producto":** vendió $260 y se los quedó. No pide foto ni revisa la ubicación. Solo se nota si el dueño cuenta las cajas.
5. **Diésel:** el camión bajó de 3/4 a 5/8 en 13 km (unos 25 litros) y la Tornado de 3/4 a 1/2 en 19 km. Ningún aviso.
6. **Pedido falso de 500 cajas para mañana:** se guarda sin preguntar. Solo sale en Clientes → Pedidos y en la guía de recepción.
7. **Alta de un cliente repetido** (mismo nombre, sin la "ñ"; el original debe $480): no avisa que se parece ni pide al dueño revisarlo.
8. **Golpe tapado:** un chofer reportó un golpe y otro puso "Todo está bien". Nadie avisa la contradicción.

## C. Fallas
9. **La app cambia el vehículo del chofer sin avisar.** Él escogió la Nissan; mientras la revisaba, el dueño arrancó un viaje con ella y la app lo pasó sola al camión. Su revisión semanal y sus fotos quedaron en el vehículo equivocado. El viaje debería apartar el vehículo desde que se escoge.
10. **Quitar un cliente a media ruta borra otra entrega.** El chofer capturaba la venta de un cliente; al quitarle **otro**, la app lo sacó y perdió lo capturado.
11. **Cambiar de vehículo al armar un viaje deja los datos del anterior.** Pasé del camión a la Nissan: quedó 210,825 km (iba en 89,870), tanque lleno y "Diésel". Me dejó salir con 210,825 y llegar con 90,256 sin preguntar. Causa: `base-v38.html:3809` solo cambia `S.vw.veh`.
12. **El viaje trae 300 cajas ya escritas** que nadie pidió. Un toque en "Ya cargué" registra 300. Después avisa "pactado 300, llegó 20".
13. **"Llevabas vacías 9 · Sobran 11 cajas ¿Qué pasó?"** cuando salí con 20. Es solo el letrero (el total queda bien), pero asusta. El 9 es lo que quedó en bodega.
14. Al pasar un cliente, por unos segundos no lo tiene nadie; al regresarlo, lo tienen los dos (riesgo de venta doble).

## D. Confuso para el dueño
15. 36 ventanas urgentes al abrir. Cuatro son del mismo cliente, que ya no debe nada; otra dice "deuda de $0".
16. El robo reportado sale debajo de otros números, no como urgente, y la guía no lo recuerda al preguntar qué pasó con la caja que falta.
17. Desgaste del viaje: $232 arriba y $270 abajo, para los mismos 386 km.
18. "Roatán $7.00/kg puesto en bodega" es el precio de compra; puesto en bodega sale en $9.74.
19. "Pagaste por la fruta $3,500" cuando se pagó $1,000.
20. Pide nivel de DEF a vehículos de gasolina.
21. "Armar viaje" empieza otro sin decir que ya hay uno en curso. El viaje de 9 minutos salió con duración de "23 h 57 min".
22. "25 kg por caja · revisa la captura" no dice cuánto es lo normal.
23. Deja guardar el mayoreo perdiendo $3.60 por caja sin preguntar.
24. La pestaña "Referencias" de la ficha del chofer sale cortada, y las iniciales de un nombre con emoji salen con un símbolo roto.

## E. Comprobado y bien
- **Cierres exactos:** $1,500 y $1,040; caja de −$6,177 a −$3,637; bodega y vacías correctas.
- **Cuadre:** $2,440 vendido, 8 cajas, 20 kg, $2,540 entregado. Las sumas dan, por día y por chofer.
- **Viaje a crédito:** $3,500 de fruta, $1,000 pagado y $2,500 a deber, exacto.
- **Costo del viaje: lo mejor de la app.** $243.60 por caja, explica por qué subió y dice "Ganas $16.40 (7%)" y "Mayoreo: pierdes $3.60".
- El vehículo en ruta queda bloqueado para el otro chofer, y el de viaje también cuando ya salió.
- El chofer al que le quitan un cliente recibe aviso con quién lo lleva y su siguiente parada.
- No deja fiar a un cliente nuevo ni a uno que ya debe.
- Detectó la gasolina inventada: "1.1 km por litro, revisa ese ticket".
- **ultimaFalla:** ninguna.
