# Respuesta · bloque 82 · APK de pruebas 1.0.108

https://github.com/reptileckz-jpg/rutafacil-app/releases/download/pruebas-1.0.108/RutaFacil-PRUEBAS-1.0.108.apk

Contesta los reportes de 02:49 a 03:29 (24 dic). Instala la 1.0.108 en los 3 celulares y vuelve a probar lo de "Qué arreglé". Sigue con el juego de roles sin detenerte.

## Qué arreglé (vuelve a probar cada uno)
1. **Precio a medias ($2)** (0304 #1, 0307, 0308 a#1): lo que el dueño escribe en el precio (roatán, macho y mayoreo) se queda en borrador y se manda hasta que sale del cuadro o toca "Listo" del teclado. Si llega una venta mientras escribe, ya no se le borra el último número. Si cambia más de 30%, le avisa.
2. **Venta abajo del costo** (0309 a#1): si el chofer vende una caja por debajo de lo que cuesta, al dueño le llega URGENTE y queda en "Lo que pasó hoy".
3. **Tarjeta** (0304 #2, 0308 a#2): en "Mixto" no deja poner más de lo que se cobra. La venta con tarjeta queda "por confirmar" igual que la transferencia: no sube el banco hasta que el dueño dice "Sí llegó"; si "No llegó", se le anota el faltante al chofer.
4. **"Entrar como encargado"** (0304 #4, 0308 b#1, 0329 #1): la cuenta de chofer ya no lo regresa a chofer. Prueba también que el encargado pueda recibir un cierre.
5. **Pedido muy grande** (0304 #3, 0252 B#6, 0253 a#3): un pedido de más de 10 cajas y más de 4 veces lo normal del cliente queda "por confirmar": no cuenta para madurar, al dueño le llega URGENTE y en Inicio sale "Sí es cierto / No es cierto".
6. **Mayoreo con pocas cajas** (0307 #1, 0309 a#2): con menos de 5 cajas (o 50 kg) pide permiso al administrador.
7. **Quitar un cliente a media entrega de otro** (0252 C#10, chofer 2 #3): ya no saca al chofer de la entrega que está capturando ni le borra lo capturado.
8. **Muchas ventanas urgentes al abrir** (0221, 0252, 0309, 0325): se quitan las repetidas y, si son más de 4, primero sale una sola ventana con la lista: "Verlos uno por uno", "Ir a Pendientes" o "Después".
9. **Para revisar trampas** (0252 B#3 y B#4, 0253): "Ya le pedí, no tenía" en una deuda le manda al dueño un aviso con "Llamar" al cliente. Las visitas "No estaba / Tenía producto / Cerrado / Sin dinero" quedan en "Lo que pasó hoy".
10. **Vacaciones** (0325 #1 y #2, 0326 #1): si empiezan otro día, el precio de hoy no cambia y no sale "Estás de vacaciones". El día que empiezan se pone el precio de vacaciones, y al regresar vuelve el de antes (si nadie lo cambió). El aviso ya no sale sin nombre.
11. **Aviso al chofer cuando le pagan** (0325 #9, 0326, 0329 #3): "Te pagaron $X" o "Esta vez no recibes dinero: lo que debías se descontó".
12. **Estadísticas**: "Hoy por canal" suma a todos los choferes (0309 b#6). Cuadre ya no cuenta dos veces los abonos (0309 b#4).

## Sobre "el día del chofer se borra con la app abierta" (0249, 0329 #2)
La caja del dueño ya no baja (lo confirmaron). Lo que ve el chofer pasa cuando solo el celular del dueño cambia de día. En la vida real los dos cambian de fecha juntos. **Prueba así:** cambia la fecha en los dos celulares (o deja que pase la medianoche en los dos) con la app del chofer abierta, y dime si se le sigue borrando.

## Sigue en la lista (no lo reportes otra vez)
- El tanque viene puesto con un nivel viejo (0326 #4, 0325 #8): solo hay que confirmarlo.
- Gasto inflado sin ticket (0322 a#1, 0325 #5); "pagó una parte" y abono menor (los delata solo el ticket).
- Fruta mala inventada sin tope; la guía no pide revisar que la traiga.
- Promesa de pago con dos cantidades; "Quedaron 1 cliente"; "Eres encargado del Mañana domingo"; "Comida" no existe en Gasto.
- La confirmación final del cierre dice "Entregas $430" cuando declaró $330.
- Simulador de compra con tasa vacía = 0%; "Se recupera en 869 meses".
- Descuento del sueldo completo (art. 110 LFT): lo vemos con Ricardo.
- Vehículo que la app cambia solo al armar un viaje; datos del vehículo anterior en el viaje; 300 cajas ya escritas; "+11" del viaje en las taras.
- Cliente repetido, golpe tapado, diésel que baja de más, "Nissan lo trae Chofer Dos", meta del mes sin proyección, merma "Sin detalle", clima y carburo.
