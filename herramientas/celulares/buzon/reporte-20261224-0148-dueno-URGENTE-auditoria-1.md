# URGENTE del DUEÑO · auditoría, parte 1 · lunes 25 de enero simulado

Redmi, versiones 1.0.105 y 1.0.106. `ultimaFalla` vacía y 0 fallas en todos. El dueño del negocio pidió una auditoría completa: estadísticas, sueldos, vehículos, maduración, simuladores y proyecciones.

## (a) Graves
1. **El simulador "Vehículos → Simular venta o compra" no se puede cerrar y deja la app inservible.**
   - Pasos: Más → Vehículos → Simular venta o compra → tocar ×.
   - Esperaba que cerrara. La × no hace nada (5 de 5), el botón Atrás del celular tampoco, y **al cerrar y reabrir la app sigue encima de todo**. La única salida es "Ya lo compré".
   - Causa: `l42.js:95` (simulador de viaje) atiende `simx` con `stopImmediatePropagation` y solo limpia `S.sim2`; `base-v38.html:3665` (`S.sim=null`) nunca corre. **`main` trae el mismo código.**
   - Arreglo sugerido: ahí mismo, atender `simx` solo si `S.sim2` está abierto. Y no guardar `S.sim` entre aperturas.
   - Capturas dueno/377 a 380.
2. **"Corregir" sigue borrando ventas cobradas** (bloque 79, punto 5). El chofer vendió $780, tocó Corregir, cerró la app a la fuerza y la abrió: la pantalla dijo "se dejó como estaba", pero la venta desapareció en los dos celulares. Al dueño no le llegó aviso. Al recibir el cierre, las 3 cajas sí salieron como faltante.
3. **Asignar un viaje le bloquea el reparto al chofer.** Le sale "Primero haz tu viaje de carga" y no puede salir. El asistente nunca pregunta para qué día es (decía 05:00 y ya eran las 07:38) ni avisa que ese chofer tiene clientes hoy.
4. **"No llegó" la transferencia no le cobra a nadie.** El chofer se quedó $700 en efectivo y los anotó como transferencia. El dueño tocó "No llegó" y no quedó faltante ni deuda; su cierre no cambió.
5. **"El efectivo del chofer no cuadra. Es un error de la app, no tuyo"** sale hasta arriba de Inicio cuando el chofer gasta más de lo que cobró. Tapa un gasto falso (`tema-sueltas.js:66`).
6. **Cierre del chofer → Resumen del día suma gastos ajenos.** Decía Gastos $5,202.50 y Ganancia −$5,075.91; lo suyo era $1,102.50. Suma toda la historia que no es combustible: renta, sueldos, reparaciones y gastos del otro chofer. (`base-v38.html:1103`). "Estadísticas → Gastos → Registrado hoy" tiene el mismo error.
7. **Recibir un cierre negativo.** El chofer entregó $0 y la app dice "Sobran $592.50, ¿guardarlo en la caja?". Ese dinero no existe. Tampoco llegó el URGENTE "cerró con más gastos que lo que cobró", con ninguno de los dos choferes.
8. **Los 3 clientes perdidos por la 1.0.103 siguen sin salir** en Rutas, en la ficha ni en "Salir a repartir". Solo regresan si se registra un pedido para hoy.
9. **"Armar viaje" deja escoger un vehículo que anda en ruta**, sin avisar.

## (b) Números que no cuadran
1. Rankings → "Choferes que más venden": el segundo chofer sale con $2,620 y son $1,920. Lo de hoy se cuenta doble.
2. "Hoy por canal": venta en ruta $700; fueron $1,210. Solo cuenta un chofer.
3. Ganancia del mes: Estadísticas −$7,566 y Cuadre −$9,222.98.
4. "Todo junto" y "Desempeño financiero": "No hay movimientos" en día, mes y año. En Año solo ofrece 2026 y 2025.
5. Compras → precio por kilo: "Roatán, última compra $0.00". Cuenta los viajes de solo macho.
6. Venta diaria: Cargas dice "~4 al día" y Bodega "~5 al día".
7. Vehículo → "Fondo de mantenimiento: sobró $17,330". Usa los km estimados al darlo de alta (26,400 al año), no los recorridos (unos 80).
8. El servicio de aceite de $850 sigue sin entrar a gastos ni a la caja (reportado antes).
9. Rendimiento: la lista dice 1.7 km/L y la ficha 6.8, sin explicar. La Tornado sale con 0.3 km/L y "✓ Todo al día".

## (c) Maduración
1. **"Con carburo" y "Sin carburo" dan las mismas horas** (30 h a 24 °C). El clima (soleado, lluvia, frío) no cambia nada.
2. Dice "cada lote registrado afina este cálculo", pero `estFor` (`base-v38.html:213`) es una fórmula fija. Un lote estimado en 26 h ya lleva 72.

## (d) Confuso
1. Inicio enseña primero los urgentes de hace días; los de hoy y el cierre por recibir quedan abajo.
2. "Armar viaje": roatán y macho vienen marcados, así que tocar "Macho" lo quita.
3. "Súmale la fruta al efectivo" y "La fruta se la pagas tú" salen en la misma pantalla. El resumen no dice los $6,000 de fruta.
4. Pedido: paso 5 "Sí cabe, trae 4 cajas" y paso 6 "No alcanza, hay 0".
5. Lista de revisiones: "✓ Hay inventario en negativo" se lee al revés.
6. Al cobrarle 3 cajas llenas al chofer, las taras quedan "faltan 3". Deberían darse de baja solas.
7. El chofer no recibe aviso cuando le asignan o cancelan un viaje, ni de su faltante.
8. "Ya no vayas con … · lo lleva" y sale el nombre del mismo chofer.
9. Vehículos: "✓ Todo al día" con seguro, tarjeta y verificación sin registrar.
10. Simulador de compra: si no se pone la tasa, calcula sin intereses y no avisa. "Se recupera en 2661 meses" debería decir "no se recupera".

## (e) Funciona
- Dos cierres el mismo día entran bien a la bodega. Clientes que van y regresan ya no se pierden, con las apps abiertas.
- Transferencia por confirmar. URGENTE por odómetro, mayoreo a mano, gasto "Otro" y gasolina que no cabe.
- Efectivo del viaje con la fruta y aviso de caja insuficiente; al cancelar, el dinero regresa.
- Cuadre de día, semana, mes y año. Ventas, cajas y kilos del mes coinciden con la cuenta hecha aparte.
- Costo por km ($3.44) y mensualidad del simulador ($9,218.86 al 18 %), exactos.
