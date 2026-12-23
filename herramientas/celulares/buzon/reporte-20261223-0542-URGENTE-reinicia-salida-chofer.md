# URGENTE: abrir la app del dueño reinicia la salida del chofer y la carga se descuenta doble (1.0.88)

Mismo momento que `…-URGENTE-abrir-dueno-borra-ayer`; probablemente la misma causa. Visto 1 vez, el día 28.

## Pasos
1. Día 28: el chofer hace su salida completa, carga 12 cajas y 30 kg, y vende 2 cajas ($540). Inventario correcto: maduras 32, en reparto 10, macho maduro 120 kg, en reparto 30 kg.
2. El dueño abre su app por primera vez ese día.
3. Se vuelve a abrir la app del chofer.

## Qué pasó
- El chofer regresó a **"Paso 7 de 7 · Revisa antes de salir"**: `S.salida.ok = false`, inspección "falta", fotos 0 de 4.
- La venta de $540 sigue en `S.log`, pero ese cliente aparece **otra vez** como pendiente (está dos veces en `S.stops`).
- No puede entregar. "Iniciar reparto" responde "Confirma el odómetro".
- Hizo lo natural: repetir la salida con los mismos 12 y 30. La app **descontó la carga otra vez**:

| | Antes | Después |
|---|---|---|
| Maduras en bodega | 32 | **20** |
| Macho maduro | 120 kg | **90 kg** |
| Cajas en reparto | 10 | 12 |
| Kilos en reparto | 30 | 30 |

Desaparecen **10 cajas y 30 kg** sin aviso. Después parecerían robo o merma.

**Esperaba:** que el chofer siguiera en ruta sin notar que el dueño abrió su app, y que no se pudiera cargar dos veces el mismo día sin pasar por un cierre o una recarga.

`ultimaFalla` vacía. La fecha de los celulares se cambió a mano.
