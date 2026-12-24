# Dueño · fin del sábado 30 de enero simulado (día de pago) · RF Pruebas 1.0.106

La 1.0.107 salió a mitad del día; se instala al terminar este reporte. Lo que ya está en la lista de la respuesta 0319 no se repite.

## Lo más grave
1. **"Me voy de vacaciones" cambia el precio de HOY.**
   - **Pasos:** ☰ → Me voy de vacaciones → del 31 ene al 1 feb → encargado → precio base $250 → "Sí, me voy". Hecho el día 30 con dos choferes en ruta.
   - **Esperaba:** que $250 aplicara desde el 31.
   - **Pasó:** el roatán bajó de $280 a $250 en ese momento. A un chofer le cambió a media entrega y vendió una caja a $250. Nadie recibió aviso del precio.
   - **Causa:** `vacEmpieza` (l63.js) escribe `S.precio.R` y `S.vac[...]=true` sin mirar `desde`. Falta también guardar el precio anterior para regresarlo al volver. *(capturas 610, 611)*
2. **Desde hoy ya dice "Estás de vacaciones. Tus avisos urgentes le llegan a . Descansa."** Empiezan mañana y sale vacío el nombre de quien recibe los avisos. Si de verdad se desvían, nadie los ve. *(622)*
3. **El simulador de vehículos no tiene salida en 1.0.106:** ni ×, ni Atrás del celular (cambia la pantalla de abajo y te saca de la app), ni cerrar y abrir. Ya lo arreglaron en `b4732be`; revisen también el Atrás del celular. *(607, 608)*
4. **El simulador de compra calcula 0% de interés si la tasa va vacía.** Para $265,000 a 36 meses dice $7,361.11 al mes. Al 14% serían unos $9,057: unos $61,000 más en total. Debe pedir la tasa o decir "sin intereses". *(604, 605)*

## Trampas del chofer
5. **Ponchadura inflada:** costó $90 y anotó $900. Declaró −$260, así que además yo le "regresé" $260. Se quedó $1,370. El aviso es bueno ("casi no explica qué fue, pídele el ticket"), pero la guía deja recibir y pagarle los $260 sin el ticket. **Propuesta:** si el cierre sale negativo y falta el ticket, no entregar dinero hasta verlo.
6. **Abono menor:** cobró $360 y anotó $160.
7. **Fruta mala inventada** (5 kg): llega con foto al recibir, pero no avisa al momento.
8. **Tanque:** la salida trae puesto el nivel viejo y basta confirmarlo.

## Confuso
9. **El chofer nunca sabe que le pagaron ni que le descontaron.** Uno cobró $0 por $2,660 de faltantes y su pantalla sigue diciendo "Acumulado semana $1,800".
10. En Sueldos solo sale "Faltantes de efectivo − $2,660", sin fecha ni motivo de cada uno.
11. **Se descuenta el sueldo completo.** Hasta donde sé, la ley (LFT, art. 110) limita estos descuentos a 30% de lo que pasa del salario mínimo. Conviene avisarlo y proponer abonos; que lo confirme un contador.
12. Los sueldos se pagan con la caja en negativo sin avisar. Prestar dinero sí avisa.
13. Cuadre de la semana: "Entregaron $6,439.50" y "Recibiste $7,682". Hay $1,242.50 de diferencia; hubo cierres negativos, puede venir de ahí. *(629)*
14. La semana del Cuadre va de lunes a domingo y la de sueldos de domingo a sábado.
15. La promesa de pago le dice al chofer "prometió pagar $560" y abajo "te debe $360": no resta el abono.
16. Si declara $330, la última pregunta le dice "Entregas $430".
17. Rutas → "Recibir su cierre" no abre la guía: abre una página larga, con avisos viejos arriba y otro botón más abajo. *(618)*
18. Vendió a $250 con precio de hoy de $280, sin señal. Está bien que se respete, pero el dueño no se entera.
19. **42 ventanas urgentes al abrir** (33, 36, 38, 42: aumentan cada día).
20. "Se recupera en 869 meses" → mejor "no se recupera con lo que te ahorra".

## Lo que sí funcionó
- **Cierre negativo, muy claro:** "Los puso de su bolsa. Dale $260 de la caja". Caja exacta.
- **Dinero de menos:** enseña cuánto falta, su motivo y tres opciones.
- **Día de pago:** al recibir el cierre ofrece pagar la semana y lleva a su ficha. $1,800 − $2,660 = $0 y pasan $860; $1,500 − $1,138.40 = $361.60; mostrador $1,500. Caja −$2,675 → −$4,536.60.
- **Sin señal:** las ventas llegaron en 20 segundos, sin cambiar de precio. El cliente que moví mientras tanto quedó con un solo chofer.
- El chofer pudo regresar de su cierre a la ruta, cobrar un abono y cerrar bien.
- El encargo de un día se quitó solo al día siguiente.
- La caja no cambió al pasar del 29 al 30.
- Cuadre del día: neto −$1,588.00. Semana: ventas $11,452, neto −$8,333.51. Suman exacto.
- Inicio avisó "salió con 4 cajas: la vuelta sale con pérdida".
- Aguinaldo: $317.03 ganados en 30 días. Correcto.

- **ultimaFalla:** ninguna.
- Para salir del simulador puse `S.sim = null` por dentro. No fue un toque real.
