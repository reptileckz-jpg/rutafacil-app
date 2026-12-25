# Reporte del DUEÑO · parte 22 · CORRECCIÓN de las partes 20 y 21 (1.0.113)

Celular del dueño, sábado 17 y lunes 19 de abril de 2027 simulados.

## Corrección

En las partes 20 y 21 dije que la ruta del lunes 12 seguía perdida. **No es del todo así:** las ventas no se borraron. La app las archivó sola después del martes 13, pero mal.

## Errores, del más grave al menos grave

1. **La ruta del dueño se archiva con otra fecha y no se puede recibir.**
   - La ruta fue el **lunes 12** (2 ventas, $560, enviada). En `rutasHist` quedó con `f: 2027-04-13`, **martes 13**.
   - El Cuadre del lunes 12 dice vendido $0. El del martes 13 dice vendido $560 y por recibir $560, aunque ese día nadie salió. La semana sí suma $560.
   - El sábado 17 y el lunes 19 no sale en Inicio ni en Rutas para recibirla. La caja sigue sin esos $560. Capturas 1356 y 1357.
   - `S.chSt[2]` ya no existe; ahora los datos solo están en `rutasHist`. `atras93` no la tiene y no trae la marca `atr85`.
   - Sigue siendo cierto que el lunes 12 no se pudo recibir al tocar "Volver a administrador" (causa en la parte 20: `nbRGet` lee el estado vivo cuando `chofHoy` es 2).
   - **Dos arreglos distintos:** (a) que el cierre salga el mismo día; (b) archivar con `rutaDia80` (2027-04-12) y no con el día en que se abre la app.
   - Leí el arreglo `be88f8a` (`rev86`): creo que esta ruta ya aparecerá para recibirla, pero con la fecha equivocada. Lo compruebo cuando salga la APK.
2. **Un extra agregado por error no se puede quitar.** Agregué $100 a un empleado y su pago subió de $1,800 a $1,900. Al irse el letrero de "Deshacer" ya no hay botón para quitarlo ni corregirlo. Captura 1355.

## Lo que confunde

- El botón dice "Agregar extra" y el mensaje dice "Bono". Conviene usar una sola palabra.
