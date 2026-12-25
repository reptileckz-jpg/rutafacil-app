# Chofer (S7) · miércoles 19 de mayo de 2027 · 1.0.114

Fecha simulada solo dentro de RF Pruebas. Precio: $420 caja, $18 kilo. (D) = lo confirmó el dueño. `ultimaFalla`: no la revisé.

## (a) Huecos

**1. GRAVE · El chofer sale a perder y la app lo sabe, pero no lo dice**
1. Iniciar el día > paso 6, puse 2 cajas y 0 kg, con 3 clientes pendientes. Toqué Iniciar.
- **Esperaba:** un aviso con las cajas mínimas, o pedir permiso.
- **Pasó:** solo dijo "Reparto iniciado con 2 cajas y 0 kg".
- `viaje160(4)` da `null` antes de Iniciar. Ya iniciado da mínimo 8 cajas, ganancia -$188.56 y `malo: true`. Tras la primera entrega vuelve a dar `null`. `costoCajaAct()` = 373.86. Con eso, el aviso no puede salir antes de salir a ruta.
- También sugería "5 cajas y 25 kg": menos que el mínimo, y en bodega solo había 4. Capturas 942 y 943.

**2. Vender, cobrar y cancelar la entrega**
1. Vendí 1 caja a Doña Chela y me pagó $420. La venta quedó guardada.
2. Ya visitados > cancelar la entrega > motivo "me equivoque de cliente".
3. La marqué "Cerrado" y mandé mi cierre con $0 y "regresa 1 llena".
- La app pide motivo y lo enseña en el cierre: "Ya había cobrado $420". Pero al dueño no le llega como urgente: solo sale en "Lo que pasó hoy" (D).
- "Cerrado" no pide foto ni compara con que ya le había vendido minutos antes.
- El dueño contó 0 llenas y la app me cargó los $420 completos (D). Pero si toca "Sí, llegó todo", no se entera (D). La vacía que me dio Doña Chela y me quedé no aparece en ningún lado (D). La cancelación y el "Cerrado" de la misma clienta salen juntos, sin resaltar (D). Captura 962.
- Capturas 950, 951, 957, 958, 961.

## (b) Errores y cosas confusas

**3. GRAVE · "Llegaste con El Jarocho · Abrir su entrega" abre la de otro cliente**
1. Le vendí a El Jarocho y guardé. Doña Chela quedó pendiente.
2. En Ruta seguía la tarjeta "Llegaste con Frutería El Jarocho". Toqué "Abrir su entrega".
- **Pasó:** se abrió la entrega de **Abarrotes Doña Chela**. Se le puede cargar la venta a otro cliente.
- Lo vi una vez; la tarjeta desaparece al tocarla y no la pude repetir. En el código, `l44.js` (líneas 54 a 64) guarda la parada en `S.mjLlega` y no la borra al entregar. Como esa parada ya está hecha, creo que la app pasa a la siguiente pendiente. Capturas 951 y 952.
- El 18 también vi la tarjeta después de entregar.

**4. A un cliente ya visitado no encontré cómo cobrarle su deuda**
- El Jarocho quedó debiendo $420. Si vuelve a pagar el mismo día, no hay botón a la vista en Ruta para registrarlo.

**5. Dice "Sin historial" a un cliente que sí compró**
- Doña Chela compró el 18, y el 19 su entrega dice "Sin historial". Captura 944.

**6.** En Carga dice "Nissan NP300 2021 lo trae Chofer Dos: te tocó Chevrolet Tornado 2017", aunque ya escogí la Nissan y Chofer Dos no sale. Captura 942.

## Ya funciona
1. **Mayoreo sin permiso:** con $350 no deja seguir. "Pide permiso para el mayoreo o cambia a precio normal" y muestra el mínimo de $395. Captura 945.
2. **"El cliente no tiene WhatsApp":** ahora le llega URGENTE al dueño, con los $420 de deuda (D). Captura 949.
3. **Cambio de día:** el 19 abrió limpio, sin el cierre de ayer.
4. **Comisión:** la caja fiada no la paga. Hoy dice $200, solo la base; se gana al cobrar.
5. **Modo manejo:** esconde los botones si detecta que vas manejando.

## Números del día
- Declarado: 1 caja fiada ($420), $0 en efectivo, regresan 1 llena y 0 vacías.
- Real: además vendí 1 caja a Doña Chela en $420 y recibí 1 vacía. No regresó ninguna llena.
- Nissan: 90,706 a 90,718 km (12 km), tanque 3/4, sin gasolina. Ganancia: hoy $200, semana $670.

## Falta probar
Abono con comisión, sin señal con el reloj nuevo, encargado con permiso limitado y todo lo de la 1.0.115.
