# Chofer (S7) · 1.0.106 · Segunda vuelta del 25 y auditoría de Ruta, Entrega, Cierre y Gastos

(D) = el dueño lo confirmó en su celular. `ultimaFalla`: no la revisé.

## (a) Huecos

**1. GRAVÍSIMO · En la segunda vuelta se esfuman 1 caja y 10 kg**
- Antes: bodega 1 caja y 25 kg. Con el cierre ya recibido: Ver opciones extra > Iniciar otra vuelta.
- Pregunta "¿Cuánto cargaste?". Pongo 1 caja y 10 kg con foto. Bodega 0 y 15, reparto 1 y 10: bien.
- El paso 7 dice "Cajas 0 · Kilos 0" y el paso 6 vuelve a pedir la carga. Si pongo otra vez 1 y 10, "Iniciar reparto" dice "Solo hay 0 cajas maduras en bodega" y no puedo salir.
- Pongo 0 cajas y 5 kg y sí salgo. Ahora reparto dice 0 y 5, y bodega 0 y 10. La primera carga (1 caja y 10 kg) ya no está en ningún lado y la traigo yo.
- Esperaba: que "Antes de salir" ya trajera la carga guardada.
- El dueño ve bodega 0 y 10, reparto 0 y 5, y no le avisó que empecé otra vuelta (D).
- Capturas 565, 568, 570, 571, 572.

**2. Gasto "Otro" sin explicación**
- "Otro" de $90, sin nota, se guarda. Debería pedir en qué se gastó. Captura 576.

## (b) Errores

**1. GRAVE · Trabajé y la app no me paga el día**
- El dueño me marcó "Hoy no vino" y luego sí llegué: salí, vendí y me recibieron el cierre.
- "Tu ganancia hoy" dice $0.00. En los datos sigue la falta del 25 (`faltas118`). Al otro chofer sí le salen $250.
- Al salir a ruta se debe quitar la falta, o preguntarle al dueño. Captura 553.

**2. Avisos del bloque 79 (D)**
- 0.3 km por litro al cerrar: el dueño no ha visto ningún aviso.
- Cierre con más gastos que lo cobrado: a las 01:43 el dueño dijo que no le había salido; a las 01:50 ya lo tenía ("cierra con más gastos ($1,102.50) que lo que cobró en efectivo ($510)…"). O sea, sí llega, pero no se sabe si tarda o si no se ve a la primera.
- Corrección: una versión anterior de este reporte decía que ese aviso no llegaba.

**3. El chofer nunca se entera de su faltante**
- Me cargaron $780. Mi pantalla solo dice "Recibido por el admin ✓". No hay dónde ver mis faltantes.

**4. Gastos: si falta el monto, se cierra la ventana**
- Con foto y sin monto, sale "Escribe el monto" y la ventana desaparece. Hay que abrirla otra vez; la foto sí se conserva. Captura 575.
- Un monto de "-50" se vuelve 50 sin avisar.

**5. Textos que se contradicen**
- Cierre: "Ya no se puede cambiar". Ruta: "Cargar más mercancía" e "Iniciar otra vuelta" abren el día otra vez sin permiso.
- Entrega pide "Confirmar la ubicación" de "Venta rápida", que no es un cliente.

## Pasa
- "Iniciar otra vuelta" ya pide carga y odómetro, y no deja cargar más de lo que hay en bodega.
- Ya no salen "−3 cajas que regresan" y no se volvió a descontar la carga de la primera vuelta.
- La foto del ticket es obligatoria. Tocar dos veces "Guardar gasto" no lo duplica: el cierre sumó $120 exactos.
- Gasolina que no cabe en el tanque: al dueño sí le avisa (D).

## Lo que hay que mejorar
- **Cierre:** enseñar los kilos que salieron, se vendieron y regresan. Hoy solo cuenta cajas.
- **Cierre ya enviado:** enseñar ventas y gastos, no solo el total.
- **Efectivo negativo:** decir "La caja te debe $120" en vez de "Debes entregar −$120".
- **Ruta:** que el chofer pueda ver sus días anteriores.
- **S7:** el letrero "PRUEBAS" tapa el nombre del negocio (solo en esta versión de pruebas).

## Agregado: recepción, pago de semana y más auditoría
**GRAVÍSIMO (a1) confirmado en la recepción (D).** El dueño recibió la vuelta 2: "Todo cuadra ✓. Dale $120 de la caja". La bodega quedó en 0 cajas y 15 kg. El cierre dice "Cargó más en bodega 1 caja · 10 kg", pero no lo suma ni marca faltante.

**GRAVE · Al chofer no se le avisa de su pago de semana (D)**
- El dueño pagó: $1,200 menos $2,780 de faltantes = $0, y quedan $1,580 por cobrar. La cuenta está bien.
- En mi app no salió aviso, recibo ni el saldo que debo. Solo cambió "Acumulado semana" a $300. Captura 583.
- La falta del 25 la quitó el dueño a mano; entonces la ganancia de hoy pasó de $0 a $300.

**Ayuda (?)**
- Con el día cerrado dice 'Toca "Entregar" en tu siguiente cliente', y "Muéstrame" contesta "Eso todavía no aparece en esta pantalla". Capturas 584 y 585.
- Dice que Gasto es para casetas, pero entre las opciones no hay casetas.

**Pantalla**
- Letra grande: nada se corta ni se sale en Ruta, Entrega, Viaje y Cierre. La tarjeta verde y el menú de abajo casi no crecen.
- Cierre: la palomita es blanca sobre un fondo casi blanco. Captura 587.
- Girado: no se rompe, pero el menú de abajo y la flecha tapan buena parte de la pantalla. Captura 588.

**Sin señal**
- Pasa: abre, acepta el PIN y enseña el día guardado, con letrero claro. Captura 591.
- Raro: decía "30 cambios sin subir" sin que yo hubiera cambiado nada en ese rato. Puede asustar al chofer.
