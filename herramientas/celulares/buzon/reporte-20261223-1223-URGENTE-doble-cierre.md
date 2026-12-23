# URGENTE: un cierre ya recibido regresa como "Sin recibir" y se puede recibir dos veces (APK 1.0.87)

**Pasos**
1. Día 2: el chofer manda su cierre. Con la app del chofer **cerrada**, el dueño cuenta (0 llenas, 25 kg, 4 vacías), carga el faltante al chofer y toca Enterado.
2. Día 3: el chofer abre su app e inicia su reparto.
3. Dueño: Más > Descuadres.

**Esperaba:** el cierre del Día 2 recibido y "Faltan 10 taras" abierto.

**Pasó**
- Sale "Sin recibir: (chofer) del jue 24 dic (−$700)".
- El total de taras brinca de 168 a **178**, el número esperado, y **el caso "Faltan 10 taras" desaparece**. El robo queda tapado al día siguiente.
- Con "Recibirlo ahora" entra **dos veces**: macho maduro de 25 a 50 kg, vacías de 18 a 22, y otro faltante al chofer por $1,150. El primero era de $1,130: la segunda vez usó el precio de hoy.
- Al reabrirlo dice Gastos $2,200 en lugar de $2,000. Parece sumar un adelanto de sueldo de $200 que di después desde Personal.

**Dónde mirar:** el paquete en `S.atras93` queda sin `recep`, y `tema-taras2.js:46` lo suma otra vez (`atras2` = 10: 4 llenas y 6 vacías). **Mi sospecha, sin confirmar:** el celular del chofer no se enteró de la recepción y al empezar el día subió su copia vieja.

**Sugerencia:** guardar la recepción por folio de cierre y negarse a recibir dos veces el mismo folio.

# URGENTE: no se puede contar el cierre si el chofer tiene la app abierta
En "Cuenta lo que regresó a bodega" escribí 0, 25 y 4. Los campos **se borraron solos** y al confirmar salió "Falta contar: cajas de roatán, kilos de macho, cajas vacías". Dos de dos veces. Al cerrar la app del chofer se quedaron y funcionó. Parece la misma causa del reporte URGENTE-teclado-nube (`s~veh` se escribe sin parar y redibuja la pantalla).

# Arreglo comprobado en 1.0.87
Odómetro 99,999 al salir: "Ese odómetro es 11,459 km más que el último (88,540). Revísalo". No insistí, así que **no comprobé el aviso al dueño**.
