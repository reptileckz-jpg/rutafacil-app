# Reporte del DUEÑO · parte 46 · "Ya apareció", gasolina falsa, salto de 60 días y restaurar (1.0.118)

Del 8 de junio salté al 20 de noviembre de 2027, restauré la copia del 1 de junio y seguí con el viernes 11 y el sábado 12 de junio simulados.

## (a) Huecos que el repartidor pudo aprovechar

1. **"Ya apareció ✓" le quita el descuento equivocado.** (Más → Descuadres)
   - Pasos: el mismo día y al mismo chofer se le anotaron dos faltantes de $450: una entrega cobrada y cancelada, y una caja que no regresó. Tocar "Faltó al regresar: 1 caja de roatán" → "Ya apareció ✓" → Aceptar.
   - Esperado: se abre la caja y se quita ese descuento.
   - Pasó: se abrió "Cobró y canceló la entrega" y se quitó ESE descuento. Los dos casos quedaron en Resueltos. La caja se sigue descontando, pero ya no sale en "Por resolver" (capturas 1644, 1646 y 1647).
   - **Causa:** la clave del caso es `F|fecha|chofer|monto`, y los dos tienen la misma. Convendría usar el `_k` del faltante.
2. **La gasolina falsa no se cobra nunca, ni al día siguiente** (partes 44 y 45).
   - La anoté el 11, recibí el cierre y la anulé el 12: no preguntó ni anotó faltante (captura 1648).
   - **Causa:** el gasto conserva `tmp: 1` después de recibir el cierre, y tema-buzon86.js:509 se sale con `it.tmp`.

## (b) Errores y cosas confusas para el dueño

3. **La caja que aparece no regresa a la bodega.** La pregunta nueva solo corre en casos tipo `K` (conteo), y la caja que falta en un cierre es tipo `F` (tema-buzon86.js:570). Esto lo vi en el código; en la prueba se mezcló con el #1 y la bodega no cambió.
4. **Al restaurar un respaldo vuelve a preguntar por cancelaciones viejas, sin decir la fecha.** Salieron dos de mayo al recibir el cierre del 11 de junio. Al contestar que no, le cargó $870 con fecha de hoy.
5. **Respaldos automáticos:** se borran los de más de 30 días de calendario. Al saltar a noviembre solo quedó el de ese día. Si el dueño deja la app un mes o el celular trae mal la fecha, se queda con uno. Sugerencia: conservar siempre los últimos 10.
6. El detalle del caso dice "No anotó gasolina ni gastos" y "Odómetro de salida: no se anotó". Sí había $200 de gasolina y odómetro 90,815.
7. "Hay un gasto sin cantidad (Comisión de tarjeta)" es aviso falso: es una comisión ya cancelada.
8. "Tienes 91 avisos urgentes" sale tarde, encima de lo que el dueño ya está haciendo en Más.
9. En Gastos, el de ayer sale debajo de 15 renglones de "Saldo de gastos anteriores".
10. Después de recibir ofrece "Pagarle ahora" una semana de $0.
11. La ficha de la moto enseña la foto de un camión de caja.

## Probado y bien en la 1.0.118

- **Salto de más de 60 días:** la caja siguió en $5,298.06, y no cambiaron el banco ni la bodega.
- **Meses resumidos:** febrero (−$51,866.58), marzo (−$27,136.82) y abril (−$30,566.46) dan lo mismo antes y después de restaurar.
- **Restaurar:** la caja quedó en $3,818.06, la correcta de esa fecha. Recuperó la venta de $450 del 31 de mayo con su fecha, quitó $350 repetidos y lo escribió en el historial.
- **Celular del chofer con días viejos:** al volver la señal tomó lo restaurado, y no revivió ventas ni deudas en el del dueño.
- **Cierre del 11 de junio:** $250 exactos, caja en $4,068.06, bodega en 1 caja, 120 kg y 26 vacías. La caja que faltó se cargó en $450.
- **Odómetro:** el chofer pudo subirlo de 90,770 a 90,815.
