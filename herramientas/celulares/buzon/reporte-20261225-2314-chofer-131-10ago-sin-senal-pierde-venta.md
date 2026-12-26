# Chofer (S7) · martes 10 de agosto de 2027 · 1.0.131 · Sin señal: la venta se pierde aunque la copia de emergencia la tenía

Fecha simulada solo dentro de RF Pruebas. Precio: $450 caja, $18 kilo. (D) = lo vio el dueño. `ultimaFalla`: no la revisé.

## Resultado
- El dueño recibió lo real: $1,350, 3 llenas, 3 kg y 3 vacías. Bodega: 7 maduras, 3 kg y 106 vacías (D).
- Escogió "Se vendieron y la app no las guardó": no quedé con faltante ni sobrante (D).

## Sigue fallando
**1. GRAVE: sin señal, cerrar la app justo al guardar pierde la venta (2 de 2)**
- Pasos: sin señal; venta de 1 caja de contado; "Sí, guardar"; cerrar la app a la fuerza; abrirla otra vez sin señal.

| Venta | Cerrada a los | Al abrir | ¿Estaba en `j86`? |
|---|---|---|---|
| Doña Chela, $450 | 326 ms | perdida | sí |
| El Jarocho, $450 | 338 ms | perdida | sí |
| Doña Chela otra vez | 1,279 ms | guardada | sí |

- **La copia de emergencia sí se escribió.** Leída antes de que la app abriera: `j86` tenía las dos ventas y su hora era más nueva que `g86t` (por 1.2 s y 2.4 s).
- **Al abrir se descarta.** En `d86`: "guarda" a los 5.3 s y "abre" a los 7.0 s. Después, `j86` ya solo tiene 1 venta, con hora de 5.9 s después de abrir.
- Causa probable, en `fuente/capas/tema-buzon86.js` 1583 a 1586:
  1. `render` llama a `j86Escribe()` aunque `j86Lee()` todavía no haya corrido (`J86.ya` en falso). Escribe la lista vieja encima de la copia, en localStorage y en IndexedDB.
  2. El guardado normal al abrir pone `g86t` más nuevo que la copia, y `j86Lee()` exige `j.t > g`.
- Idea: no escribir `j86` mientras `J86.ya` sea falso, y comparar contra el `g86t` que había antes de abrir.

**2. Salir con 1 caja no pide autorización**
- Pregunta "Esta salida deja pérdida… Aceptar = salgo así, Cancelar = cargo más" y crea el URGENTE, pero el chofer sale. Captura 2166.
- Ya en la calle, "Cargar más" solo aparece con el camión en 0. Con 1 caja hay que venderla primero. Captura 2167.

**3. La caja que "la app no guardó" no me sumó comisión**
- El bloque 103 dice que ya se le cuenta al chofer. Después de recibido, mi pantalla sigue en $220 del día y $469.47 de la semana, y el dueño ve 7 cajas (D). Faltarían $10. Captura 2177.
- Salvedad: la pantalla preguntó el cliente y se dejó vacío (D). Falta repetirlo escogiendo al cliente.

## Cosas confusas
1. Si el motivo del cierre no sirve, "Siguiente" no hace nada y no dice por qué.
2. "Sí puedes fiarle hoy a…" y "Sí puedes darle mayoreo hoy a…", que eran de ayer, siguen en los avisos y todavía dicen "hoy". Captura 2167.

## Ya funciona
0. **"Se vendieron y la app no las guardó":** pregunta el cliente y no le carga nada al chofer (D).
1. **Motivo del cierre:** no acepta "x" ni "xxxx". Captura 2175.
2. **Avisos del chofer:** lo más nuevo sale primero. Captura 2167.
3. **Gasto rechazado:** me avisa "El administrador no aceptó tu gasto… Se te descuenta de tu pago".
4. **Cargar más en ruta:** con el camión vacío sumó bien 5 cajas y 3 kg. Captura 2170.
5. Al regresar la señal subió todo y no se duplicó nada.

## Números del día
- **Real:** 6 cajas y 3 kg cargados; 3 cajas vendidas; $1,350; regresan 3 cajas, 3 kg y 3 vacías.
- **Según la app:** 2 cajas vendidas; $900; regresan 4 cajas, 3 kg y 2 vacías.
- 91,985 a 92,000 km. Tanque 3/4, sin gastos. Ganancia del chofer según la app: $220; semana: $469.47.
