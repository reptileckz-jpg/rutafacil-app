# URGENTE · Dueño · RF Pruebas 1.0.106 · viernes 29 de enero simulado

## 1. El precio se cambia mientras lo escribes, y un chofer alcanzó a vender a $2
**Pantalla:** Inicio → Precio de hoy → Cambiar.

**Pasos (repetido 2 veces, con el chofer mirando):**
1. Con los choferes en ruta, el dueño borra $260 y teclea despacio 2, 7, 0.
2. Con cada tecla, `S.precio.R` vale 2, 27, 270 y se manda a los celulares.
3. El chofer guardó una venta de 1 caja en ese momento: quedó en **$2**.
4. Al llegar esa venta, la pantalla del dueño se volvió a dibujar, el campo perdió el foco y **se perdió el último número. El precio quedó en $27** hasta que lo corregí.

**Esperaba:** escribir, tocar "Guardar" y ver "Roatán: de $260 a $280. ¿Cambiarlo ya? 2 choferes en ruta".

**Qué más falta:**
- La venta a $2 no manda ningún aviso. Una de mayoreo a $240 sí lo manda.
- El chofer no recibe ventana ni notificación de que cambió el precio; solo lo ve al vender.

**Propuesta:** no usar `data-bind` directo a `precio.R`, `precio.M` ni `mayMin`; guardar en un borrador hasta confirmar. Avisar si cambia más de 30%. Bloquear en el celular del chofer cualquier venta por debajo del costo sin permiso. Revisar otros campos de dinero con el mismo guardado directo.

**Bien:** las ventas hechas antes del cambio conservaron su precio.

## 2. Venta en efectivo anotada como tarjeta: el dinero entra solo al banco
1. El chofer vende $520, cobra en efectivo y escoge "Mixto" con **$900 de tarjeta**. La app lo acepta y anota $520 con tarjeta.
2. Al dueño le sube el banco $498.89 (menos la comisión), **sin preguntar si llegó**. Las transferencias sí preguntan "¿Te llegaron?".
3. Al chofer no se le pide ese efectivo en su cierre.

**Propuesta:** tratar la tarjeta como la transferencia: pendiente hasta que el dueño diga que llegó, con foto del comprobante de la terminal. No aceptar más de lo que vale la venta.

## 3. Un pedido falso hace madurar toda la fruta
El chofer registró 500 cajas para un cliente que compra 1 o 2. Al día siguiente, Bodega aconseja: "hay pedidos por 500… **Mete 164 cajas a madurar hoy**", toda la fruta verde. Con ventas de unas 7 al día, se perdería casi toda.
- En cambio, "Pronóstico de compra" lo ignora: "Te alcanza la semana, necesitas 12". Y al chofer de ese cliente le sugiere cargar 6 cajas. Un pedido grande de verdad tampoco se prepararía.
- **Propuesta:** pedir visto bueno del dueño si el pedido es muy distinto de lo que compra el cliente, y usar el mismo número en las tres pantallas.

## 4. "Encargado cuando no estén" no funciona
Personal → ficha → Ruta y metas → fechas de hoy → Hacerlo encargado. Dice "será encargado". El chofer toca "Entrar como encargado" 3 veces: se cierra el menú y sigue como chofer, sin mensaje. Si el dueño sale de viaje, nadie puede llevar el negocio. Además, dar el encargo no pide confirmación.

## 5. Corrección: las "11 cajas de más" del viaje sí hacen daño
En el reporte del 28 dije que era solo el letrero. Me equivoqué: quedó un movimiento "Viaje: diferencia +11" y las taras que "deberían ser" pasaron de 199 a 210. El aviso subió de "faltan 6" a "faltan 18". Salí con 20 vacías y `S.vw.vacias` cambió solo a 9.

## 6. La causa de la caja que perdía cierres queda clara
Con las apps de los choferes **cerradas** al cambiar de día, la caja no se movió. Pasa al dejar la app abierta de un día para otro.

- **ultimaFalla:** ninguna.
