# Reporte del DUEÑO · parte 21 · adelantos y maduración (1.0.113)

Celular del dueño, del martes 13 al sábado 17 de abril de 2027 simulados.

## Errores, del más grave al menos grave

1. **Anular o corregir un adelanto no cambia lo que se le descuenta al empleado.**
   - Anular: di un adelanto de $700 y lo anulé en Gastos ("No se hizo"). Los $700 regresaron a la caja, pero su semana sigue en $800 en vez de $1,500. Le quitan $700 que nunca recibió. Captura 1350.
   - Corregir: di $300 y lo corregí a $200. La caja quedó bien, pero el desglose sigue con "Adelantos − $300". Capturas 1351 a 1353.
   - Causa: el gasto y `S.adelantos` se guardan por separado y no están ligados. Falta hacer lo mismo que ya se hizo con los sueldos (`sz85`). Revisar también extras y préstamos a empleados.
2. **El adelanto deja la caja en negativo sin avisar.** Con $410 en caja aceptó $700 y quedó en −$290. El sueldo sí avisa y ofrece pagar por banco; el adelanto debería hacer lo mismo. Captura 1344.
3. **La ruta perdida de la parte 20 sigue perdida** el sábado 17, y no hay ningún aviso de esos $560. Dejé los datos sin tocar para probar el rescate con la versión nueva.

## Lo que confunde

- Bodega se contradice: avisa "Quedan 2 cajas maduras (mínimo 10)" y la sugerencia dice "Por hoy no hace falta meter más". Captura 1333.
- En el gasto el botón dice "Borrar", pero la ventana siguiente dice "No se borra: queda tachado". Mejor "Anular" desde el principio.
- No se puede pagar solo una parte del sueldo cuando no alcanza; hay que adivinar que se hace con un adelanto.
- Al abrir salen 77 avisos urgentes; los que de verdad importan se pierden.

## Lo que salió bien

- Pagar un sueldo sin efectivo: ofreció el banco, dijo cuánto había y quedó exacto ($1,369.46 a $169.46). Al cancelar no movió nada.
- Maduración: 10 cajas pasaron de verdes a madurar y a maduras (total 231 igual). Avisó que el lote "pasó su tiempo".
- Fruta que ya no está: 20 kg menos y $229.24 de merma, igual en Bodega y en Cuadre.
