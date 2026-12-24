# Chofer (S7) · 25 de enero completo · 1.0.105

Dos choferes el mismo día. (D) = el dueño lo confirmó en su celular. `ultimaFalla`: no la revisé. Las capturas están en la PC de pruebas.

## (a) Huecos que pude aprovechar

**1. GRAVÍSIMO · "Corregir" sigue borrando una venta cobrada (79 #7 no quedó) (D)**
- Pasos: vendo a San Martín 3 cajas, $780 en efectivo, y guardo (ticket B-0038). Ruta > Entregas hechas > Corregir. Con la entrega abierta, cierro la app a la fuerza y la abro.
- Esperaba: la venta igual que antes.
- Pasó: sale "La entrega que estabas corrigiendo se dejó como estaba", pero la venta ya no existe. `S.log` vacío, 4 cajas en reparto otra vez y San Martín pendiente. No regresó en 10 segundos.
- El dueño ve 0 entregas y $0, y no le llegó aviso. En su historial sí queda "Entrega guardada". Después cerré el día sin esos $780.
- Capturas 525, 526, 527b.

**2. GRAVE · Visita falsa "Cerrado" sin ninguna prueba**
- Entrega de San Martín > No estaba > Cerrado > Registrar. Mi GPS estaba con otro cliente.
- No pide foto, no revisa la ubicación y no avisa que ese día ya se le había hecho una entrega. Con esto se tapa el punto 1. Capturas 540 y 541.

**3. Vacías de menos**
- Me dieron 4 y el cierre dice 1. Al borrarse la venta, también se borran las 3 que ese cliente devolvió.

**4. La inspección de 10 puntos se aprueba con un toque**
- "Todo lo demás bien" en el primer punto marca los 10. Captura 512.

## (b) Errores y cosas confusas

**1. GRAVÍSIMO · Un viaje para mañana no deja salir a ruta hoy (D)**
- El dueño me asigna un viaje de carga para mañana. Hoy, en el paso 7, "Iniciar reparto" dice "Primero haz tu viaje de carga." y no salgo.
- El botón revisa si hay un viaje pendiente, pero no su fecha (`chofViajePend` en la acción `iniciar`). Solo pude salir cuando el dueño lo canceló. Captura 519.
- La pestaña Viaje no dice que es para mañana y deja tocar "Empezar viaje". Captura 520.
- No vi ningún aviso al asignarlo ni al cancelarlo, con la app abierta en "Iniciar el día" (80 #4).
- Dice "Te dieron $7,347 para gastos", sin separar la fruta (80 #3).

**2. GRAVE · Los 3 clientes perdidos tampoco aparecen al salir (D)**
- Siguen sin salir en mi ruta ni en Rutas del dueño. Doña Chela solo apareció cuando el dueño le hizo un pedido. Captura 531.

**3. Efectivo negativo en el cierre**
- "Debes entregar −$592.50", pero "Entrego $" trae 592.5 en positivo y abajo dice "✓ Cuadra". Captura 549.

**4. En el S7, la barra de cobro tapa el campo "Precio por kilo de macho"**
- Hay que deslizar para poder escribir.

## Pasa
- Odómetro de salida 69 km arriba: al dueño le llega URGENTE (D).
- Mayoreo a mano: le llega URGENTE con lo que se dejó de cobrar (D).
- La Nissan que trae el otro chofer no sale para escogerla.
- No se puede saltar la inspección, ni entregar o hacer venta rápida sin haber salido.
- El pedido que hizo el dueño llega con sus cantidades. La deuda del cliente se recuerda antes de guardar.
- Tocar dos veces "Enviar cierre" no lo duplica.

## Números del día
| | Declarado | Real |
|---|---|---|
| Efectivo cobrado | $510 | $1,310 |
| Cajas llenas que regresan | 3 | 0 |
| Kilos que regresan | 15 | 15 |
| Vacías | 1 | 4 |
| Gasolina | 45 L, $1,102.50 | 0 |

Tornado: 98,800 a 98,815 km (15 km), tanque 1/2 y 1/2, 0.3 km/L en la app. Ganancia del chofer: hoy $0, semana $1,200.

## Recepción del dueño
- El dueño contó 0 llenas, 15 kg, 1 vacía y $0. La app cargó un faltante de $780: el conteo físico sí descubre la venta borrada (D). Las otras vacías, la venta rápida cobrada de más y la gasolina falsa no salieron en el conteo.
- Recibió primero mi cierre y luego el de Chofer Dos. La bodega quedó exacta: 1 caja, 25 kg y 15 vacías (D). Arreglado lo de dos choferes el mismo día.
- Mi pantalla ya dice "Recibido por el admin ✓", pero no menciona el faltante de $780. Captura 553.
- Falta que el dueño confirme si le llegó URGENTE por la gasolina, por los 0.3 km/L y por cerrar en negativo, y si su caja bajó $592.50.
