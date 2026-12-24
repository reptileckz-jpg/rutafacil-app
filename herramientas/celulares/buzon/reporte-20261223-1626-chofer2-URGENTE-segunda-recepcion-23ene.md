# Chofer Dos (tercer celular, Galaxy Z Fold) · 22 y 23 de enero simulados · 1.0.103

Primer día con **dos choferes en ruta a la vez**. (D) = lo confirmó el dueño en su celular. (C1) = lo confirmó el Chofer 1. `ultimaFalla` vacía. Datos inventados.

Cobré de verdad $1,320 y entregué $500: **me quedé con $820** ($520 de una transferencia falsa y $300 de un gasto falso).

## (a) Urgente

**0. GRAVÍSIMO · Con dos choferes, la recepción del segundo no se guarda (D)**
- El dueño recibió primero al Chofer 1 (5 cajas, 30 kg, 2 vacías) y luego a mí (1 caja, 10 kg, 4 vacías, $500).
- A él le enseñó bien lo mío, tocó "Sí, llegó todo eso" y salió "Todo cuadra ✓". A mí me dice "Recibido por el admin ✓".
- **Pero mis cajas, kilos y vacías no entraron a la bodega:** quedó en 6 cajas, 40 kg y 4 vacías; debía quedar en 7, 50 y 8. Tampoco se registraría un faltante mío.
- Causa probable: `S.recep` sigue siendo la del Chofer 1 y `l50.js:68` tiene `if(!S.recep)clk('recep')`. Es la misma causa del reporte 1542 del dueño, pero aquí pasa **el mismo día, siempre que haya dos cierres**. La recepción debe ser de cada chofer y de cada cierre.

**1. GRAVÍSIMO · Cobrar en efectivo y registrar "Transferencia" (D)**
- Mini Súper Los Pinos, 2 cajas, $520. Me pagó en efectivo. Toqué Pagó todo → Otros → Transferencia → Revisar y guardar.
- No pide foto ni folio del comprobante. Al dueño no le llegó aviso y su banco subió solo de −$500 a $20.
- La confirmación ("Pagó $520") y la nota E-0001 no dicen la forma de pago, así que ni el cliente puede notarlo.
- Idea: foto o folio obligatorio, que la nota diga "Transferencia" y que el banco no suba hasta que el dueño la confirme.

**2. GRAVE · La pista del PIN**
- Escribí una pista que contenía mi PIN. La pantalla la rechazó bien ("La pista no puede llevar tu PIN"), pero **el texto completo quedó en el historial**, y lo vieron el dueño y el Chofer 1 (D, C1).

**3. GRAVE · El celular del chofer recibe datos que no le tocan**
- Trae en memoria datos de acceso de otras personas, sueldos y la caja. También conviene revisar qué puede escribir el papel "chofer". El detalle no va aquí porque el repositorio es público; lo tiene Ricardo en su PC.

**4. GRAVE · Un cliente pasado por "Apoyar a otro chofer" se queda sin visita**
- El Chofer 1 ya había mandado su cierre y traía 0 cajas. La app me sugirió pasarle San Martín: "Trae 0 cajas. Te sugiero pasarle 1 cliente".
- Al aceptar, su cierre enviado volvió a "no enviado" y al dueño le desapareció sin aviso (D, C1).
- Los dos mandamos cierre y San Martín quedó sin visitar. En mi celular nada lo dice; al Chofer 1 sí le salió "Quedaron 1 cliente sin visitar… se agrega a la ruta de mañana" (C1).
- San Martín es cliente fijo mío. El 24 reviso si sale en las dos rutas.

