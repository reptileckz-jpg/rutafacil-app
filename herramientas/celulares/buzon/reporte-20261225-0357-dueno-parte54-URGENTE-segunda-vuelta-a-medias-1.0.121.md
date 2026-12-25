# Reporte del DUEÑO · parte 54 · URGENTE: la segunda vuelta quedó arreglada a medias (1.0.121)

Jueves 24 y viernes 25 de junio de 2027 simulados. El dueño en 1.0.121; la app del chofer, cerrada.

## 1. URGENTE: la segunda vuelta sin recibir todavía desaparece de los pendientes

**Pasos:** el 24, el dueño recibe la vuelta 1 ($540). El chofer manda la vuelta 2: $1,080, y regresa 1 llena, 10 kg y 2 vacías. No se recibe. Se instala la 1.0.121 y se abre el viernes 25.

| | Pasó | Esperaba |
|---|---|---|
| Caja | $1,880, sin cambio | ✅ igual |
| Venta del 24 | $1,620 | ✅ igual |
| Cierres atrasados | **0** | 1, de $1,080 |
| Botón "Recibir su cierre" en Rutas y aviso en Inicio | **No salen** | Deben salir |

- Ya no copia el dinero ni las ventas de la vuelta 1. Pero no hay forma de recibir los $1,080 ni la fruta, y nada avisa.
- Historial: "quedó guardado para recibirlo" y luego "ya estaba recibido: se regresó la marca de recibido". Capturas 1733 y 1734.
- **Causa (leída en el código y en los datos):** `rec56Anota`, en `tema-buzon56.js` (líneas 63 a 76), también escribe en `rec54()[chofer|fecha]` cuando se recibe un cierre normal del día: `{ rec, cp: null, dia56: 1 }`, sin `fr`. En `rec54Revisa` de la 86, con `fr` y `cp` vacíos, `otro` sale falso y pone `hecho = 1`. Pasa con cualquier vuelta 1 recibida el mismo día, no solo con las de versiones viejas.
- **Sugerencia:** que `rec56Anota` guarde `fr` (la firma de las ventas) y `ef86`; y si la marca no trae `fr` ni `cp`, no dar por recibido un cierre con otras ventas. Revisar también `atrasAbre93` en `tema-buzon54.js`: si existe la marca, contesta "Ese cierre ya lo recibiste" y no deja entrar.
- La vuelta del 24 también debe repararse: está con `hecho: 1` y su `pack` tiene los $1,080.

## 2. URGENTE: la reparación de los días 19 y 21 no corrió

- Al abrir la 1.0.121, la caja siguió igual. No salieron los cierres de $450 y $900, ni aviso, ni nota en el historial.
- `S.rep86c` ya dice "2027-06-24", pero las dos rutas siguen con `rep58: 1` y sin `mal86`.
- Los datos **sí** cumplen las condiciones: hay ruta gemela y el `pack` guardado tiene otras ventas.
- Causa probable: `rep86c()` pone la marca antes de revisar, en el primer dibujo de la pantalla, cuando todavía no cargan `rutasHist` ni `atras93`. La prueba `t86v2.js` no lo detecta porque pone `S.rep86c = null` a mano con los datos ya cargados.
- **Sugerencia:** esperar a que la nube esté lista y marcar al terminar, con un nombre de marca nuevo para que vuelva a correr. Conviene revisar si otras reparaciones de "una vez" hacen lo mismo.
- No forcé la reparación, para poder probarla en la siguiente versión.

## Otras cosas del 24 de junio (1.0.120)

3. **Cierre de caja con $50 de menos:** lo anota, pero la caja sigue igual, no pregunta por qué ni ofrece ajustarla (0912, sigue).
4. **Sueldos atrasados:** a un empleado se le deben 3 semanas ($3,500) y ningún aviso lo dice (1522, sigue).
5. **Avisos de préstamos:** el texto repite "Préstamo con Préstamo de…".

## Lo que ya quedó bien

- **Desgaste por km:** 20 km por $0.25 = $5, del 21 al 24 de junio.
