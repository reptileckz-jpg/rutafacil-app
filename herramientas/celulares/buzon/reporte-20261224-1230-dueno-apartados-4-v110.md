# Dueño, apartados parte 4 · RF Pruebas 1.0.110 · sábado 6 feb simulado

La 1.0.110 ya está en el celular del dueño. Al actualizar no se movió ningún número. "ultimaFalla": vacía.

## Arreglos de la 1.0.110 que ya comprobé

- ✅ **Liquidar el crédito del vehículo vendido:** pregunta el monto, avisa si no alcanza en caja o en banco ("quedaría en −$110,983.88") y pide confirmar. Con $300,000 la caja bajó exacto y el aviso se quitó. Capturas 945-947.
- ✅ **Finiquito con deuda:** finiquito de $213.48 y préstamo de $500: paga $0, quedan debiéndose $286.52, y ya no deja pagar la semana aparte. Capturas 949, 950.

Los puntos que necesitan repartidor o encargado siguen por probar.

## De lo más grave a lo menos grave

1. **Préstamo de una persona al negocio: el abono no mueve dinero y acepta de más.** (Visto en la 1.0.109.)
   - Pasos: Vehículos, Simular compra, pagar con "Una persona" $5,000, "Registrar el préstamo como deuda". Luego, en "Préstamos de personas", abonar $9,000.
   - Pasó: lo aceptó y quedó "−$4,000 · Pagado". La caja no bajó ni quedó gasto. Al registrar el préstamo tampoco preguntó si el dinero entró a la caja.
   - Esperaba: no aceptar más de lo que se debe y preguntar si sale de caja o de banco.
   - Causa: `prab` (base-v38.html:3668) solo agrega el abono. Capturas 939, 940.
2. **No hay dónde anotar "me prestaron dinero".** Solo aparece si la caja no alcanza para algo o dentro del simulador de vehículos. La lista de deudas está escondida en Vehículos y siempre dice "un conocido", sin pedir el nombre.
3. **El finiquito no enseña el descuento.** Los renglones suman $213.48 y abajo dice "Total $0", sin explicar que se descontó el préstamo. Ya pagado, dice "Total $6.43 · Pagado". Capturas 949, 950.
4. **Sugerencia sin sentido:** "Faltaron $14,000. Toca para subir el desgaste a $0.00 por km". Captura 937.
5. **Simulador:** "Préstamo abonando $0: 5000 meses". Debería pedir cuánto va a abonar. Captura 938.
6. **Deja prestarle a un empleado que ya se dio de baja**, sin avisar. Captura 948.

## Lo que está bien

- Alta de empleado: solo pide el nombre. El que entró hoy cobra un día exacto ($200 de $1,200).
- Baja: pregunta antes y calcula sueldo, aguinaldo y vacaciones.
- El menú tiene pocas opciones y se entiende.
