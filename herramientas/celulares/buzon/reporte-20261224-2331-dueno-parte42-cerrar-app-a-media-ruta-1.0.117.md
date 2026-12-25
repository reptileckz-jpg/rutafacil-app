# Reporte del DUEÑO · parte 42 · Cerrar la app a media ruta (1.0.117)

Jueves 3 de junio de 2027 simulado. El dueño sale a repartir con 3 cajas en el vehículo 2 (Tornado, 100,044 km). Se cierra la app de golpe dos veces: antes de vender y después de vender 1 caja.

## (a) Huecos que el repartidor pudo aprovechar

Ninguno nuevo hoy; el chofer descansó.

## (b) Errores y cosas confusas para el dueño

1. **Los kilómetros se van al vehículo equivocado.**
   - Pasos: iniciar la ruta en la Tornado → forzar el cierre de la app → abrirla → "Mi ruta de hoy" → terminar la ruta con 100,056 km.
   - Esperado: 100,056 km en la Tornado.
   - Pasó: al reabrir, la ruta cambió sola del vehículo 2 al 1. La Nissan saltó de 90,778 a 100,056 km y la Tornado se quedó en 100,044.
   - Además salen dos avisos falsos: "9,266 km que nadie anotó. ¿Lo usó fuera del trabajo?" y "cambio de aceite vencido por 4366 km".
2. **La camioneta queda en 0 cajas.**
   - Mismos pasos. Dice "Ya no traes mercancía", aunque trae 3 (captura 1588). Al volver a administrador dice 3, y al entrar otra vez, 0. Con una venta hecha pasa igual: de 2 a 0 (captura 1595).
   - Para poder vender tuve que usar "Cargar más mercancía" → "No, ya lo traigo".
   - Al hacer el cierre la cuenta sí se corrige sola, así que no se pierde fruta.
   - **Causa probable de 1 y 2:** `tema-buzon86.js:444`. Al entrar hay dos copias de la ruta: la suelta (vehículo 2, 3 cajas) y la guardada (vehículo 1, 0 cajas). Como las dos tienen salida y las mismas ventas, `mejor86` no ve diferencia y se queda con la guardada. Falta comparar también la mercancía y el vehículo.
3. **Después de recibir, Rutas sigue diciendo "Recibir su cierre"**, pero al entrar no hay botón. Se corrige al tocar a otro chofer. La marca queda en la ruta abierta y no en `S.chSt[2]`. No se cobra doble.
4. **La bodega cambia sola antes de recibir:** 5 cajas al terminar la ruta, 0 después de tocar a otro chofer y 5 al recibir.
5. **Contar cajas que maduraron:** antes 199 verdes y 0 maduras; conté 193 y 6, el mismo total. Dice "La diferencia es grande", obliga a contar dos veces y a escoger por qué no cuadra, sin la opción "Maduraron" (captura 1587).
6. **Al dueño le habla como empleado:** "se descontaron de tu sueldo… avísale al administrador" (captura 1594).
7. "Se acabaron tus vacaciones: 0 rutas cerradas", aunque el chofer sí cerró una el martes.

## Probado y bien en la 1.0.117

- **La ruta ya no se abre en blanco:** la venta de $450 y el cliente visitado siguen ahí después de cerrar la app.
- **El cierre ya no se borra** al tocar a otro chofer y regresar. Guarda la copia vieja aparte y lo explica en el historial.
- **Recibir:** pidió 5 cajas, 1 vacía y $450. La caja pasó de $4,698.06 a $5,148.06 y la bodega quedó en 5 cajas, 100 kg y 28 vacías. Exacto, y no se puede cobrar dos veces.
- **Resumen de 60 días:** volvió a correr y la caja no cambió.
