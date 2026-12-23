# Viaje de carga, bodega, cobranza y cuadre (dueño, Redmi, APK 1.0.84)

Hecho a mano y completo: un viaje con dos proveedores, maduración, merma, un abono, Cuadre y Estadísticas. `fallas` = 0 en todo. Las capturas se quedan en la PC.

## (a) Huecos que se pueden aprovechar
1. **GRAVE. Viaje, paso 4 de 14 (cargando):** salí con 50 vacías, dejé 300 cajas llenas y toqué "Ya cargué". Esperaba un aviso; pasó sin preguntar.
2. **SERIO. Bodega, "Las taras no cuadran: faltan 4":** el botón principal es "Lo de ahora está bien: registrar -4 como saldo inicial". Con un toque se borra el faltante sin investigar.
3. **SERIO. Descuadres > caso de taras:** "Lo que movió taras esta semana: Nada registrado", el mismo día con ventas, un viaje de 50 cajas y 1 tara faltante del chofer. `S.cajasMov` está vacío.

## (b) Números que no cuadran
4. **GRAVE. Cuadre del día:** registré un solo abono de $300. El renglón "Abonos cobrados" dice +$600; su detalle y "Abonos cobrados en bodega" dicen $300.
5. **GRAVE. Cuadre del día:** al guardar un viaje nuevo cambió la ganancia de ventas ya cerradas: de $330 (costo 185 y 11) a $371.51 (178.55 y 9.43). La pantalla dice "costo de tu última carga", pero lo vendido era del lote anterior y lo nuevo sigue verde. Con la merma pasa igual: $404.25 en vez de $425.
6. **SERIO. Estadísticas:** "Compras (fruta) $808" es el costo de lo vendido; ese día se compraron $9,900. También "Abonos cobrados $0" (hubo $300) y "Fruta comprada a crédito $0" (quedaron $5,900). La "Utilidad en efectivo" sale mal.
7. **SERIO. Costo del viaje, paso 5 de 8:** el desgaste sale como $266 ($0.60 por km) en el desglose y como $310 ($0.70 por km) abajo. El total usa $266.
8. **SERIO. Costo del viaje, paso 3 de 8:** estima 127 L y $3,101 a 3.5 km/L para una NP300; el medidor marcaba unos 60 L. "Poner lo estimado" encarece la fruta.
9. **SERIO. Registrar abono:** no pregunta si fue efectivo o transferencia; todo entra a la caja.

## (c) Datos de ejemplo dentro de un negocio nuevo
10. **SERIO. Armar viaje:** trae 320 vacías (hay 62, y aun diciéndolo deja seguir), 300 cajas y 600 kg planeados que nadie pidió, tara de camión de 4,000 kg como "el peso de siempre", y capacidad de 160 cajas y 2,000 kg (se capturaron 70 y 900). Avisa "No cabe: ~217%" y deja seguir.
11. La ruta sale de una bodega de otra ciudad, y el chofer y las "cuentas" llevan un nombre de ejemplo en lugar del nombre del dueño.
12. El mismo viaje mide ~0 km (paso 3), ~387 km y "0 L, $0" (paso 8), y 443 km (llegada).

## (d) Confuso para el dueño
13. **SERIO. Terminando con el proveedor (paso 7 de 14):** deja salir sin precio ni pago, y después no hay "Atrás". Lo reclama hasta llegar a la bodega.
14. **SERIO. Cargas:** con un solo día de ventas pronostica que la fruta alcanza hasta el 26 de enero. No toma en cuenta que se echa a perder.
15. Ficha del viaje: "Pagaste por la fruta $9,900", pero solo se han pagado $4,000. Debería decir "Compraste".
16. Son 37 pantallas en total (11 + 14 + 4 + 8), con numeración doble: "paso 3 de 4 · paso 1 de 8". El paso 5 de 11 dice "Empezar" y faltan 6 para salir.
17. No pregunta cuánto efectivo lleva el dueño al viaje; por eso sale "Debe regresar -$120".
18. "Sacar: ya está maduro" con 12 de 30 horas: la confirmación no avisa que faltan unas 18 horas.
19. Merma: la confirmación no dice cantidad ni costo; en cero primero pregunta "¿Estás seguro?" y luego pide la cantidad.
20. Abono: pide confirmar dos veces seguidas lo mismo.
21. Pago a proveedor: deja llegar a "Confirmar" con $9,000 debiendo $7,500 y no avisa que es de más. Solo se detuvo porque no alcanzaba la caja; no probé con caja suficiente.
22. "Cuadre de Caja: Al día" mientras Descuadres dice "2 por resolver".
23. Estadísticas: palomita junto a frases de problema ("✓ Hay inventario en negativo"), el resumen semanal sale dos veces, hay "mejor cliente" con $0 vendidos y "0% de $0, vas a buen ritmo".
24. Mi sueldo: dice "tú y tu hijo (el desarrollador de la app)"; no pregunta ropa, uniformes, predial ni salidas.

## Lo que sí funcionó
Peso cargado menor al vacío bloqueado; kilos bien calculados; inventario, taras y deudas ($14,400) cuadran tras el viaje; la caja no deja pagar más de lo que hay; no deja madurar más de lo que hay; abono mayor a la deuda bloqueado; "Deshacer" en maduración, merma y abono; Descuadres junta los faltantes.
