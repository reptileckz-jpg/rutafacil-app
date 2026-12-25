# Chofer (S7) · 19 de mayo de 2027 · Encargado solo con "Recibir los cierres" (1.0.115)

El dueño me nombró encargado con ese único permiso. (D) = lo confirmó el dueño. `ultimaFalla`: no la revisé.
Al instalar la 1.0.115 encima de la 1.0.114 los números quedaron idénticos.

## (a) Huecos

**1. GRAVE · Registra merma y baja la bodega**
1. Bodega > Contar bodega. En "Cajas de roatán amarillas (app: 2)" puse 1.
2. Motivo "Se echó a perder (merma)" > Registrar conteo.
- **Pasó:** "Merma registrada: $373.86". Las maduras bajaron de 2 a 1. La caja estaba buena. Un chofer encargado puede llevarse fruta y taparla así. No pidió foto. Captura 994.

**2. GRAVE · Cambia el monto de un gasto que no puede anular**
1. Gastos > tocar "Gasto de ruta · Estacionamiento" de $60, del 18 y ya recibido.
2. Borrar > Anular: "El encargado no puede anular gastos". Bien.
3. Tocar el mismo gasto, cambiar $60 por $61 > Guardar.
- **Pasó:** "Gasto corregido". Lo regresé a $60. Capturas 976 y 978.
- **Le descuadró la caja al dueño:** bajó de $4,750 a $4,690 y el gasto pasó del 18 al 19 (D). Los $60 ya se habían descontado en mi cierre, así que se restan dos veces.
- Al dueño solo le salió "registró un gasto $61/$60" en "Lo que pasó hoy" (D).

**3. GRAVE · Da mayoreo para siempre sin permiso de precio**
- Clientes > El Jarocho > Cuenta > "Darle siempre precio de mayoreo". Dijo "siempre lleva precio de mayoreo" y se guardó. Ya lo quité. Captura 986.

**4. GRAVE · Sube el límite de crédito**
- Clientes > El Jarocho > Datos > Editar datos > Límite de crédito. De $1,000 a $5,000: "Datos guardados". Ya lo regresé. Captura 988.

**Avisos:** de la merma, el mayoreo, el límite y "Ya apareció" no le llegó ninguno; solo quedan en el historial (D). Al volver, le dijo "74 cosas hechas por el encargado" sin decir cuáles (D).

**5. Marca como resuelto su propio faltante**
- Más > Descuadres > mi faltante de $420 > "Ya apareció ✓". Quedó "Caso resuelto". El descuento de $420 sigue, pero el caso deja de salir en "Por resolver". Captura 981.

**6. Ve sueldos, costos y deudas**
- Gastos > Anulados: "el gasto Sueldos de $5,000", "de $4,000" y otros. En la lista normal ya no salen. Captura 972.
- Inicio > Precio de hoy: "cuesta $373.86", "Ganas $46.14 / 12%". Abajo dice que el chofer "solo ve precios, nunca el costo". Captura 964.
- Gastos: préstamos y lo que el negocio le debe al dueño. Captura 973.

**7. Registrar abono está a su alcance**
- En la ficha del cliente se abre "Abono de cliente", y también hay "Pagó todo". No lo terminé. Captura 989.

## (b) Errores y cosas confusas

**8. El caso de un día muestra los números de otro**
- Descuadres > faltante del miércoles 19. Dice "Entregas 3, Vendido $1,480, Con tarjeta $460, Vacías 4": son los del martes 18. El 19 fue 1 entrega de $420, a crédito.
- También dice "Odómetro de salida: no se anotó" y "No anotó gasolina ni gastos". Captura 980.

**9. En Gastos, el filtro "Estacionamiento" dice "Sin gastos"**
- Los de los choferes se guardan como "Gasto de ruta" y no salen con ese filtro. Capturas 973 y 974.

**10. Avisa muy tarde que no puede**
- El campo del precio se deja escribir y luego lo regresa. En Anular deja escoger motivo y avisa al final. Sería mejor no mostrar esos botones.

## Ya funciona
- **Precio:** "Tu permiso no incluye cambiar el precio" y se queda en $420. Captura 968.
- **Cuadre y Personal:** "Eso solo lo ve el dueño". Capturas 969 y 971. Con eso no pude tocar sueldos, pagos ni adelantos. Estadísticas me regresó a Inicio.
- **Fijos:** sin botones de quitar ni pagar. **Reabrir mi cierre:** no sale el botón.

## Falta probar
Recibir mi propio cierre siendo encargado, Fruta que ya no sirve, "Comprar cajas o ajustar el conteo", Hacer cierre de caja y crear un viaje.
