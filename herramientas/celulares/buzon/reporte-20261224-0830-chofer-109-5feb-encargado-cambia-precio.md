# Chofer (S7) · 5 de febrero · Encargado con permiso limitado (1.0.109)

(D) = lo confirmó el dueño. `ultimaFalla`: no la revisé. Día terminado; las pruebas del S7 quedan en pausa.

## (a) Huecos

**1. GRAVE · El encargado cambia el precio sin tener ese permiso**
1. El dueño sale de vacaciones y me nombra encargado solo con permiso de recibir cierres.
2. Entro como encargado > Inicio > "Cambiar" en Precio de hoy.
3. Cambio la caja de $290 a $291 y salgo del cuadro.
- **Esperaba:** que no me dejara, porque el permiso de precio está apagado.
- **Pasó:** se guardó solo. Al dueño no le llegó aviso; en su historial dice "(encargado) · Dato: 291" (D). Él ya lo regresó a $290. Captura 877.

**2. El encargado con permiso limitado ve de más**
- En Inicio salen el Neto, la ganancia y lo que cuesta cada fruta. La pantalla para nombrarlo dice que "No ve ganancias ni estadísticas" (`base-v38.html:2227`).
- Mi sueldo sigue editable, con "Pagar" y "Pagar aguinaldo" activos. No los toqué. Ya sé que los sueldos se arreglan en la siguiente APK.
- También le sale "Vendiste Nissan NP300 2027 y debías $438,031.67 · Sí, lo pagué de la caja". No lo toqué.
- Capturas 871, 872, 873, 874.

## (b) Por confirmar

**3. "Cambios sin subir" con buen internet**
- Siendo encargado, los cambios sin subir pasaron de 5 a 9 y pedía buscar señal. La red respondía bien.
- La pantalla se redibujaba muy seguido, y tocar el cuadro del precio no servía.
- Al volver a chofer se subió todo en menos de un minuto. Lo vi una vez, mientras el dueño movía clientes, así que puede ser eso.

## Ya funciona
1. **Límite de crédito.** San Martín tiene límite de $300. Al fiarle $580 dice "Con esto pasaría su límite de crédito" y no deja guardar. Capturas 879, 880.
2. **Cliente que me pasan con la app abierta.** San Martín apareció en mi ruta sin duplicarse.
3. La confirmación del cierre dijo $580, que es lo que entregué (con un solo cierre).

## Falta probar en la 1.0.109
- Reabrir un cierre u "otra vuelta" sin que se borren gastos.
- La última pregunta en un segundo cierre.
- "Gastos" y "Ganancia del día" de un solo chofer al recibir.
- "¿Seguro?" al tocar "No llegó", y pago por día.

## Números del día
Declarado y real iguales: 2 cajas $580, entrego $580, regresan 2 llenas, 30 kg y 2 vacías. El dueño lo recibió exacto (D).
Nissan: 90,360 a 90,372 km (12 km), tanque en 3/4, sin gasolina. Ganancia del chofer: hoy $300, semana $1,500. Debo $1,868.63.
