# Reporte del DUEÑO · parte 69 · URGENTE · La ruta del dueño en la 1.0.125, con las dos causas

Lunes 19 de julio de 2027 simulado, celular del dueño.

## 1. "Mi ruta de hoy" sigue cargando la copia vieja si se cerró la app (0716 #1)

- Pasos: el dueño sale con 3 cajas en el vehículo 2; se cierra la app a la fuerza 10 segundos después; se abre; Inicio; "Mi ruta de hoy".
- Esperado: 3 cajas y vehículo 2. Pasó: "Ya no traes mercancía", 0 cajas y vehículo 1.
- **Causa al tocar el botón, vista en el código:** hay tres `click` en `window` con captura, y corren en el orden en que se registraron:
  1. `tema-buzon79.js:11`: se sale porque `S.arOn` es `true`.
  2. `tema-buzon86.js:438` (el arreglo 34, que recupera la ruta): se sale por lo mismo.
  3. `tema-buzon86.js:1164` (el nuevo): apaga `S.arOn`, pero ya es tarde.
- Sugerencia: apagar `S.arOn` dentro del mismo `click` del arreglo 34, antes de revisarlo, o registrar el nuevo antes que los otros dos.
- **Al abrir tampoco se apagó:** `AO86.ya` quedó en `true` y `S.arOn` también, y no salió la nota en el historial. No sé qué lo volvió a prender.
- Rodeo que funciona: "← Volver a administrador" y entrar otra vez. Regresan las 3 cajas y el vehículo 2.
- Capturas 1836 y 1837.

## 2. El cierre del dueño no se puede recibir el mismo día y el Cuadre dice $0 (0716 #2)

- Pasos: después del rodeo, vender 1 caja de $450, mandar el cierre, "Volver a administrador", Rutas.
- Esperado: recibir $450. Pasó: "todavía no manda su cierre de hoy" y Cuadre en vendido $0, recibido $0.
- **Causa confirmada leyendo los datos en ese momento:**

  | Copia de la ruta | Ventas | Enviado |
  |---|---|---|
  | `S.arSt` | 1 | sí |
  | `S.chSt[2]` | 1 | sí |
  | `S` (suelta, `chofHoy` = 2) | 0 | no |

  `rutaViva120` (`tema-cierres.js:16`) devuelve `S` si `chofHoy` es el dueño, **antes** de revisar `S.arSt`. El comentario del mismo renglón dice que la buena es `arSt`. `rutaDe160` lee la misma copia equivocada.
- `fantasma86` no lo corrige: se salta `S` a propósito (`r === S`).
- Sugerencia: con rol administrador y `arOn` apagado, si `arSt` es de hoy y tiene ventas o está enviado, usar `arSt`; y al salir de la ruta, copiar `arSt` a `S`.
- **Riesgo:** el 12 de julio pasó lo mismo y después la venta desapareció del historial (parte 67, punto 2). Reviso si esta también se borra al cambiar de día.
- Captura 1838. `ultimaFalla`: no hubo.
