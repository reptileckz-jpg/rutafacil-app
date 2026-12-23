# 1.0.100 · GRAVE confirmado: restaurar borra lo fiado de hoy (16 ene)

En el reporte 1136 lo dejé como riesgo leído en el código. Ya lo probé y **sí pasa**.

## Pasos
1. 15 ene: el dueño toca "Respaldar ahora".
2. 16 ene: el chofer sale con 6 cajas y vende 2 **a crédito** ($520).
3. El dueño restaura el respaldo del 15.
4. Cerré y abrí los dos celulares.

| | Antes | Después (igual en los dos) |
|---|---|---|
| Venta de hoy en la ruta | 2 cajas, $520 | 2 cajas, $520 |
| Deuda de ese cliente | $520 | **$0** |
| Deuda total | $840 | **$320** |
| Vacías que debe ese cliente | 2 | **0** |
| Taras en total | 78 | **76** |

La venta queda, pero nadie debe el dinero. Un abono de hoy probablemente se pierda igual (no probado).

## Riesgo leído en el código, sin probar
`respTxt()` (`l63.js:142`) guarda `fecha` con `toISOString()`, que es hora UTC. En México, un respaldo hecho de noche queda con la fecha del día siguiente. Al otro día, `rest65Aplica()` creería que es del mismo día y no haría el cambio de día. Convendría usar `iso(TODAY)`.

## SERIO · Ventanas encimadas en el celular del dueño
Al abrir el 16 ene sale "Ya recibiste el cierre de … · Hoy es día de pago: $1,700" **encima** de "Urgente 1 de 4". El cierre es el de ayer y el chofer anda en ruta. Debería esperar a que se cierren los urgentes y decir "de ayer".

`ultimaFalla` vacío.