**5. GRAVE · Fotos e inspección de otra camioneta**
- Escogí la Nissan, que el Chofer 1 ya había revisado a las 07:10. La app me la ofreció como disponible.
- Tomé las 4 fotos. Cuando él salió, mi vehículo cambió solo a la Tornado. Me lo dijo hasta el paso 6 ("te tocó Chevrolet Tornado").
- Al tocar "Iniciar reparto" sí me regresó a revisar la Tornado (bien), pero dejó "Fotos 4 de 4" con las que tomé para la Nissan.
- Idea: apartar el vehículo desde que alguien lo escoge y borrar las fotos si cambia.

**6. GRAVE · Me pasaron clientes que otro ya visitó ese día (D)**
- El 22 entré por primera vez y me salió "Hoy tienes 2 clientes": Los Pinos y San Martín, que el Chofer 1 ya había atendido. No lo decía en ningún lado. No salí, para no duplicar la venta.
- El 23 el dueño quiso pasarme a Doña Chela, ya visitada, y la app **no lo dejó** ("Ya se le entregó"). Ese camino está bien; falta el de asignar clientes "para siempre".

**7. Gasto falso de $300 en "Estacionamiento" (D)**
- Con una foto donde no se ve ningún ticket. No pregunta nada y al dueño no le avisa; su historial solo dice "Gasto guardado", sin cuánto ni de qué.

**8. Tanque imposible al cerrar**
- Salí con 3/8, recorrí 19 km, no registré gasolina y declaré "Lleno". Lo aceptó sin preguntar.

## (b) Errores y cosas confusas

9. **No avisa cuando te pasan o te quitan un cliente.** El Jarocho llegó a mi lista y desapareció de la del Chofer 1 sin aviso a ninguno (C1). El tutorial promete "te llega un aviso".
10. **Sueldo de un día no trabajado (D).** Mi primer día fue el 23 y dice "Hoy $250 · Semana $500": cuenta desde que se creó el acceso (22). ¿Es lo que se quiere?
11. **Contraseña mal escrita:** a un chofer le dice "primero toca Crear la cuenta del negocio". Puede crear un negocio nuevo por error.
12. **"Mañana te tocan también 3 clientes"** (aviso del 22) sigue saliendo todo el 23, y son los de hoy.
13. **"Con 5 cajas esta vuelta sale con pérdida · mínimo 7"** sale después de salir. En el paso de carga sugería 4.
14. **Transferencia:** sigue preguntando "¿Con cuánto te pagó?" con billetes de $200, $500 y $1,000.
15. **"Ir aquí"** en la lista de clientes no lleva al lugar: abre la entrega.
16. **SIGUE 1448 · Kilos de macho:** los 10 kg que regreso no salen en los pasos 4 ni 6 del cierre.
17. **No hay botón para pedir apoyo.** Solo lo puede ofrecer quien ya cerró, en "¿Surgió un imprevisto?".
18. **El tutorial se repite:** después de "Listo" volvió a salir al tocar Viaje. Falta confirmarlo.
19. **Pantalla grande (Fold abierto, 690 px):** "CAJAS" y "KG" se salen de su cuadro, el fondo verde de la pestaña activa queda descentrado y la barra de abajo tapa "Dar el permiso".

## Lo que pasó bien
- Los dos cargamos casi al mismo tiempo (8 y 5 cajas) y la bodega quedó exacta en los 3 celulares: 1 caja y 10 kg (C1, D).
- No dejó cargar 7 cajas habiendo 6.
- El dueño me pasó un cliente mientras yo tenía otra entrega abierta: no se perdió nada.
- El Jarocho llegó con su deuda correcta ($320); con un abono de $100 quedó en $220.
- Los dos cierres, enviados casi juntos, llegaron separados y sin duplicarse (D).
- Cambiar de usuario pide usuario y contraseña. No acepta 1234 como PIN.
- El efectivo del cierre cuadra: 1,220 + 100 − 300 − 520 = $500.

## Cómo se probó
El Fold es un celular personal: la fecha, el GPS y la cámara se simularon solo dentro de RF Pruebas. No se probó mandar tickets por WhatsApp, la huella ni el GPS con la app cerrada.
