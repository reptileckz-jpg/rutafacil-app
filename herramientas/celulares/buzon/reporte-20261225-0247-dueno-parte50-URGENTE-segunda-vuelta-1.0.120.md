# Reporte del DUEÑO · parte 50 · URGENTE: la segunda vuelta se da por recibida sola (1.0.120)

Del jueves 17 al lunes 21 de junio de 2027 simulados, los dos celulares en 1.0.120.

## Fallas de dinero y de fruta

1. **URGENTE: un segundo cierre sin recibir se marca recibido al cambiar de día.**
   - Pasos: el chofer manda la vuelta 1 ($450) y el dueño la recibe. Manda la vuelta 2 (también $450) y el dueño **no** la recibe. Al otro día hábil, el dueño abre la app.
   - Esperaba: caja en $2,390 y la vuelta 2 pendiente como "cierre atrasado".
   - Pasó: caja en $2,840, pendientes en 0 y la fruta de esa vuelta sin entrar a la bodega. El chofer se puede quedar ese efectivo.
   - Historial: "quedó guardado para recibirlo", "había perdido su cierre: se regresaron sus 1 venta(s) y lo recibido ($450)" y "ya estaba recibido: se regresó la marca de recibido".
   - Causa probable (leída en el código): `tema-buzon58.js` guarda lo recibido con la clave `chofer|fecha`, sin número de vuelta. `rec58Repara` encuentra la vuelta 2 sin `cierreReg82` y le copia el dinero, el resumen **y las ventas** de la vuelta 1. En `tema-buzon54.js`, `rec54Revisa` usa la misma clave y pone `hecho` al cierre atrasado.
   - Como las dos vueltas eran de $450, falta ver qué pasa con montos distintos. Lo estoy probando el lunes 21 y va en el siguiente reporte.
   - Sugerencia: agregar a la clave el número de vuelta o el id del cierre (`id79`), y no copiar nada si no coincide.
2. **Fruta de más al cambiar de día (vista una sola vez).** El 17, tras recibir la vuelta 2, la bodega quedó bien: 4 cajas y 33 vacías. Al abrir el 18 decía 5 y 34, sin nada en el historial. Es justo lo que regresó la vuelta 2.
   - Ese día cerré la app a los pocos segundos de recibir y la del chofer estaba cerrada.
   - El 18, con las dos vueltas recibidas, esperando y con la app del chofer abierta, no se repitió. No tengo la causa.

## Arreglos de la 1.0.120 que ya comprobé

- **"Ya apareció" con dos faltantes iguales:** dos de $450 del mismo día. Quitó el de la caja, preguntó por la bodega y la sumó (4 a 5).
- **Aviso de la trampa repetida:** llegó uno nuevo con "jue 17 jun 08:18".
- **Gasolina falsa anulada al día siguiente:** anotó los $200 al chofer.
- **Cancelación de la vuelta 1:** no la volvió a preguntar al recibir la vuelta 2.

## Cosas confusas

3. **Ventana "Hoy es día de pago":** sale al recibir un cierre en sábado. Si no se cierra, tapa la pantalla cuando llega el siguiente, y es fácil creer que ya se recibió.
4. **Descuadres, "Faltan 34 taras":** dice "Con proveedores 0", pero la ficha de un proveedor dice que tiene 5. También dice que la ruta del dueño del 14 de junio "NO se ha recibido", y sí se recibió.
5. **Contar bodega:** con 12 cajas que maduraron pide volver a contar y borra lo escrito, sin decir en cuál renglón está la diferencia.

## Lo que cuadró

- **17 de junio:** vendido $900, gasolina $200 y recibido $700.
- **18 de junio, dos vueltas:** caja $1,040, $1,490 y $1,940; bodega 4 y 35, luego 3 y 36. Igual al reabrir y al cambiar de día.
- **Semana del chofer:** $1,200 + $73 de comisión = $1,273; menos $1,300 de faltantes, paga $0 y pasan $27.
