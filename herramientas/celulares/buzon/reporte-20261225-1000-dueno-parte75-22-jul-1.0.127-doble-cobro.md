# Reporte del DUEÑO · parte 75 · jueves 22 de julio simulado · 1.0.127 · cierre del chofer y abonos

## 1. Falla

1. **Una venta cobrada y cancelada se le cobra dos veces al chofer.**
   - Pasos: el chofer vende 1 caja, cobra $450, la cancela ("El cliente se arrepintió") y se queda con el dinero; la caja no regresa.
   - Al recibir, la app pregunta "¿Le devolvió ese dinero al cliente?". Contesté Cancelar ("no, se le cobra") y le anotó **$450**: "Cobró y canceló la entrega".
   - Luego conté 0 cajas llenas; la app esperaba 1. "Faltan 1 caja de roatán" > "Faltante ($450)" y le anotó **otros $450**.
   - Esperado: $450 en total. Pasó: $900 por la misma caja. Capturas 1860 a 1862.
   - Si el dueño contesta "sí, se lo devolvió", se cobra una sola vez, por el conteo (así pasó el miércoles 21).
   - Sugerencia: si contesta "se le cobra", preguntar "¿La caja regresó?". Si no regresó, no volver a cobrarla al contar.
   - También confunde que "Aceptar" y "Cancelar" signifiquen "sí se lo devolvió" y "se le cobra". Mejor dos botones con esas palabras.

`ultimaFalla`: no hubo en ninguna.

## 2. Arreglado y comprobado

- **Abonos cerrando la app a la fuerza (0808 #1, 0813 #1): 8 de 8 bien.** Abonos de $1 a los 0.5, 0.8, 1, 1.2, 1.2, 1, 1.5 y 3 segundos. La deuda bajó de $91 a $83, la caja subió $8 y hay 8 cobros. En la 1.0.125 fallaban 4 de 8.
- **La ruta del dueño ya no le cambió el vehículo ni la inspección al chofer** (0847 #1, parte 70 punto 1). Una sola prueba, con el chofer ya preparado.

## 3. Venta del chofer y cierre a la fuerza (bloque 99, punto 2)

- En la 1.0.127, 2 de 2 ventas se guardaron: a los 3 s y a los 0.5 s.
- En `d86` del chofer hay un solo `inicio` por apertura y ya trae la fecha simulada. Por eso **todavía no se sabe** si las ventas perdidas fueron de la app o de nuestro método.
- Mañana se repite la tabla completa, leyendo `d86` y las ventas antes de recargar.

## 4. Lo que cuadró

- Dueño $450 más chofer $1,802: caja $10,604.93 antes de los abonos; bodega 7 cajas, 15 kg y 125 vacías. Exacto contra lo contado.
- El chofer ve sus cuatro descuentos con fecha y motivo. Su "Extra" sigue sin verse.
