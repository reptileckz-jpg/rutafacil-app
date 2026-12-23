# URGENTE: la caja sigue perdiendo dinero + el encargado no puede entrar + Día 7 (1.0.89)

**Corrige mi reporte 0552:** ahí puse que "la caja no pierde el efectivo" estaba bien. **No es así.** El día 28 se conservó, pero el 29 se perdió.

## 1. La caja vuelve a perder lo recibido
1. Día 29, en orden normal: abre el dueño, sale el chofer, vende $540, gasta $170 y envía $370. El dueño lo recibe con la app del chofer cerrada: "Todo cuadra ✓". Caja −$7,593 → **−$7,223**.
2. Día 30: abre primero el dueño. Caja −$7,223 y ventas del 29 bien.
3. Se cierra. Se abre la app del chofer (solo abrir y PIN) y se cierra.
4. Se abre la del dueño: "Falta recibir el cierre del mar 29 dic ($370)" y caja **−$7,593**. Se perdieron los $370.

Datos: `atras93["4|2026-12-29"].recep` vacío. `cierresPrev` solo tiene el 24 y el 28. En `S.hist` no hay ninguna línea "ya estaba recibido: se regresó la marca".

**Resumen de lo que ya sé del cambio de día:**
| Quién abre primero | Ventas de ayer | Cierre recibido ayer |
|---|---|---|
| El chofer (26, 27 y 28) | Se borran, 3 de 3 | Revive |
| El dueño (29) | Se conservan | Revive cuando abre el chofer |

## 2. Vacaciones: el encargado no puede entrar
1. Dueño: menú > "Me voy de vacaciones", encargado = el chofer, "Recibir los cierres: Sí".
2. S7: menú > **"Entrar como encargado"**.
3. **Esperaba:** las pantallas para recibir cierres. **Pasó:** nada, 2 de 2 intentos. Por dentro queda `encOn = true` pero `role = "rep"`. En `base-v38.html:3721` se pone `role = 'admin'`; parece que otra parte lo regresa a chofer.
4. Con el dueño fuera, nadie puede recibir cierres.

Además:
- Deja escoger como encargado al mismo chofer que entrega dinero, sin avisar que **recibiría su propio cierre**.
- Dice "Se les avisa a él y a los choferes", pero en el S7 no salió ningún aviso; solo apareció el botón dentro del menú.
- Al regresar: "**101 cosas hechas por el encargado**". No hizo ninguna.

Lo bueno: el asistente es claro, y se quedó en el mismo paso al cerrar y abrir la app.

## Día 7: (a) huecos del chofer
1. **Gasolina subida de a poquito.** De $24.50 pasó a $30 (sí avisó) y luego a $34 (**no avisó**: es menos de 15 % sobre la última). Convendría comparar contra un precio que fije el dueño, no contra lo último que anotó el mismo chofer.

## Día 7: (b) errores y confusiones del dueño
1. Los puntos 1 y 2 de arriba.
2. **La semana sin pagar desaparece.** El chofer trabajó del 23 al 26 y no se le pagó. Personal solo muestra "27 dic al 2 ene"; no hay aviso ni forma visible de pagar la anterior.
3. **Descuentos sin límite.** Sueldo $700 − adelanto $200 − faltantes $3,320 = "Total a pagarle $0", y ofrece "Pagar $0". La ley en México limita lo que se puede descontar del salario; conviene que un contador diga cuánto y que la app avise.
4. "Días de trabajo 2 de 2" con 3 días trabajados: el domingo trabajado no se paga ni se avisa.
5. **36 pendientes en Personal**, casi todos de fotos y uno por uno. Tapan los faltantes, la gasolina y las correcciones. Convendría agruparlos por día.
6. Menú: "Cerrar sesión" y "Cerrar sesión en este celular", sin explicar la diferencia.
7. S7 acostado: la barra de abajo tapa los botones y casi no queda espacio.

## Lo que sí funcionó
Día 7: caja, fruta y taras exactas al recibir. Al girar la pantalla o poner letra grande, la ruta y la venta se conservaron. La suma de los descuentos y lo que pasa a la siguiente semana ($2,820) es correcta.

`ultimaFalla` vacía. Fecha de los celulares cambiada a mano.
