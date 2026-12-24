# Reporte del DUEÑO · parte 10 · respaldo con nube, nómina del sábado y gasto de batería (1.0.111)

Celular del dueño, martes 2 y sábado 6 de marzo de 2027 simulados. 0 fallas en el estado de la app.
El celular tiene su fecha real y la nube conectada (0 cambios pendientes al terminar).

## Errores, del más grave al menos grave

1. **Anular un sueldo deja al empleado sin cobrar.**
   - Pantalla: Más → Personal → Sueldos y Más → Gastos.
   - Pasos: pagar la semana de $1,500 a un chofer → Gastos → tocar ese sueldo → Borrar → "Me equivoqué de monto" → Anular.
   - Esperado: que regresen los $1,500 a la caja y el chofer vuelva a salir con "A pagar $1,500".
   - Pasó: la caja sí regresó (−$407.96 → $1,092.04), pero en Personal sigue "Ya se le pagó esta semana" y "A pagar $0". "Pagos anteriores" aún enseña los $1,500 y no hay botón para deshacer. No sale ningún aviso.
   - Causa probable: `anularHaz` quita el gasto pero no la semana guardada en `S.pagosSueldo`. Revisar lo mismo en aguinaldo, finiquito, adelanto y abono de préstamo descontado del sueldo (no los probé).
   - Capturas 1122 a 1125.

2. **Paga sueldos con efectivo que no hay.**
   - Pantalla: Más → Personal → Sueldos → Pagar.
   - Pasos: con $1,092.04 en caja, pagar $1,500.
   - Esperado: "No alcanza: hay $1,092.04. ¿Pagar por transferencia, una parte, o registrar de dónde salió?".
   - Pasó: solo pregunta "Sale del efectivo en caja" y deja la caja en −$407.96. Después sí lo dice Descuadres ("La caja está en negativo"), pero entre otros 25.
   - Al pagar tampoco se puede escoger banco: hay que pagar, ir a Gastos y cambiarlo a Transferencia. Capturas 1119, 1120.

3. **Inicio gasta mucha batería aunque nadie toque el celular.**
   - Pantalla: Inicio, quieto; también detrás de la pantalla del PIN.
   - Medido en el Redmi (pantalla de 120 Hz), en % de un núcleo:

   | | App | Motor web | Redibujos por segundo |
   |---|---|---|---|
   | Normal | 217 % | 127 % | 121 |
   | Animaciones en pausa | 14 % | menos de 7 % | 0 |
   | Normal otra vez | 214 % | 125 % | 121 |

   - Causa comprobada: 11 dibujos que se mueven sin parar: `a42flota` (`tema-alerta42.js:29`) e `iniFloat167`, `iniSpark167`, `iniDrive167`.
   - Sugerencia: quitarlos o que se muevan una sola vez, y nunca detrás de una ventana o del PIN.
   - No medí los celulares de los choferes.

4. **El teclado para entrar marca doble el número cuando el celular está ocupado.**
   - Pantalla: la de entrada, al abrir la app con el celular trabajando de más (falla 3).
   - Pasos: tocar un número una vez.
   - Pasó: en 8 de 8 toques seguidos se marcaron 2 puntos. Con eso el código sale mal y pide esperar 5 minutos. Con el celular desocupado marca bien.
   - Causa comprobada: el número se agrega al bajar el dedo (`l22.js:160`) y el clic de Android llegó unos 835 ms después; `l22.js:162` solo lo ignora si pasaron menos de 800 ms.
   - Sugerencia: ligar el clic a su propio toque, sin límite de tiempo. Captura 1117.

5. **El respaldo dice un día equivocado.**
   - Pantalla: Ajustes → Respaldo → Restaurar.
   - Pasó: el respaldo se hizo el 2 de marzo a las 08:04 y dice "respaldo del 2027-03-01". Toma la fecha en hora universal. En México, uno hecho después de las 6 de la tarde diría el día siguiente. Captura 1114.

## Confuso para un señor de 50 años
- "No manda su ubicación desde hace 1710 h 36 min": debería decir "71 días".
- Al terminar de restaurar no sale ningún "Listo".
- El historial dice "Cambio: Inicio8", "Cambio: Más9+" y "Gasto corregido", sin decir cuál gasto ni qué cambió. Vi que ya subieron algo de esto; lo repito en la versión nueva.

## Probado y bien
- **Respaldar, borrar datos de prueba y restaurar, ya con nube:** después de borrar no regresó nada al reabrir. Después de restaurar quedó igual: caja $4,392.04, banco $4,889.46, 58 gastos, 31 rutas, 10 cargas y 14 clientes, también al reabrir.
- Borrar datos de prueba todavía revive al empleado dado de baja. Ya vi el arreglo del bloque 85, falta probarlo.
- El recibo de sueldo ya trae el nombre del negocio, la semana, los días y el total. No lo mandé.
- Cambiar un sueldo a Transferencia: $1,200 regresaron a la caja y salieron del banco; la ganancia no cambió.

## Sin probar
- Comisión con ventas y que el empleado vea su préstamo: necesitan un chofer.
