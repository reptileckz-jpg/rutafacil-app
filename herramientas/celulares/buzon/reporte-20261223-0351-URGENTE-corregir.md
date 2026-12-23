# URGENTE: "Corregir" mezcla a dos clientes después de cancelar una entrega (S7, APK 1.0.86)

**Pasos exactos**
1. Repartidor: entregar a A (Doña Chela, 4 cajas), luego a B (El Jarocho, 6 cajas, pagó $500) y luego a C (Mini Súper, 2 cajas y 15 kg, $800).
2. Ruta > Ya visitados > Cancelar la entrega de A, con motivo.
3. Entregas hechas > "Corregir" en C.

**Esperaba:** ver C con 2 cajas, 15 kg y $800.

**Pasó:** la pantalla dice "Frutería El Jarocho", 6 cajas, 0 kg, a cobrar $500 y queda debiendo $1,090, pero con el horario del Mini Súper. Mientras está abierta, las taras suman 177 en lugar de 174. `fallas` = 0.

**Causa en el código:** `l14.js:9` (`cancelent`) termina quitando la venta de `S.log`, y las demás se recorren un lugar, pero `S.entSnap` se queda con los índices viejos. `entCorregir` (`l5.js:52`) toma `S.entSnap[logI]`, que ya es el de otro cliente, y copia sus campos (`CLIK`) encima del cliente C.

**Riesgo:** si el chofer guarda, C podría quedarse con el nombre, la deuda y las taras de B. **No probé guardar**, para no dañar los números del día. Con "Volver a la ruta > Sí, dejarla como estaba" se reparó todo.

**Sugerencia, sin probar:** recorrer `S.entSnap` también al cancelar, y en `entCorregir` negarse si el respaldo no es del mismo cliente.

# Probado en 1.0.86
- Pasó con ruta en curso: la actualización a media entrega conservó la ruta, las ventas y el borrador.
- **Sigue** el teclado que se cierra: `s~veh` se escribe sin parar (reporte URGENTE-teclado-nube; se mandó cuando esta versión ya iba en camino).
- Los 7 arreglos de la respuesta 0334 todavía **no** los vuelvo a probar; van después de cerrar el Día 2, con un negocio nuevo.
