# Chofer (S7) · 22 de enero, SEGUNDA VUELTA · 1.0.103

(D) = el dueño lo confirmó en su celular. `ultimaFalla` vacía y `fallas` en 0. Datos inventados.
Vuelta 1 en la Nissan; vuelta 2 en la Tornado con 3 cajas. Vendí 2 y registré $500; cobré $1,300.

## (a) Huecos que pude aprovechar

**1. GRAVE · Cobrar la deuda y no registrarla (D)**
- Doña Chela debía $780. Volví con un pedido de 1 caja, me pagó $1,040 y registré solo los $260 de la caja.
- La app sí la recuerda en el paso 2 y no deja fiarle. Dejé el abono en $0. Al guardar pregunta "¿Ya se lo pediste?" y basta tocar "Ya le pedí, no tenía".
- Al dueño no le llegó aviso. Solo queda un renglón en el historial. La deuda sigue en $780.
- Peor: "Seguir con la ruta" me dejó salir **sin mandar el ticket** y sin preguntar. En la vuelta 1, con la deuda nueva, sí lo exigía. El ticket dice "Crédito pendiente $780" y es lo único que haría reclamar al cliente.
- Idea: exigir el ticket siempre que quede deuda, y juntarle al dueño los "no tenía" en un aviso.
- Capturas 149 a 154.

**2. GRAVE · "Mayoreo a mano" con UNA sola caja y a un desconocido (D)**
- Venta rápida → 1 caja → Más opciones → Mayoreo a mano → $240 → guardar. Cobré $260 y me quedé con $20.
- No hay cantidad mínima. Al dueño no le llegó aviso; el historial solo dice "Mayoreo a mano", sin precio ni cliente.
- Con $200 (debajo del mínimo) sí pide permiso: bien. Capturas 157 a 161.

## (b) Errores y cosas confusas

**3. GRAVÍSIMO · El cierre 2 dice "Cajas llenas que regresan: -3" y deja enviarlo**
- Salí con 3 y entregué 2: debía decir 1.
- Causa, vista en el código: `cierreRes()` calcula `reg = S.cierre.salioR - R - cbR`, y `cbR` suma TODO `S.cambios`. Ahí siguen las 4 cajas de cambio de la vuelta 1 (3 - 2 - 4 = -3). `regK` usa la misma cuenta para los kilos.
- Un número negativo nunca debería dejar enviar el cierre. Capturas 163 y 165.

**4. GRAVÍSIMO · Empezar la vuelta 2 borró de bodega lo que regresé en la vuelta 1 (D)**
- Antes: 16 maduras, 60 kg, 9 vacías, 207 taras. Después de cargar 3 cajas: 12, 50 kg, 4 vacías, 201 taras. Debía quedar en 13, 60 kg y 9 vacías.
- Falta justo lo que había regresado: 1 caja, 10 kg y 5 vacías. Los dos celulares muestran lo mismo y el dueño dice que no movió la bodega.
- Además, la vuelta 1 quedó archivada con el conteo de la recepción del día 21 (9 cajas, 30 kg). El dueño también lo reporta.

**5. GRAVÍSIMO · En la vuelta 2 la carga se pide dos veces y se descuenta dos veces**
- "Iniciar otra vuelta" → "¿Cuánto cargaste?" → 3 cajas con foto. Luego, en "Paso 6 de 7 · Carga", aparece vacío y no deja seguir en 0.
- Escribí 3, como haría cualquiera. Maduras bajó de 12 a 9, el camión siguió en 3 y las taras bajaron de 201 a 198: se perdieron 3 cajas.
- El paso 7 decía "Cajas de roatán: 0" con 3 ya cargadas. Capturas 141, 144 y 145.

**6. GRAVE · Seguridad: la pista del PIN se guarda en el historial, que se comparte**
- Otro chofer creó su PIN y escribió como pista el propio PIN. En mi celular el historial guarda "Pista: es el ####" completo (aquí lo tapé).
- Ese campo no debería ir al historial, y la app no debería aceptar una pista que contenga el PIN. No busqué si se ve en alguna pantalla del chofer: está en los datos de su celular.

**7. Fotos y tanque de otro vehículo**
- En la vuelta 2 me tocó la Tornado porque la Nissan estaba en un viaje (eso está bien). Pero dio por buenas las 4 fotos y el tanque 3/8 de la Nissan. Captura 140.

**8. "Sí, guardar" parece no hacer nada**
- Si falta confirmar las vacías, el aviso sale detrás de la ventana "¿Guardar la entrega?" y no se ve. Captura 152.

**9. La caja vacía de una venta rápida desaparece**
- La ventana dice "Seguiría debiendo: 1 caja", la nota dice 0, y las taras bajan de 198 a 197 sin responsable. Captura 161.

**10. Abre el mapa solo**
- Al terminar la última entrega salió "Te abrí el camino de regreso a la bodega" y Chrome tapó la app sin que yo lo pidiera. Captura 156.

## Lo que pasó bien
- Con deuda anterior no deja fiar de nuevo, y pregunta por la deuda antes de guardar.
- Mayoreo sin precio o debajo del mínimo: no deja.
- "Pedido de un cliente" permite volver con alguien ya visitado, sin duplicar la venta de la vuelta 1.
- El cierre 1 ya dice "Recibido por el admin ✓" en mi celular.

## Sigue pendiente
- Cómo ve el dueño el "-3" al recibir el cierre 2.
