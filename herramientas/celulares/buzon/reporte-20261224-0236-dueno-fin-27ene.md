# Dueño · RF Pruebas 1.0.106 · miércoles 27 de enero simulado

## A. Dinero que no cuadra
1. **"Corregir" y cerrar la app a la fuerza borra la venta y descuadra la caja del dueño** (hay arreglo subido, falta en la APK).
   - Una venta de 2 cajas ($520) desapareció. Del lado del dueño: 0 ventas, cliente pendiente, 2 cajas menos en el negocio y ningún aviso. Solo queda una línea en Historial.
   - El chofer ya no la puede volver a registrar: "Solo traes 1 caja en el camión".
   - Al día siguiente la caja pierde el cierre recibido **hasta que ese chofer abre su app**. Si falta ese día, se queda mal.
   - Experimento: al otro día, sin cliente corregido, la caja no cambió. Confirma la causa.
2. **Registrar un servicio de taller no sale de la caja.** Vehículos → Taller → Registrar servicio → Llantas $3,200 → Guardar.
   - **Esperaba:** que preguntara de dónde sale el dinero y bajara la caja.
   - **Pasó:** la caja y Gastos no cambiaron, y tampoco se ve en Taller; solo en Vehículos → Gastos → Ver historial. Igual con un cambio de aceite de $850.
3. **Transferencia "No llegó":** no le carga nada al chofer ni al cliente (hay arreglo subido).
4. **La recepción de los cierres se pierde al cambiar de día**, menos la del último chofer visto. "Descuadres → Faltan taras" dice "NO se ha recibido" en tres cierres que sí se recibieron y contaron. En los datos, `recep82` queda vacío para los demás choferes.
5. **Bodega ofrece tapar el faltante con un toque:** "Lo de ahora está bien: registrar −6 como saldo inicial", culpando a clientes importados. Eran cajas perdidas y malas que no trajeron.

## B. Bloquea al chofer
6. **Sin señal no se puede enviar el cierre:** el letrero "25 cambios sin subir" tapa el botón "Sí, ya registré todo".

## C. Confuso para el dueño
7. **33 ventanas "Urgente" seguidas al abrir** (ayer 24). Muchas ya no aplican: deudas pagadas, el mismo golpe tres veces, PIN y tanques de días pasados.
8. URGENTE falso: "quedó con deuda de **$0** y se fue sin ticket". Otro por una gasolina de 20 L que el chofer no guardó.
9. La guía dice "Todo cuadra ✓" con una caja menos, y después de "recibido" pregunta por ella.
10. Pregunta si entregó sus tickets, viene en "No" y deja terminar sin avisar.
11. "Lo que pasó hoy" solo trae 2 cosas. Falta: chofer sin señal, gasolina que no cabe, transferencia que no llegó. Y dice "sin señal 23 h 48 min" por la noche.
12. Mientras un chofer está sin señal, el dueño no ve ningún aviso.
13. Costo del viaje: el desgaste sale $198 y abajo $231 para los mismos 330 km. "Pago de $1,500 registrado" es de ayer.
14. Armar viaje: proveedores a "~0 km" sin decir que falta su ubicación, y pone "300 cajas" sin preguntar.
15. Simulador de venta: "Para ruta solo sirve la Nissan", pero la Tornado sale a diario.
16. Deja prestar "descontado de su sueldo" a alguien sin sueldo puesto.

## D. Ideas para levantar el negocio
17. **"Fija el precio de hoy" debería avisar si vendes perdiendo.** El costo del viaje dice "Pierdes $2.14 por kilo; para ganar 30%: $26.18", pero solo ahí. El precio de $18 se confirma a diario sin advertencia.
18. **"Descuadres" debería ser lo primero que vea el dueño** después de los cierres. Junta todo, con quién, cuánto y cuándo. Hoy es un renglón perdido, y sigue "Abierto" lo que ya se descontó.

## E. Comprobado y bien
- Préstamos a empleados: exactos, no cuentan como gasto y no aceptan abono de más.
- Costo del viaje: $20.14 por kilo, exacto. Muy buen asistente.
- Simulador de venta de vehículo y fondo de mantenimiento: exactos.
- Sugerencia de maduración: correcta (~6 cajas al día, mete 12).
- Chofer sin señal: sus ventas llegaron en 1 minuto, sin duplicarse, aunque cerró la app a la fuerza.
- Los dos cierres del 27: $840 y $550, caja y bodega exactas. Sin fruta mala, la guía sí mete las cajas.
- El cliente "Cerrado" salió al día siguiente.
