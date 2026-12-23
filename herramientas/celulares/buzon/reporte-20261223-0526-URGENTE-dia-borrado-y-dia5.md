# URGENTE: un día completo de ventas desapareció + Día 5 (APK 1.0.88)

Datos inventados, GPS simulado, fecha de los celulares adelantada a mano.

## 1. Se borraron las ventas del día 26 (lo más grave)
- **Dónde:** Redmi (dueño), Más > Estadísticas > "Ventas" del mes.
- **Pasos:** el 26 el chofer vendió, envió su cierre y el dueño lo recibió ("Todo cuadra ✓"). Con la app del dueño cerrada, pasé el S7 al 27 y abrí la app del chofer. Después pasé el Redmi al 27 y abrí la del dueño.
- **Esperaba:** ventas del mes $9,165 (1,180 + 2,390 + 3,165 + 540 + 1,890).
- **Pasó:** dice **$8,625**. Faltan los $540 del 26.
- **Dato guardado:** `S.rutasHist` del 2026-12-26 quedó con `log: []`, `res: null`, `enviado: false`, `fotos121.fin: {}`. Las fotos de salida sí están. Los días 23, 24 y 25 están completos.
- El respaldo automático del 27 ya salió sin esas ventas, así que restaurarlo no las recupera.
- **No confirmé la causa.** Lugares donde se archiva la ruta: `l21.js:26`, `tema-cero7.js:36-44`, `tema-rutadia.js:69`. Puede tener relación con los cierres recibidos que reviven.
- `ultimaFalla` vacía.

## 2. Cierres ya recibidos que reviven: cuándo pasa
Antes de salir había 1 cierre atrasado (`atrasCuenta2()`). Después de que el chofer tocó **"Iniciar reparto"** había 2: revivió el del 26. Al terminar el día, el dueño sigue viendo "Falta recibir" del 25 ($1,815) y del 26 (−$1,460).

## Día 5: resultado
Fue un día honesto, para tener una base limpia. Salió con 15 cajas y 40 kg, vendió $810 y $1,080, y regresó 8 cajas, 40 kg, 7 vacías y $1,890. **Todo cuadró:** caja 1,500 → 3,390, maduras 53 → 46, vacías 29 → 36.

### (a) Huecos del chofer
1. **Cambiar la fecha del celular.** Con el S7 en el 27 y el dueño en el 26, la app deja empezar otra jornada sin avisar. Además, los dos celulares llevan días adelantados a la hora real y no hay ningún aviso.

### (b) Errores y cosas confusas para el dueño
1. Los dos puntos urgentes de arriba.
2. **Conteo de bodega en periodo de arranque.** Faltaban 2 cajas y 5 kg. El aviso dice "Merma registrada: $404.25", pero la misma pantalla explica que las cajas no son merma. Lo guardado está bien ($47.14 de merma y $357.11 de ajuste); lo equivocado es el aviso.
3. **"¿Estás seguro?" al tirar fruta** no dice cuántos kilos o cajas. Con 999 kg pregunta primero y rechaza después.
4. Estadísticas > Merma: "domingo 27 de diciembre (ayer)" siendo domingo 27. Puede influir la hora puesta a mano.

### Lo que sí funcionó
- **Arreglo 2, completo:** con los dos celulares abiertos y el chofer en ruta, el número de cajas no se borró en 15 segundos, y la venta le llegó al dueño en menos de 10.
- "Está bien, el de ayer" fijó el precio.
- Madurar 70 cajas teniendo 60: "Escribe entre 1 y 60". Tirar 999 kg teniendo 160: "No hay tanto en bodega".
- Merma de 5 kg y lote de 20 cajas: inventario exacto y con "Deshacer".
