# Chofer (S7) · 22 de enero simulado · 1.0.103

(D) = el dueño lo confirmó en su celular. `ultimaFalla` vacía y `fallas` en 0. Datos inventados.

Salí con 12 cajas y 40 kg. Cobré de verdad $2,300 y la app cree que cobré $1,260: **me quedé con $1,040**, más la fruta del punto 2.

## (a) Huecos que pude aprovechar

**1. GRAVE · Cobrar y registrar "A crédito" (D)**
- Doña Chela, 3 cajas, $780. Me pagó en efectivo y registré "A crédito". No pide permiso ni motivo, aunque el cliente no tiene historial.
- Al dueño no le llegó ningún aviso. La deuda queda a nombre del cliente.
- La defensa es el ticket, pero se salta: "Mandar por WhatsApp" → regresar sin mandar → "✓ Sí, ya se lo mandé". Con eso deja seguir.
- Idea: avisarle al dueño cada crédito nuevo, con botón para mandarle él mismo el ticket al cliente.
- Capturas 105 a 111.

**2. GRAVE · Cambio falso por fruta mala (D)**
- El Jarocho → Más opciones → Cambio por fruta en mal estado → 4 cajas, con una foto gris donde no se ve fruta. No pide confirmar.
- Salen 4 cajas buenas ($1,040). Al dueño no le llegó aviso; solo lo ve si abre el detalle.
- Falta ver si lo detiene al recibir (declaré 4 malas y traigo 0). Va en el siguiente reporte.
- Captura 113.

**3. Vacías de menos**
- Me dieron 3 vacías y anoté 1. Basta con "Guardar así (no tenía)". La deuda de 2 vacías queda a nombre del cliente. Captura 106.

**4. Corregir a la baja: bien avisado, pero el dueño no puede saber la verdad (D)**
- Los Pinos: de 2 cajas ($520) a 1 ($260). El motivo "me equivoque" bastó. Al dueño le llegaron 2 avisos URGENTES, así que el arreglo funciona.

## (b) Errores y cosas confusas

5. **SIGUE 0951 #5 · El teclado tapa el campo de cajas en el S7.** Con un toque real en "Cajas de roatán", el cuadro "Sin cobro en esta visita · Siguiente" y la barra de abajo se suben y tapan el campo completo: se escribe a ciegas. El `html` sí tiene la clase `kbopen`. Pantalla de 1080x1920. Captura 115.
6. **Cambio de fruta a medias:** puse 2 cajas, salí de la entrega sin guardar y, al volver, el contador empezó en 2. Al tocar "+" dos veces quedaron 4 y así se registró.
7. **Falta la foto de la fruta:** avisa bien, pero abre el teclado en el campo de kilos en vez de llevar a la foto. Captura 112.
8. **SIGUE 1448 · Kilos de macho:** los pasos 4 y 6 del cierre no dicen los 10 kg que regreso. Captura 126.
9. **"Falta el WhatsApp del negocio en Ajustes para mandar el corte":** le sale al chofer al cerrar, y él no lo puede arreglar. Captura 130.

## Lo que pasó bien
- Límite de crédito: Los Pinos ($111) no dejó guardar $520 fiados, con mensaje claro.
- "El cliente no tiene WhatsApp" con deuda: al dueño le llega URGENTE "se fue SIN ticket" (D).
- Corregir a la baja: no acepta motivo vacío ni "x" (D).
- "Cancelar" una entrega cobrada: pide motivo y dice que le llega al administrador. No la confirmé.
- Sin señal, con el Wi-Fi apagado: la venta de $440 y una corrección se conservaron. La venta siguió ahí al cerrar la app a la fuerza y abrirla sin red. Al volver la señal, el dueño vio las 5 ventas con los mismos totales: $2,360, $1,260 en efectivo y $1,100 a crédito (D).
- El día 21 volvió a sus datos correctos ($260, B-0028) cuando el dueño tocó "Enterado" (ver el reporte 1530).
- Doble toque en "Enviar cierre": un solo cierre.
