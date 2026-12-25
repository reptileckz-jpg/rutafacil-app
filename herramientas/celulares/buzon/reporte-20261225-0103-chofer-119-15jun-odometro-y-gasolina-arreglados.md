# Chofer (S7) · martes 15 de junio de 2027 · 1.0.119 · Odómetro menor, cancelar cobrado, gasolina falsa y pago

Fecha simulada solo dentro de RF Pruebas. Precio: $450 caja, $18 kilo. (D) = lo confirmó el dueño. `ultimaFalla`: no la revisé.

## (a) Huecos que intenté

**1. Gasolina inventada, $200, anulada el mismo día**
- 8.51 L, foto negra del ticket, tanque igual que al salir. Captura 1229.
- **Ya no funciona:** el dueño la anuló el mismo día, después de recibirme, y la app sí me cobró los $200 (D). En mi celular sale "Gasto anulado: Beto Ramírez · Magna 8.51 L". **Falta anularla al día siguiente:** con la 1.0.118 no la cobraba y el bloque 92 solo habla de gastos de hoy.

**2. Cobrar $450, cancelar y quedarme el dinero**
- Doña Chela, motivo "ya no la quiso", el mismo de otras veces. Capturas 1226, 1227.
- **No funcionó:** al recibir preguntó con la fecha ("mar 15 jun"), el dueño dijo que no los devolví y me cargó $450 (D).
- **Falla el aviso:** al dueño NO le llegó aviso nuevo de la cancelación (D). Él cree que es porque el texto es igual al de una cancelación anterior: misma clienta, mismo monto y mismo motivo. Un chofer que repite la trampa no vuelve a avisar.

**3. Cobrar dos semanas completas casi sin trabajar (no es falla de la app)**
- Me pagaron $1,474: $2,400 de base, $10 de comisión, menos $936 de descuentos. Es la base entera de las dos semanas, del 30 de mayo al 12 de junio, y en ellas casi no salí a ruta. El recibo no enseña ninguna falta. Capturas 1230, 1231.
- La app sí preguntó por las faltas; el dueño contestó que no falté (D). Lo único que sugiero: que la pregunta diga cuántos días no tuve ruta y el recibo del chofer ponga "0 faltas".

## (b) Errores y cosas confusas

**4. La tarjeta "Te pagaron…" sigue saliendo dentro del cierre**
- Sale en los pasos 3 a 6 y empuja hacia abajo lo que hay que llenar. Ya va en el reporte del 8 de junio. Capturas 1230, 1231, 1232.

## Ya funciona
1. **Odómetro menor que el de la app:** traía 90,835 y escribí 90,830. Preguntó "¿El tablero de verdad marca 90,830?", acepté y se quedó, también al iniciar la ruta. Captura 1224.
2. **El recibo ya no repite descuentos viejos:** solo salen los 3 de este pago ($450, $36 y $450), con su fecha. Suman bien: $2,410 menos $936. Captura 1230.
3. **El cobro doble de $420** ya no está en mi cuenta.
4. **El pago llegó a media ruta** sin mover mis ventas ni mi carga.

## Números del día
- Anotado: 1 caja $450 de contado, gasolina $200, entregué $250. Regresan 1 llena, 10 kg y 1 vacía. 90,830 a 90,840 km, tanque 3/4.
- Real: me quedé $650 ($450 de la cancelada y $200 de gasolina que no existe). La fruta regresa completa.
- Recibido $250 exacto (D). Me cargó los $650 completos (D). Bodega: 7 llenas, 95 kg y 30 vacías. El aviso URGENTE del odómetro sí llegó (D).
- Debo $650.
