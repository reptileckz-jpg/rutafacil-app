# Dueño, parte 105 · miércoles 25 de agosto simulado · 1.0.134

## Huecos del chofer
1. **GRAVE · Gasolina inventada con el tanque lleno: $240 pasan casi sin que el dueño se entere.**
   - Pasos: el chofer anota 10 L ($240) con el tanque ya "Lleno" y foto negra. Su app la acepta, la descuenta y le dice "✓ Cuadra".
   - La app **sí** la descubre ("con el tanque en Lleno solo le cabían unos 0"), pero ese aviso queda en el **lugar 312 de 323** (228 de 232 urgentes). No sale en Inicio.
   - Al recibir dice "Todo cuadra ✓ · Combustible 10 L · $240", sin una palabra de la sospecha.
   - **Propuesta:** en la ventana de recibir, junto a cada gasto, poner en rojo el motivo: "No le cabían: el tanque iba lleno" y "La foto sale negra". Es el único lugar donde el dueño siempre pasa. Capturas 2246 a 2248.

## Fallas
2. **Un gasto que no aceptas sigue restando de tu ganancia.** Le di "No lo acepto": al chofer se le descuentan los $240 (bien), pero el Cuadre los sigue contando como gasto. Neto −643.26; debería ser −403.26.
3. **Los avisos no se cierran al resolver.** Después de rechazar el gasto siguen los dos URGENTES de esa misma gasolina ("no le cabían" y "1 km por litro").
4. **No hay forma de corregir ni perdonar una deuda.** La clienta de la parte 104 debe $270 y lo correcto son $250. Ni en Cuenta, ni en Más, ni en Crédito hay "Corregir deuda". Lo único es "Registrar abono", que mete $20 falsos a la caja.
5. **"Le cobré menos" se vuelve deuda** (450 → 430: el cliente queda debiendo 20). Ni al chofer ni al dueño les pregunta si fue descuento.
6. **La ficha del cliente se contradice:** "Paga de contado" con deuda; "Malo, tardó 16 días en pagar" en Cuenta y "todavía sin historial" en Más; "Límite $333 · excepción tuya: $1,000". Capturas 2245.

## Bien
- ✅ Corregir la segunda venta de la **misma** vuelta cambia la venta correcta. La falla de la parte 104 pasa solo entre vueltas. Capturas 2243 y 2244.
- ✅ "No lo acepto: descontárselo": pregunta, lo anota y suma 240 a sus descuentos (710 → 950). Captura 2249.
- ✅ Cierre: 1,090; caja 11,616.15; bodega 2 llenas y 133 vacías.

ultimaFalla: ninguna.
