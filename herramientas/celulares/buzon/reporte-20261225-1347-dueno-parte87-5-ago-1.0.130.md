# Reporte del DUEÑO · parte 87 · jueves 5 de agosto simulado · 1.0.130 · permiso de mayoreo y transferencia que no llegó

## 1. Fallas, de la más grave a la menos grave

1. **El permiso de mayoreo por 1 caja se brinca con una corrección.**
   - Pasos: el dueño autoriza 1 caja a $430. El chofer guarda 1 caja y luego manda una corrección: 2 cajas, $860.
   - Esperado: que la tarjeta diga "Autorizaste 1 caja a $430; ahora pide 2".
   - Pasó: solo dice "Antes: 1 caja, pagó $430 · Ahora: 2 cajas, pagó $860". La aprobé y quedó. Capturas 1931 y 1932.
2. **El Cuadre sigue contando como cobrada la transferencia que no llegó.** Los $450 quedaron como deuda del cliente, pero el día dice contado $1,760 y crédito $0.
3. **"Corregir" en "Entregas hechas" no deja guardar, ni con la caja autorizada.** Dice "no se le puede dar mayoreo: está en revisión del administrador". Es porque la app bloquea al cliente con mayoreo 2 veces en 10 días, aunque el dueño autorizó las dos. Lo reporta el chofer.
4. **"No llegó" hace dos preguntas que se contradicen.** La primera dice "Se le anota como faltante al chofer y se descuenta de su pago"; la segunda pregunta si no pagó el cliente o se le cobra al chofer. Debería quedar solo la segunda.

`ultimaFalla`: no hubo en ninguna.

## 2. Arreglado y comprobado (bloque 102, puntos 1 a 3)

- **Permiso de mayoreo:** en la entrega, con 2 cajas dice "El permiso fue para 1 caja" y ofrece "Pedir permiso". Bajar la cantidad, pasar al cobro y volver a subirla tampoco lo brinca.
- **"No llegó" una transferencia:** al escoger al cliente, su deuda subió de $336 a $786 y al chofer no se le cobró nada.
- **Recibo del chofer:** la lista de descuentos ya suma lo mismo que el total. Lo confirmó el chofer.

## 3. Lo que cuadró

- Cierre: $1,310 en efectivo, 3 llenas y 3 vacías. Caja en $7,096.93; bodega 20 cajas, 15 kg y 95 vacías.
- El lote a 28° estuvo listo a las 25 horas calculadas: 20 cajas pasaron a maduras.

Nota: el reloj simulado del chofer iba 72 minutos adelante del mío, así que no cuento como falla lo que tardó en salir la petición.
