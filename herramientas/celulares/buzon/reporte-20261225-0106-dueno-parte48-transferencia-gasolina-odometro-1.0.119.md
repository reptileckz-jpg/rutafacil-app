# Reporte del DUEÑO · parte 48 · Días 14 y 15 de junio (1.0.118 y 1.0.119)

Lunes 14 (1.0.118) y martes 15 de junio de 2027 simulados (1.0.119 en los dos celulares).

## Arreglos de la 1.0.119 que ya comprobé

- **Actualizar no movió nada:** caja en $2,164; días 27, 28, 29 y 31 de mayo en $450, $900, $0 y $450; febrero a mayo en sus totales de siempre.
- **Gasolina falsa de hoy:** al anular $200 pregunta "Si no se hizo, ese dinero lo tiene él" y se los anota al chofer. Falta probar anularla al día siguiente.
- **Cancelación cobrada:** la pregunta al recibir ya trae la fecha (mar 15 jun). Al decir que no lo devolvió, anota los $450. No volvió a preguntar por las de mayo.
- **Odómetro menor:** de 90,835 a 90,830 pregunta, respeta el número y llega URGENTE al dueño.

## Fallas

1. **Repetir la misma trampa sigue sin avisar (1.0.119, reporte 0014).** El chofer cobró $450, canceló y puso el mismo motivo, por tercera vez con los mismos datos.
   - Esperaba: un aviso URGENTE nuevo de ese día.
   - Pasó: no llegó ninguno; solo sigue el viejo con el mismo texto. La pregunta al recibir sí salió, y por eso se cobró.
   - Sugerencia: poner la fecha en el texto del aviso.
2. **Recibir cierre no enseña lo que no fue efectivo.** El chofer vendió $450 por transferencia, $450 fiados y $54 de contado. La ventana dice "Todo cuadra ✓ Recibiste $54" y no menciona los otros $900 (capturas 1677 y 1678).
3. **Comisión de una venta cuya transferencia no llegó:** se le siguen contando los $10 de la caja. Es el mismo caso de la tarjeta que ya tienen pendiente.
4. **El cierre del chofer nunca enseña los kilos que debe regresar,** solo las cajas. El dueño sí los ve (17 kg).

## Cosas confusas para el dueño

5. **Recibo de sueldo:** sale "Comisión$10 por caja y $1 por kilo cobra", pegado y cortado (captura 1684).
6. **"Semana del dom 30 may al sáb 12 jun":** son dos semanas.
7. **Me voy de vacaciones:** se dejan $300 de efectivo, pero la hoja "Revisa" no los enseña, ni dice que no se puso precio base. La caja se queda igual y no explica si esos $300 salen de ahí (capturas 1688 a 1691).
8. **Historial:** "Se fue de vacaciones del Hoy miércoles al Mañana jueves". Después ya no se sabe qué días fueron.

## Lo que cuadró

- **14 de junio, dueño y chofer en ruta a la vez:** bodega 11 − 3 − 3 + 2 = 7 cajas. El cierre del dueño salió el mismo día; caja de $1,660 a $2,110.
- **Recibir dos veces el cierre del dueño** (el botón que se queda, ya pendiente): no duplica la caja ni la bodega; solo escribe dos veces el historial.
- **Transferencia falsa:** Inicio pregunta arriba si llegó, no la suma al banco y con "No llegó" anota los $450 al chofer.
- **Kilos de menos:** vendió 5 kg y anotó 3. Pesando faltaron 2 kg y se le anotaron $36. Sin pesar no se detecta.
- **"Ya apareció" con montos distintos:** quitó el descuento correcto ($420).
- **Pago de dos semanas:** $2,400 + $10 − $936 = $1,474; caja de $2,164 a $690.
- **15 de junio:** $450 vendidos − $200 de gasolina = $250; caja de $690 a $940; bodega 7 cajas, 95 kg y 30 vacías.

`ultimaFalla`: vacía y 0 fallas en el Redmi, revisado el 16 de junio simulado (no lo revisé el 14 ni el 15).
