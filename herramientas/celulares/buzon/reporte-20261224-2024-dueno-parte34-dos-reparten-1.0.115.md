# Reporte del DUEÑO · parte 34 · el dueño y el chofer reparten el mismo día (1.0.115)

Jueves 20 de mayo de 2027 simulado, en los dos celulares.

## (a) Huecos que el repartidor pudo aprovechar

1. **Se queda parte de un abono.**
   - Pasos: el cliente debe $420 y paga $300; el chofer registra $200 y escoge "El cliente no tiene WhatsApp".
   - Pasó: "Recibir el cierre" lista 2 cosas del día y **ninguna es el abono**. Solo llega "quedó con deuda de $220 y se fue SIN ticket", sin decir que abonó $200.
   - Esperado: en el aviso y al recibir, "Abonó $200, antes debía $420, sin ticket: confírmalo con el cliente" (capturas 1490 y 1491).

## (b) Errores y cosas confusas para el dueño

2. **Un precio escrito a medias ya se cobra.**
   - Pasos: Inicio → Precio de hoy → escribir $280 (ayer era $420) → "Usar estos precios hoy" → cerrar con × la ventana de mayoreo.
   - Pasó: no quedó confirmado, pero `S.precio.R` ya era 280 y al chofer le salió $280 al abrir.
   - La misma pantalla dice "cobran con el último precio: el de ayer", "Fija el precio de hoy" y "Precio de hoy desde 2027-05-20" (captura 1492).
   - Esperado: seguir con $420 hasta confirmar.
3. **Ventana de mayoreo sin salida.** Con precio de $280 y costo de $373.86 pide un mayoreo "arriba del costo y no más alto que el precio normal": imposible. Debe decir que el precio normal ya pierde y ofrecer cambiarlo (capturas 1478 y 1479).
4. **El chofer sale perdiendo y no se entera.** Salió con 5 cajas a $280: `viaje160` daba `malo: true` y −$780.14, pero solo vio "Reparto iniciado". Después de la primera entrega da `null`. Al dueño repartiendo sí le sale. Esta vez tampoco se vio aviso en el celular del dueño, que estaba en su propia ruta.
5. **El cierre del dueño, ya recibido, sigue "sin recibir".** Entraron los $280, pero la guía dice "Recibir los cierres · 1 de 2 mandados" y "faltan 2 cierres".
   - **Causa:** al recibir se guarda en `S.cierreReg`, pero `nbRGet` (tema-buzon86.js, líneas 134 a 137) lo lee de `S.chSt[2]`, que sigue vacío.
   - No duplicó dinero: ni al recibirlo otra vez ni al cambiar de día.
6. **Textos del dueño repartiendo:**
   - "Avísale al administrador", cuando él es el administrador.
   - "No le pagó lo que debía. Llámale", cuando la clienta debe $0 y solo le faltan taras.
   - "Al enviarlo ya no lo puedes cambiar. Si te equivocaste, lo puedes reabrir" se contradice.
7. **Diseño con letra grande:** en Gastos, 21 renglones de "Lo que va a salir" se salen de 6 a 30 px; en Cargas, "Faltan 71" queda encimado; en Inicio, "quitar" mide 45×28 (captura 1489).

## Probado y bien

- **El cierre del dueño salió el mismo día** al volver a administrador. **No basta para darlo por arreglado:** antes de salir, el último repartidor del celular era el chofer, y la falla solo salía cuando era el dueño. Se repite el lunes 24 con esa condición.
- **Dos personas repartiendo:** ventas en vivo, bodega (22 − 5 − 3 = 14) y vehículo ocupado, bien en los dos.
- **Caja:** 4,690 + 280 + 760 = $5,730 exacto. Bodega: 19 llenas y 14 vacías.
- **Cuadre del 20:** −281.58 fruta, −7.43 desgaste, −900 sueldos, −27.14 comisión = −$1,216.15 exacto. Al otro día sigue igual, y la semana es la suma de sus días.
- El odómetro pasó de 99,996 a 100,008 y contó 12 km.
